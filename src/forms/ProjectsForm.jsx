import { useState } from "react";

export default function ProjectsForm() {
  const [projects, setProjects] = useState({
    title: "",
    description: "",
    link: "",
  });

  return (
    <div className="dropdown-content">
      <form>
        <div className="form-header">
          <h2>Project #{1}</h2>
          <button className="delete-item-button">Delete</button>
        </div>
        <div className="form-row">
          <label>Title</label>
          <input type="text" />
        </div>
        <div className="form-row">
          <label htmlFor="">Description</label>
          <textarea rows="4" />
        </div>
        <div className="form-row">
          <label htmlFor="">Project link</label>
          <input type="url" />
        </div>
      </form>
      <button>Add project</button>
      <button>Delete project</button>
    </div>
  );
}
