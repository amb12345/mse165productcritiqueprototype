import { jobs } from '../mockData';

export default function JobsPage() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">Top job picks for you</h1>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Based on your profile, preferences, and activity like applies, searches, and saves
        </p>

        <div className="space-y-3">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <button className="w-full mt-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded transition-colors flex items-center justify-center gap-2">
          <span>Show all</span>
          <span>→</span>
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-4">Explore with job collections</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <CollectionCard icon="🦄" label="Unicorns" />
          <CollectionCard icon="📋" label="Easy Apply" />
          <CollectionCard icon="🏛️" label="Government" />
          <CollectionCard icon="📁" label="More" />
        </div>
      </div>
    </div>
  );
}

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    salary?: string;
    promoted: boolean;
    alumni?: number;
    connections?: number;
    logo: string;
  };
}

function JobCard({ job }: JobCardProps) {
  return (
    <article className="border-t border-gray-200 pt-3 first:border-t-0 first:pt-0">
      <div className="flex gap-3">
        <div className="w-14 h-14 bg-gray-200 rounded flex items-center justify-center text-2xl flex-shrink-0">
          {job.logo}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-linkedin-blue font-semibold hover:underline cursor-pointer mb-1">
            {job.title}
          </h3>
          <p className="text-sm text-gray-900 mb-0.5">{job.company}</p>
          <p className="text-sm text-gray-600 mb-0.5">
            {job.location}
            {job.salary && ` • ${job.salary}`}
          </p>
          {(job.alumni || job.connections) && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-gray-600">
                {job.alumni && `${job.alumni} Stanford alumni work here`}
                {job.connections && `${job.connections} connection works here`}
              </span>
            </div>
          )}
          {job.promoted && (
            <p className="text-xs text-gray-500 mt-1">Promoted</p>
          )}
        </div>
        <button 
          className="text-gray-400 hover:text-gray-600 self-start"
          aria-label="Dismiss job"
        >
          ✕
        </button>
      </div>
    </article>
  );
}

interface CollectionCardProps {
  icon: string;
  label: string;
}

function CollectionCard({ icon, label }: CollectionCardProps) {
  return (
    <button className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
      <span className="text-3xl">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
