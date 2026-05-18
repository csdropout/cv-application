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

  const updatePersonalDetails = (e, section) => {
    setPersonalDetails({ ...personalDetails, [section]: e.target.value });
  };

  return (
    <div>
      <Header />
      <div className="main-content">
        <FormSidebar
          personalDetails={personalDetails}
          updatePersonalDetails={updatePersonalDetails}
        />
        <Page />
      </div>
    </div>
  );
}
