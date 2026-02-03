import { Link } from 'react-router-dom';
import { Application } from '../types';
import { jobs } from '../mockData';

interface DashboardsPageProps {
  applications: Application[];
}

export default function DashboardsPage({ applications }: DashboardsPageProps) {
  const calculateWeeklyGoals = () => {
    const totalTasks = applications.reduce((sum, app) => sum + app.plan.tasks.length, 0);
    const completedTasks = applications.reduce(
      (sum, app) => sum + app.plan.tasks.filter(t => t.completed).length,
      0
    );

    return {
      outreaches: { target: 5, current: Math.min(5, Math.floor(completedTasks * 0.4)) },
      followups: { target: 3, current: Math.min(3, Math.floor(completedTasks * 0.3)) },
      practices: { target: 2, current: Math.min(2, Math.floor(completedTasks * 0.2)) }
    };
  };

  const goals = calculateWeeklyGoals();

  const funnelData = {
    applications: applications.length,
    responses: applications.filter(a => a.stage !== 'Applied').length,
    interviews: applications.filter(a => a.stage === 'Interview Scheduled').length,
    offers: applications.filter(a => a.stage === 'Offer').length
  };

  const staleApplications = applications.filter(app => {
    const lastUpdate = new Date(app.appliedDate);
    const daysSince = Math.floor((Date.now() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24));
    return daysSince > 7 && app.progress < 50;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold mb-2">Accountability Dashboard</h1>
        <p className="text-sm text-gray-600">
          Track your weekly goals and application funnel metrics
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-6">This Week's Goals</h2>
        <div className="space-y-6">
          <GoalProgress
            icon="📤"
            label="Outreach Messages"
            current={goals.outreaches.current}
            target={goals.outreaches.target}
            color="blue"
          />
          <GoalProgress
            icon="🔄"
            label="Follow-ups Sent"
            current={goals.followups.current}
            target={goals.followups.target}
            color="purple"
          />
          <GoalProgress
            icon="🎤"
            label="Interview Practices"
            current={goals.practices.current}
            target={goals.practices.target}
            color="green"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-6">Application Funnel</h2>
        <div className="space-y-4">
          <FunnelStage
            label="Applications"
            count={funnelData.applications}
            percentage={100}
            color="gray"
          />
          <FunnelStage
            label="Responses"
            count={funnelData.responses}
            percentage={(funnelData.responses / funnelData.applications) * 100}
            color="blue"
          />
          <FunnelStage
            label="Interviews"
            count={funnelData.interviews}
            percentage={(funnelData.interviews / funnelData.applications) * 100}
            color="purple"
          />
          <FunnelStage
            label="Offers"
            count={funnelData.offers}
            percentage={(funnelData.offers / funnelData.applications) * 100}
            color="green"
          />
        </div>
      </div>

      {staleApplications.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-2">⚠️ Stale Applications</h2>
          <p className="text-sm text-gray-600 mb-4">
            These applications haven't had activity in over 7 days. Take action now!
          </p>
          <div className="space-y-3">
            {staleApplications.map(app => {
              const job = jobs.find(j => j.id === app.jobId);
              if (!job) return null;

              return (
                <div
                  key={app.id}
                  className="flex items-center justify-between p-4 border border-amber-200 bg-amber-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{job.logo}</span>
                    <div>
                      <div className="font-medium text-sm">{job.title}</div>
                      <div className="text-xs text-gray-600">{job.company}</div>
                    </div>
                  </div>
                  <Link
                    to={`/copilot/${app.id}`}
                    className="px-4 py-2 bg-linkedin-blue text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors"
                  >
                    Open Copilot
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Keep up the momentum! 🚀</h2>
        <p className="mb-4 opacity-90">
          You're making great progress. Consistent action leads to better outcomes.
        </p>
        <Link
          to="/my-applications"
          className="inline-flex items-center px-6 py-3 bg-white text-linkedin-blue font-semibold rounded-full hover:bg-gray-100 transition-colors"
        >
          View all applications
        </Link>
      </div>
    </div>
  );
}

interface GoalProgressProps {
  icon: string;
  label: string;
  current: number;
  target: number;
  color: 'blue' | 'purple' | 'green';
}

function GoalProgress({ icon, label, current, target, color }: GoalProgressProps) {
  const percentage = Math.min((current / target) * 100, 100);
  
  const colorClasses = {
    blue: 'bg-blue-600',
    purple: 'bg-purple-600',
    green: 'bg-green-600'
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="font-medium">{label}</span>
        </div>
        <span className="text-sm font-semibold">
          {current} / {target}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`h-3 rounded-full transition-all ${colorClasses[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

interface FunnelStageProps {
  label: string;
  count: number;
  percentage: number;
  color: 'gray' | 'blue' | 'purple' | 'green';
}

function FunnelStage({ label, count, percentage, color }: FunnelStageProps) {
  const colorClasses = {
    gray: 'bg-gray-300',
    blue: 'bg-blue-400',
    purple: 'bg-purple-400',
    green: 'bg-green-400'
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium">{label}</span>
        <span className="text-sm text-gray-600">
          {count} ({percentage.toFixed(0)}%)
        </span>
      </div>
      <div className="w-full bg-gray-100 rounded h-8 overflow-hidden">
        <div
          className={`h-8 ${colorClasses[color]} flex items-center justify-center text-white font-semibold text-sm transition-all`}
          style={{ width: `${Math.max(percentage, 10)}%` }}
        >
          {count > 0 && count}
        </div>
      </div>
    </div>
  );
}
