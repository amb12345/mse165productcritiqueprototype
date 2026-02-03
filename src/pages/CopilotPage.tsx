import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Application, Task, ActionPanelContent } from '../types';
import { jobs } from '../mockData';

interface CopilotPageProps {
  applications: Application[];
  updateApplication: (app: Application) => void;
}

export default function CopilotPage({ applications, updateApplication }: CopilotPageProps) {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const taskRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const application = applications.find(app => app.id === applicationId);

  useEffect(() => {
    if (!application) {
      navigate('/my-applications');
    }
  }, [application, navigate]);

  if (!application) return null;

  const job = jobs.find(j => j.id === application.jobId);
  if (!job) return null;

  const handleTaskToggle = (taskId: string) => {
    const updatedTasks = application.plan.tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );

    const completedCount = updatedTasks.filter(t => t.completed).length;
    const progress = Math.round((completedCount / updatedTasks.length) * 100);

    let newStage = application.stage;
    if (completedCount >= 2 && application.stage === 'Applied') {
      newStage = 'Outreach Sent';
    } else if (completedCount >= 4 && application.stage === 'Outreach Sent') {
      newStage = 'Recruiter Engaged';
    } else if (completedCount >= 6 && application.stage === 'Recruiter Engaged') {
      newStage = 'Interview Scheduled';
    }

    updateApplication({
      ...application,
      plan: { tasks: updatedTasks },
      progress,
      stage: newStage
    });
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const getNextBestAction = () => {
    const incompleteTasks = application.plan.tasks.filter(t => !t.completed);
    return incompleteTasks[0] || null;
  };

  const nextAction = getNextBestAction();

  const scrollToTask = (taskId: string) => {
    const taskElement = taskRefs.current[taskId];
    if (taskElement) {
      taskElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const task = application.plan.tasks.find(t => t.id === taskId);
      if (task) {
        setSelectedTask(task);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-3xl flex-shrink-0">
            {job.logo}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold mb-1">{job.title}</h1>
            <p className="text-gray-700 mb-2">{job.company}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>Applied: {new Date(application.appliedDate).toLocaleDateString()}</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {application.stage}
              </span>
              <span className="text-linkedin-blue font-medium">{application.progress}% complete</span>
            </div>
          </div>
        </div>

        {application.events.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-sm mb-2">📬 Recent activity</h3>
            <ul className="space-y-1">
              {application.events.map(event => (
                <li key={event.id} className="text-sm text-gray-700">
                  • {event.message} ({new Date(event.date).toLocaleDateString()})
                </li>
              ))}
            </ul>
          </div>
        )}

        {nextAction && (
          <button
            onClick={() => scrollToTask(nextAction.id)}
            className="w-full py-4 px-6 bg-linkedin-blue text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors mb-6 text-lg"
          >
            ⚡ Next Best Action: {nextAction.title}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Your Action Plan</h2>
            
            {['Day 0-2', 'Day 3-7', 'Week 2', 'Week 3+'].map(bucket => {
              const bucketTasks = application.plan.tasks.filter(t => t.bucket === bucket);
              if (bucketTasks.length === 0) return null;

              return (
                <div key={bucket} className="mb-6 last:mb-0">
                  <h3 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-linkedin-blue rounded-full"></span>
                    {bucket}
                  </h3>
                  <div className="space-y-2 ml-4">
                    {bucketTasks.map(task => (
                      <div
                        key={task.id}
                        ref={el => taskRefs.current[task.id] = el}
                        className={`p-4 border rounded-lg transition-all ${
                          selectedTask?.id === task.id
                            ? 'border-linkedin-blue bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => handleTaskToggle(task.id)}
                            className="mt-1 w-5 h-5 text-linkedin-blue border-gray-300 rounded focus:ring-linkedin-blue cursor-pointer"
                            aria-label={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
                          />
                          <div className="flex-1">
                            <h4 className={`font-medium mb-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                              {task.title}
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                            {!task.completed && (
                              <button
                                onClick={() => handleTaskClick(task)}
                                className="text-sm text-linkedin-blue hover:underline font-medium"
                              >
                                Do it now →
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold mb-4">Get help</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Link
                to="/mentorship"
                className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue hover:bg-blue-50 transition-colors text-center"
              >
                <div className="text-3xl mb-2">🎓</div>
                <div className="font-medium text-sm">Mentorship</div>
                <div className="text-xs text-gray-600 mt-1">Get expert guidance</div>
              </Link>
              <Link
                to="/interview"
                className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue hover:bg-blue-50 transition-colors text-center"
              >
                <div className="text-3xl mb-2">🎤</div>
                <div className="font-medium text-sm">Interview Prep</div>
                <div className="text-xs text-gray-600 mt-1">Practice questions</div>
              </Link>
              <Link
                to="/learning"
                className="p-4 border border-gray-200 rounded-lg hover:border-linkedin-blue hover:bg-blue-50 transition-colors text-center"
              >
                <div className="text-3xl mb-2">📚</div>
                <div className="font-medium text-sm">Learning</div>
                <div className="text-xs text-gray-600 mt-1">Build your skills</div>
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-20">
            <ActionPanel task={selectedTask} job={job} />
          </div>
        </div>
      </div>
    </div>
  );
}

interface ActionPanelProps {
  task: Task | null;
  job: { title: string; company: string };
}

function ActionPanel({ task, job }: ActionPanelProps) {
  if (!task) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-3">👈</div>
        <p className="text-gray-600 text-sm">
          Select a task to see suggested actions and resources
        </p>
      </div>
    );
  }

  const getActionContent = (task: Task): ActionPanelContent => {
    switch (task.actionType) {
      case 'outreach':
        // Check if this is a mentorship task
        if (task.title.toLowerCase().includes('mentor')) {
          return {
            type: 'outreach',
            scripts: [
              `Hi [Name], I recently applied for the ${job.title} role at ${job.company} and would greatly value your mentorship. Would you have 20 minutes to share insights about the role and application process?`,
              `Hi [Name], I'm pursuing opportunities at ${job.company} and noticed your extensive experience there. I'd be honored to learn from your perspective and get advice on strengthening my application.`,
              `Hi [Name], I'm a current applicant for ${job.title} at ${job.company}. I'd love to connect and hear about your journey with the company and any tips you might have for someone in my position.`
            ],
            contacts: [
              { name: 'Rodolph Lapointe', role: 'VP of Hardware Engineering', company: 'Pear' },
              { name: 'Professor Johnson', role: 'Chief Product Officer', company: 'Connectify' },
              { name: 'Amber Kwok', role: 'Senior Director of Data Science', company: 'VitalSphere' }
            ]
          };
        }
        return {
          type: 'outreach',
          scripts: [
            `Hi [Name], I noticed you work as a ${job.title.split(' ')[0]} at ${job.company}. I recently applied for a similar role and would love to learn about your experience. Would you have 15 minutes for a quick call?`,
            `Hi [Name], I'm excited about the ${job.title} role at ${job.company}. I'd love to hear your perspective on the team culture and day-to-day work. Could we connect briefly?`,
            `Hi [Name], I saw we both have a background in [shared interest]. I'm exploring opportunities at ${job.company} and would appreciate any insights you could share about working there.`
          ],
          contacts: [
            { name: 'Sarah Mitchell', role: 'Senior Analyst', company: job.company },
            { name: 'David Park', role: 'Recruiter', company: job.company },
            { name: 'Emily Chen', role: 'Team Lead', company: job.company }
          ]
        };
      case 'followup':
        return {
          type: 'followup',
          scripts: [
            `Hi [Recruiter Name], I wanted to follow up on my application for the ${job.title} position. I'm very excited about the opportunity and would love to discuss how my background aligns with the role.`,
            `Hi [Hiring Manager], I recently applied for the ${job.title} role and wanted to reiterate my strong interest. I believe my experience in [relevant skill] would be valuable to your team.`
          ]
        };
      case 'interview':
        return {
          type: 'interview',
          questions: [
            'Walk me through a financial model you built. What was your approach?',
            'How do you evaluate a company for investment?',
            'Tell me about a time you worked under pressure with a tight deadline.',
            'Why investment banking/private equity?',
            'Where do you see the markets going in the next 6 months?'
          ]
        };
      case 'signal':
        return {
          type: 'signal',
          suggestions: [
            'Add "Financial Modeling" and "Valuation" to your top skills',
            'Feature your most relevant project in the Featured section',
            'Update your headline to include "Finance" keywords',
            'Add a custom LinkedIn background banner',
            'Request recommendations from recent managers or professors'
          ]
        };
      default:
        return {
          type: 'research',
          suggestions: [
            'Review recent company news and press releases',
            'Research the company\'s recent deals or product launches',
            'Understand key competitors and market position',
            'Read employee reviews on Glassdoor',
            'Check recent LinkedIn posts from company leaders'
          ]
        };
    }
  };

  const content = getActionContent(task);

  return (
    <div>
      <h3 className="font-semibold text-lg mb-4">{task.title}</h3>
      
      {content.scripts && content.scripts.length > 0 && (
        <div className="space-y-3 mb-4">
          <p className="text-sm font-medium text-gray-700">Suggested messages:</p>
          {content.scripts.map((script, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 mb-2">{script}</p>
              <button className="text-xs text-linkedin-blue hover:underline font-medium">
                📋 Copy message
              </button>
            </div>
          ))}
        </div>
      )}

      {content.contacts && content.contacts.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Suggested contacts:</p>
          <div className="space-y-2">
            {content.contacts.map((contact, idx) => (
              <div key={idx} className="p-3 border border-gray-200 rounded-lg flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm">{contact.name}</div>
                  <div className="text-xs text-gray-600">{contact.role}</div>
                </div>
                <button className="px-3 py-1 text-xs font-medium text-linkedin-blue border border-linkedin-blue rounded-full hover:bg-blue-50">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {content.questions && content.questions.length > 0 && (
        <div className="space-y-2 mb-4">
          <p className="text-sm font-medium text-gray-700">Practice these questions:</p>
          {content.questions.map((question, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 mb-2">{question}</p>
              <Link 
                to="/interview"
                className="text-xs text-linkedin-blue hover:underline font-medium"
              >
                Practice this question →
              </Link>
            </div>
          ))}
        </div>
      )}

      {content.suggestions && content.suggestions.length > 0 && (
        <div className="space-y-2 mb-4">
          <p className="text-sm font-medium text-gray-700">Recommended actions:</p>
          <ul className="space-y-2">
            {content.suggestions.map((suggestion, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-linkedin-blue mt-0.5">✓</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-4 border-t border-gray-200">
        <Link
          to="/mentorship"
          className="text-sm text-linkedin-blue hover:underline font-medium flex items-center gap-1"
        >
          <span>📨</span>
          <span>Send to mentor for review</span>
        </Link>
      </div>
    </div>
  );
}
