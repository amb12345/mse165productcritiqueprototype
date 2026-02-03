import { Link } from 'react-router-dom';
import { Application } from '../types';
import { jobs } from '../mockData';

interface MyApplicationsPageProps {
  applications: Application[];
}

export default function MyApplicationsPage({ applications }: MyApplicationsPageProps) {
  // Find the next best action across all applications
  const getOverallNextBestAction = () => {
    if (applications.length === 0) return null;

    // Find applications with incomplete tasks, prioritize by lowest progress, then earliest date
    const appsWithTasks = applications
      .map(app => {
        const nextTask = app.plan.tasks.find(t => !t.completed);
        return nextTask ? { app, nextTask } : null;
      })
      .filter(Boolean) as { app: Application; nextTask: any }[];

    if (appsWithTasks.length === 0) return null;

    // Sort by progress (ascending) then by applied date (ascending)
    appsWithTasks.sort((a, b) => {
      if (a.app.progress !== b.app.progress) {
        return a.app.progress - b.app.progress;
      }
      return new Date(a.app.appliedDate).getTime() - new Date(b.app.appliedDate).getTime();
    });

    return appsWithTasks[0];
  };

  const nextBestAction = getOverallNextBestAction();

  return (
    <div className="space-y-4">
      {nextBestAction && (
        <div className="bg-gradient-to-r from-linkedin-blue to-blue-600 rounded-lg p-6 text-white shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⚡</span>
                <h2 className="text-xl font-bold">Next Best Action</h2>
              </div>
              <p className="text-lg mb-1 font-medium">{nextBestAction.nextTask.title}</p>
              <p className="text-sm opacity-90 mb-3">
                for {jobs.find(j => j.id === nextBestAction.app.jobId)?.company} - {jobs.find(j => j.id === nextBestAction.app.jobId)?.title}
              </p>
              <Link
                to={`/copilot/${nextBestAction.app.id}`}
                className="inline-flex items-center px-6 py-3 bg-white text-linkedin-blue font-semibold rounded-full hover:bg-gray-100 transition-colors"
              >
                Take action now →
              </Link>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm opacity-90">Progress</span>
              <span className="text-3xl font-bold">{nextBestAction.app.progress}%</span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-semibold mb-2">My applications</h1>
          <p className="text-sm text-gray-600">
            Track your applications and follow your personalized action plans
          </p>
        </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Applied
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Stage
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Progress
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {applications.map(app => {
              const job = jobs.find(j => j.id === app.jobId);
              if (!job) return null;

              return (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {job.title}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{job.logo}</span>
                      <span className="text-sm text-gray-900">{job.company}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(app.appliedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <StageChip stage={app.stage} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div 
                          className="bg-linkedin-blue h-2 rounded-full transition-all"
                          style={{ width: `${app.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{app.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      to={`/copilot/${app.id}`}
                      className="inline-flex items-center px-4 py-2 border border-linkedin-blue text-sm font-medium rounded-full text-linkedin-blue hover:bg-blue-50 transition-colors"
                    >
                      View plan
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

        {applications.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500 mb-4">No applications yet</p>
            <Link
              to="/jobs"
              className="inline-flex items-center px-6 py-3 bg-linkedin-blue text-white rounded-full hover:bg-blue-700 transition-colors"
            >
              Browse jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

interface StageChipProps {
  stage: string;
}

function StageChip({ stage }: StageChipProps) {
  const colors: Record<string, string> = {
    'Applied': 'bg-gray-100 text-gray-800',
    'Outreach Sent': 'bg-blue-100 text-blue-800',
    'Recruiter Engaged': 'bg-purple-100 text-purple-800',
    'Interview Scheduled': 'bg-green-100 text-green-800',
    'Offer': 'bg-emerald-100 text-emerald-800'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors[stage] || colors['Applied']}`}>
      {stage}
    </span>
  );
}
