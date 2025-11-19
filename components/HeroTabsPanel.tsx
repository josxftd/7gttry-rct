"use client";

import { FormEvent, useState } from "react";

const tabs = ["Investors", "Developers", "Lenders"];

const filters = [
  {
    label: "Project tech",
    name: "projectTech",
    options: ["High-solids AD", "Wet digestion", "Landfill gas", "Gasification"],
  },
  {
    label: "Region",
    name: "region",
    options: ["North America", "Europe", "LATAM", "APAC"],
  },
  {
    label: "Build stage",
    name: "buildStage",
    options: ["Concept", "Pre-FEED", "Construction", "Operational"],
  },
  {
    label: "Ticket size",
    name: "ticketSize",
    options: [
      "£500k - £1m",
      "£1m - £2m",
      "£2m - £10m",
      "£10m - £50m",
      "£50m+",
    ],
  },
];

export default function HeroTabsPanel() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="hero__panel">
      <div className="panel__tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <form className="panel__filters" onSubmit={handleSubmit}>
        {filters.map((filter) => (
          <label key={filter.label} htmlFor={filter.name}>
            <span>{filter.label}</span>
            <select id={filter.name} name={filter.name} defaultValue={filter.options[0]}>
              {filter.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button type="submit" className="solid full">
          Find partners
        </button>
      </form>
      <div className="panel__note">
        Live dataset refreshed every 6 hours • Export-ready reporting
      </div>
    </div>
  );
}

