import { useState } from "react";

export default function EducationForm({ education, updateEducation }) {
  return (
    <>
      <form>
        <div className="form-header">
          <h2>Education #{1}</h2>
          <button className="delete-item-button">Delete</button>
        </div>
        <div className="form-row">
          <label>Institution</label>
          <input
            type="text"
            value={education[0].institution}
            onChange={(e) => updateEducation(e, 0, "institution")}
          />
        </div>
        <div className="form-row">
          <label>Field of study</label>
          <input
            type="text"
            value={education[0].field}
            onChange={(e) => updateEducation(e, 0, "field")}
          />
        </div>
        <div className="form-row">
          <label>Grade</label>
          <input
            type="text"
            value={education[0].grade}
            onChange={(e) => updateEducation(e, 0, "grade")}
          />
        </div>
        <div className="form-row">
          <label>Start date</label>
          <input
            type="date"
            value={education[0].startDate}
            onChange={(e) => updateEducation(e, 0, "startDate")}
          />
        </div>
        <div className="form-row">
          <label>End date</label>
          <input
            type="date"
            value={education[0].endDate}
            onChange={(e) => updateEducation(e, 0, "endDate")}
          />
        </div>
      </form>
      <button>Add education</button>
    </>
  );
}
