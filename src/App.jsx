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

  function updateEducation(e, index, section) {
    const updated = education.map((ed, i) => {
      if (i === index) {
        const copy = education[index];
        copy[section] = e.target.value;
        return copy;
      } else {
        return ed;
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
        />
        <Page />
      </div>
    </div>
  );
}
