export default function StudentTable({ students, onDelete, onEdit }) {
  return (
    <section className="bg-white p-4 rounded-lg shadow overflow-auto">
      <h2 className="text-xl font-semibold mb-4">Registered Students</h2>

      <table className="w-full border-collapse min-w-[600px]">
        <thead className="bg-slate-800 text-white">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Student ID</th>
            <th className="p-3">Email</th>
            <th className="p-3">Contact</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.id} className="border-b">
              <td className="p-3">{student.name}</td>
              <td className="p-3">{student.studentId}</td>
              <td className="p-3">{student.email}</td>
              <td className="p-3">{student.contact}</td>
              <td className="p-3 flex gap-2">
                <button onClick={() => onEdit(student)}
                  className="bg-yellow-400 px-3 py-1 rounded">
                  Edit
                </button>

                <button onClick={() => onDelete(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
