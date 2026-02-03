# Post-Apply Copilot

A LinkedIn Jobs-inspired web application that provides AI-powered post-application guidance for job seekers. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Job Feed**: Browse recommended job opportunities
- **My Applications**: Track all your applications in one place
- **AI Copilot**: Get personalized action plans for each application
  - Timeline-based task checklists (Day 0-2, Day 3-7, Week 2, etc.)
  - Smart "Next Best Action" suggestions
  - Dynamic action panels with outreach scripts, interview questions, and profile optimization tips
  - Progress tracking and stage progression
  - localStorage persistence
- **Accountability Dashboards**: Track weekly goals and application funnel metrics
- **Mentorship**: Connect with industry professionals for guidance
- **Interview Prep**: Practice with AI-powered mock interviews
- **Learning Resources**: Build relevant skills with curated courses and projects

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router 6** for client-side routing
- **Tailwind CSS** for styling
- **localStorage** for state persistence

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Layout.tsx          # Main layout wrapper
│   ├── TopNav.tsx          # Top navigation bar
│   └── LeftRail.tsx        # Left sidebar navigation
├── pages/
│   ├── JobsPage.tsx        # Job feed
│   ├── MyApplicationsPage.tsx  # Applications list
│   ├── CopilotPage.tsx     # Application copilot detail
│   ├── DashboardsPage.tsx  # Accountability dashboards
│   ├── MentorshipPage.tsx  # Mentorship connections
│   ├── InterviewPage.tsx   # Interview preparation
│   └── LearningPage.tsx    # Learning resources
├── mockData.ts             # Mock data for the app
├── storage.ts              # localStorage utilities
├── types.ts                # TypeScript type definitions
├── App.tsx                 # Main app component with routing
├── main.tsx                # App entry point
└── index.css               # Global styles
```

## Key Interactions

### Application Tracking
- Applications are tracked with stages: Applied → Outreach Sent → Recruiter Engaged → Interview Scheduled → Offer
- Progress automatically updates as you complete tasks
- All changes are saved to localStorage

### Smart Next Best Action
- The copilot identifies your next priority task
- Clicking the "Next Best Action" button scrolls to the relevant task and opens the action panel

### Action Panels
- **Outreach**: Get message templates and suggested contacts
- **Follow-up**: Access follow-up email scripts
- **Interview**: Practice role-specific questions
- **Signal Boost**: Optimize your LinkedIn profile
- **Research**: Company and role research guidance

### Accountability Features
- Weekly goal tracking (outreach, follow-ups, practice sessions)
- Application funnel visualization
- Stale application alerts (no activity in 7+ days)

## Design Philosophy

- **LinkedIn-inspired aesthetics**: Clean, professional, card-based layout
- **Accessible**: ARIA labels, keyboard navigation, focus states
- **Responsive**: Mobile-friendly with responsive grid layouts
- **Performance**: Fast page transitions, optimized re-renders

## Future Enhancements

- Real API integration
- Email/calendar sync
- Advanced analytics
- AI-powered message generation
- Video mock interviews

## License

MIT
