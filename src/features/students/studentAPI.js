export const DEPARTMENTS = ["CSE", "EEE", "BBA", "English", "Physics"];

export const fetchStudentsAPI = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();

  return data.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    department: DEPARTMENTS[u.id % DEPARTMENTS.length],
    semester: (u.id % 8) + 1,
  }));
};