import React, { useState } from "react";
import AmountInput from "./components/AmountInput";
import FromCurrency from "./components/FromCurrency";
import ToCurrency from "./components/ToCurrency";
import ConvertButton from "./components/ConvertButton";

export default function App() {
  const DEFAULT_FROM = "PKR";
  const DEFAULT_TO = "USD";

  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState(DEFAULT_FROM);
  const [to, setTo] = useState(DEFAULT_TO);
  const [msg, setMsg] = useState("");

  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);
  const [fromSearch, setFromSearch] = useState("");
  const [toSearch, setToSearch] = useState("");

  const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

  const resetAll = () => {
    setAmount("");
    setMsg("");
    setFrom(DEFAULT_FROM);
    setTo(DEFAULT_TO);
    setOpenFrom(false);
    setOpenTo(false);
    setFromSearch("");
    setToSearch("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setMsg("⚠️ Please enter valid amount");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/${from.toLowerCase()}.json`);
      const data = await response.json();
      const rate = data[from.toLowerCase()]?.[to.toLowerCase()];

      if (!rate) {
        setMsg("Conversion not available for selected currencies");
        return;
      }

      const finalAmount = (Number(amount) * rate).toFixed(2);
      setMsg(`${amount} ${from} = ${finalAmount} ${to}`);
    } catch (err) {
      setMsg(err);
    }
  };

  return (
    <div className="container">
      <h2>Currency Converter</h2>
      <form onSubmit={handleSubmit}>
        <AmountInput amount={amount} setAmount={setAmount} resetAll={resetAll} />

        <div className="dropdown">
          <FromCurrency
            from={from}
            setFrom={setFrom}
            openFrom={openFrom}
            setOpenFrom={setOpenFrom}
            fromSearch={fromSearch}
            setFromSearch={setFromSearch}
          />

          <i className="fa-solid fa-arrow-right-arrow-left"></i>

          <ToCurrency
            to={to}
            setTo={setTo}
            openTo={openTo}
            setOpenTo={setOpenTo}
            toSearch={toSearch}
            setToSearch={setToSearch}
          />
        </div>

        <div className="msg">{msg}</div>
        <ConvertButton handleSubmit={handleSubmit} />
      </form>
    </div>
  );
}
