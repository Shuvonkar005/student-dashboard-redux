import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm, setDepartmentFilter } from "../features/students/studentSlice";
import { DEPARTMENTS } from "../features/students/studentAPI";

export default function StudentSearch() {
  const dispatch = useDispatch();
  const { searchTerm, departmentFilter } = useSelector((s) => s.students);

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-white"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />
      <select
        className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
        value={departmentFilter}
        onChange={(e) => dispatch(setDepartmentFilter(e.target.value))}
      >
        <option value="All">All Departments</option>
        {DEPARTMENTS.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
    </div>
  );
}