import React from "react";
import { countryList } from "../countries/codes";

export default function ToCurrency({
  to,
  setTo,
  openTo,
  setOpenTo,
  toSearch,
  setToSearch,
}) {
  const filteredList = Object.keys(countryList).filter((code) =>
    code.toLowerCase().includes(toSearch.toLowerCase())
  );

  return (
    <div className="to">
      <p>To</p>
      <div className="select-container" onClick={() => setOpenTo((s) => !s)}>
        <img
          src={`https://flagsapi.com/${countryList[to]}/flat/64.png`}
          alt={to}
          style={{ marginRight: 8 }}
        />
        <span>{to}</span>
      </div>

      {openTo && (
        <div className="dropdown-menu">
          <input
            type="text"
            placeholder="Search..."
            value={toSearch}
            onChange={(e) => setToSearch(e.target.value)}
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
                  setTo(code);
                  setOpenTo(false);
                  setToSearch("");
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
