# StudentHub project plan

## Project identity
- Project: StudentHub
- Student: Chika Chinedu
- Neptun code: BYQJBV
- Partner: To be confirmed
- Partner Neptun code: To be confirmed
- Theme: Light academic dashboard

## Data collections
1. Students
2. Subjects
3. Marks
Supporting collections: Users and Messages.

## Suggested collaboration
Split work based on actual contributions. Use feature branches and pull requests. Do not attribute work to a member who did not perform it. Each member should create commits using their own Git identity.

## Requirement mapping
- Responsive theme: shared EJS layout and responsive CSS
- Authentication: register/login/logout, bcrypt, sessions
- Roles: unauthenticated visitor, registered user, admin
- Mainpage: `views/home.ejs`
- Database: `routes/pages.js` and the three academic models
- Contact: `routes/contact.js`, `models/Message.js`
- Messages: authenticated route `/messages`
- Graph: `/graph` with Chart.js
- CRUD: admin-only `/admin`
- Render: configure after local tests
- GitHub: create a new public repository and maintain real development history
- Documentation: create at least 10 pages with screenshots and implementation explanations

## Important
This is a starter scaffold, not proof that every assignment criterion has passed. Test locally and on Render, add sample data, and document the final implementation.
