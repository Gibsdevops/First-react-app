import { useState } from "react";

function Education({ info, setInfo }) {
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="education">
      <h2>Education</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="school"
            value={info.school}
            onChange={handleChange}
            placeholder="School Name"
            required
          />
          <input
            type="text"
            name="title"
            value={info.title}
            onChange={handleChange}
            placeholder="Title of Study"
            required
          />
          <input
            type="text"
            name="date"
            value={info.date}
            onChange={handleChange}
            placeholder="Date of Study"
            required
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="display-education">
          <p><strong>School:</strong> {info.school}</p>
          <p><strong>Title:</strong> {info.title}</p>
          <p><strong>Date:</strong> {info.date}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Education;