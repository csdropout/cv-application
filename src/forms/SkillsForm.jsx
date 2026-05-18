import { useState } from "react";

export default function SkillsForm() {
  const [skills, setSkills] = useState([]);

  return (
    <div className="dropdown-content">
      <form>
        <div>
          <input type="text" />
          <button>Add</button>
        </div>
      </form>
    </div>
  );
}
