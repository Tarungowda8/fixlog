# FixLog

**Solve it once.** A MERN app that saves the errors you have solved and shows the fix when a similar error returns.

## The problem
Developers often solve an error, forget how, and spend the same time again. Plain text search does not help much, because paths and line numbers change each time.

FixLog does not fix code. It finds solutions that you saved earlier.

## Features
- Sign up, log in and log out
- Add, view, edit and delete fixes, with tags
- Paste an error and see up to five similar saved errors with a match percentage
- Search by title or error text, filter by tag, 10 entries per page
- "This fix worked" counter, used to break ties between equal matches
- Each user sees only their own entries
- Input validation and consistent error messages

## Technologies
- **Frontend:** React, React Router, Axios, Vite
- **Backend:** Node.js, Express, express-validator, express-rate-limit
- **Database:** MongoDB with Mongoose
- **Security:** bcrypt, JWT in an httpOnly cookie, CORS
- **Testing:** Jest, Supertest

## Architecture
    React app  ->  Express API (route -> login check -> validation -> controller)  ->  MongoDB

### How matching works
1. Remove links, file paths, database IDs, dates and long numbers.
2. Split the text into unique lowercase words and drop filler words.
3. Score = shared words / all distinct words (Jaccard similarity).
4. Show the top five with a score of 25% or more.

## Setup
Requirements: Node.js and MongoDB (local or Atlas).

    git clone <your-repository-url>
    cd fixlog

Backend:

    cd server
    npm install
    copy .env.example .env
    npm run dev

Set `MONGO_URI` and `JWT_SECRET` in `server/.env`.

Frontend, in a second terminal:

    cd client
    npm install
    copy .env.example .env
    npm run dev

Open http://localhost:5173. On macOS or Linux, use `cp` instead of `copy`.

## Tests
    cd server
    npm test

The API tests need a local MongoDB and use a separate `fixlog_test` database.

## Screenshots
![Check an error](docs/screenshots/check-error.png)
![My fixes](docs/screenshots/my-fixes.png)
![Add a fix](docs/screenshots/add-fix.png)

## AI development experience
I used Code0 (with OpenRouter free models) for parts of the backend. I also used another AI assistant for planning, the starter structure, login, the entry APIs, the frontend, tests and this README draft.

### Tasks done with Code0
| Task | How it helped | What I verified | Outcome |
| --- | --- | --- | --- |
| User model | Generated the Mongoose schema | Ran a script: email was lowercased and the password hash was hidden | Accepted |
| Registration API | Generated validation, error handling, controller and route | Registered a user and confirmed a duplicate email is rejected | Worked; the controller, routes and rules were later rewritten with the other assistant to add login |
| Catching bad code | Its error wrapper imported something that does not exist, and the controller imported the User model wrongly | Reviewed the previews before approving | Rejected the wrapper and had it rewritten using code from the other assistant; Code0 corrected the import |

I also refused a Code0 command that would have searched my whole disk, and limited it to the project folder.

## Known limitations
- Matching compares words, not meaning, so short errors can match wrongly.
- All of a user's entries are loaded for matching, which suits hundreds, not millions.
- No password reset, email verification or sharing.
- Only login is rate limited.
- A copied login token stays valid until it expires, even after logout.
- Secrets pasted inside an error are saved as typed.