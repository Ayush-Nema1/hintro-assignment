# Task Collaboration Platform

A full-stack real-time task management system built with the MERN stack.

This application enables multiple users to create boards, manage tasks across lists, assign tasks, set deadlines, and collaborate in real-time.

---

## Multi-User Testing Guide

This project supports real-time collaboration.

To test multi-user functionality:

1. Open the application in two different browsers (e.g., Chrome and Edge), or use one normal window and one Incognito/Private window.
2. Register two separate user accounts.
3. Log in with both users.
4. Create boards and tasks.
5. Assign tasks between users.
6. Move tasks across lists (Todo, In Progress, Done).
7. Observe real-time updates reflected instantly across both sessions using Socket.io.

Note:
This project uses a local MongoDB instance. Users must register manually when running the project locally.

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
- User signup
- User login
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
- Backend updates triggered on drop

### My Tasks View
- Displays only tasks assigned to the logged-in user
- Tasks can be updated directly from this view

### Real-Time Updates
- Socket.io integration
- Task creation, movement, and deletion sync across connected users instantly

### Permission Control
- Only task creator can delete a task

---

## Architecture Overview

### Backend Structure

- MVC architecture
- Models:
  - User
  - Board
  - Task
- JWT middleware for route protection
- Socket.io integrated with Express
- Each board operates as a real-time room

### Frontend Structure

# Task Collaboration Platform

A full-stack real-time task management system built with the MERN stack.

This application enables multiple users to create boards, manage tasks across lists, assign tasks, set deadlines, and collaborate in real-time.

---

## Multi-User Testing Guide

This project supports real-time collaboration.

To test multi-user functionality:

1. Open the application in two different browsers (e.g., Chrome and Edge), or use one normal window and one Incognito/Private window.
2. Register two separate user accounts.
3. Log in with both users.
4. Create boards and tasks.
5. Assign tasks between users.
6. Move tasks across lists (Todo, In Progress, Done).
7. Observe real-time updates reflected instantly across both sessions using Socket.io.

Note:
This project uses a local MongoDB instance. Users must register manually when running the project locally.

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
- User signup
- User login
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
- Backend updates triggered on drop

### My Tasks View
- Displays only tasks assigned to the logged-in user
- Tasks can be updated directly from this view

### Real-Time Updates
- Socket.io integration
- Task creation, movement, and deletion sync across connected users instantly

### Permission Control
- Only task creator can delete a task

---

## Architecture Overview

### Backend Structure

- MVC architecture
- Models:
  - User
  - Board
  - Task
- JWT middleware for route protection
- Socket.io integrated with Express
- Each board operates as a real-time room

### Frontend Structure

src/
├── components/
├── pages/
├── api/
├── socket.js


- Layout component wraps protected routes
- React Hooks used for state management
- Board and MyTasks views separated for clarity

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

- Node.js installed
- MongoDB installed and running locally

---

### Clone Repository

git clone https://github.com/Ayush-Nema1/hintro-assignment.git


---

### Backend Setup
cd backend
npm install

Create a `.env` file inside the backend folder:
MONGODB_URL=mongodb://127.0.0.1:27017/hintro
JWT_SECRET="kldsfjklsdajlsdjglkkjlkghsklfgkl"


Start backend:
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

## Design Decisions

- Drag-and-drop implemented for intuitive task movement
- Real-time synchronization achieved using Socket.io rooms
- Modular backend structure for maintainability
- Focused on core collaborative functionality within assignment timeframe

---

## Author

Ayush Nema  
Full Stack Developer
