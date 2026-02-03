import { learningItems } from '../mockData';

export default function LearningPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold mb-2">Learning Resources</h1>
        <p className="text-sm text-gray-600">
          Build skills and knowledge relevant to your target roles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="text-4xl mb-3">🎓</div>
          <h2 className="text-lg font-bold mb-1">12 Courses</h2>
          <p className="text-sm opacity-90">Recommended for you</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="text-4xl mb-3">💼</div>
          <h2 className="text-lg font-bold mb-1">8 Projects</h2>
          <p className="text-sm opacity-90">Build your portfolio</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="text-4xl mb-3">📖</div>
          <h2 className="text-lg font-bold mb-1">24 Articles</h2>
          <p className="text-sm opacity-90">Industry insights</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recommended for your applications</h2>
          <select className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-linkedin-blue">
            <option>All types</option>
            <option>Courses</option>
            <option>Projects</option>
            <option>Articles</option>
          </select>
        </div>
        <div className="space-y-4">
          {learningItems.map(item => (
            <LearningItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Learning Paths</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PathCard
            title="Investment Banking Analyst"
            modules={6}
            duration="40 hours"
            icon="💼"
            topics={['Financial Modeling', 'Valuation', 'Deal Process', 'Excel Skills']}
          />
          <PathCard
            title="Private Equity Associate"
            modules={5}
            duration="35 hours"
            icon="💰"
            topics={['LBO Modeling', 'Due Diligence', 'Portfolio Management', 'Case Studies']}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Your Progress</h2>
        <div className="space-y-4">
          <ProgressItem
            title="Financial Modeling & Valuation"
            provider="Wall Street Prep"
            progress={65}
            remaining="4 hours remaining"
          />
          <ProgressItem
            title="Private Equity Case Study"
            provider="Breaking Into Wall Street"
            progress={30}
            remaining="6 hours remaining"
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Want personalized recommendations?</h2>
        <p className="mb-4 opacity-90">
          Complete your skills assessment to get learning resources tailored to your career goals
        </p>
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors">
          Take assessment
        </button>
      </div>
    </div>
  );
}

interface LearningItemCardProps {
  item: {
    id: string;
    title: string;
    type: 'course' | 'project' | 'article';
    provider: string;
    duration: string;
  };
}

function LearningItemCard({ item }: LearningItemCardProps) {
  const typeColors = {
    course: 'bg-green-100 text-green-800',
    project: 'bg-blue-100 text-blue-800',
    article: 'bg-purple-100 text-purple-800'
  };

  const typeIcons = {
    course: '🎓',
    project: '💼',
    article: '📖'
  };

  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue transition-colors">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-3xl flex-shrink-0">
          {typeIcons[item.type]}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${typeColors[item.type]} mb-2`}>
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </span>
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.provider}</p>
            </div>
            <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
              {item.duration}
            </span>
          </div>
          <button className="mt-2 px-4 py-2 bg-linkedin-blue text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors">
            Start learning
          </button>
        </div>
      </div>
    </div>
  );
}

interface PathCardProps {
  title: string;
  modules: number;
  duration: string;
  icon: string;
  topics: string[];
}

function PathCard({ title, modules, duration, icon, topics }: PathCardProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{icon}</span>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-gray-600">
            {modules} modules • {duration}
          </p>
        </div>
      </div>
      <div className="mb-3">
        <div className="flex flex-wrap gap-1">
          {topics.map((topic, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-2 py-1 rounded bg-gray-100 text-xs text-gray-700"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
      <button className="w-full py-2 px-4 bg-linkedin-blue text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors">
        Start path
      </button>
    </div>
  );
}

interface ProgressItemProps {
  title: string;
  provider: string;
  progress: number;
  remaining: string;
}

function ProgressItem({ title, provider, progress, remaining }: ProgressItemProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-medium text-sm mb-1">{title}</h3>
          <p className="text-xs text-gray-600">{provider}</p>
        </div>
        <span className="text-sm font-semibold text-linkedin-blue">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div
          className="bg-linkedin-blue h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-gray-500">{remaining}</p>
    </div>
  );
}
