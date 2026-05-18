import { useState } from "react";
import EducationForm from "./forms/EducationForm.jsx";
import PersonalDetailsForm from "./forms/PersonalDetailsForm.jsx";
import ProjectsForm from "./forms/ProjectsForm.jsx";
import SkillsForm from "./forms/SkillsForm.jsx";
import WorkExperienceForm from "./forms/WorkExperienceForm.jsx";

export default function FormSidebar() {
  const [visibleSections, setVisibleSections] = useState({
    personal: true,
    education: false,
    experience: false,
    projects: false,
    skills: false,
  });

  return (
    <div className="form-sidebar">
      <button className="sidebar-button">Personal Details</button>
      <PersonalDetailsForm />
      <button className="sidebar-button">Education</button>
      <EducationForm />
      <button className="sidebar-button">Work Experience</button>
      <WorkExperienceForm />
      <button className="sidebar-button">Projects</button>
      <ProjectsForm />
      <button className="sidebar-button">Skills</button>
      <SkillsForm />
    </div>
  );
}
