This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.

## Time Spent

- Start : 4 January 2026, 10:29:00 GMT + 7
- End : 4 January 2026, 13:24.00 GMT + 7
- Total : 3 Hours 55 Min

## What I completed

- Initiate Next.js project using Pages Router
- Tailwind CSS for styling and layout
- Layout for top navigation and left side bar
- Create the main content area
- Create Questions of the day headers with meta data and CTA button
- Comment list component that reusable
- Optional media support in comment where it will render the image if the image url is provided
- Sorting Function, where Best is sorted by upvotes and New is sorted by createdAt
- Sidebar Filtering based on Universes and Tags
- Make the pages is responsive for mobile device
- Seperate between components and data (inside the `pages/api/mock.ts` for the data)

All the data is mocked locally, and no backend or api integration implemented.

## What I Skipped

- Sign - in Flow
- Posting comment, replies or upvotes in UI
- Pagination or infinite scrolling
- Persist state for filter or sort

## What I would improve

- Add loading skeleton and empty states
- Add toggle sidebar for mobile view
- Persist sort and filtering
