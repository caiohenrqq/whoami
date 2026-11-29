# 🌐 Whoami – Personal Portfolio

This is my personal portfolio, built with **Astro** + **React** + **TypeScript**, showcasing my journey, projects, and experience. It features smooth animations with **GSAP**, soft scrolling with **Lenis**, and a clean UI. Deployed on **Vercel**. It supports both English 🇺🇸 and Portuguese 🇧🇷!

---

## 🚀 Tech Stack

* [Astro](https://astro.build/)
* [React](https://react.dev/)
* [TypeScript](https://www.typescriptlang.org/)
* [Tailwind CSS](https://tailwindcss.com/)
* [GSAP](https://gsap.com/) (animations)
* [Lenis](https://lenis.studiofreight.com/) (smooth scrolling)
* [react-icons](https://react-icons.github.io/react-icons/)
* [Vercel](https://vercel.com/) (deploy)

---

## ⚙️ Getting Started

Clone the repository:

```bash
git clone https://github.com/caiohenrqq/whoami.git
cd whoami
```

Install dependencies:

```bash
yarn install
```

Run the project locally:

```bash
yarn dev
```

Open your browser at **[http://localhost:4321](http://localhost:4321)** (Astro's default) or the port shown in the terminal.

---

## ✏️ Updating content

All content lives in **`src/data/profile.ts`** (experience, impact numbers, stack, projects, in both 🇺🇸 and 🇧🇷). Both locales render from it, so update it once. SEO and structured data are in `src/data/seo.ts`; UI strings in `src/data/i18n.ts`.

To swap the CV, replace `public/cv/Caio_Henrique_Software_Engineer.pdf`. Old CV URLs redirect to it through `vercel.json`.

---

## 📦 Build for Production

Create an optimized build:

```bash
yarn build
```

Preview the production build:

```bash
yarn preview
```

---

## 📝 Notes

* Requires **Node.js 18+**
* Uses **Yarn** as the package manager
* CI/CD friendly and deployable to **Vercel**

---

## 🌐 Live Demo

🔗 **[https://caiohenrique.vercel.app](https://caiohenrique.vercel.app)**
