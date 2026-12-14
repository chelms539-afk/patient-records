# Patient Records System

I built this project to get more comfortable with JavaScript, React, and Node.js. It's a simple patient management application that allows users to add, edit, delete, and search for patient records stored in a MySQL database.

## Technologies Used

- React
- JavaScript
- Node.js
- Express
- MySQL
- HTML/CSS

## Features

- Add, edit, and delete patient records
- Search for patients by name
- Store records persistently using MySQL
- Input validation and error handling
- Responsive user interface

## Running the Project Locally

### Database Setup

Run `database/schema.sql` in MySQL to create the database and patients table.

Create a user for the application:

```sql
CREATE USER 'patient_app'@'localhost'
IDENTIFIED BY 'your_password';

GRANT SELECT, INSERT, UPDATE, DELETE
ON patient_records.*
TO 'patient_app'@'localhost';
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Enter your database user's password in the `.env` file. Depending on your MySQL installation, you may also need to change the socket path in `db.js`.

```bash
npm start
```

### Frontend

Open a separate terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The application should now be running at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/patients | Get all patients |
| GET | /api/patients/:id | Get a specific patient |
| POST | /api/patients | Add a patient |
| PUT | /api/patients/:id | Update a patient |
| DELETE | /api/patients/:id | Delete a patient |

## Challenges I Ran Into

One of the things I struggled with at first was asynchronous JavaScript, especially callbacks and promises. I spent some time going through smaller examples before working with API requests. Once I understood the order in which asynchronous code executes, working with async/await started to make a lot more sense.

I also had trouble getting React to display data from the backend. I ended up testing the API separately using curl and checking the browser console to narrow down where the problem was coming from. This helped me better understand how the frontend and backend communicate.

Another issue I ran into was connecting Node.js to MySQL. After dealing with a few authentication errors, I switched to a local Unix socket and created a separate database user with limited permissions. I also learned how to use environment variables to keep database credentials out of my source code.

While implementing the edit functionality, I noticed that editing a patient was actually creating a new record. I fixed this by keeping track of which patient was being edited and using that information to determine whether to send a POST or PUT request.

## What I Learned

Before starting this project, most of my backend development experience was with Python and Flask. I wanted to branch out and learn how to build something similar using JavaScript.

I started with a basic Express server and stored patient records in an array. Once I had the API working, I built the React frontend and eventually replaced the array with a MySQL database. Building it in smaller steps made the process much easier to understand and debug.

Overall, this project helped me become more comfortable with JavaScript, React state management, REST APIs, asynchronous programming, and connecting the different parts of a full-stack application.

This is a personal learning project and uses fictional patient data.