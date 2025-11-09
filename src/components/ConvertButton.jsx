import React from "react";

export default function ConvertButton({ handleSubmit }) {
  return (
    <button type="submit" onClick={handleSubmit}>
      Get Exchange Rate
    </button>
  );
}
