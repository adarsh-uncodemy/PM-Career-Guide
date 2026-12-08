# Uncodemy - Project Management Certificate vs Degree - Career Guide (MERN)

SEO content hub: guide page + 5 blog pages + working Course Enquiry form (saved in MongoDB).

## Run (one command for frontend + backend)
Requirements: Node 18+, MongoDB running locally (or put an Atlas link in server/.env).

    npm run install-all     (only the first time)
    npm run dev             -> site: http://localhost:5173   API: http://localhost:5000

Stop with Ctrl + C. The first start seeds the guide + blogs automatically. Reset content: npm run seed

## .env (server/.env)
PORT, MONGO_URI, AUTHOR_NAME (student name shown as blog author), ADMIN_KEY (to read saved enquiries)
client/.env: VITE_API_URL=/api (the Vite proxy forwards /api to the backend)

## Pages
/ guide page · /blogs (search with ?q=) · /blog/:slug

## API
GET /api/guide · GET /api/blogs?q= · GET /api/blogs/:slug · POST /api/enquiries
GET /api/enquiries with header x-admin-key: <ADMIN_KEY>  -> list saved enquiries

## Edit
- Course page links: client/src/config.js (set exact PgMP / Scrum URLs)
- Page text, blogs: server/seed.js, then npm run seed
