import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    if (editStudent) {
      const updated = students.map((s) =>
        s.id === editStudent.id ? student : s
      );
      setStudents(updated);
      setEditStudent(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const deleteStudent = (index) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    const updated = [...students];
    updated.splice(index, 1);
    setStudents(updated);
  };

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-slate-800 text-white text-center py-8 px-4">
        <h1 className="text-2xl md:text-3xl font-bold">
          Student Registration System
        </h1>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <StudentForm onAdd={addStudent} editData={editStudent} />

        <StudentTable students={students} onDelete={deleteStudent} onEdit={handleEdit}/>
      </main>
    </div>
  );
}

export default App;
