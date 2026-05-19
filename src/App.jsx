import { useState } from "react";
import "./App.css";

import Page from "./Page.jsx";
import Header from "./Header.jsx";
import FormSidebar from "./FormSidebar.jsx";

export default App;

function App() {
  const [personalDetails, setPersonalDetails] = useState({
    name: "",
    phone: "",
    email: "",
    portfolio: "",
  });

  function updatePersonalDetails(e, section) {
    setPersonalDetails({ ...personalDetails, [section]: e.target.value });
  }

  const [education, setEducation] = useState([
    {
      id: "1",
      institution: "",
      field: "",
      grade: "",
      startDate: "",
      endDate: "",
    },
  ]);

  function updateEducation(e, id, section) {
    const updated = education.map((edu) => {
      if (edu.id === id) {
        const copy = { ...edu };
        copy[section] = e.target.value;
        return copy;
      } else {
        return edu;
      }
    });
    setEducation(updated);
  }

  function addEducation() {
    setEducation([
      ...education,
      {
        id: crypto.randomUUID(),
        institution: "",
        field: "",
        grade: "",
        startDate: "",
        endDate: "",
      },
    ]);
  }

  function deleteEducation(id) {
    setEducation(education.filter((edu) => edu.id !== id));
  }

  const [projects, setProjects] = useState([
    {
      id: "1",
      title: "",
      description: "",
      link: "",
    },
  ]);

  function updateProject(e, id, section) {
    const updated = projects.map((proj) => {
      if (proj.id === id) {
        const copy = { ...proj };
        copy[section] = e.target.value;
        return copy;
      } else {
        return proj;
      }
    });
    setProjects(updated);
  }

  function addProject() {
    setProjects([
      ...projects,
      {
        id: crypto.randomUUID(),
        title: "",
        description: "",
        link: "",
      },
    ]);
  }

  function deleteProject(id) {
    setProjects(projects.filter((proj) => proj.id !== id));
  }

  const [experience, setExperience] = useState([
    {
      id: "1",
      role: "",
      company: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ]);

  function updateExperience(e, id, section) {
    const updated = experience.map((exp) => {
      if (exp.id === id) {
        const copy = { ...exp };
        copy[section] = e.target.value;
        return copy;
      } else {
        return exp;
      }
    });
    setExperience(updated);
  }

  function addExperience() {
    setExperience([
      ...experience,
      {
        id: crypto.randomUUID(),
        role: "",
        company: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  }

  function deleteExperience(id) {
    setExperience(experience.filter((exp) => exp.id !== id));
  }

  const [skills, setSkills] = useState([]);

  function addSkill(name) {
    setSkills([
      ...skills,
      {
        id: crypto.randomUUID(),
        name,
      },
    ]);
  }

  function deleteSkill(id) {
    setSkills(skills.filter((skill) => skill.id !== id));
  }

  return (
    <div>
      <Header />
      <div className="main-content">
        <FormSidebar
          personalDetails={personalDetails}
          updatePersonalDetails={updatePersonalDetails}
          education={education}
          updateEducation={updateEducation}
          addEducation={addEducation}
          deleteEducation={deleteEducation}
          experience={experience}
          updateExperience={updateExperience}
          addExperience={addExperience}
          deleteExperience={deleteExperience}
          projects={projects}
          updateProject={updateProject}
          addProject={addProject}
          deleteProject={deleteProject}
          skills={skills}
          addSkill={addSkill}
          deleteSkill={deleteSkill}
        />
        <Page
          personalDetails={personalDetails}
          education={education}
          experience={experience}
          projects={projects}
          skills={skills}
        />
      </div>
    </div>
  );
}
