import { useState } from "react";

export default function SkillsForm({ skills, addSkill, deleteSkill }) {
  function submitHandler(e) {
    e.preventDefault();
    const input = document.querySelector("#skill-input");
    const value = input.value.trim();
    if (value === "") return;

    addSkill(input.value);
    input.value = "";
  }

  const skillItems = skills.map((skill) => {
    return (
      <li className="skill-item" key={skill.id}>
        <span>{skill.name}</span>
        <button
          className="delete-skill-button"
          onClick={() => deleteSkill(skill.id)}
        >
          X
        </button>
      </li>
    );
  });

  return (
    <>
      <form onSubmit={(e) => submitHandler(e)}>
        <div className="skill-form-row">
          <input id="skill-input" type="text" />
          <button type="submit" className="add-skill-button">
            Add
          </button>
        </div>
      </form>
      <ul className="skill-list">{skillItems}</ul>
    </>
  );
}
