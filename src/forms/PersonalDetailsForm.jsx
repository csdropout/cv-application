import { useState } from "react";

export default function PersonalDetailsForm() {
  const [details, setDetails] = useState({
    name: "",
    phone: "",
    email: "",
    portfolio: "",
  });

  function handleNameChange(e) {
    setDetails({
      ...details,
      name: e.target.value,
    });
  }

  function handlePhoneChange(e) {
    setDetails({
      ...details,
      phone: e.target.value,
    });
  }

  function handleEmailChange(e) {
    setDetails({
      ...details,
      email: e.target.value,
    });
  }

  function handlePortfolioChange(e) {
    setDetails({
      ...details,
      portfolio: e.target.value,
    });
  }

  return (
    <div className="dropdown-content">
      <form>
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={details.name}
            onChange={handleNameChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="phone">Phone</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={details.phone}
            onChange={handlePhoneChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={details.email}
            onChange={handleEmailChange}
          />
        </div>
        <div className="form-row">
          <label htmlFor="portfolio">Portfolio / Website</label>
          <input
            type="url"
            id="portfolio"
            name="portfolio"
            value={details.portfolio}
            onChange={handlePortfolioChange}
            placeholder="https://github.com/csdropout"
          />
        </div>
      </form>
    </div>
  );
}
