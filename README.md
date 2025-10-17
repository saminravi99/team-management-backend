# Team Management Backend

Backend API for the Team Management application built with Node.js, Express, MongoDB, and TypeScript.

## Features

- RESTful API for team management
- CRUD operations for teams
- Team member management
- Approval workflow for managers and directors
- Data validation with Zod
- MongoDB integration with Mongoose
- TypeScript for type safety
- Global error handling

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB connection string:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/team-management
NODE_ENV=development
```

## Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm run build
npm start
```

## API Endpoints

### Teams

- `GET /api/teams` - Get all teams
- `GET /api/teams/:id` - Get a specific team
- `POST /api/teams` - Create a new team
- `PUT /api/teams/:id` - Update a team
- `PATCH /api/teams/:id/status` - Update team approval status
- `DELETE /api/teams/:id` - Delete a team

## Project Structure

```
src/
├── config/         # Configuration files
├── controllers/    # Route controllers
├── middleware/     # Custom middleware
├── models/         # Mongoose models
├── routes/         # API routes
├── schemas/        # Zod validation schemas
└── server.ts       # Application entry point
```

## Technologies Used

- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **TypeScript** - Type safety
- **Zod** - Schema validation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables
