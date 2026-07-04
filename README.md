# CareerPilot AI

An AI-powered career assistant designed to help students and job seekers analyze their resumes, identify skill gaps, prepare for interviews, and improve their career readiness.

## Project Overview

CareerPilot AI is a full-stack web application that will provide personalized career guidance using artificial intelligence. The platform is being built step by step with a focus on clean architecture, secure authentication, REST APIs, and practical AI integration.

> **Project Status:** 🚧 Currently under active development

## Planned Features

* 🔐 User registration and login with JWT authentication
* 📄 Resume upload and PDF parsing
* 🤖 AI-powered resume analysis
* 🎯 Skill gap detection
* 📊 Personalized career dashboard
* 💼 Job-role-based recommendations
* 🎤 AI interview simulator
* 📈 Interview performance feedback

## Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Vite

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas

### Authentication

* JSON Web Token (JWT)

### Artificial Intelligence

* OpenAI API

### Deployment

* Vercel — Frontend
* Render — Backend

## Project Architecture

```text
User
  |
  v
React Frontend
  |
  | HTTP / REST API Requests
  v
Node.js + Express Backend
  |
  | Database Operations
  v
MongoDB Atlas

AI Features:
Backend → OpenAI API → AI Response → Frontend
```

## Current Project Structure

```text
CareerPilotAI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Development Roadmap

* [x] Initial project setup
* [x] React frontend setup
* [x] Express backend setup
* [x] Basic home page
* [ ] Tailwind CSS setup
* [ ] MongoDB Atlas connection
* [ ] User registration
* [ ] User login
* [ ] JWT authentication
* [ ] Resume upload
* [ ] PDF parsing
* [ ] AI resume analysis
* [ ] Skill gap detection
* [ ] Career dashboard
* [ ] AI interview simulator
* [ ] Frontend deployment
* [ ] Backend deployment

## Local Development

### Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd CareerPilot-AI
```

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

### Run the Backend

Open another terminal:

```bash
cd backend
npm install
node server.js
```

The backend will run on:

```text
http://localhost:5000
```

## Environment Variables

Environment variables will be added as the project grows.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
```

> Never upload the `.env` file or secret API keys to GitHub.

## Learning Objectives

Through this project, I am strengthening my understanding of:

* React and component-based frontend development
* Node.js and Express.js
* MongoDB database integration
* REST API design
* JWT-based authentication
* AI API integration
* Full-stack application architecture
* Git and GitHub workflow
* Cloud deployment

## Future Improvements

* Personalized career roadmaps
* Resume scoring for specific job roles
* Interview history and progress tracking
* Advanced analytics dashboard
* AI-generated learning recommendations

## Author

**Chandra Prakash**

B.Tech Computer Science and Engineering Student

GitHub: Chandraprakash017

---

⭐ This project is being developed step by step as a practical full-stack and AI learning project.
