import React from "react";

export default function Movement() {
  // Dummy Entry/Exit Logs
  const gateLogs = [
    { id: '1', animalId: 'COW001', animalName: 'Bella', gate: 'North Gate - Entry', timestamp: '2025-09-01 08:30', recordedBy: 'John Doe' },
    { id: '2', animalId: 'COW002', animalName: 'Daisy', gate: 'South Gate - Exit', timestamp: '2025-09-01 09:00', recordedBy: 'Jane Smith' },
    { id: '3', animalId: 'COW001', animalName: 'Bella', gate: 'North Gate - Exit', timestamp: '2025-09-01 18:00', recordedBy: 'John Doe' },
  ];

  // Dummy Shed/Zone Assignment Logs
  const zoneLogs = [
    { id: '1', animalId: 'COW001', animalName: 'Bella', fromZone: 'Pasture 1', toZone: 'Barn A', timestamp: '2025-09-01 18:05', assignedBy: 'John Doe' },
    { id: '2', animalId: 'COW002', animalName: 'Daisy', fromZone: 'Barn B', toZone: 'Pasture 2', timestamp: '2025-09-01 09:05', assignedBy: 'Jane Smith' },
    { id: '3', animalId: 'COW003', animalName: 'Luna', fromZone: 'Pasture 1', toZone: 'Barn C', timestamp: '2025-09-01 08:45', assignedBy: 'John Doe' },
  ];

  return (
    <div className="p-6 space-y-12">
      {/* Entry/Exit Logs */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Gate Entry/Exit Logs</h2>
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Animal ID</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Gate</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Timestamp</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Recorded By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {gateLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.animalId}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.animalName}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.gate}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.timestamp}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.recordedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Shed/Zone Assignment Logs */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Shed/Zone Assignment Tracking</h2>
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Animal ID</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">From Zone</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">To Zone</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Timestamp</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-300">Assigned By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {zoneLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.animalId}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.animalName}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.fromZone}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.toZone}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.timestamp}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100">{log.assignedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
