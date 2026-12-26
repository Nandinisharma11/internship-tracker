# Internship Tracker

A MERN app that helps students keep track of internship applications, their status and deadlines, instead of scattering them across emails and notes.

## Features
- Add, edit and delete applications
- Change status from the list
- Search by company or role, filter by status
- Validation on client and server, readable error messages

## Technologies
MongoDB, Mongoose, Express 5, React 18, Vite, Node.js, node:test

## Architecture
React (client) → REST API (Express) → Mongoose → MongoDB

    server/src   models, routes, error middleware
    server/test  API validation tests
    client/src   App (state), form, list, API helper

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?search=&status= | List |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Needs Node.js 20+ and MongoDB (local or a MongoDB Atlas connection string).

    cd server
    npm install
    cp .env.example .env     # set MONGO_URI
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev              # open http://localhost:5173

Tests: `cd server && npm test`

## Testing
Automated tests cover validation and error responses. They do not cover database reads and writes.

Manual checks (mark only what you have done):
- [ ] Add, refresh the page, record is still there
- [ ] Edit and change status
- [ ] Delete
- [ ] Search and filter
- [ ] Stop the API and confirm an error is shown

## Known limitations
No login (everyone shares one list), no pagination, no automated database or UI tests.

## Screenshots
TODO

## AI development experience
The starting code was generated with Claude. I then used Code0 for these tasks:

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Trace form to MongoDB | [what it explained] | [files you opened] | [correct, or what was wrong] |
| Test for long notes | [what it added] | [npm test result] | [result] |
| Status counts | [files it changed] | [counts checked by hand] | [result] |
