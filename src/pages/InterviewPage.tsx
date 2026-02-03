import { interviewModules } from '../mockData';

export default function InterviewPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold mb-2">Interview Preparation</h1>
        <p className="text-sm text-gray-600">
          Practice with AI-powered mock interviews and role-specific questions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="text-4xl mb-3">🎤</div>
          <h2 className="text-xl font-bold mb-2">AI Mock Interview</h2>
          <p className="text-sm mb-4 opacity-90">
            Practice with our AI interviewer that adapts to your responses and provides real-time feedback
          </p>
          <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-colors">
            Start practice
          </button>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="text-4xl mb-3">📹</div>
          <h2 className="text-xl font-bold mb-2">Record & Review</h2>
          <p className="text-sm mb-4 opacity-90">
            Record your practice sessions and get feedback on body language, pace, and content
          </p>
          <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-colors">
            Start recording
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Interview Modules</h2>
        <div className="space-y-4">
          {interviewModules.map(module => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Common Questions by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <QuestionCategory
            title="Behavioral"
            icon="💭"
            questions={[
              'Tell me about yourself',
              'Why this company?',
              'Describe a challenging situation',
              'Where do you see yourself in 5 years?'
            ]}
          />
          <QuestionCategory
            title="Technical"
            icon="🔧"
            questions={[
              'Walk through a DCF model',
              'How do you value a company?',
              'Explain WACC',
              'What drives enterprise value?'
            ]}
          />
          <QuestionCategory
            title="Market Knowledge"
            icon="📈"
            questions={[
              'Recent deal you found interesting',
              'Current market trends',
              'Industry you\'re following',
              'Recent news about our company'
            ]}
          />
          <QuestionCategory
            title="Case Studies"
            icon="📊"
            questions={[
              'Should we acquire Company X?',
              'Value this business',
              'Market sizing exercise',
              'Investment recommendation'
            ]}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Your Practice History</h2>
        <div className="space-y-3">
          <PracticeSession
            title="Behavioral Interview Practice"
            date="Jan 30, 2026"
            duration="45 min"
            score={85}
          />
          <PracticeSession
            title="Technical Questions - Valuation"
            date="Jan 28, 2026"
            duration="30 min"
            score={78}
          />
          <PracticeSession
            title="Market Knowledge Discussion"
            date="Jan 25, 2026"
            duration="20 min"
            score={92}
          />
        </div>
      </div>
    </div>
  );
}

interface ModuleCardProps {
  module: {
    id: string;
    title: string;
    description: string;
    duration: string;
  };
}

function ModuleCard({ module }: ModuleCardProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold mb-1">{module.title}</h3>
          <p className="text-sm text-gray-600">{module.description}</p>
        </div>
        <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
          {module.duration}
        </span>
      </div>
      <button className="mt-3 px-4 py-2 bg-linkedin-blue text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors">
        Start module
      </button>
    </div>
  );
}

interface QuestionCategoryProps {
  title: string;
  icon: string;
  questions: string[];
}

function QuestionCategory({ title, icon, questions }: QuestionCategoryProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <ul className="space-y-2">
        {questions.map((question, idx) => (
          <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-linkedin-blue mt-0.5">•</span>
            <span>{question}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface PracticeSessionProps {
  title: string;
  date: string;
  duration: string;
  score: number;
}

function PracticeSession({ title, date, duration, score }: PracticeSessionProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
      <div>
        <h3 className="font-medium text-sm mb-1">{title}</h3>
        <p className="text-xs text-gray-600">
          {date} • {duration}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="text-sm font-semibold text-green-600">{score}%</div>
          <div className="text-xs text-gray-500">Score</div>
        </div>
        <button className="px-3 py-1 text-xs font-medium text-linkedin-blue border border-linkedin-blue rounded-full hover:bg-blue-50">
          Review
        </button>
      </div>
    </div>
  );
}
