import { useState } from "react";

export default function EducationForm() {
  const [education, setEducation] = useState({
    institution: "",
    field: "",
    grade: "",
    startDate: "",
    endDate: "",
  });

  return (
    <div className="dropdown-content">
      <form>
        <div className="form-header">
          <h2>Education #{1}</h2>
          <button className="delete-item-button">Delete</button>
        </div>
        <div className="form-row">
          <label>Institution</label>
          <input type="text" value={education.institution} />
        </div>
        <div className="form-row">
          <label>Field of study</label>
          <input type="text" value={education.field} />
        </div>
        <div className="form-row">
          <label>Grade</label>
          <input type="text" value={education.grade} />
        </div>
        <div className="form-row">
          <label>Start date</label>
          <input type="date" value={education.startDate} />
        </div>
        <div className="form-row">
          <label>Start date</label>
          <input type="date" value={education.endDate} />
        </div>
      </form>
      <button>Add education</button>
    </div>
  );
}
