import React, { useState } from "react";
import "../styles/Experience.css";

function Experience() {
  const [isEditing, setIsEditing] = useState(true);
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });

  const handleChange = (e) => {
    setExp({ ...exp, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <div className="section">
      <h2>Practical Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            name="company"
            type="text"
            placeholder="Company Name"
            value={exp.company}
            onChange={handleChange}
          />
          <input
            name="position"
            type="text"
            placeholder="Position Title"
            value={exp.position}
            onChange={handleChange}
          />
          <input
            name="responsibilities"
            type="text"
            placeholder="Main Responsibilities"
            value={exp.responsibilities}
            onChange={handleChange}
          />
          <input
            name="from"
            type="text"
            placeholder="From"
            value={exp.from}
            onChange={handleChange}
          />
          <input
            name="until"
            type="text"
            placeholder="Until"
            value={exp.until}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>Company:</strong> {exp.company}</p>
          <p><strong>Position:</strong> {exp.position}</p>
          <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
          <p><strong>From:</strong> {exp.from}</p>
          <p><strong>Until:</strong> {exp.until}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Experience;
