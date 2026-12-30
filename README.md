# MJ's Universe ✨

_A personal universe of ideas, creativity, and code._

A cinematic, interactive portfolio website showcasing my journey as a developer, my projects, skills, and the ideas I bring to life. I wanted a portfolio that feels like a place to explore, not just a list to scroll through.

Built around a cosmic-inspired visual identity, MJ's Universe is more than a traditional portfolio. It is an exploration of creativity, technology, and the possibilities of the web.

**Live Demo** · [GitHub Repository](https://github.com/MahmudaJahan99/MJ-s-Universe)

---

## 🌌 About the Project

_Every universe begins with an idea._

Inspired by the vastness of space and the beauty of celestial elements, MJ's Universe brings together development and visual storytelling to create a distinctive portfolio experience.

The website follows a cosmic-inspired visual direction, featuring atmospheric backgrounds, thoughtful typography, subtle animations, and responsive layouts.

From the opening sequence to the final section, every element is designed to contribute to a cohesive experience.

## ✨ Features

- **Immersive Intro Sequence** — A cinematic universe-inspired introduction.
- **Interactive Hero Section** — A personal introduction with atmospheric visual effects.
- **About Section** — A glimpse into the person behind the code.
- **Skills Showcase** — An overview of my technical skills and tools.
- **Project Gallery** — A collection of selected projects and work.
- **Interactive Journey Timeline** — A scroll-driven timeline with an animated celestial indicator.
- **Contact Form** — A functional contact form powered by Formspree.
- **Social Links** — Direct links to my professional and social profiles.
- **Responsive Design** — Adapted for desktop, tablet, and mobile screens.
- **Accessibility Considerations** — Including keyboard interactions and reduced-motion support.

## 🛠️ Tech Stack

| Technology                                                     | Purpose                                   |
| -------------------------------------------------------------- | ----------------------------------------- |
| [React](https://react.dev/)                                    | UI development                            |
| [TypeScript](https://www.typescriptlang.org/)                  | Static typing                             |
| [Vite](https://vite.dev/)                                      | Development server and build tool         |
| [CSS Modules](https://github.com/css-modules/css-modules)      | Component-scoped styling                  |
| [Framer Motion](https://motion.dev/)                           | Animations and scroll-driven interactions |
| [React Icons](https://react-icons.github.io/react-icons/)      | Icon library                              |
| [Lucide React](https://lucide.dev/guide/packages/lucide-react) | Icon library                              |
| [Formspree](https://formspree.io/)                             | Contact form submission                   |

## 🏗️ Project Architecture

The project follows a **feature-based architecture**. Instead of organizing the entire application around file types, the codebase groups feature-specific functionality together. This keeps related components, data, hooks, types, and utilities organized within their respective features.

```text
MJ-s-Universe/
│
├── public/
│   └── assets/
│       ├── images/
│       └── videos/
│
├── src/
│   │
│   ├── components/
│   │   └── layout/
│   │       └── Shared layout components
│   │
│   ├── features/
│   │   ├── intro/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── skills/
│   │   ├── projects/
│   │   ├── experience/
│   │   ├── contact/
│   │   └── quote/
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

_Note: This is a high-level overview of the architecture, not an exhaustive file listing._

### Architectural Approach

- **Feature-based organization:** Each major section of the portfolio has its own feature directory.
- **Component-based development:** UI elements are divided into reusable and maintainable components.
- **Separation of concerns:** Components, data, hooks, types, and utilities are separated where appropriate.
- **Scoped styling:** CSS Modules keep component styles isolated and maintainable.
- **Shared components:** Common layout and UI elements are kept separately for reuse.

## 🎨 Design Direction

The visual identity is built around a dark, atmospheric palette inspired by deep space, nebulae, and distant celestial objects.

### Color Palette

| Color     | Hex       |
| --------- | --------- |
| Void      | `#080B0E` |
| Deep Teal | `#172321` |
| Nebula    | `#6D5C73` |
| Lavender  | `#B8A9C9` |
| Champagne | `#D6B987` |
| Starlight | `#E9E3D7` |
| Slate     | `#84918E` |
| Graphite  | `#25282C` |

### Typography

- **Cormorant Garamond** — Expressive headings and editorial typography.
- **Manrope** — Clean, readable body text.
- **IBM Plex Mono** — Labels and technical details.

## 🎬 Visual Assets & Creative Tools

The visual assets contribute significantly to the portfolio's cosmic atmosphere.

- **[Google Gemini](https://gemini.google.com/)** — Used for generating visual assets.
- **[Google AI Studio](https://aistudio.google.com/)** — Used to generate the portfolio's images and videos.

The generated visuals were incorporated into the website to support its cinematic and space-inspired design direction.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/MahmudaJahan99/MJ-s-Universe.git
   ```

2. Navigate to the project directory:

   ```bash
   cd MJ-s-Universe
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your Formspree endpoint:

   ```env
   VITE_FORMSPREE_ENDPOINT=your_formspree_endpoint
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL provided by Vite in your browser.

### Production Build

Build the project:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 📩 Contact Form Configuration

The contact form uses [Formspree](https://formspree.io/) to handle message submissions.

To configure it:

1. Create a form in your Formspree account.
2. Copy your form endpoint.
3. Add it to your `.env` file using `VITE_FORMSPREE_ENDPOINT`.
4. For deployment, configure the same environment variable in your hosting provider's project settings.

**Note:** The `.env` file is excluded from version control and should not be committed.

## ☁️ Deployment

The portfolio is deployed using [Vercel](https://vercel.com/).

The project is connected to GitHub, allowing deployments to be triggered by repository updates.

## 👩‍💻 Author

**Mahmuda Jahan**

Frontend Developer · Creative Thinker · Eternal Explorer

- **GitHub:** [MahmudaJahan99](https://github.com/MahmudaJahan99)
- **LinkedIn:** [Mahmuda Jahan](https://linkedin.com/in/mahmuda-jahan-6bb639224)
- **Email:** [mj.mjahan045@gmail.com](mailto:mj.mjahan045@gmail.com)

---

_Every journey leads somewhere. Perhaps ours leads to something extraordinary._ ✨
