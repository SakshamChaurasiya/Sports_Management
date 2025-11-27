# CDGI Sports & Event Management System

## Project Overview
This is a full-stack web application for managing sports trials, teams, and non-technical events at Chameli Devi Group of Institutions.

## Tech Stack
- **Frontend**: Next.js 13+ (App Router), Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local or Atlas URI)

## Setup Instructions

### 1. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Create a `.env` file in the `server` directory.
   - Add the following:
     ```env
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/cdgi_sports_db
     JWT_SECRET=your_super_secret_key_change_this_in_production
     ```
4. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

## User Roles & Credentials
Since there is no initial seeder script, you can register a new user as a 'Student' via the Register page.
To create an Admin or Coordinator, you can manually update the `role` field in the MongoDB `users` collection to `super_admin`, `sports_officer`, or `coordinator`.

## Features
- **Sports**: View sports, apply for trials, view trial schedules.
- **Events**: Create events, manage budgets, approval workflows.
- **Dashboards**: Role-specific dashboards for Students, Coordinators, and Admins.
- **Contractors**: Manage contractor quotations (Backend API ready).

## API Documentation
- `POST /api/auth/register`: Register new user
- `POST /api/auth/login`: Login
- `GET /api/sports`: List all sports
- `POST /api/sports`: Create sport (Admin)
- `GET /api/events`: List events
- `POST /api/events`: Create event
