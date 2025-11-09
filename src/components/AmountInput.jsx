import React from "react";

export default function AmountInput({ amount, setAmount, resetAll }) {
  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      resetAll();
      return;
    }
    setAmount(val);
  };

  return (
    <div className="amount">
      <input
        type="number"
        value={amount}
        onChange={handleChange}
        placeholder="Enter amount"
      />
    </div>
  );
}
