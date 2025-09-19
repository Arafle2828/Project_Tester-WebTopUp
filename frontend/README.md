# GameTop - Next.js & TypeScript

Modern, performant top-up game website built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Next.js 14** with App Router for optimal performance
- **TypeScript** for type safety and better development experience
- **Tailwind CSS** for modern, responsive styling
- **Framer Motion** for smooth animations
- **Lucide React** for beautiful icons
- **SEO Optimized** with metadata and OpenGraph tags
- **Responsive Design** works on all devices
- **TypeScript Interfaces** for better code organization

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion (ready to implement)
- **Linting**: ESLint with Next.js config

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── Games.tsx         # Games grid
│   ├── HowTo.tsx         # How-to steps
│   ├── Features.tsx      # Features section
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── types/                # TypeScript definitions
│   └── index.ts          # Main type definitions
└── utils/                # Utility functions
    ├── gameData.ts       # Game configurations
    └── helpers.ts        # Helper functions
```

## 🎮 Supported Games

- **Mobile Legends** - Diamond ML
- **Free Fire** - Diamond FF  
- **PUBG Mobile** - UC PUBG
- **Valorant** - VP Valorant
- **Genshin Impact** - Genesis Crystal
- **Clash of Clans** - Gems CoC

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎨 Styling

The project uses **Tailwind CSS** with custom design system:

### Color Palette
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Secondary**: Purple gradient 
- **Accent**: Red gradient (#ff6b6b)

### Custom Classes
- `.btn` - Base button styles
- `.btn-primary` - Primary button with gradient
- `.btn-secondary` - Secondary outline button
- `.gradient-bg` - Main gradient background
- `.gradient-text` - Gradient text effect
- `.card` - Card component with hover effects

## 📱 Responsive Design

- **Mobile First** approach
- **Breakpoints**:
  - `sm`: 640px+
  - `md`: 768px+
  - `lg`: 1024px+
  - `xl`: 1280px+

## 🔧 Configuration

### TypeScript Configuration
- Strict mode enabled
- Path mapping with `@/` alias
- Next.js optimizations

### Tailwind Configuration
- Custom color palette
- Custom animations
- Form plugin included

### ESLint Configuration
- Next.js recommended rules
- TypeScript support
- Custom warning rules

## 📊 Performance Features

- **Static Generation** where possible
- **Image Optimization** with Next.js Image
- **Code Splitting** automatic with Next.js
- **SEO Optimization** with metadata API
- **Bundle Analysis** ready

## 🛡️ TypeScript Features

- **Strict typing** for all components
- **Interface definitions** for data structures
- **Type-safe** form handling
- **Generic utilities** for reusability

## 🔮 Future Enhancements

### Ready to Implement
- **Top-up Modal** with form validation
- **Payment Integration** with type-safe APIs
- **User Authentication** with NextAuth.js
- **Database Integration** with Prisma
- **API Routes** for backend functionality
- **Animations** with Framer Motion

### Recommended Additions
- **Internationalization** (i18n) support
- **Dark Mode** toggle
- **PWA** features
- **Testing** with Jest and Testing Library
- **Storybook** for component documentation

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
- **Netlify**: Build command: `npm run build`, Publish directory: `out`
- **Railway**: Supports Next.js out of the box
- **Digital Ocean**: Use App Platform

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- **Email**: support@gametop.com
- **Documentation**: Check component files for inline documentation
- **Issues**: Create GitHub issue for bugs/features

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS