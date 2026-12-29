```text
|   dist/
|   node_modules/
|   public/
|   ├── icons/
|   |   └── logo.png
|   ├── images/
|   |   ├── projects/
|   |   ├── mj_editorial.jpg
|   |   └── skills_nebula.jpeg
|   ├── videos/
|   |   ├── universe-birth.mp4
|   |   └── universe-loop.mp4
|   src/
|   ├── app/
|   |   ├── App.module.css
|   |   └── App.tsx
|   ├── assets/
|   ├── components/
|   |   └── layout/
|   |       ├── Footer/
|   |       |   ├── Footer.module.css
|   |       |   ├── Footer.tsx
|   |       |   ├── RotatingText.module.css
|   |       |   └── RotatingText.tsx
|   |       └── ui/
|   |           ├── CosmicButton/
|   |           |   ├── CosmicButton.module.css
|   |           |   └── CosmicButton.tsx
|   |           └── SocialLink/
|   |               ├── SocialLink.module.css
|   |               └── SocialLink.tsx
|   ├── features/
|   |   ├── about/
|   |   |   ├── components/
|   |   |   |   ├── AboutFactCard/
|   |   |   |   |   ├── AboutFactCard.module.css
|   |   |   |   |   └── AboutFactCard.tsx
|   |   |   |   ├── AboutSection/
|   |   |   |   |   ├── AboutSection.module.css
|   |   |   |   |   └── AboutSection.tsx
|   |   |   |   ├── AboutStoryColumn/
|   |   |   |   |   ├── AboutStoryColumn.module.css
|   |   |   |   |   └── AboutStoryColumn.tsx
|   |   |   |   └── AboutVisualColumn/
|   |   |   |       ├── AboutVisualColumn.module.css
|   |   |   |       └── AboutVisualColumn.tsx
|   |   |   └── data/
|   |   |       └── about.data.ts
|   |   ├── contact/
|   |   |   ├── components/
|   |   |   |   ├── ContactCard/
|   |   |   |   |   ├── ContactCard.module.css
|   |   |   |   |   └── ContactCard.tsx
|   |   |   |   ├── ContactForm/
|   |   |   |   |   ├── ContactForm.module.css
|   |   |   |   |   └── ContactForm.tsx
|   |   |   |   └── ContactSection/
|   |   |   |       ├── ContactSection.module.css
|   |   |   |       └── ContactSection.tsx
|   |   |   └── data/
|   |   |       └── contact.data.ts
|   |   ├── experience/
|   |   |   ├── components/
|   |   |   |   ├── ExperienceEntry/
|   |   |   |   |   ├── ExperienceEntry.module.css
|   |   |   |   |   └── ExperienceEntry.tsx
|   |   |   |   ├── ExperienceIndicator/
|   |   |   |   |   ├── SparkTrail
|   |   |   |   |   |  ├── SparkTrail.module.css
|   |   |   |   |   |  └── SparkTrail.tsx
|   |   |   |   |   ├── ExperienceIndicator.module.css
|   |   |   |   |   └── ExperienceIndicator.tsx
|   |   |   |   ├── ExperienceSection/
|   |   |   |   |   ├── ExperienceSection.module.css
|   |   |   |   |   └── ExperienceSection.tsx
|   |   |   |   └── ExperienceTrail/
|   |   |   |       ├── ExperienceTrail.module.css
|   |   |   |       └── ExperienceTrail.tsx
|   |   |   ├── data/
|   |   |   |   └── experience.data.ts
|   |   |   └── hooks/
|   |   |       └── useActivityExperienceEntry.ts
|   |   ├── hero/
|   |   |   ├── components/
|   |   |   |   ├── HeroSection/
|   |   |   |   |   ├── HeroSection.module.css
|   |   |   |   |   └── HeroSection.tsx
|   |   |   |   └── StardustTitle/
|   |   |   |       ├── StardustTitle.module.css
|   |   |   |       └── StardustTitle.tsx
|   |   |   ├── hooks/
|   |   |   |   ├── useHeroReveal.ts
|   |   |   |   └── usePrefersReducedMotion.ts
|   |   |   ├── types/
|   |   |   |   ├── hero.types.ts
|   |   |   |   └── stardust.types.ts
|   |   |   └── utils/
|   |   |       └── particleUtils.ts
|   |   ├── intro/
|   |   |   ├── components/
|   |   |   |   ├── IntroControls/
|   |   |   |   |   └──IntroControls.tsx
|   |   |   |   ├── IntroEntryScreen/
|   |   |   |   |   └──IntroEntryScreen.tsx
|   |   |   |   └── IntroSequence/
|   |   |   |       ├── IntroSequence.module.css
|   |   |   |       └── IntroSequence.tsx
|   |   |   └── hooks/
|   |   |       ├── useEscapeKey.ts
|   |   |       ├── useIntroFocus.ts
|   |   |       └── useIntroPlayback.ts
|   |   ├── projects/
|   |   |   ├── components/
|   |   |   |   ├── ProjectCard/
|   |   |   |   |   ├── ProjectPreview/
|   |   |   |   |   |   ├── ProjectPreview.module.css
|   |   |   |   |   |   └── ProjectPreview.tsx
|   |   |   |   |   ├── ProjectCard.module.css
|   |   |   |   |   └── ProjectCard.tsx
|   |   |   |   └── ProjectSection/
|   |   |   |       ├── ProjectSection.module.css
|   |   |   |       └── ProjectSection.tsx
|   |   |   ├── data/
|   |   |   |   └── projects.data.ts
|   |   |   ├── hooks/
|   |   |   |   └── useIsTouch.ts
|   |   |   └── types/
|   |   |       └── project.types.ts
|   |   ├── quotes/
|   |   |   ├── components/
|   |   |   |   └── QuoteSection/
|   |   |   |       ├── QuoteSection.module.css
|   |   |   |       └── QuoteSection.tsx
|   |   |   └── data/
|   |   |       └── quote.data.ts
|   |   └── skills
|   |   |   ├── components/
|   |   |   |   ├── Asterism/
|   |   |   |   |   ├── Asterism.module.css
|   |   |   |   |   └── Asterism.tsx
|   |   |   |   ├── ConstellationModal/
|   |   |   |   |   ├── ConstellationModal.module.css
|   |   |   |   |   ├── ConstellationModal.tsx
|   |   |   |   |   └── ConstellationPager.tsx
|   |   |   |   ├── SkillDetails/
|   |   |   |   |   ├── SkillDetails.module.css
|   |   |   |   |   └── SkillDetails.tsx
|   |   |   |   ├── SkillsSection/
|   |   |   |   |   ├── SkillsSection.module.css
|   |   |   |   |   └── SkillsSection.tsx
|   |   |   |   ├── SkillStar/
|   |   |   |   |   ├── SkillStar.module.css
|   |   |   |   |   └── SkillStar.tsx
|   |   |   |   ├── SkyMap/
|   |   |   |   |   ├── SkyMap.module.css
|   |   |   |   |   └── SkyMap.tsx
|   |   |   |   └── StarTooltip/
|   |   |   |      ├── StarTooltip.module.css
|   |   |   |      └── StarTooltip.tsx
|   |   |   ├── data/
|   |   |   |   ├── asterism-layout.data.ts
|   |   |   |   ├── constellations.data.ts
|   |   |   |   └── skills.data.ts
|   |   |   ├── hooks/
|   |   |   |   └── useModalAnimation.ts
|   |   |   ├── types/
|   |   |   |   ├── constellations.types.ts
|   |   |   |   └── skills.types.ts
|   |   |   ├── utils/
|   |   |   |   ├── buildSkyMapData.ts
|   |   |   |   ├── getAsterismViewBox.ts
|   |   |   |   ├── getLabelPlacement.ts
|   |   |   |   ├── getScreenRect.ts
|   |   |   |   ├── projectAsterism.ts
|   |   |   |   ├── skillIconMap.ts
|   |   |   |   ├── testSkyMap.ts
|   |   |   |   └── validateConstellations.ts
|   ├── styles/
|   |   ├── global.css
|   |   ├── reset.css
|   |   └── variables.css
|   ├── index.css
|   └── main.tsx
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-locl.yaml
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.js
```
