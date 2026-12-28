# BookNest

## Run the project
1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Open the local URL shown by Angular (normally http://localhost:4200).

`npm start` starts both Angular and the JSON Server API.

## Login / Register
- Open `/register` to create a normal user account.
- Open `/login` to sign in.
- Admin email: `admin@booknest.com`
- Admin password: `Admin@123`
- Admin dashboard: `/admin`

Normal users can browse the shelf. Admin users can add, edit and delete books and access the dashboard.

## Important
This is a student/demo frontend authentication flow. Accounts and the current session are stored in browser localStorage, and the demo admin credentials are in the client code. Do not use this authentication for a public production website; production authentication and role checks must be implemented on a secure backend.
