import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  // Form State
  const [student, setStudent] = useState({
    name: "",
    city: "",
    contact: "",
    address: "",
    country: "",
    grid: "",
  });

  // Students Data
  const [students, setStudents] = useState([]);

  // Edit Index
  const [editIndex, setEditIndex] = useState(null);

  // Success Message
  const [message, setMessage] = useState("");

  // Load data from LocalStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Contact Validation
    if (!/^\d{10}$/.test(student.contact)) {
      alert("Contact Number must be exactly 10 digits.");
      return;
    }

    let updatedStudents = [];

    // Update Student
    if (editIndex !== null) {

      updatedStudents = [...students];
      updatedStudents[editIndex] = student;

      setEditIndex(null);

      setMessage("Student Updated Successfully!");

    } else {

      // Add Student
      updatedStudents = [...students, student];

      setMessage("Student Added Successfully!");
    }

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    // Clear Form
    setStudent({
      name: "",
      city: "",
      contact: "",
      address: "",
      country: "",
      grid: "",
    });

    // Hide Success Message
    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // Edit Student
  const handleEdit = (index) => {
    setStudent(students[index]);
    setEditIndex(index);
  };

  // Delete Student
  const handleDelete = (index) => {

    const updatedStudents = students.filter(
      (item, i) => i !== index
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );
  };

  // Clear All Records
  const clearAll = () => {

    if (window.confirm("Delete all student records?")) {

      setStudents([]);

      localStorage.removeItem("students");
    }
  };

  return (    <div className="container">

      {/* Heading */}
      <h1>Student Information System</h1>

      {/* Success Message */}
      {message && (
        <p className="success">{message}</p>
      )}

      {/* Student Form */}
      <form className="student-form" onSubmit={handleSubmit}>

        <div className="row">
          <input type="text" name="name" placeholder="Student Name" value={student.name}
            onChange={handleChange}required />

          <input type="text" name="city" placeholder="City" value={student.city}
            onChange={handleChange} required />
        </div>

        <div className="row">
          <input type="text" name="contact" placeholder="Contact Number" value={student.contact}
            onChange={handleChange} maxLength="10" required />

          <input type="text" name="country" placeholder="Country" value={student.country}
            onChange={handleChange} required />
        </div>

        <div className="row">
          <input type="text" name="grid" placeholder="GRID" value={student.grid}
            onChange={handleChange} required />
        </div>

        <textarea name="address" placeholder="Address" value={student.address}
          onChange={handleChange} required />

        <button type="submit">
          {editIndex !== null ? "Update Student" : "Add Student"}
        </button>

      </form>

      {/* Student Records */}
      <div className="table-section">

        <div className="table-header">
          <h2>Student Records</h2>

          <button type="button" className="clear-btn"
            onClick={clearAll}>Clear All
          </button>
        </div>

        <table>

          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Country</th>
              <th>GRID</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {students.length > 0 ? (

              students.map((item, index) => (

                <tr key={index}>

                  <td>{item.name}</td>
                  <td>{item.city}</td>
                  <td>{item.contact}</td>
                  <td>{item.address}</td>
                  <td>{item.country}</td>
                  <td>{item.grid}</td>

                  <td>

                    <button type="button" className="edit-btn"
                      onClick={() => handleEdit(index)}>Edit
                    </button>

                    <button type="button" className="delete-btn"
                      onClick={() => handleDelete(index)}>Delete
                    </button>
                  </td>
                </tr>
              ))

            ) : (

              <tr>
                <td colSpan="7">
                  No Student Records Available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;