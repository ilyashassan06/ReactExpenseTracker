import { useEffect, useState } from "react";
import Transactions from "./Transactions";
import PopupModel from "./PopupModel";


export default function ExpenseTracker() {
  const [transactionList, settransactionList] = useState(() => {
    const saved = localStorage.getItem("transactionList");
    return saved ? JSON.parse(saved) : [];
  });
  const [showPopup, setShowPopup] = useState(false);
   const [TotalIncome, setTotalIncome] = useState(() => {
    const saved = localStorage.getItem("TotalIncome");
    return saved ? Number(saved) : 0;
  });
  const [Balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("Balance");
    return saved ? Number(saved) : 0;
  });
  const [Debit, setDebit] = useState(() => {
    const saved = localStorage.getItem("Debit");
    return saved ? Number(saved) : 0;
  });

   useEffect(() => {
    localStorage.setItem("transactionList", JSON.stringify(transactionList));
  }, [transactionList]);
  useEffect(() => {
    localStorage.setItem("TotalIncome", TotalIncome);
  }, [TotalIncome]);

  useEffect(() => {
    localStorage.setItem("Balance", Balance);
  }, [Balance]);

  useEffect(() => {
    localStorage.setItem("Debit", Debit);
  }, [Debit]);


  return (
    <div className="min-h-screen bg-gradient-to-br flex justify-center items-start  md:items-center from-[#232a37] via-[#262d39] to-[#1a202c] relative">
      {/* Blur overlay when popup is open */}

      <div
        className={`bg-[#283046]/95 mt-[30px]   p-8 shadow-xl md:w-[600px] w-[90%] rounded-2xl h-[700px] 
        relative z-40 transition-all duration-100 ${
          showPopup ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <h1 className="text-3xl text-gray-100 font-bold text-center mb-4 drop-shadow-lg">
          Expense Tracker
        </h1>

        {/* Total Income */}
        <div className="bg-[#222b34]/80 rounded-2xl p-4 mb-4 flex flex-col items-center">
          <div className="text-lg font-semibold text-gray-100 mb-2">
            Total income
          </div>
          <div className="text-3xl font-bold text-yellow-200">Rs {TotalIncome}</div>
        </div>

        {/* Credit/Debit Section */}
        <div className="bg-[#222b34]/70 rounded-2xl px-6 py-4 mb-4 flex justify-between items-center">
          <div className="flex flex-col items-center">
            <div className="text-lg text-gray-400">Balance</div>
            <div className="text-3xl font-bold text-yellow-200">{Balance}</div>
          </div>
          <div className="h-10 w-px bg-gray-700 mx-8"></div>
          <div className="flex flex-col items-center">
            <div className="text-lg text-gray-400">Debit</div>
            <div className="text-3xl font-bold text-yellow-200">{Debit}</div>
          </div>
        </div>

        {/* Transactions component */}
          <Transactions setShowPopup={setShowPopup} transactionList={transactionList} settransactionList={transactionList}
           />
      </div>

      {/* Popup Modal component */}
      {showPopup && <PopupModel setShowPopup={setShowPopup} settransactionList={settransactionList} transactionList={transactionList} 
       TotalIncome={TotalIncome} setTotalIncome={setTotalIncome} Balance={Balance} setBalance={setBalance}
          Debit={Debit} setDebit={setDebit}/>}
    </div>
  );
}
