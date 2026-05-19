import { useState } from "react";

export default function ProjectsForm({
  projects,
  updateProject,
  addProject,
  deleteProject,
}) {
  const projectItems = projects.map((proj, index) => {
    return (
      <>
        <form key={proj.id}>
          <div className="form-header">
            <h2>Project #{index + 1}</h2>
            {projects.length > 1 && (
              <button
                className="delete-item-button"
                onClick={() => deleteProject(proj.id)}
              >
                Delete
              </button>
            )}
          </div>
          <div className="form-row">
            <label>Title</label>
            <input
              type="text"
              value={proj.title}
              onChange={(e) => updateProject(e, proj.id, "title")}
            />
          </div>
          <div className="form-row">
            <label htmlFor="">Description</label>
            <textarea
              rows="4"
              value={proj.description}
              onChange={(e) => updateProject(e, proj.id, "description")}
            />
          </div>
          <div className="form-row">
            <label htmlFor="">Project link</label>
            <input
              type="url"
              value={proj.link}
              onChange={(e) => updateProject(e, proj.id, "link")}
            />
          </div>
        </form>
        {index === projects.length - 1 && (
          <button type="button" onClick={addProject}>
            Add Project
          </button>
        )}
      </>
    );
  });
  return <>{projectItems}</>;
}
