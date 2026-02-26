# Abdul Rahman Rizwan - Portfolio Website

A modern, interactive portfolio website showcasing my work as a Full Stack Developer and AI Enthusiast.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)

## 🚀 Features

- **Cinematic Landing Page** - Animated greeting sequence with typing effects
- **Interactive UI** - Custom cursor effects and smooth animations
- **Responsive Design** - Optimized for all devices
- **AI Mascot** - Animated character with eye tracking
- **Project Showcase** - Highlighting 4 major AI/ML projects
- **Contact Form** - Integrated with Formspree for email submissions
- **Performance Optimized** - 60+ FPS animations with hardware acceleration

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (React 18)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Orbitron (Google Fonts)
- **Form Handling:** Formspree
- **Deployment:** Vercel (recommended)

## 📂 Project Structure

```
abdul-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   └── components/
│       ├── About.tsx           # About section
│       ├── Contact.tsx         # Contact form
│       ├── CursorEffect.tsx    # Custom cursor
│       ├── Experience.tsx      # Work experience
│       ├── Footer.tsx          # Footer section
│       ├── LandingScreen.tsx   # Hero section
│       ├── Mascot.tsx          # AI mascot
│       ├── Navigation.tsx      # Navigation bar
│       ├── Projects.tsx        # Projects showcase
│       └── Skills.tsx          # Skills section
├── public/
│   ├── profile.jpg            # Profile image
│   └── silhouette.jpg         # Background silhouette
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🎨 Sections

1. **Landing** - Animated greeting and introduction
2. **About** - Personal background with silhouette design
3. **Skills** - Technical skills with draggable 3D icons
4. **Projects** - AI/ML project portfolio
5. **Experience** - Professional work history
6. **Contact** - Get in touch form
7. **Footer** - Social links and credits

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/introxxzz/abdul-portfolio.git
cd abdul-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify

## 🎯 Key Projects Featured

1. **AI-Driven Adaptive Pedagogy Engine** - Personalized teaching strategies using ML
2. **Policy Ledger Using Decentralized RL Agents** - Multi-agent reinforcement learning
3. **AI-Powered Crop Yield Prediction** - Agricultural optimization with predictive analytics
4. **Fake Job Detection using BERT** - NLP-based fraud detection system

## 🔧 Configuration

### Contact Form

The contact form uses Formspree. To use your own:
1. Sign up at [Formspree](https://formspree.io)
2. Update the endpoint in `src/components/Contact.tsx`

### Personal Information

Update the following files with your information:
- `src/components/Navigation.tsx` - Social links
- `src/components/Footer.tsx` - Footer links
- `src/components/LandingScreen.tsx` - Resume link
- `public/` - Replace images

## ⚡ Performance

- **First Load JS:** ~96 KB
- **Page Size:** ~9 KB
- **Target FPS:** 60+
- **Lighthouse Score:** 95+ (Performance)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Abdul Rahman Rizwan**

- LinkedIn: [Abdul Rahman Rizwan](https://www.linkedin.com/in/abdul-rahman-rizwan-a-r-392a62337/)
- GitHub: [@introxxzz](https://github.com/introxxzz)
- Email: abdulrahmanrizwan7@gmail.com

## 🙏 Acknowledgments

- Icons from [DevIcons](https://devicon.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Form handling by [Formspree](https://formspree.io/)

---

⭐ Star this repo if you find it helpful!
