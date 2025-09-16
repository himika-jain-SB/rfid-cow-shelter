import React, { useState } from "react";

interface Donation {
  id: number;
  donor: string;
  amount: number;
  date: string;
  receiptUrl: string;
}

const Donations: React.FC = () => {
  const [donations] = useState<Donation[]>([
    {
      id: 1,
      donor: "John Doe",
      amount: 5000,
      date: "2025-08-10",
      receiptUrl: "/receipts/receipt1.pdf",
    },
    {
      id: 2,
      donor: "Himika Jain",
      amount: 3000,
      date: "2025-08-12",
      receiptUrl: "/receipts/receipt2.pdf",
    },
    {
      id: 3,
      donor: "Amit Kumar",
      amount: 4500,
      date: "2025-08-15",
      receiptUrl: "/receipts/receipt3.pdf",
    },
  ]);

  return (
    <div className="p-6 bg-[var(--bg)] text-[var(--text)] min-h-screen transition-colors duration-300">
      <h1 className="text-2xl font-bold mb-6">Donations</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-slate-200 dark:border-slate-700 rounded-lg shadow-soft bg-[var(--card)] transition-colors duration-300">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">ID</th>
              <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">Donor Name</th>
              <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">Amount (₹)</th>
              <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">Date</th>
              <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr
                key={donation.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              >
                <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  {donation.id}
                </td>
                <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  {donation.donor}
                </td>
                <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  {donation.amount}
                </td>
                <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  {donation.date}
                </td>
                <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  <a
                    href={donation.receiptUrl}
                    className="text-primary font-semibold hover:underline"
                    download
                  >
                    Download Receipt
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Donations;
