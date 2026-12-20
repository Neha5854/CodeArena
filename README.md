# CodeArena – Online Coding Platform

CodeArena is a full-stack online coding platform where users can practice programming problems, write code in multiple languages, execute solutions, and submit them against test cases.

## Features

- User registration and login with JWT authentication.
- Browse coding problems by difficulty.
- Search and filter problems.
- Monaco Editor for writing code.
- Support for JavaScript, Python, Java, and C++.
- Run code and view execution results.
- Submit solutions against test cases.
- Background submission processing using Redis and BullMQ.
- Dashboard with submission statistics and problem-solving progress.
- Responsive user interface with light and dark themes.
## Screenshots
### Home Page
![CodeArena Home Page](Screenshots/home.png)

### Coding Editor
![CodeArena Editor](Screenshots/editor.png)

### User Dashboard
![CodeArena Dashboard](Screenshots/dashboard.png)

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Monaco Editor
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- BullMQ
- Redis

### Code Execution
- Judge0 Community Edition
- Docker

## Project Structure

```text
CodeArena/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── queues/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── workers/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Supported Programming Languages

| Language | Execution Engine |
|---|---|
| JavaScript | Node.js |
| Python | Python 3 |
| Java | OpenJDK |
| C++ | GCC |

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Neha5854/CodeArena.git
cd CodeArena
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JUDGE0_URL=http://127.0.0.1:2358
JUDGE0_AUTH_TOKEN=your_judge0_auth_token
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Install frontend dependencies

Open another terminal:

```bash
cd CodeArena/frontend
npm install
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

### 6. Start Redis and Judge0

Redis and Judge0 must be running for background submission processing and code execution.

Configure them locally using Docker Desktop and the appropriate Judge0 configuration.

## Code Execution Workflow

1. A user selects a coding problem.
2. The user writes a solution in the Monaco Editor.
3. The frontend sends the code to the backend.
4. The backend creates a submission.
5. BullMQ queues the submission using Redis.
6. A background worker processes the submission.
7. Judge0 executes the submitted code in an isolated execution environment.
8. The result is stored in MongoDB and returned to the user.

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects user-specific endpoints.
- Environment variables are used for sensitive configuration.
- Code execution is delegated to Judge0 rather than executed directly by the application server.

## Future Improvements

- Expand the coding problem collection.
- Add user rankings and leaderboards.
- Improve submission history and analytics.
- Add more test coverage and performance monitoring.
- Deploy the application with hardened code execution infrastructure.

## Author

**Neha Kumari**

GitHub: [Neha5854](https://github.com/Neha5854)

---

*CodeArena – Practice. Code. Improve.*