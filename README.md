# My Blog

A personal blog application built with Next.js and React.

## Features

- Homepage with blog introduction.
- Blog posts listing.
- Dynamic routes for individual blog posts.
- Search posts using query parameters.
- Support for multiple search criteria.
- Custom global 404 page.
- Custom post-specific 404 page.
- Shared navigation header.
- SEO metadata.

## Technologies Used

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- ESLint

## Getting Started

Clone the repository:

```bash
git clone https://github.com/kazipy/my-blog.git
```

Navigate to the project:

```bash
cd my-blog
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
my-blog/
├── app/
│   ├── components/
│   │   └── Header.tsx
│   ├── posts/
│   │   ├── [id]/
│   │   │   ├── page.tsx
│   │   │   └── not-found.tsx
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── public/
├── package.json
└── README.md
```

## Author

My Blog — A learning project developed as part of Exercise 5.
