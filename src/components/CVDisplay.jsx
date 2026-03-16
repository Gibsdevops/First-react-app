function CVDisplay({ general, education, experience }) {
  return (
    <div className="cv-display">
      <h2>Full CV</h2>
      <div>
        <h3>General Info</h3>
        <p><strong>Name:</strong> {general.name}</p>
        <p><strong>Email:</strong> {general.email}</p>
        <p><strong>Phone:</strong> {general.phone}</p>
      </div>
      <div>
        <h3>Education</h3>
        <p><strong>School:</strong> {education.school}</p>
        <p><strong>Title:</strong> {education.title}</p>
        <p><strong>Date:</strong> {education.date}</p>
      </div>
      <div>
        <h3>Experience</h3>
        <p><strong>Company:</strong> {experience.company}</p>
        <p><strong>Position:</strong> {experience.position}</p>
        <p><strong>Responsibilities:</strong> {experience.responsibilities}</p>
        <p><strong>From:</strong> {experience.from}</p>
        <p><strong>To:</strong> {experience.to}</p>
      </div>
    </div>
  );
}

export default CVDisplay;