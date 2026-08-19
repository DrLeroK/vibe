# 📱 Vibe - Social Media Frontend

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.0-010101?style=flat&logo=socket.io)](https://socket.io/)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

</div>

A modern, full-featured social media frontend built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Features real-time chat, stories, posts, and a complete admin dashboard.

---

## 📸 Screenshots

### 🖥️ Landing Page
![Landing Page](public/screenshots/landing-page.png)

### 🖥️ User Dashboard (Desktop)
![User Dashboard Desktop](public/screenshots/user-dashboard-desktop.png)

### 📱 User Dashboard (Mobile)
![User Dashboard Mobile](public/screenshots/user-dashboard-mobile.png)

### 🖥️ Admin Dashboard
![Admin Dashboard](public/screenshots/admin-dashboard.png)

### 💬 Chat Interface
![Chat Interface](public/screenshots/chat-interface.png)

---

## ✨ Features

### 🔐 Authentication
- Secure login & registration with JWT
- Password strength validation
- Role-based access control (User, Moderator, Admin)
- Protected routes with middleware

### 👥 User Dashboard
- **Feed**: Create, like, comment, share, and bookmark posts
- **Stories**: 24-hour ephemeral stories with view tracking
- **Chat**: Real-time 1-on-1 and group messaging
- **Notifications**: Real-time alerts for interactions
- **Profile**: Edit profile, manage followers/following
- **Explore**: Search for users and discover content
- **Bookmarks**: Save and organize favorite posts
- **Settings**: Update password and profile settings

### 🛡️ Admin Dashboard
- **Analytics**: Platform statistics and metrics
- **User Management**: Ban/unban users, manage roles
- **Content Moderation**: Review and delete inappropriate content
- **Reports**: View and resolve user reports
- **Settings**: Configure platform settings

### 🛡️ Moderator Dashboard
- **Reports**: Review reported content
- **Pending Approvals**: Approve/reject pending content
- **User Management**: View and ban users
- **Content Review**: Moderate platform content

### 💬 Real-time Features
- Socket.io integration for instant messaging
- Online/offline status

### 🎨 UI/UX
- Dark/Light mode toggle
- Fully responsive (Mobile, Tablet, Desktop)
- Instagram-style navigation
- Smooth animations and transitions
- Glass-morphism effects

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type safety and developer experience |
| **Tailwind CSS** | Utility-first styling |
| **Zustand** | State management |
| **TanStack Query** | Server state and caching |
| **React Hook Form** | Form handling and validation |
| **Zod** | Schema validation |
| **Socket.io Client** | Real-time WebSocket communication |
| **Lucide React** | Icon library |
| **Framer Motion** | Animations |
| **Axios** | HTTP client with interceptors |
| **React Hot Toast** | Toast notifications |
| **Cookies Next** | Cookie management |
| **date-fns** | Date formatting |


#### 📁 Project Structure

```

vibe/
├── public/
│   └── screenshots/          # Screenshots for README
├── src/
│   ├── app/
│   │   ├── (auth)/           # Authentication routes
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (dashboard)/      # Protected routes
│   │   │   ├── admin/        # Admin dashboard
│   │   │   ├── moderator/    # Moderator dashboard
│   │   │   └── user/         # User dashboard
│   │   ├── api/              # API routes (backend proxy)
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── feed/             # Feed components
│   │   ├── layout/           # Layout components
│   │   ├── sections/         # Page sections
│   │   └── ui/               # Reusable UI components
│   ├── config/               # Configuration files
│   ├── hooks/                # Custom React hooks
│   ├── lib/
│   │   ├── api/              # API client and endpoints
│   │   ├── store/            # Zustand stores
│   │   └── utils/            # Utility functions
│   ├── middleware/           # Next.js middleware
│   ├── types/                # TypeScript definitions
│   └── styles/               # Global styles
├── .env.local                # Environment variables
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts

```


## 🚀 Getting Started

### 📋 Prerequisites

- Node.js 18.17 or later
- npm / yarn / pnpm / bun
- Backend API running ([Vibe Backend](https://github.com/DrLeroK/social_media_backend.git))

### 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DrLeroK/vibe.git
   cd vibe

2. Install dependencies

npm install
 or
yarn install
 or
pnpm install
 
3. Create environment file

cp .env.example .env.local

4. Update environment variables

NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
NEXT_PUBLIC_APP_NAME=Vibe

5. Run the development server

npm run dev
 or
yarn dev
 or
pnpm dev

6. Open your browser

http://localhost:3000

#### 📦 Available Scripts

Script	                Description
- npm run dev	        Start development server with Turbopack
- npm run build	        Build for production
- npm start	            Start production server
- npm run lint	        Run ESLint
- npm run type-check	Run TypeScript type checking

#### 🌐 API Integration

The frontend connects to a backend API running on http://localhost:5000. All API calls are handled through the apiClient with automatic token injection and error handling.

Note: You can find the backend for this frontend at the social_media_backend repository.

#### 🎨 Theming

Dark Mode
Toggle via navbar or mobile menu
Persistent preference with localStorage
Smooth transitions


#### 🤝 Contributing

- Fork the repository
- Create your feature branch (git checkout -b feature/amazing-feature)
- Commit your changes (git commit -m 'Add some amazing feature')
- Push to the branch (git push origin feature/amazing-feature)
- Open a Pull Request

# 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.