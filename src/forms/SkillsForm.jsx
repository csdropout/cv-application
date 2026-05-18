import { useState } from "react";

export default function SkillsForm() {
  const [skills, setSkills] = useState([]);

  return (
    <form>
      <div>
        <input type="text" />
        <button>Add</button>
      </div>
    </form>
  );
}
