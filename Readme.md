# Task Collaboration Platform

A full-stack real-time task management system built with the MERN stack.

This application allows teams to create boards, manage tasks across lists, assign users, set deadlines, and collaborate in real-time.

---

## Multi-User Testing

This project is designed for a real-time collaborative multi-user environment.

To fully experience the collaborative features:

1. Before logging in, remove any existing authentication token from localStorage, or use an Incognito/Private window.
2. Open the application in two different browsers (for example, Chrome and Edge), or open one normal window and one Incognito/Private window.
3. Register two separate user accounts (one in each session).
4. Create tasks and assign them between users.
5. Move tasks across lists (Todo, In Progress, Done).
6. Observe real-time updates reflected instantly across both sessions via Socket.io.

Using separate browsers or clearing localStorage ensures authentication tokens are not shared between sessions.

---

## Tech Stack

Frontend:
- React (Vite)
- CSS
- React Router
- Axios
- dnd-kit (Drag & Drop)

Backend:
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- Socket.io (Real-time updates)

---

## Features Implemented

### Authentication
- User signup and login
- JWT-based protected routes
- Token stored in localStorage

### Boards and Lists
- Create multiple boards
- Each board contains three lists:
  - Todo
  - In Progress
  - Done

### Task Management
- Create tasks
- Assign tasks to users
- Set deadlines
- Delete tasks (only by creator)
- Move tasks between lists

### Drag and Drop
- Tasks can be moved across lists using drag and drop
- Implemented using dnd-kit
- Backend updates on drop

### My Tasks View
- Displays only tasks assigned to logged-in user
- Tasks can be updated directly from this view

### Real-Time Updates
- Socket.io integration
- Task creation, movement, and deletion sync across users instantly

### Permission Control
- Only task creator can delete a task

---

## Architecture Overview

### Backend Structure
- MVC pattern
- Separate models:
  - User
  - Board
  - Task
- JWT middleware for route protection
- Socket server integrated with Express

### Frontend Structure

src/
├── components/
├── pages/
├── api/
├── socket.js

- Layout component wraps protected routes
- State managed using React hooks
- Clean separation between Board and MyTasks views

---

## Database Design

Task Model includes:
- title
- boardId
- assignedTo
- createdBy
- list (Todo / In Progress / Done)
- deadline
- timestamps

---

## Running Locally

### Prerequisites
- Ensure MongoDB is installed and running locally.
- This project uses a local MongoDB instance by default.

### Clone Repository

git clone https://github.com/Ayush-Nema1/hintro-assignment.git

---

### Backend Setup

cd backend
npm install

Create a `.env` file inside the backend folder:

MONGODB_URL=mongodb://127.0.0.1:27017/hintro
JWT_SECRET=your_secure_secret_key

For security reasons, actual credentials are not included in this repository.

Run backend:

nodemon src/index.js

Backend runs on:
http://localhost:5000

---

### Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

---

## Future Improvements

- Activity tracking per board
- Task search and filtering
- Pagination for large boards
- Role-based permissions
- UI enhancements and animations
- Unit and integration testing

---

## Design Decisions

- Used drag-and-drop to improve usability
- Kept backend modular for scalability
- Implemented real-time sync to simulate collaborative environment
- Focused on clean architecture over UI-heavy design

---

## Author

Ayush Nema  
Full Stack Developer
