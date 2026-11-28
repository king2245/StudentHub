# StudentHub

StudentHub is a Node.js/Express server-rendered student management application starter for the Web Programming II assignment.

## Stack
- Node.js and Express
- EJS templates and responsive CSS
- MongoDB Atlas with Mongoose ODM
- bcrypt password hashing and express-session
- Chart.js

## Setup
1. Install Node.js (LTS).
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` to your MongoDB Atlas connection string and set a long random `SESSION_SECRET`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.

## Create the administrator
Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` in `.env`, then run:
`npm run seed:admin`

The registration page only creates ordinary registered users. It does not allow visitors to select the admin role.

## Current starter functionality
- Public home, database, graph and contact pages
- Registration, login and logout
- Registered-user-only Messages page
- Admin-only student CRUD page
- Mongoose models for Users, Students, Subjects, Marks and Messages
- Contact form server-side validation
- Session storage in MongoDB

## Still to complete and verify for the assignment
- Add and test sample records for Students, Subjects and Marks.
- Expand CRUD if the final selected table requires additional fields or editing screens.
- Test all role permissions, validation, session behavior and error cases.
- Add CSRF protection and rate limiting before public deployment.
- Configure Render environment variables and test the deployed app.
- Complete the 10+ page PDF documentation with genuine screenshots.
- Ensure both group members make attributable commits and pull requests.

## Security notes
Never commit `.env`, database credentials, real student personal data or passwords. The `.env.example` file contains placeholders only. Use synthetic student records for demonstrations.
