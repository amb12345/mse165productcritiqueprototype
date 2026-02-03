import { User, Job, Application, Mentor, InterviewModule, LearningItem, Task, Event } from './types';

export const currentUser: User = {
  id: 'user1',
  name: 'Amber',
  headline: 'MS&E + Data Science @ Stanford University',
  education: 'Stanford University',
  company: '',
  avatar: '👤'
};

export const jobs: Job[] = [
  {
    id: 'job1',
    title: 'Product Manager Intern: Summer 2026',
    company: 'Connectify',
    location: 'San Francisco, CA (Hybrid)',
    promoted: true,
    postedDate: '1 week ago',
    alumni: 11,
    logo: '🔗'
  },
  {
    id: 'job2',
    title: 'Hardware Engineering Intern',
    company: 'Pear',
    location: 'Cupertino, CA (On-site)',
    salary: '$110K/yr',
    promoted: false,
    postedDate: '1 month ago',
    connections: 1,
    logo: '🍐'
  },
  {
    id: 'job3',
    title: 'Data Analyst - Health Insights Team',
    company: 'VitalSphere',
    location: 'New York, NY (Hybrid)',
    salary: '$110K/yr',
    promoted: true,
    postedDate: '2 weeks ago',
    alumni: 16,
    logo: '💚'
  },
  {
    id: 'job4',
    title: 'Operations & Analytics Associate',
    company: 'Habitat Hub',
    location: 'United States (Remote)',
    salary: '$110K/yr - $130K/yr',
    promoted: true,
    postedDate: '3 days ago',
    connections: 1,
    logo: '🏡'
  },
  {
    id: 'job5',
    title: 'AI Product Manager',
    company: 'IntellectAI',
    location: 'United States (Remote)',
    promoted: false,
    postedDate: '5 days ago',
    alumni: 15,
    logo: '🤖'
  }
];

const createDefaultTasks = (): Task[] => [
  {
    id: 'task1',
    title: 'Connect with a mentor',
    description: 'Request a session with a mentor from the target company to get insider insights and application advice.',
    bucket: 'Day 0-2',
    completed: false,
    actionType: 'outreach'
  },
  {
    id: 'task2',
    title: 'Research the company and role',
    description: 'Review the company website, recent news, and the job description to understand key priorities.',
    bucket: 'Day 0-2',
    completed: false,
    actionType: 'research'
  },
  {
    id: 'task3',
    title: 'Find and connect with employees',
    description: 'Identify 2-3 employees in similar roles or recruiters at the company.',
    bucket: 'Day 0-2',
    completed: false,
    actionType: 'outreach'
  },
  {
    id: 'task4',
    title: 'Send personalized outreach messages',
    description: 'Reach out to your identified contacts with tailored messages.',
    bucket: 'Day 3-7',
    completed: false,
    actionType: 'outreach'
  },
  {
    id: 'task5',
    title: 'Follow up on application',
    description: 'Send a follow-up email to the recruiter or hiring manager.',
    bucket: 'Day 3-7',
    completed: false,
    actionType: 'followup'
  },
  {
    id: 'task6',
    title: 'Optimize your LinkedIn profile',
    description: 'Update your headline, featured section, and skills to align with the role.',
    bucket: 'Day 0-2',
    completed: false,
    actionType: 'signal'
  },
  {
    id: 'task7',
    title: 'Prepare for behavioral interviews',
    description: 'Practice common behavioral questions using the STAR method.',
    bucket: 'Week 2',
    completed: false,
    actionType: 'interview'
  },
  {
    id: 'task8',
    title: 'Prepare technical interview questions',
    description: 'Review role-specific technical concepts and practice questions.',
    bucket: 'Week 2',
    completed: false,
    actionType: 'interview'
  }
];

export const applications: Application[] = [
  {
    id: 'app1',
    jobId: 'job2',
    appliedDate: '2026-01-15',
    stage: 'Applied',
    events: [],
    plan: {
      tasks: createDefaultTasks()
    },
    progress: 0
  },
  {
    id: 'app2',
    jobId: 'job3',
    appliedDate: '2026-01-20',
    stage: 'Outreach Sent',
    events: [
      {
        id: 'evt1',
        type: 'profile_view',
        message: 'A recruiter from VitalSphere viewed your profile',
        date: '2026-01-25'
      }
    ],
    plan: {
      tasks: createDefaultTasks().map((task, idx) => 
        idx < 2 ? { ...task, completed: true } : task
      )
    },
    progress: 25
  },
  {
    id: 'app3',
    jobId: 'job4',
    appliedDate: '2026-01-10',
    stage: 'Recruiter Engaged',
    events: [
      {
        id: 'evt2',
        type: 'message',
        message: 'You received a message from the hiring manager',
        date: '2026-01-18'
      },
      {
        id: 'evt3',
        type: 'profile_view',
        message: 'A recruiter from Habitat Hub viewed your profile',
        date: '2026-01-12'
      }
    ],
    plan: {
      tasks: createDefaultTasks().map((task, idx) => 
        idx < 4 ? { ...task, completed: true } : task
      )
    },
    progress: 50
  }
];

export const mentors: Mentor[] = [
  {
    id: 'mentor1',
    name: 'Rodolph Lapointe',
    role: 'VP of Hardware Engineering',
    company: 'Pear',
    availability: 'Available this week',
    avatar: '👨‍💼'
  },
  {
    id: 'mentor2',
    name: 'Professor Johnson',
    role: 'Chief Product Officer',
    company: 'Connectify',
    availability: 'Available next week',
    avatar: '👨‍🏫'
  },
  {
    id: 'mentor3',
    name: 'Amber Kwok',
    role: 'Senior Director of Data Science',
    company: 'VitalSphere',
    availability: 'Available this week',
    avatar: '👩‍💼'
  }
];

export const interviewModules: InterviewModule[] = [
  {
    id: 'int1',
    title: 'Investment Banking Technical Prep',
    description: 'Practice valuation, financial modeling, and deal structuring questions',
    duration: '2 hours'
  },
  {
    id: 'int2',
    title: 'Behavioral Interview Mastery',
    description: 'Master the STAR method with role-specific scenarios',
    duration: '1 hour'
  },
  {
    id: 'int3',
    title: 'Market Knowledge & Case Studies',
    description: 'Current market trends and case interview practice',
    duration: '1.5 hours'
  }
];

export const learningItems: LearningItem[] = [
  {
    id: 'learn1',
    title: 'Financial Modeling & Valuation',
    type: 'course',
    provider: 'Wall Street Prep',
    duration: '12 hours'
  },
  {
    id: 'learn2',
    title: 'Private Equity Case Study',
    type: 'project',
    provider: 'Breaking Into Wall Street',
    duration: '8 hours'
  },
  {
    id: 'learn3',
    title: 'LBO Modeling Best Practices',
    type: 'article',
    provider: 'Mergers & Inquisitions',
    duration: '30 min'
  }
];
