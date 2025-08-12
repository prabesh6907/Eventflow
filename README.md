# 🎯 Eventflow - Comprehensive Event Management Platform

A modern, feature-rich event management platform built with Next.js 15, React 19, and TypeScript. Eventflow streamlines the entire event lifecycle from registration to certificate distribution with role-based access control and real-time analytics.

![Eventflow Banner](https://img.shields.io/badge/Next.js-15.2.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎪 Core Event Management
- **Smart Registration System** - Intelligent forms with custom fields and automated workflows
- **QR Code Check-in** - Contactless attendance tracking with real-time scanning
- **Automated Certificates** - Generate and distribute certificates automatically to attendees
- **Real-time Analytics** - Live attendance monitoring and comprehensive event insights

### 👥 Multi-Role Support
- **Admin Portal** - System-wide organization and user management
- **Organizer Dashboard** - Event creation, management, and analytics
- **Participant Interface** - Event browsing, registration, and certificate access

### 🔒 Security & Management
- **Role-based Access Control** - Granular permissions for different user types
- **Organization Management** - Multi-tenant architecture with isolated data
- **Secure Authentication** - Protected routes and session management

### 🎨 Modern UI/UX
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode** - Theme switching with system preference detection
- **Accessibility First** - WCAG compliant with keyboard navigation support
- **Component Library** - Built with Radix UI and shadcn/ui components

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/prabesh6907/eventflow.git
   cd eventflow-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
eventflow-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   ├── login/               # User login
│   │   └── register/            # User registration
│   ├── admin/                   # Admin dashboard
│   ├── admin-portal/            # Admin access portal
│   ├── organizer/               # Organizer dashboard
│   ├── organizer-auth/          # Organizer authentication
│   ├── participant/             # Participant dashboard
│   ├── participant-auth/        # Participant authentication
│   ├── portal/                  # Main portal with role selection
│   │   ├── login/              # Portal login
│   │   ├── organization-selection/ # Org selection for multi-tenant
│   │   └── role-selection/      # Role-based routing
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/                  # Reusable React components
│   ├── ui/                     # shadcn/ui components
│   ├── create-event-dialog.tsx # Event creation modal
│   ├── navbar.tsx              # Navigation component
│   ├── qr-code-dialog.tsx      # QR code generation
│   ├── qr-scanner-dialog.tsx   # QR code scanning
│   └── request-service-modal.tsx # Service request form
├── hooks/                       # Custom React hooks
├── lib/                        # Utility functions and configurations
├── public/                     # Static assets
├── styles/                     # Additional stylesheets
├── components.json             # shadcn/ui configuration
├── next.config.mjs            # Next.js configuration
├── package.json               # Dependencies and scripts
├── tailwind.config.ts         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15.2.4** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript 5** - Type-safe JavaScript

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible UI primitives
- **shadcn/ui** - Beautiful component library
- **Lucide React** - Modern icon library
- **next-themes** - Theme switching functionality

### Form Handling & Validation
- **React Hook Form 7.54.1** - Performant forms with validation
- **Zod 3.24.1** - TypeScript-first schema validation
- **@hookform/resolvers** - Form validation resolvers

### Additional Libraries
- **date-fns** - Modern JavaScript date utility library
- **Sonner** - Toast notifications
- **Recharts** - Composable charting library
- **cmdk** - Command palette component
- **Vaul** - Drawer component for mobile

## 📋 Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Package management
pnpm install      # Install dependencies
pnpm add <pkg>    # Add new package
```

## 🎭 User Roles & Access

### 🔑 Admin
- **System Management** - Manage organizations and system settings
- **User Oversight** - View and manage all users across organizations
- **Analytics Access** - System-wide performance metrics
- **Organization Creation** - Add new organizations with auto-generated credentials

### 🎪 Organizer
- **Event Management** - Create, edit, and manage events
- **Participant Tracking** - Monitor registrations and attendance
- **Certificate Distribution** - Generate and send certificates
- **Event Analytics** - Detailed event performance insights

### 👤 Participant
- **Event Discovery** - Browse and search available events
- **Registration** - Sign up for events with custom forms
- **Certificate Access** - Download earned certificates
- **Personal Dashboard** - Track attended events and achievements

## 🌟 Key Components

### Authentication System
- Multi-role authentication with organization-based access
- Secure session management
- Role-based route protection

### Event Management
- Dynamic event creation with custom fields
- Real-time participant tracking
- Automated workflow management

### QR Code Integration
- Generate unique QR codes for events
- Real-time scanning for check-ins
- Attendance verification system

### Analytics Dashboard
- Real-time event metrics
- Participant engagement tracking
- Comprehensive reporting tools

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms
The app can be deployed on any platform supporting Node.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: support@eventflow.com
- **Documentation**: [docs.eventflow.com](https://docs.eventflow.com)
- **Issues**: [GitHub Issues](https://github.com/prabesh6907/eventflow/issues)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Radix UI](https://www.radix-ui.com/) for accessible UI primitives
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

**Built with ❤️ by the Eventflow Team**

*Making event management effortless, one event at a time.*
