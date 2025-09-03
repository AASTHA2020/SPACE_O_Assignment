# Team Scheduler - Advanced Task Management System

A modern, pixel-perfect team scheduling application built with Next.js 14, TypeScript, and Tailwind CSS. Features real-time status management, intelligent scheduling, and comprehensive team analytics.

## 🌟 Key Features

### 📅 **Multi-View Interface**
- **Events View**: Event management with attendee tracking
- **Team View**: Main scheduling interface with time slot management
- **Team Tracking**: Performance analytics and productivity monitoring

### 🎯 **Smart Scheduling System**
- **Visual Time Grid**: 12-hour scheduling (6 AM - 6 PM)
- **Conflict Prevention**: Automatic double-booking prevention
- **Time Slot Picker**: Interactive modal for precise scheduling
- **Availability Indicators**: Visual cues for free vs occupied slots

### 📊 **Status Management**
- **4-Stage Workflow**: Pending → In Progress → Completed/Cancelled
- **Color-Coded System**: 🟡 Pending, 🔵 In Progress, 🟢 Completed, 🔴 Cancelled
- **Individual Updates**: Hover to change appointment status
- **Bulk Management**: Modal for managing multiple appointments

### 🔍 **Advanced Filtering**
- **Multi-Level Filters**: Status, team member, and time combinations
- **Real-Time Updates**: Instant filtering with smooth transitions
- **Flexible Views**: Day, Week, Month, Timeline, Calendar options

### 👥 **Team Management**
- **11 Team Members**: Color-coded indicators and individual tracking
- **Priority System**: High/Medium/Low priority assignments
- **Performance Analytics**: Individual productivity metrics
- **Smart Distribution**: Intelligent workload balancing

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0+ | npm/yarn/pnpm | Modern browser

### Installation
```bash
# Clone repository
git clone <repository-url>
cd team-scheduler

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Available Scripts
- `npm run dev` - Development server with hot reload
- `npm run build` - Production build
- `npm run start` - Production server
- `npm run lint` - Code quality check

## 🛠️ Tech Stack

**Core**: Next.js 14, React 18, TypeScript, Tailwind CSS
**Icons**: Lucide React | **Utils**: Date-fns | **Performance**: React.memo, useCallback

## 📁 Project Structure

```
team-scheduler/
├── app/                     # Next.js App Router
├── components/              # React Components
│   ├── TeamScheduler.tsx   # Main scheduler
│   ├── ScheduleGrid.tsx    # Schedule interface
│   ├── TimeSlotPicker.tsx  # Time selection modal
│   └── StatusManagementModal.tsx # Bulk operations
├── types/                   # TypeScript definitions
└── public/                  # Static assets
```

## 🎯 Usage Guide

### Basic Job Assignment
1. Navigate to **Team View** tab
2. Click **"Assign with Time"** on unassigned job
3. Select team member and available time slot
4. Confirm assignment

### Status Management
1. **Individual**: Hover over appointment → select new status
2. **Bulk**: Click "Manage Status" → select appointments → update

### Filtering & Views
- **Status Filter**: Show specific status types
- **Team Filter**: Focus on individual members
- **View Options**: Switch between Day/Week/Month views

## 🎨 Design System

### Colors
- **Primary**: `#2563eb` (Blue) - Actions and highlights
- **Success**: `#16a34a` (Green) - Completed status
- **Warning**: `#ca8a04` (Yellow) - Pending status
- **Error**: `#dc2626` (Red) - Cancelled status

### Status Colors
- 🟡 **Pending**: `bg-yellow-200` - New assignments
- 🔵 **In Progress**: `bg-blue-200` - Active work
- 🟢 **Completed**: `bg-green-200` - Finished tasks
- 🔴 **Cancelled**: `bg-red-200` - Cancelled work

## 📱 Responsive Design

- **Mobile** (320-767px): Stacked layout, touch-optimized
- **Tablet** (768-1023px): Hybrid layout, dual input support
- **Desktop** (1024px+): Full-featured interface, multi-panel

## 🔧 Key Components

- **TeamScheduler**: Main controller with state management
- **NavigationBar**: Multi-tab navigation with filtering
- **ScheduleGrid**: Interactive schedule with status updates
- **TimeSlotPicker**: Professional booking modal
- **StatusManagementModal**: Bulk operations interface

## 🎯 Feature Usage Guide

### 1. **Basic Job Assignment**
1. Navigate to **Team View** tab (default view)
2. View unassigned jobs in the right panel
3. Click **"Assign with Time"** on any job
4. Select team member from dropdown
5. Choose available time slot (green checkmark)
6. Click **"Assign Job"** to confirm
7. Job appears in schedule grid with selected team member

### 2. **Status Management Workflow**
1. **New Assignment**: Jobs start as "Pending" (yellow)
2. **Start Work**: Hover over appointment → select "In Progress" (blue)
3. **Complete Work**: Change status to "Completed" (green)
4. **Handle Cancellations**: Mark as "Cancelled" (red) if needed

### 3. **Bulk Status Updates**
1. Click **"Manage Status"** button above schedule
2. Select appointments using checkboxes
3. Choose new status from dropdown
4. Click **"Update Selected"** to apply changes
5. View updated appointments with new colors

### 4. **Advanced Filtering**
1. **Status Filter**: Show only pending, completed, or in-progress jobs
2. **Team Filter**: Focus on specific team member schedules
3. **Combined Filters**: Use multiple filters simultaneously
4. **Real-Time Updates**: Filters apply instantly

### 5. **Navigation Between Views**
- **Events**: Manage company events and meetings
- **Team View**: Main scheduling interface (primary feature)
- **Team Tracking**: View team performance and analytics

## � Performance & Security

### Optimizations
- Component memoization with React.memo
- Callback optimization with useCallback/useMemo
- Automatic code splitting and tree shaking
- TypeScript for type safety

### Security
- Input validation and XSS protection
- CSRF protection via Next.js
- Secure headers in production

## 🌟 Future Roadmap

### Phase 1 (Next 3 months)
- Database integration (PostgreSQL/MongoDB)
- User authentication system
- Real-time updates with WebSocket
- Email notifications

### Phase 2 (3-6 months)
- Mobile app (React Native)
- Advanced analytics dashboard
- Calendar integrations (Google, Outlook)
- API endpoints

### Phase 3 (6-12 months)
- Multi-tenant architecture
- Workflow automation
- Third-party integrations
- Machine learning optimization

## 🤝 Contributing

1. Fork repository and create feature branch
2. Follow TypeScript and coding standards
3. Test across devices and browsers
4. Submit PR with detailed description

### Standards
- **TypeScript**: Strict typing and proper interfaces
- **Components**: Functional components with hooks
- **Performance**: Use React.memo and optimization hooks
- **Accessibility**: ARIA labels and semantic HTML

## 📊 Project Stats

- **Components**: 9 main + utilities
- **TypeScript**: 100% coverage
- **Team Members**: 11 configurable
- **Time Slots**: 12 hourly (6 AM - 6 PM)
- **Status Types**: 4 workflow states
- **Bundle Size**: <500KB gzipped

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: GitHub Issues for bugs and features
- **Discussions**: Community Q&A
- **Documentation**: Comprehensive guides

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

