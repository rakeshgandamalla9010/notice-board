# Notice Board

A full-stack Notice Board application built for the Reno Platforms Web Development Assignment.

## Tech Stack

- Next.js 14 (Pages Router)
- Prisma ORM
- TiDB Cloud (MySQL)
- Tailwind CSS

## Features

- Create Notice
- View All Notices
- Edit Notice
- Delete Notice (with confirmation)
- Server-side validation
- Urgent notices displayed first
- Responsive design for desktop and mobile
- Data stored in TiDB Cloud using Prisma

## Project Structure

```
components/
lib/
pages/
  api/
    notices/
  notice/
prisma/
styles/
```

## How to Run Locally

1. Clone the repository

```bash
git clone https://github.com/rakeshgandamalla9010/notice-board.git
```

2. Go to the project

```bash
cd notice-board
```

3. Install dependencies

```bash
npm install
```

4. Create a `.env` file and add:

```env
DATABASE_URL=your_database_connection_string
```

5. Generate Prisma Client

```bash
npx prisma generate
```

6. Push the schema

```bash
npx prisma db push
```

7. Start the development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

## Future Improvements

With more time, I would:

- Add user authentication
- Upload images instead of using image URLs
- Add search and category filters
- Improve UI with notifications and loading states
- Add pagination for large numbers of notices

## AI Usage

I used ChatGPT to:

- Understand the project requirements
- Learn Next.js Pages Router and Prisma
- Generate and explain parts of the CRUD implementation
- Debug errors during development

I reviewed, integrated, tested, and modified the generated code before submission.

## Author

Rakesh Gandamalla
