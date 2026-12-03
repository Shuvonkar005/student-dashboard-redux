import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, updateStudent, setEditingId } from "../features/students/studentSlice";
import { DEPARTMENTS } from "../features/students/studentAPI";

const empty = { name: "", email: "", department: DEPARTMENTS[0], semester: 1 };

export default function StudentForm() {
  const dispatch = useDispatch();
  const editing = useSelector((s) =>
    s.students.list.find((st) => st.id === s.students.editingId)
  );
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(editing ?? empty);
  }, [editing]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const data = { ...form, semester: Number(form.semester) };

    if (editing) {
      dispatch(updateStudent(data));
      dispatch(setEditingId(null));
    } else {
      dispatch(addStudent(data));
      setForm(empty);
    }
  };

  const input = "border border-gray-300 rounded-lg px-3 py-2 bg-white w-full";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-3"
    >
      <h2 className="font-semibold text-gray-800">
        {editing ? `Edit Student (ID: ${editing.id})` : "Add New Student"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input className={input} name="name" placeholder="Name"
          value={form.name} onChange={handleChange} required />
        <input className={input} name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />
        <select className={input} name="department"
          value={form.department} onChange={handleChange}>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select className={input} name="semester"
          value={form.semester} onChange={handleChange}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n}>Semester {n}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          {editing ? "Update" : "Add Student"}
        </button>
        {editing && (
          <button
            type="button"
            onClick={() => dispatch(setEditingId(null))}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}