import { mentors } from '../mockData';

export default function MentorshipPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold mb-2">Mentorship</h1>
        <p className="text-sm text-gray-600">
          Connect with experienced professionals for guidance on your applications and career
        </p>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-8 text-white">
        <h2 className="text-xl font-bold mb-2">How mentorship works</h2>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span>✓</span>
            <span>Request a 1-on-1 review of your application materials</span>
          </li>
          <li className="flex items-start gap-2">
            <span>✓</span>
            <span>Get insider tips on company culture and interview process</span>
          </li>
          <li className="flex items-start gap-2">
            <span>✓</span>
            <span>Practice mock interviews with industry professionals</span>
          </li>
        </ul>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Available Mentors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mentors.map(mentor => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Sessions</h2>
        <div className="space-y-3">
          <SessionCard
            mentorName="Amber Kwok"
            topic="Data analytics portfolio review"
            date="Jan 28, 2026"
            rating={5}
          />
          <SessionCard
            mentorName="Rodolph Lapointe"
            topic="Hardware engineering career path"
            date="Jan 22, 2026"
            rating={5}
          />
        </div>
      </div>
    </div>
  );
}

interface MentorCardProps {
  mentor: {
    id: string;
    name: string;
    role: string;
    company: string;
    availability: string;
    avatar: string;
  };
}

function MentorCard({ mentor }: MentorCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-linkedin-blue transition-colors">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
          {mentor.avatar}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{mentor.name}</h3>
          <p className="text-sm text-gray-700">{mentor.role}</p>
          <p className="text-sm text-gray-600">{mentor.company}</p>
        </div>
      </div>
      <div className="mb-3">
        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
          {mentor.availability}
        </span>
      </div>
      <button className="w-full py-2 px-4 bg-linkedin-blue text-white font-medium rounded-full hover:bg-blue-700 transition-colors">
        Request session
      </button>
    </div>
  );
}

interface SessionCardProps {
  mentorName: string;
  topic: string;
  date: string;
  rating: number;
}

function SessionCard({ mentorName, topic, date, rating }: SessionCardProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-medium text-sm">{topic}</h3>
          <p className="text-xs text-gray-600">with {mentorName}</p>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: rating }).map((_, i) => (
            <span key={i} className="text-yellow-400">⭐</span>
          ))}
        </div>
      </div>
      <p className="text-xs text-gray-500">{date}</p>
    </div>
  );
}
