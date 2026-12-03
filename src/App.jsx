import StudentSearch from "./components/StudentSearch";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
        <h1 className="text-2xl font-bold">Student Management Dashboard</h1>
        <StudentForm />
        <StudentSearch />
        <StudentList />
      </div>
    </div>
  );
}