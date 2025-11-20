import React from "react";
import virtualBookkeeping from "../assets/Virtual Bookkeeping 1.avif";
import accountsReceivables from "../assets/Accounts Receivables and Payable.avif";
import payrollCompliance from "../assets/Payroll and Compliance.avif";

function BusinessEfficiency() {
  return (
        <>
    <div className="py-16 text-center">
          <h1 className="text-4xl font-semibold items-center">Business Efficiency Solutions</h1>
          <div className="w-64 h-0.5 bg-black mx-auto mt-3"></div>
        </div>

        {/* Three Cards */}
        <section className="px-4 py-16 flex justify-center">
          <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={virtualBookkeeping}
                alt="Virtual Bookkeeping"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Virtual Bookkeeping<br />Solutions</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We provide tailored virtual bookkeeping, ensuring accurate records so you can focus on growing your business with confidence.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={accountsReceivables}
                alt="Accounts Receivables and Payable"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Accounts Receivables<br />and Payables</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We manage your receivables and payables to keep finances accurate, improve cash flow, and build trust with customers and vendors.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center">
              <img
                src={payrollCompliance} 
                alt="Payroll and Compliance"
                className="w-full h-52 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-semibold mb-3">Payroll</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                We provide tailored payroll solutions to simplify processes, ensure compliance, and boost employee satisfaction—saving you time and letting you focus on growing your business.
              </p>
              <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-500 hover:text-black w-fit cursor-pointer">
                Read More
              </button>
            </div>
          </div>
        </section>
        </>
     
  );
}

export default BusinessEfficiency;
