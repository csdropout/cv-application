import { useState } from "react";

export default function EducationForm({
  education,
  updateEducation,
  addEducation,
  deleteEducation,
}) {
  const educationItems = education.map((edu, index) => {
    return (
      <>
        <form key={edu.id}>
          <div className="form-header">
            <h2>Education #{index + 1}</h2>
            {education.length > 1 && (
              <button
                className="delete-item-button"
                onClick={() => deleteEducation(edu.id)}
              >
                Delete
              </button>
            )}
          </div>
          <div className="form-row">
            <label>Institution</label>
            <input
              type="text"
              value={edu.institution}
              onChange={(e) => updateEducation(e, edu.id, "institution")}
            />
          </div>
          <div className="form-row">
            <label>Field of study</label>
            <input
              type="text"
              value={edu.field}
              onChange={(e) => updateEducation(e, edu.id, "field")}
            />
          </div>
          <div className="form-row">
            <label>Grade</label>
            <input
              type="text"
              value={edu.grade}
              onChange={(e) => updateEducation(e, edu.id, "grade")}
            />
          </div>
          <div className="form-row">
            <label>Start date</label>
            <input
              type="date"
              value={edu.startDate}
              onChange={(e) => updateEducation(e, edu.id, "startDate")}
            />
          </div>
          <div className="form-row">
            <label>End date</label>
            <input
              type="date"
              value={edu.endDate}
              onChange={(e) => updateEducation(e, edu.id, "endDate")}
            />
          </div>
        </form>
      </>
    );
  });

  return (
    <>
      {educationItems}
      <button
        className="add-button"
        type="button"
        onClick={() => addEducation()}
      >
        Add Education
      </button>
    </>
  );
}
