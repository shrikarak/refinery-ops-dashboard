
# RefineryOps Dashboard

The **RefineryOps Dashboard** is a full-stack web application designed to provide a centralized interface for managing and monitoring oil refinery equipment. This prototype focuses on equipment status tracking, maintenance logging, and anomaly reporting.

## Features

- **Central Dashboard**: At-a-glance overview of equipment status and active anomalies.
- **Equipment Management**: Full CRUD (Create, Read, Update, Delete) functionality for refinery equipment.
- **Maintenance Logging**: Keep a historical record of all maintenance activities for each piece of equipment.
- **Anomaly Reporting**: Manually report anomalies like leaks or unusual noises.
- **Simulated Anomaly Detection**: Automatically flags equipment with overdue maintenance.
- **Role-Based Access**: Simple authentication system with 'manager' and 'operator' roles. Managers have full CRUD access.
- **Responsive UI**: A modern and responsive user interface built with React and Material-UI.

## Technology Stack

- **Frontend**: React (TypeScript), Material-UI, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: SQLite

## Setup and Installation

### Prerequisites

- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/[YOUR_USERNAME]/refinery-ops-dashboard.git
cd refinery-ops-dashboard
```

### 2. Backend Setup

```bash
cd server
npm install
npm run dev
```
The backend server will start on `http://localhost:3001`.

### 3. Frontend Setup

In a new terminal window:
```bash
cd client
npm install
npm start
```
The frontend development server will start on `http://localhost:3000`.

## Usage

1.  Open your browser and navigate to `http://localhost:3000`.
2.  Log in using one of the default credentials:
    -   **Username**: `manager`, **Password**: `password` (full access)
    -   **Username**: `operator`, **Password**: `password` (view-only access)
3.  Explore the dashboard, view equipment details, and add maintenance logs or anomalies.

## Deployment Guide

For production, you can build the React app and have the Express server serve the static files.

### 1. Build the React App

```bash
cd client
npm run build
```

### 2. Modify the Backend

Update your `server/src/index.js` to serve the static files from the `client/build` directory:

```javascript
// Add after app.use(express.json());
app.use(express.static('../client/build'));

// Add at the end of the file, to serve the app
app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../../client/build', 'index.html'));
});
```
*You will also need to `const path = require('path');` at the top of the file.*

### 3. Run the Production Server

From the `server` directory:

```bash
npm start
```
The application will now be served from `http://localhost:3001`.


## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
Copyright (c) 2026 Shrikara Kaudambady.

## Keywords
oil refinery, management, dashboard, maintenance, anomaly detection, equipment tracking, full-stack, react, nodejs, express, sqlite, web application, industrial management
