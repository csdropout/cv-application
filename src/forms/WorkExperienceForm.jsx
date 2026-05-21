import { useState } from "react";

export default function WorkExperienceForm({
  experience,
  updateExperience,
  addExperience,
  deleteExperience,
}) {
  const experienceItems = experience.map((exp, index) => {
    return (
      <form key={exp.id}>
        <div className="form-header">
          <h2>Experience #{index + 1}</h2>
          {experience.length > 1 && (
            <button
              className="delete-item-button"
              onClick={() => deleteExperience(exp.id)}
            >
              Delete
            </button>
          )}
        </div>
        <div className="form-row">
          <label>Role</label>
          <input
            type="text"
            value={exp.role}
            onChange={(e) => updateExperience(e, exp.id, "role")}
          />
        </div>
        <div className="form-row">
          <label>Company</label>
          <input
            type="text"
            value={exp.company}
            onChange={(e) => updateExperience(e, exp.id, "company")}
          />
        </div>
        <div className="form-row">
          <label>Start date</label>
          <input
            type="date"
            value={exp.startDate}
            onChange={(e) => updateExperience(e, exp.id, "startDate")}
          />
        </div>
        <div className="form-row">
          <label>End date</label>
          <input
            type="date"
            value={exp.endDate}
            onChange={(e) => updateExperience(e, exp.id, "endDate")}
          />
        </div>
        <div className="form-row">
          <label htmlFor="">Description</label>
          <textarea
            rows="4"
            value={exp.description}
            onChange={(e) => updateExperience(e, exp.id, "description")}
          />
        </div>
      </form>
    );
  });

  return (
    <>
      {experienceItems}
      <button className="add-button" type="button" onClick={addExperience}>
        Add Experience
      </button>
    </>
  );
}
