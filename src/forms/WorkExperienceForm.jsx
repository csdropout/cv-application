import { useState } from "react";

export default function WorkExperienceForm() {
  const [experience, setExperience] = useState({
    role: "",
    company: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  return (
    <div className="dropdown-content">
      <form>
        <div className="form-header">
          <h2>Education #{1}</h2>
          <button className="delete-item-button">Delete</button>
        </div>
        <div className="form-row">
          <label>Role</label>
          <input type="text" />
        </div>
        <div className="form-row">
          <label>Company</label>
          <input type="text" />
        </div>
        <div className="form-row">
          <label>Start date</label>
          <input type="date" />
        </div>
        <div className="form-row">
          <label>End date</label>
          <input type="date" />
        </div>
        <div className="form-row">
          <label>Description</label>
          <textarea rows="4" />
        </div>
      </form>
    </div>
  );
}
