# OS Atlas

**Open Source Atlas** — A comprehensive platform for exploring, tracking, and participating in open-source mentorship programs including Google Summer of Code (GSoC), LFX Mentorship, Summer of Bitcoin (SoB), European Summer of Code (ESoC), and more.

## Overview

OS Atlas is designed to simplify the experience of contributing to open-source software by providing a centralized platform where developers can discover organizations, track application deadlines, compare programs, analyze trends, and manage their open-source journey. The platform aggregates data from major mentorship programs and provides personalized recommendations based on user activity and preferences.

<img width="1470" height="956" alt="Screenshot 2025-12-08 at 3 05 10 PM" src="https://github.com/user-attachments/assets/e68dc859-082c-487f-80a9-754416028acf" />
<img width="1470" height="956" alt="Screenshot 2025-12-08 at 3 05 18 PM" src="https://github.com/user-attachments/assets/629659af-8256-498a-92a2-c4efc1126409" />
<img width="1470" height="956" alt="Screenshot 2025-12-08 at 3 05 25 PM" src="https://github.com/user-attachments/assets/ad607c89-a2a7-47d2-87af-093649931504" />
<img width="1470" height="956" alt="Screenshot 2025-12-08 at 3 05 33 PM" src="https://github.com/user-attachments/assets/933c10ff-9d23-4ebe-90fc-2151929f327a" />
<img width="1470" height="956" alt="Screenshot 2025-12-08 at 3 05 43 PM" src="https://github.com/user-attachments/assets/b2552b15-00bc-4c64-b381-a19bda106467" />


## Features

### Organization Discovery
- Browse and search through hundreds of organizations across multiple programs
- Advanced filtering by year, category, technology stack, and topics
- Detailed organization profiles with project descriptions, technologies, and participation history
- Compare organizations side-by-side
- Save organizations to a personal wishlist

### Program Management
- Compare eligibility requirements, stipends, and focus areas across different programs
- View comprehensive program timelines with application periods, proposal deadlines, and coding phases
- Track active programs and upcoming deadlines
- Filter timeline views by specific programs

### Analytics & Statistics
- Interactive dashboards with data visualizations
- Overall trend analysis of open-source program availability
- Program breakdown by year and composition
- Technology composition analysis with pie charts and treemaps
- Popular technologies ranking
- Historical data from 2016 to present

### Personal Dashboard
- Track personal progress and activity
- View saved organizations and wishlist items
- Manage email alerts for organization updates
- Access quick links to key platform features
- Monitor GitHub activity and contributions

### GitHub Integration
- Connect GitHub account for personalized recommendations
- View pull requests, issues, and contributions
- Track assigned issues and opened issues
- Analyze contribution patterns across programs
- Program-specific analytics based on GitHub activity

### Additional Features
- Showcase projects from the community
- Mentor application and portal system
- Email alert system for organization updates
- Community suggestions and feedback
- Responsive design with dark mode support
- Activity tracking and user analytics



## Technology Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: React Context API
- **Authentication**: Supabase Auth
- **Animations**: Framer Motion, GSAP

### Backend
- **Runtime**: Node.js , Express.js
- **Framework**: Express.js 5
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: Passport.js (GitHub, Google OAuth), JWT
- **Session Management**: Express Session
- **API Client**: Axios
- **Email Service**: Nodemailer
- **File Upload**: Multer

### Infrastructure
- **Deployment**: Vercel (Frontend), Render (Backend)
- **Database**: MongoDB Atlas
- **Authentication Provider**: Supabase
- **Version Control**: Git

## Project Structure

```
OS-Atlas-main/
├── backend/                 # Express.js backend server
│   ├── config/             # Configuration files (DB, JWT, Passport, Supabase)
│   ├── data/               # Static data files (GSoC JSON data)
│   ├── middleware/         # Express middleware (auth, admin, rate limiting)
│   ├── models/             # Mongoose data models
│   ├── routes/             # API route handlers
│   ├── scripts/            # Data import and utility scripts
│   ├── sql/                # SQL backup files
│   ├── uploads/            # File upload directory
│   ├── utils/              # Utility functions
│   └── server.ts           # Main server entry point
│
├── frontend/               # Next.js frontend application
│   ├── app/                # Next.js app router pages
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── organizations/ # Organization browsing
│   │   ├── programs/      # Program comparison
│   │   ├── timeline/      # Program timeline
│   │   └── ...
│   ├── components/         # React components
│   │   ├── dashboard/     # Dashboard-specific components
│   │   ├── statistics/    # Statistics and charts
│   │   ├── timeline/      # Timeline components
│   │   └── ui/            # Reusable UI components
│   ├── contexts/           # React contexts
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility libraries and API clients
│   └── public/             # Static assets
│
└── scripts/                # Deployment and utility scripts
```

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn package manager
- MongoDB database (local or MongoDB Atlas)
- GitHub OAuth App credentials (optional, for GitHub integration)
- Google OAuth credentials (optional, for Google authentication)
- Supabase project (for authentication)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-org/OS-Atlas.git
cd OS-Atlas
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

### Environment Configuration

1. Create a `.env` file in the `backend` directory:
```env
# Server Configuration
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret_key

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_TOKEN=your_github_personal_access_token
GITHUB_TOKEN_ENC_KEY=your_encryption_key_for_tokens

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
EMAIL_FROM=noreply@osatlas.tech

# Session
SESSION_SECRET=your_session_secret
```

2. Create a `.env.local` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```
The backend server will run on `http://localhost:4000`

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```
The frontend application will run on `http://localhost:3000`

3. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

### Backend Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run import:gsoc` - Import GSoC organization data
- `npm run import:lfx` - Import LFX mentorship data
- `npm run seed:timeline` - Seed program timeline data

### Frontend Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/github` - GitHub OAuth initiation
- `GET /api/auth/github/callback` - GitHub OAuth callback
- `GET /api/auth/google` - Google OAuth initiation
- `GET /api/auth/google/callback` - Google OAuth callback

### Organization Endpoints
- `GET /api/organizations` - Get organizations with filtering
- `GET /api/organizations/:slug` - Get organization details
- `GET /api/organizations/search` - Search organizations

### Analytics Endpoints
- `GET /api/analytics/prs` - Get user's pull requests
- `GET /api/analytics/issues/opened` - Get opened issues
- `GET /api/analytics/issues/assigned` - Get assigned issues
- `GET /api/analytics/program/:program` - Get program-specific analytics
- `GET /api/analytics/program/all` - Get analytics for all programs

### Statistics Endpoints
- `GET /api/statistics` - Get overall statistics
- `GET /api/statistics/trends` - Get trend data
- `GET /api/statistics/technologies` - Get technology composition

### Timeline Endpoints
- `GET /api/timeline` - Get program timelines
- `GET /api/timeline/:program` - Get specific program timeline

### User Endpoints
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/wishlist` - Get user wishlist
- `POST /api/user/wishlist` - Add to wishlist
- `DELETE /api/user/wishlist/:orgId` - Remove from wishlist

## Database Schema

### Key Models
- **User**: User accounts, authentication, preferences
- **Organization**: Organization data across programs
- **Wishlist**: User-saved organizations
- **EmailAlert**: Email notification preferences
- **ShowcaseProject**: Community showcase projects
- **MentorApplication**: Mentor application submissions
- **Activity**: User activity tracking
- **ProgramTimeline**: Program timeline and deadline data

## Contributing

We welcome contributions to OS Atlas. Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and formatting
- Write clear commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

## Security

For security concerns, please review our [Security Policy](SECURITY-LOGGING.md) or contact the maintainers directly.

## License

This project is licensed under the ISC License.

## Support

For support, feature requests, or bug reports, please open an issue on the GitHub repository.

## Acknowledgments

- Google Summer of Code
- Linux Foundation (LFX Mentorship)
- Summer of Bitcoin
- European Summer of Code
- All contributing organizations and developers

---

Built with dedication to the open-source community.

