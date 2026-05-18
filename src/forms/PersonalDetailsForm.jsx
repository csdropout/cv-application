import { useState } from "react";

export default function PersonalDetailsForm({
  details,
  updatePersonalDetails,
}) {
  return (
    <form>
      <div className="form-row">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={details.name}
          onChange={(e) => updatePersonalDetails(e, "name")}
        />
      </div>
      <div className="form-row">
        <label htmlFor="phone">Phone</label>
        <input
          type="text"
          id="phone"
          name="phone"
          value={details.phone}
          onChange={(e) => updatePersonalDetails(e, "phone")}
        />
      </div>
      <div className="form-row">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={details.email}
          onChange={(e) => updatePersonalDetails(e, "email")}
        />
      </div>
      <div className="form-row">
        <label htmlFor="portfolio">Portfolio / Website</label>
        <input
          type="url"
          id="portfolio"
          name="portfolio"
          value={details.portfolio}
          onChange={(e) => updatePersonalDetails(e, "portfolio")}
          placeholder="https://github.com/csdropout"
        />
      </div>
    </form>
  );
}
