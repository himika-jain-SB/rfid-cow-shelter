import React from "react";
import { useStore } from "@/store/useStore";

const DonorDonations: React.FC = () => {
  const donors = useStore((s) => s.donors);
  const donor = donors.find((d) => d.name === "Dummy Donor");

  if (!donor) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">My Donations</h1>
        <p>No donor found.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-[var(--bg)] text-[var(--text)] min-h-screen transition-colors duration-300">
      <h1 className="text-2xl font-bold mb-6">My Donations</h1>

      {donor.donations && donor.donations.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-slate-200 dark:border-slate-700 rounded-lg shadow-soft bg-[var(--card)] transition-colors duration-300">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  ID
                </th>
                <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  Amount (₹)
                </th>
                <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  Purpose
                </th>
                <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  Date
                </th>
                <th className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                  Receipt
                </th>
              </tr>
            </thead>
            <tbody>
              {donor.donations.map((donation) => (
                <tr
                  key={donation.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-700 transition"
                >
                  <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                    {donation.id}
                  </td>
                  <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                    ₹{donation.amount}
                  </td>
                  <td className="py-3 px-4 border-b border-slate-200 dark:border-slate-700">
                    {donation.purpose}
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
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>You haven’t made any donations yet.</p>
      )}
    </div>
  );
};

export default DonorDonations;
