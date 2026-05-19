export default Page;

function Page({ personalDetails, education, experience, projects, skills }) {
  function formatDate(dateString) {
    let [year, month, _] = dateString.split("-");
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return monthNames[parseInt(month) - 1] + " " + year;
  }

  const educationItems = education.map((edu) => {
    if (!edu.institution) return null;
    return (
      <div className="cv-item" key={edu.id}>
        <div className="cv-item-header">
          <h2>{edu.institution}</h2>
          {(edu.startDate || edu.endDate) && (
            <span className="cv-item-date">
              {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
            </span>
          )}
        </div>
        {edu.field && <p>{edu.field}</p>}
        {edu.grade && <p>Grade: {edu.grade}</p>}
      </div>
    );
  });

  const experienceItems = experience.map((exp) => {
    if (!exp.role && !exp.company) return null;
    return (
      <div className="cv-item" key={exp.id}>
        <div className="cv-item-header">
          <h2 className="cv-item-heading">{exp.role}</h2>
          {(exp.startDate || exp.endDate) && (
            <span className="cv-item-date">
              {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
            </span>
          )}
        </div>
        <p>{exp.company}</p>
        <p className="cv-description">{exp.description}</p>
      </div>
    );
  });

  const projectItems = projects.map((proj) => {
    if (!proj.title) return null;
    return (
      <div className="cv-item" key={proj.id}>
        <h2>{proj.title}</h2>
        <p className="cv-description">{proj.description}</p>
        {/* {proj.link && <a href={proj.link}>See more</a>} */}
      </div>
    );
  });

  const skillItems = skills.map((skill) => {
    return (
      <li className="cv-skill-item" key={skill.id}>
        {skill.name}
      </li>
    );
  });

  return (
    <div className="page">
      <div className="cv-header">
        <h1>{personalDetails.name || "Your Name"}</h1>
        <div className="cv-contact-details">
          {personalDetails.phone && <span>{personalDetails.phone}</span>}
          {personalDetails.email && <span>{personalDetails.email}</span>}
        </div>
        {personalDetails.portfolio && <span>{personalDetails.portfolio}</span>}
      </div>
      {education.some((edu) => edu.institution !== "") && (
        <div className="cv-education">
          <h1 className="cv-section-heading">Education</h1>
          {educationItems}
        </div>
      )}
      {experience.some((exp) => exp.role !== "") && (
        <div className="cv-experience">
          <h1 className="cv-section-heading">Experience</h1>
          {experienceItems}
        </div>
      )}
      {projects.some((proj) => proj.title !== "") && (
        <div className="cv-projects">
          <h1 className="cv-section-heading">Projects</h1>
          {projectItems}
        </div>
      )}
      {skills.some((s) => s.name !== "") && (
        <div className="cv-skills">
          <h1 className="cv-section-heading">Skills</h1>
          <ul className="cv-skill-list">{skillItems}</ul>
        </div>
      )}
    </div>
  );
}
