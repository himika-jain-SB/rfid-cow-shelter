import { useStore } from "@/store/useStore";
import { jsPDF } from "jspdf";
import QRCode from "react-qr-code";

export default function DonorDashboard() {
  const donors = useStore((s) => s.donors);
  const donor = donors.find((d) => d.name === "Dummy Donor");

  const handleDownloadReceipt = () => {
    const doc = new jsPDF();
    doc.text("Donation Receipt", 10, 10);
    doc.text(`Donor: ${donor?.name ?? "N/A"}`, 10, 20);
    doc.text(`Total Donated: ₹${donor?.totalDonated ?? 0}`, 10, 30);
    doc.save("receipt.pdf");
  };

  return (
    <div className="space-y-6">
      {/* Bank + QR */}
      <section className="p-4 bg-[var(--card)] rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-2">Shelter Bank Details</h2>
        <p>Bank: ABC Bank</p>
        <p>Account No: 1234567890</p>
        <p>IFSC: ABCD0123456</p>
        <div className="mt-4">
          <QRCode value="https://dummy-payment-link.com" size={128} />
        </div>
        <button onClick={handleDownloadReceipt} className="btn mt-4">
          Download Receipt (PDF)
        </button>
      </section>

      {/* Stats */}
      <section className="p-4 bg-[var(--card)] rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Your Stats</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold">{donor?.totalDonated ?? 0}</p>
            <p className="text-sm text-gray-500">₹ Donated</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{donor?.animalsSponsored?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Animals Sponsored</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{donor?.donations?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Donations Made</p>
          </div>
        </div>
      </section>

      {/* Sponsored animals */}
      <section className="p-4 bg-[var(--card)] rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-2">Your Sponsored Animals</h2>
        {donor?.animalsSponsored?.length ? (
          <ul className="list-disc list-inside space-y-1">
            {donor.animalsSponsored.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
        ) : (
          <p className="text-gray-500">No sponsorships yet.</p>
        )}
      </section>
    </div>
  );
}
