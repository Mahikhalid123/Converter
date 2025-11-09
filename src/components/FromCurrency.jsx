import React from "react";
import { countryList } from "../countries/codes";

export default function FromCurrency({
  from,
  setFrom,
  openFrom,
  setOpenFrom,
  fromSearch,
  setFromSearch,
}) {
  const filteredList = Object.keys(countryList).filter((code) =>
    code.toLowerCase().includes(fromSearch.toLowerCase())
  );

  return (
    <div className="from">
      <p>From</p>
      <div className="select-container" onClick={() => setOpenFrom((s) => !s)}>
        <img
          src={`https://flagsapi.com/${countryList[from]}/flat/64.png`}
          alt={from}
          style={{ marginRight: 8 }}
        />
        <span>{from}</span>
      </div>

      {openFrom && (
        <div className="dropdown-menu">
          <input
            type="text"
            placeholder="Search..."
            value={fromSearch}
            onChange={(e) => setFromSearch(e.target.value)}
          />
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {filteredList.map((code) => (
              <li
                key={code}
                style={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  padding: "5px 0",
                }}
                onClick={() => {
                  setFrom(code);
                  setOpenFrom(false);
                  setFromSearch("");
                }}
              >
                <img
                  src={`https://flagsapi.com/${countryList[code]}/flat/32.png`}
                  alt={code}
                />
                <span style={{ marginLeft: 8 }}>{code}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
