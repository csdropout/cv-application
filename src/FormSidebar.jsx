import { useState } from "react";
import EducationForm from "./forms/EducationForm.jsx";
import PersonalDetailsForm from "./forms/PersonalDetailsForm.jsx";
import ProjectsForm from "./forms/ProjectsForm.jsx";
import SkillsForm from "./forms/SkillsForm.jsx";
import WorkExperienceForm from "./forms/WorkExperienceForm.jsx";

export default function FormSidebar({
  personalDetails,
  updatePersonalDetails,
  education,
  updateEducation,
  addEducation,
  deleteEducation,
  experience,
  updateExperience,
  addExperience,
  deleteExperience,
  projects,
  updateProject,
  addProject,
  deleteProject,
  skills,
  addSkill,
  deleteSkill,
}) {
  const [isSectionVisible, setIsSectionVisible] = useState({
    personal: true,
    education: false,
    experience: false,
    projects: false,
    skills: false,
  });

  function toggleSectionVisibility(sectionName) {
    setIsSectionVisible({
      ...isSectionVisible,
      [sectionName]: !isSectionVisible[sectionName],
    });
  }

  return (
    <div className="form-sidebar">
      <Section
        title="Personal Details"
        onClick={() => toggleSectionVisibility("personal")}
        isVisible={isSectionVisible["personal"]}
      >
        <PersonalDetailsForm
          details={personalDetails}
          updatePersonalDetails={updatePersonalDetails}
        />
      </Section>
      <Section
        title="Education"
        onClick={() => toggleSectionVisibility("education")}
        isVisible={isSectionVisible["education"]}
      >
        <EducationForm
          education={education}
          updateEducation={updateEducation}
          addEducation={addEducation}
          deleteEducation={deleteEducation}
        />
      </Section>
      <Section
        title="Work Experience"
        onClick={() => toggleSectionVisibility("experience")}
        isVisible={isSectionVisible["experience"]}
      >
        <WorkExperienceForm
          experience={experience}
          updateExperience={updateExperience}
          addExperience={addExperience}
          deleteExperience={deleteExperience}
        />
      </Section>
      <Section
        title="Projects"
        onClick={() => toggleSectionVisibility("projects")}
        isVisible={isSectionVisible["projects"]}
      >
        <ProjectsForm
          projects={projects}
          updateProject={updateProject}
          addProject={addProject}
          deleteProject={deleteProject}
        />
      </Section>
      <Section
        title="Skills"
        onClick={() => toggleSectionVisibility("skills")}
        isVisible={isSectionVisible["skills"]}
      >
        <SkillsForm
          skills={skills}
          addSkill={addSkill}
          deleteSkill={deleteSkill}
        />
      </Section>
    </div>
  );
}

function Section({ title, children, isVisible, onClick }) {
  return (
    <div className="form-section">
      <button className="sidebar-button" onClick={onClick}>
        {title}
      </button>
      {isVisible && <div className="dropdown-content">{children}</div>}
    </div>
  );
}
