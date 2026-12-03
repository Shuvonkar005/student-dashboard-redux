# Student Management Dashboard

A React and Redux Toolkit application for managing student records. It supports
full CRUD, search, department filtering, pagination, and fetches initial data
from a public API using `createAsyncThunk`.

## Features
- Add, view, update, and delete students
- Search students by name
- Filter students by department
- Pagination (5 students per page)
- Confirmation dialog before deleting
- Fetch student data from a public API with loading and error messages
- Global state managed with Redux Toolkit (`pending`, `fulfilled`, `rejected`)
- Redux DevTools support

## Technologies Used
- React (Vite)
- Redux Toolkit
- React-Redux
- Tailwind CSS
- JSONPlaceholder API

## Installation
```bash
git clone https://github.com/Shuvonkar005/student-dashboard-redux
cd student-dashboard-redux
npm install
npm run dev
```
Then open the URL shown in the terminal (usually http://localhost:5173).

## Project Structure
```
src/
├── app/
│   └── store.js
├── features/
│   └── students/
│       ├── studentSlice.js
│       └── studentAPI.js
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   └── StudentSearch.jsx
├── App.jsx
└── main.jsx
```

## Screenshots

### Dashboard
![Dashboard](screenshots/home.png)

### Add / Edit Student
![Add or Edit](screenshots/add-edit.png)

### Search and Filter
![Search and Filter](screenshots/search-filter.png)

### Loading State
![Loading](screenshots/loading.png)

### Error State
![Error](screenshots/error.png)

### Redux DevTools
![Redux DevTools](screenshots/devtools.png)