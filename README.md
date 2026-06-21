# Kaveri Suresh Patil - Portfolio

A modern, responsive portfolio website showcasing skills, projects, and professional experience. Built with React, Vite, and Tailwind CSS with smooth animations and interactive UI components.

## ✨ Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations** - Intersection Observer-based section reveals and scroll animations
- **Interactive Components** - Radix UI components for accessible, feature-rich interactions
- **Contact Form** - EmailJS integration for direct contact submissions
- **Project Showcase** - Display of completed projects with descriptions and tech stacks
- **Skills Display** - Visual representation of technical expertise
- **Social Links** - Quick links to GitHub, LinkedIn, and other professional profiles

## 🛠 Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3 + PostCSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React, React Icons
- **Animations**: CSS animations, Intersection Observer API
- **Form Handling**: React Hook Form, EmailJS integration
- **State Management**: Zustand

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/kaveri-portfolio.git
   cd kaveri-portfolio/frontend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Create environment file** (if needed)
   ```bash
   cp .env.example .env.local
   ```

4. **Run development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

   The portfolio will be available at `http://localhost:3000`

## 🚀 Deployment

### Deploy to GitHub Pages

1. **Update `vite.config.js`** with your repository name:
   ```javascript
   base: '/repository-name/',
   ```
   (Use `'./'` for user/org pages)

2. **Build for production**
   ```bash
   pnpm build
   # or
   npm run build
   ```

3. **Deploy to GitHub Pages**
   - Push the `dist/` folder to the `gh-pages` branch, or
   - Use GitHub Actions for automated deployment:

   **Create `.github/workflows/deploy.yml`:**
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [ main ]
     pull_request:
       branches: [ main ]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         
         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'
         
         - name: Install pnpm
           uses: pnpm/action-setup@v2
           with:
             version: 8
         
         - name: Install dependencies
           run: cd frontend && pnpm install
         
         - name: Build
           run: cd frontend && pnpm build
         
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./frontend/dist
   ```

4. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages"
   - Select `gh-pages` branch as source
   - Your portfolio will be live at `https://yourusername.github.io/repository-name/`

## 📋 Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Radix UI component library
│   │   ├── Hero.tsx      # Landing section
│   │   ├── About.tsx     # About section
│   │   ├── Skills.tsx    # Skills section
│   │   ├── Projects.tsx  # Projects showcase
│   │   ├── Services.tsx  # Services section
│   │   ├── Contact.tsx   # Contact form
│   │   ├── Footer.tsx    # Footer with social links
│   │   └── Navigation.tsx # Navigation bar
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## 🔗 Customization

### Update Social Links

Edit `frontend/src/components/Footer.tsx` and `frontend/src/components/Hero.tsx`:

```typescript
const socialLinks = [
  { icon: LinkedIn, label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/yourusername' },
  // Add more as needed
];
```

### Update Projects

Edit `frontend/src/components/Projects.tsx` to add your own projects with descriptions and links.

### Update Contact Information

Edit `frontend/src/components/Contact.tsx` to add your actual contact details and update EmailJS configuration.

## 🎨 Customization Tips

- **Colors**: Modify Tailwind config in `tailwind.config.js`
- **Typography**: Update font sizes and weights in `index.css`
- **Animations**: Add/modify CSS animations in component files
- **Content**: Update section headers, descriptions, and data directly in component files

## 📝 Scripts

```bash
# Development
pnpm dev          # Start dev server

# Production
pnpm build        # Build for production
pnpm preview      # Preview production build locally

# Code Quality
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier
pnpm typecheck    # Type check with TypeScript
```

## 📧 Contact & Social

- **Email**: [patilkaveri313@gmail.com](mailto:patilkaveri313@gmail.com)
- **LinkedIn**: [linkedin.com/in/kaveri-patil-72692233b](https://linkedin.com/in/kaveri-patil-72692233b)
- **GitHub**: [github.com/Patil-Kaveri](https://github.com/Patil-Kaveri)
- **CodeChef**: [codechef.com/users/patilkaveri313](https://www.codechef.com/users/patilkaveri313)
- **LeetCode**: [leetcode.com/u/Kaveripatil2004](https://leetcode.com/u/Kaveripatil2004)
- **Codeforces**: [codeforces.com/profile/patilkaveri313](https://codeforces.com/profile/patilkaveri313)

## 📄 License

This project is open source and available under the MIT License. See `LICENSE` file for more information.

## 🙏 Acknowledgments

- Built with [React](https://react.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- UI Components from [Radix UI](https://www.radix-ui.com)
- Icons from [Lucide React](https://lucide.dev) and [React Icons](https://react-icons.github.io/react-icons)

---

**Last Updated**: June 2024

Made with ❤️ by Kaveri Suresh Patil
