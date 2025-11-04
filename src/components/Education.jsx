import React, { useState } from "react";
import "../styles/Education.css";

function Education() {
  const [isEditing, setIsEditing] = useState(true);
  const [edu, setEdu] = useState({
    school: "",
    study: "",
    date: "",
  });

  const handleChange = (e) => {
    setEdu({ ...edu, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <div className="section">
      <h2>Educational Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            name="school"
            type="text"
            placeholder="School Name"
            value={edu.school}
            onChange={handleChange}
          />
          <input
            name="study"
            type="text"
            placeholder="Title of Study"
            value={edu.study}
            onChange={handleChange}
          />
          <input
            name="date"
            type="text"
            placeholder="Date of Study"
            value={edu.date}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>School:</strong> {edu.school}</p>
          <p><strong>Study:</strong> {edu.study}</p>
          <p><strong>Date:</strong> {edu.date}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Education;
