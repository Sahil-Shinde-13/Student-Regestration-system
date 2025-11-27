import { useEffect, useState } from "react";

export default function StudentForm({ onAdd, editData }) {
  const [formData, setFormData] = useState({
    id: null,
    name: "",
    studentId: "",
    email: "",
    contact: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setFormData(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z\s]+$/.test(formData.name.trim()))
      newErrors.name = "Invalid name";

    if (!/^\d+$/.test(formData.studentId.trim()))
      newErrors.studentId = "Invalid Student ID";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim()))
      newErrors.email = "Invalid email";

    if (!/^\d+$/.test(formData.contact.trim()))
      newErrors.contact = "Invalid contact";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onAdd(formData);

    setFormData({
      id: null,
      name: "",
      studentId: "",
      email: "",
      contact: ""
    });

    setErrors({});
  };

  return (
    <section className="bg-white p-6 rounded-lg shadow mb-8">
      <h2 className="text-xl font-semibold mb-4">
        {formData.id ? "Edit Student" : "Register New Student"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {["name", "studentId", "email", "contact"].map((field) => (
          <div key={field}>
            <label className="block font-medium mb-1 capitalize">
              {field === "studentId" ? "Student ID" : field}
            </label>
            <input type="text" name={field} value={formData[field]} onChange={handleChange}
              className="w-full p-2 border rounded"/>
            {errors[field] && (
              <p className="text-red-500 text-sm">{errors[field]}</p>
            )}
          </div>
        ))}

        <button className="bg-blue-500 text-white px-6 py-2 rounded">
          {formData.id ? "Update Student" : "Register Student"}
        </button>
      </form>
    </section>
  );
}
