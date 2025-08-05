# Mental Health Chatbot

A modern, responsive web application built with React, Vite, and TypeScript, designed to provide mental health support through a chatbot interface, symptom checker, and mood tracking features.

**Created by:** Bug Busters Group  
**Year:** 2025

## Features
- **Secure Login System** with guest access option
- Interactive chatbot with calming, nature-inspired UI
- Symptom checker for mental health assessment
- Mood tracking with visual feedback
- Responsive design with dark/light mode support
- Smooth animations and micro-interactions
- Accessible and SEO-friendly
- Privacy-focused with encrypted conversations

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or Bun

### Installation
1. Navigate to the project directory:
   ```bash
   cd health_chatbot
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## Deployment

### Building for Production
To create a production build:
```bash
npm run build
```
This creates a `dist/` folder with optimized files ready for deployment.

### Deployment Options

#### 1. Static Hosting (Recommended)
Since this is a client-side React app, you can deploy to any static hosting service:

**Netlify:**
1. Build the project: `npm run build`
2. Upload the `dist/` folder to Netlify
3. Or connect your GitHub repository for automatic deployments

**Vercel:**
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Follow the prompts

**GitHub Pages:**
1. Build the project: `npm run build`
2. Upload contents of `dist/` folder to your GitHub Pages repository

#### 2. Traditional Web Server
Upload the contents of the `dist/` folder to your web server's public directory (usually `public_html`, `www`, or `htdocs`).

#### 3. Files to Upload
After running `npm run build`, upload these files from the `dist/` folder:
- `index.html`
- `assets/` folder (contains CSS and JS files)
- `favicon.svg`

#### 4. Server Configuration
For single-page applications, configure your server to redirect all routes to `index.html`:

**Apache (.htaccess):**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Available Routes
- `/` - Login page (default entry point)
- `/home` - Homepage with overview
- `/chat` - AI chatbot interface
- `/symptoms` - Mental health symptom checker
- `/mood` - Daily mood tracking

### Project Structure
```
health_chatbot/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ChatMessage.tsx
│   │   └── TypingIndicator.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Home.tsx
│   │   ├── Chat.tsx
│   │   ├── SymptomChecker.tsx
│   │   └── MoodTracker.tsx
│   ├── store/
│   │   ├── themeStore.ts
│   │   └── appStore.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Key Features Explained

### 🔐 Login System
- Secure authentication with form validation
- Guest access option for immediate use
- Beautiful animated UI with dark/light mode support
- Privacy-focused design with security indicators

### 💬 AI Chatbot
- Intelligent responses based on user input
- Contextual conversation flow
- Typing indicators and smooth animations
- Persistent chat history

### 🏥 Symptom Checker
- Step-by-step assessment questionnaire
- Progressive scoring system
- Personalized recommendations
- Professional guidance suggestions

### 📊 Mood Tracker
- Daily mood logging with visual feedback
- Activity tracking and notes
- 7-day trend analysis
- Interactive mood visualization

## Development Team

**Bug Busters Group** - A software development collective focused on creating innovative solutions for healthcare and wellness applications.

## Contributing
We welcome contributions! Please feel free to submit issues and pull requests.

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Support
For support and questions, please contact the Bug Busters Group team.

---
*Made with ❤️ by Bug Busters Group © 2025*