import { useState } from "react";

function Experience({ info, setInfo }) {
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
    <div className="experience">
      <h2>Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="company"
            value={info.company}
            onChange={handleChange}
            placeholder="Company Name"
            required
          />
          <input
            type="text"
            name="position"
            value={info.position}
            onChange={handleChange}
            placeholder="Position Title"
            required
          />
          <input
            type="text"
            name="responsibilities"
            value={info.responsibilities}
            onChange={handleChange}
            placeholder="Main Responsibilities"
            required
          />
          <input
            type="text"
            name="from"
            value={info.from}
            onChange={handleChange}
            placeholder="From (Date)"
            required
          />
          <input
            type="text"
            name="to"
            value={info.to}
            onChange={handleChange}
            placeholder="To (Date)"
            required
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="display-experience">
          <p><strong>Company:</strong> {info.company}</p>
          <p><strong>Position:</strong> {info.position}</p>
          <p><strong>Responsibilities:</strong> {info.responsibilities}</p>
          <p><strong>From:</strong> {info.from}</p>
          <p><strong>To:</strong> {info.to}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}

export default Experience;