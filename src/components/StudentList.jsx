import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchStudents, deleteStudent, setEditingId, setPage,
} from "../features/students/studentSlice";

const PAGE_SIZE = 5;

export default function StudentList() {
  const dispatch = useDispatch();
  const { list, status, error, searchTerm, departmentFilter, currentPage } =
    useSelector((s) => s.students);

  useEffect(() => {
    if (status === "idle") dispatch(fetchStudents());
  }, [status, dispatch]);

  if (status === "loading")
    return <p className="text-gray-600">Loading students...</p>;

  if (status === "failed")
    return (
      <div className="text-red-600">
        <p>Error: {error}</p>
        <button
          onClick={() => dispatch(fetchStudents())}
          className="mt-2 px-3 py-1 border border-red-300 rounded-lg hover:bg-red-50"
        >
          Retry
        </button>
      </div>
    );

  const filtered = list.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (departmentFilter === "All" || s.department === departmentFilter)
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(currentPage, totalPages);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDelete = (student) => {
    if (window.confirm(`Delete ${student.name}?`)) {
      dispatch(deleteStudent(student.id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Department</th>
            <th className="p-3">Semester</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.length === 0 && (
            <tr>
              <td colSpan="6" className="p-4 text-center text-gray-500">
                No students found.
              </td>
            </tr>
          )}
          {pageItems.map((s) => (
            <tr key={s.id} className="border-t border-gray-200">
              <td className="p-3">{s.id}</td>
              <td className="p-3">{s.name}</td>
              <td className="p-3">{s.email}</td>
              <td className="p-3">{s.department}</td>
              <td className="p-3">{s.semester}</td>
              <td className="p-3 space-x-2">
                <button
                  onClick={() => dispatch(setEditingId(s.id))}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between p-3 border-t border-gray-200">
        <button
          disabled={page === 1}
          onClick={() => dispatch(setPage(page - 1))}
          className="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-40"
        >
          Prev
        </button>
        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => dispatch(setPage(page + 1))}
          className="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}