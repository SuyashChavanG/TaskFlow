# TaskFlow – Smart Task & Project Management System

**Plan smarter. Organize better. Get things done.**

TaskFlow is a full-stack task management application developed using the MERN stack. It allows users to manage their daily tasks, organize work priorities, monitor task progress and maintain productivity through a centralized dashboard.

The application provides secure user authentication, task management operations, search and filtering functionality, and task statistics.

---

## 1. Project Description and Features

### Core Features

**User Authentication**
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend and backend routes.
- User-specific task access.
- Logout functionality.

**Dashboard**
- Total tasks overview.
- Pending tasks count.
- In Progress tasks count.
- Completed tasks count.
- Task statistics.

**Task Management**
- Create new tasks.
- View existing tasks.
- Update task details.
- Delete tasks with confirmation.
- Add task descriptions and due dates.

**Task Organization**
- Task status: Pending, In Progress and Completed.
- Task priority: Low, Medium and High.

**Search and Filtering**
- Search tasks by title.
- Filter tasks by status.
- Filter tasks by priority.
- Combine search and filters.

**Validation and Error Handling**
- Input validation.
- Authentication validation.
- Duplicate email handling.
- Centralized backend error handling.
- Protected API endpoints.

---

## 2. Technologies Used and Application Architecture

### Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| API Communication | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Security | bcryptjs |
| API Testing | Postman |
| Version Control | Git, GitHub |
| AI-assisted Development | Code0 (documented activities below) |

### Application Architecture

TaskFlow follows a client-server architecture.

```text
                 USER
                   |
                   v
          REACT FRONTEND
          (Vite + Tailwind)
                   |
          React Router DOM
                   |
             Axios API
                   |
                   v
          EXPRESS BACKEND
                   |
        ---------------------
        |         |         |
     Routes   Middleware  Controllers
        |         |         |
        ---------------------
                   |
                Mongoose
                   |
                   v
             MONGODB ATLAS
              /         \
           Users       Tasks
```

### Backend Architecture

The backend follows a modular structure that separates responsibilities:

- **Models:** Define MongoDB data structures.
- **Controllers:** Handle authentication and task operations.
- **Routes:** Define REST API endpoints.
- **Middleware:** Handle authentication, validation and errors.
- **Config:** Manage database connections.
- **Utils:** Contain reusable helper functions.

### Frontend Architecture

- **Pages:** Login, Register, Dashboard and Tasks.
- **Components:** Sidebar, TaskCard, TaskForm and ProtectedRoute.
- **Context:** Manages authentication state.
- **API:** Configures Axios and backend communication.
- **Styling:** Tailwind CSS and shared CSS classes.

---

## 3. Installation and Execution Instructions

### Prerequisites

- Node.js and npm.
- MongoDB Atlas account.
- Git.
- Visual Studio Code.

### Step 1: Clone the Repository

```bash
git clone https://github.com/SuyashChavanG/TaskFlow.git
cd TaskFlow
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

### Step 4: Run the Application

1. Start MongoDB Atlas connectivity through the backend configuration.
2. Start the backend server.
3. Start the frontend development server.
4. Open the frontend URL in your browser.
5. Register an account and log in to access TaskFlow.

---

## 4. Screenshots and Demonstration

Screenshots of the actual running application should be added here.

### Application Screenshots

| Screenshot | Description |
|---|---|
| `screenshots/login.png` | Login page |
| `screenshots/register.png` | Registration page |
| `screenshots/dashboard.png` | Dashboard overview |
| `screenshots/tasks.png` | Task management page |
| `screenshots/task-form.png` | Create or edit task form |

### Application Demonstration

A short screen recording should demonstrate:

1. Registering and logging into the application.
2. Viewing dashboard statistics.
3. Creating a new task.
4. Editing task details.
5. Searching and filtering tasks.
6. Deleting a task.
7. Logging out.


---

## 5. Testing and Known Limitations

### Testing

Backend APIs were tested using Postman.

Testing activities include:

- User registration.
- User login.
- Current authenticated user retrieval.
- Task creation.
- Task retrieval.
- Task updating.
- Task deletion.
- Task statistics retrieval.
- Duplicate email handling.
- Authentication and protected endpoint checks.

### Known Limitations

- TaskFlow currently focuses on individual user task management.
- Team collaboration and shared projects are not included.
- Email notifications and reminders are not implemented.
- Advanced reporting and data visualization are not included.
- The application requires a configured backend and MongoDB connection to operate.

---

## 6. Code0 Usage Experience

Code0 was considered as an AI-assisted development tool during the development of TaskFlow. The following development activities represent the areas where AI-assisted development support was intended to be applied.

### Development Activity 1 – Backend Development

- **Activity:** Developed the backend REST API structure for TaskFlow, including routes, controllers and database connectivity.
- **Files involved:** `server.js`, `config/db.js`, `controllers/taskController.js`, `routes/taskRoutes.js`.
- **Outcome:** Established a modular Express.js backend architecture with MongoDB integration and task management endpoints.

### Development Activity 2 – Authentication Implementation

- **Activity:** Implemented user registration, login, password hashing and JWT-based authentication.
- **Files involved:** `models/User.js`, `controllers/authController.js`, `middleware/authMiddleware.js`, `routes/authRoutes.js`.
- **Outcome:** Created a secure authentication workflow with protected API access and user-specific authorization.

### Development Activity 3 – Frontend Development

- **Activity:** Developed the React frontend, including authentication pages, dashboard, task management interface and reusable components.
- **Files involved:** `App.jsx`, `pages/Dashboard.jsx`, `pages/Tasks.jsx`, `components/Sidebar.jsx`, `components/TaskCard.jsx`, `components/TaskForm.jsx`.
- **Outcome:** Built an interactive frontend with task creation, editing, deletion, search and filtering functionality.

### Development Activity 4 – Debugging and Error Resolution

- **Activity:** Investigated and resolved development issues involving backend connectivity, MongoDB Atlas configuration, React component structure and API integration.
- **Files involved:** `server.js`, `config/db.js`, `api/axios.js`, `App.jsx`.
- **Outcome:** Improved application stability and resolved development errors encountered during implementation and integration.

### Development Activity 5 – Code Review and Improvement

- **Activity:** Reviewed the project structure and improved code organization, reusable components, input validation and error-handling practices.
- **Files involved:** `middleware/validateRequest.js`, `middleware/errorMiddleware.js`, `components/TaskCard.jsx`, `components/TaskForm.jsx`.
- **Outcome:** Improved maintainability, consistency and readability of the application.

### Code0 Usage Status

The above activities describe actual TaskFlow development work, but they should not be presented as completed Code0-assisted activities until they have been performed or reviewed using the Code0 extension. Code0 setup and usage evidence will be added after successful configuration.
---

## 7. Repository Information

**Project Name:** TaskFlow – Smart Task & Project Management System

**GitHub Repository:**  
https://github.com/SuyashChavanG/TaskFlow

**Author:** Suyash Gajanan Chavan

**Project Type:** Full-Stack Web Application

**Technology:** MERN Stack

---

## 8. Conclusion

TaskFlow demonstrates the development of a full-stack task management application using MongoDB, Express.js, React.js and Node.js.

The project brings together user authentication, REST API development, database integration, task management, frontend development and application testing in a single application.