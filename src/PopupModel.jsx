import React, { useState } from "react";

function PopupModel({ setShowPopup, settransactionList, transactionList,TotalIncome, setTotalIncome,Balance, setBalance,Debit, setDebit }) {
  const [amount, setamount] = useState("");
  const [type, settype] = useState("credit");
  const [note, setnote] = useState("");
 

  const handleClick = () => {
    if (!amount || !note) {
    alert("Please fill all fields before submitting.");
    return;
  }
    const amtNum = Number(amount); // Always convert to number
    const newTransaction = {
      id: Date.now(), // unique id
      amount: amount,
      type: type,
      note: note,
    };

    // Update the list (push new object)
    // Update list in parent and (redundantly, but harmlessly) localStorage
    const newList = [...transactionList, newTransaction];
    settransactionList(newList); // This triggers parent's useEffect to sync to localStorage
   // Correctly update totals (assuming typical income/expense flow)
    if (type === "credit") {
      setTotalIncome(prev => prev + amtNum);
      setBalance(prev => prev + amtNum);
    } else if (type === "debit") {
      setDebit(prev => prev + amtNum);
      setBalance(prev => prev - amtNum);
    }

    // Optional: close popup after adding
    setShowPopup(false);

    // Clear inputs
    setamount("");
    settype("credit");
    setnote("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="bg-[#232b39]/99  rounded-2xl px-7 py-8 shadow-xl w-[90vw] max-w-md flex flex-col gap-4 text-center">
        <div className="text-2xl font-bold text-gray-100 mb-6">
          Enter Amount
        </div>
        <input
          value={amount}
          onChange={(e) => setamount(e.target.value)}
          type="number"
          placeholder="Amount"
          className="block w-full rounded-xl bg-[#2a3140] px-4 py-3 text-lg text-gray-100 
            placeholder-gray-400 border border-transparent focus:border-[#345179] focus:ring-2 
            focus:ring-[#345179]/50 outline-none transition"
        />
        <select
          value={type} // current value of state
          onChange={(e) => settype(e.target.value)}
          className="block w-full rounded-xl bg-[#2a3140] px-4 py-3 text-lg text-gray-100 
            placeholder-gray-400 border border-transparent focus:border-[#345179] focus:ring-2 
            focus:ring-[#345179]/50 outline-none transition"
        >
          <option value="credit">Credit</option>
          <option value="debit">Debit</option>
        </select>
        <input
          value={note}
          onChange={(e) => setnote(e.target.value)}
          type="text"
          placeholder="Enter Note"
          className="block w-full rounded-xl bg-[#2a3140] px-4 py-3 text-lg text-gray-100 
            placeholder-gray-400 border border-transparent focus:border-[#345179] focus:ring-2 
            focus:ring-[#345179]/50 outline-none transition"
          name=""
          id=""
        />
        <button
          onClick={handleClick}
          className="w-full mb-3 bg-[#345179] rounded-xl py-3 text-lg text-white 
            font-bold hover:scale-105 transition-transform"
        >
          Submit
        </button>
        <button
          className="w-full bg-transparent border border-[#345179] rounded-xl py-3 text-lg text-[#345179] font-bold"
          onClick={() => setShowPopup(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PopupModel;
