import React from 'react'
import { FcRightDown2,FcRightUp2 } from "react-icons/fc";

function PlusIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 6v12M6 12h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}


function Transactions({setShowPopup,transactionList,settransactionList}) {
  return (
         <div>
          <div className="text-2xl font-semibold text-gray-200 mb-6">
            Transactions
          </div>

          {/* Transaction Items */}
          <div className="space-y-4 overflow-y-scroll h-[300px]">
            {transactionList.map((list, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-[#202631]/90 rounded-2xl px-4 py-4"
              >
                <div className="flex items-center">
                  <div className={`h-6 w-6 bg-[#374151]  rounded-full flex items-center justify-center mr-4 shadow `}>
                    <span className="text-white text-lg">{list.type == "credit"?<FcRightUp2 />:<FcRightDown2 />}</span>
                  </div>
                  <span className={`text-lg ${list.type == "credit"? "text-green-700":"text-red-700"} font-medium`}>
                    {list.note}
                  </span>
                </div>
                <span className="text-lg font-bold text-yellow-200">{list.amount}</span>
              </div>
            ))}
          </div>

          {/* Add Button (fixed position, above content) */}
          <button
            className="absolute flex justify-center items-center bottom-6 right-6 w-16 h-16 bg-[#345179] 
            rounded-full shadow-lg focus:outline-none hover:scale-105 transition-transform z-40"
            onClick={() => setShowPopup(true)}
          >
            <PlusIcon className="w-8 h-8 text-white" />
          </button>
        </div>
  )
}

export default Transactions