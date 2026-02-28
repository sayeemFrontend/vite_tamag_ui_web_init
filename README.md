# MP Constituency Management System

A comprehensive web application for Member of Parliament (MP) constituency management with AI-powered features, complaint tracking, schedule management, and party coordination.

## 🎯 Features

### 1. Role-Based Access Control (RBAC)
- **MP (Admin)** - Full system access, analytics, approvals
- **Office Manager** - Operations, scheduling, staff oversight
- **Staff Member** - Complaint handling, tasks, event support
- **Party Coordinator** - Party member management, activities, performance tracking
- **Read-Only Auditor** - View reports and audit logs

### 2. Complaint Management System
- Citizen complaint submission (name optional)
- Categorization and priority assignment
- Status workflow: Submitted → Assigned → In Progress → Resolved → Closed
- Auto-assignment based on category
- SLA tracking with overdue alerts
- Complete audit trail and history
- AI-powered insights and summaries

### 3. Automated Complaint Workflow
- Rule-based routing (location, topic, urgency)
- Automatic escalation for SLA breaches
- AI summary generation for MP review
- Bulk actions for managers

### 4. Daily Routine Manager
- MP and staff calendar management
- Event coordination (meetings, rallies, public visits)
- Task allocation with deadlines
- Task dependencies and reminders

### 5. Real-Time Notification System
- In-app notifications
- WebSocket-based real-time updates
- Notifications for:
  - New complaint assignments
  - SLA breaches
  - Task deadline approaching
  - Event updates

### 6. Party Management
- Party member database
- Member profiles and roles
- Activity logs (events, campaigns, outreach)
- Performance tracking with KPIs
- Participation scoring
- Search, filter, and export capabilities

### 7. AI-Driven Features
- **Complaint Insights**
  - Auto-summarize long complaints
  - Sentiment detection
  - Urgency analysis
  - Category and priority suggestions
  
- **Operational Analytics**
  - Weekly/monthly insights for MP
  - Top complaint issues analysis
  - Staff workload distribution
  - Resolution efficiency metrics
  
- **Natural Language Queries**
  - Ask questions in plain English
  - Example: "Show unresolved complaints from last week by area"
  
- **Smart Recommendations**
  - Staff allocation improvements
  - Complaint spike predictions
  - Area-wise analysis and suggestions

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 19 + TypeScript
- **UI Framework**: Tamagui (Universal UI)
- **Routing**: React Router DOM v7
- **Build Tool**: Vite 7
- **State Management**: React Context API
- **Real-time**: WebSocket Service
- **API Layer**: Service-based architecture

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   ├── TopBar.tsx
│   ├── NotificationCenter.tsx
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── pages/             # Page components
│   ├── complaints/    # Complaint management
│   ├── schedule/      # Calendar & events
│   ├── party/         # Party management
│   ├── analytics/     # AI analytics
│   └── ...
├── services/          # Business logic & API
│   ├── api.service.ts
│   ├── mock-data.service.ts
│   └── websocket.service.ts
├── types/             # TypeScript definitions
│   ├── auth.types.ts
│   ├── complaint.types.ts
│   ├── schedule.types.ts
│   ├── party.types.ts
│   └── notification.types.ts
└── routes/            # Route configuration
    └── index.tsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd organization
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

## 👥 Demo Accounts

Use these credentials to test different roles:

- **MP**: `mp@test.com` - Full system access
- **Office Manager**: `manager@test.com` - Operations & scheduling
- **Staff Member**: `staff@test.com` - Complaint handling
- **Party Coordinator**: `coordinator@test.com` - Party management
- **Auditor**: `auditor@test.com` - Read-only access

Password: Any password (demo mode)

## 📱 Key Pages

### Dashboard
- Role-specific overview
- Complaint statistics
- Quick actions
- Recent activity feed

### Complaints
- List view with search & filters
- Detailed complaint view with AI insights
- Create/edit complaints
- Assignment and status management
- Audit trail

### Schedule & Calendar
- Event management
- Task tracking
- Calendar view
- Deadline reminders

### Party Members
- Member directory
- Performance metrics
- Activity tracking
- Search and filter

### AI Analytics
- Natural language queries
- Weekly insights
- Smart recommendations
- Predictive analytics

## 🔧 Configuration

### Environment Variables
Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws
```

### API Integration
The app uses a service layer (`api.service.ts`) for all API calls. Replace mock data with actual API endpoints:

```typescript
// src/services/api.service.ts
async getComplaints(filters?: ComplaintFilters): Promise<Complaint[]> {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    body: JSON.stringify(filters),
  });
  return response.json();
}
```

## 🎨 UI Components

Built with Tamagui for universal styling:
- Responsive design
- Theme support (light/dark)
- Accessible components
- Consistent design system

## 🔐 Security

- Role-based access control on all routes
- Protected API endpoints
- Audit logging for all actions
- Secure authentication flow

## 📊 Data Models

### Complaint
- Status workflow tracking
- SLA management
- AI insights integration
- Complete audit trail

### Schedule Event
- Multiple event types
- Attendee management
- Status tracking

### Party Member
- Profile information
- Activity history
- Performance metrics

## 🤖 AI Features

### Integration Points
- Complaint summarization
- Sentiment analysis
- Category prediction
- Workload optimization
- Predictive analytics

### Natural Language Processing
- Query understanding
- Context-aware responses
- Historical data analysis

## 📈 Analytics & Reporting

- Real-time statistics
- Trend analysis
- Performance metrics
- Custom report generation
- Export capabilities

## 🔄 Real-Time Updates

WebSocket integration for:
- Live notifications
- Status updates
- Collaborative features
- Event broadcasting

## 🧪 Testing

```bash
# Run tests
npm test

# Run linting
npm run lint
```

## 📝 License

[Your License Here]

## 👨‍💻 Development

### Code Style
- TypeScript strict mode
- ESLint configuration
- Consistent formatting
- Component-based architecture

### Best Practices
- Type safety throughout
- Service layer abstraction
- Reusable components
- Clean code principles

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

For issues and questions, please create an issue in the repository.

---

Built with ❤️ for efficient constituency management
