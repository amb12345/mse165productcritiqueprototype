export interface User {
  id: string;
  name: string;
  headline: string;
  education: string;
  company: string;
  avatar: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  promoted: boolean;
  postedDate: string;
  alumni?: number;
  connections?: number;
  logo: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  bucket: 'Day 0-2' | 'Day 3-7' | 'Week 2' | 'Week 3+';
  completed: boolean;
  actionType: 'outreach' | 'followup' | 'interview' | 'signal' | 'research';
}

export interface Event {
  id: string;
  type: 'profile_view' | 'message' | 'interview_scheduled' | 'response';
  message: string;
  date: string;
}

export interface Application {
  id: string;
  jobId: string;
  appliedDate: string;
  stage: 'Applied' | 'Outreach Sent' | 'Recruiter Engaged' | 'Interview Scheduled' | 'Offer';
  events: Event[];
  plan: {
    tasks: Task[];
  };
  progress: number;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  availability: string;
  avatar: string;
}

export interface InterviewModule {
  id: string;
  title: string;
  description: string;
  duration: string;
}

export interface LearningItem {
  id: string;
  title: string;
  type: 'course' | 'project' | 'article';
  provider: string;
  duration: string;
}

export interface ActionPanelContent {
  type: 'outreach' | 'followup' | 'interview' | 'signal' | 'research';
  scripts?: string[];
  contacts?: { name: string; role: string; company: string }[];
  questions?: string[];
  suggestions?: string[];
}
