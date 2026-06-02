import { useState } from 'react';
import { getDailyReport, getWeeklyReport, getMonthlyReport, getEmployeeReport, getDepartmentReport } from '../api';
import Navbar from '../components/Navbar';

export default function Reports() {
  const [reportType, setReportType] = useState('daily');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    date: '',
    startDate: '',
    endDate: '',
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    employeeNumber: '',
    departmentCode: '',
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      let data;
      switch (reportType) {
        case 'daily':
          if (!filters.date) {
            alert('Please select a date');
            setLoading(false);
            return;
          }
          data = await getDailyReport(filters.date);
          break;
        case 'weekly':
          if (!filters.startDate || !filters.endDate) {
            alert('Please select start and end dates');
            setLoading(false);
            return;
          }
          data = await getWeeklyReport(filters.startDate, filters.endDate);
          break;
        case 'monthly':
          data = await getMonthlyReport(filters.year, filters.month);
          break;
        case 'employee':
          if (!filters.employeeNumber) {
            alert('Please select an employee');
            setLoading(false);
            return;
          }
          data = await getEmployeeReport(filters.employeeNumber);
          break;
        case 'department':
          if (!filters.departmentCode) {
            alert('Please select a department');
            setLoading(false);
            return;
          }
          data = await getDepartmentReport(filters.departmentCode);
          break;
        default:
          break;
      }
      setReportData(data.data);
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Reports</h1>

        {/* Report Type Selection */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Select Report Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {['daily', 'weekly', 'monthly', 'employee', 'department'].map(type => (
              <button
                key={type}
                onClick={() => {
                  setReportType(type);
                  setReportData(null);
                }}
                className={`py-2 px-4 rounded-lg font-semibold transition ${
                  reportType === type
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Filters based on report type */}
          <div className="space-y-4">
            {reportType === 'daily' && (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Select Date</label>
                <input
                  type="date"
                  name="date"
                  value={filters.date}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {reportType === 'weekly' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={filters.startDate}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={filters.endDate}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {reportType === 'monthly' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Year</label>
                  <input
                    type="number"
                    name="year"
                    value={filters.year}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Month</label>
                  <select
                    name="month"
                    value={filters.month}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(m => (
                      <option key={m} value={m}>
                        {new Date(2024, m - 1).toLocaleString('default', { month: 'long' })}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {reportType === 'employee' && (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Employee Number</label>
                <input
                  type="text"
                  name="employeeNumber"
                  placeholder="Enter employee number"
                  value={filters.employeeNumber}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {reportType === 'department' && (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Department Code</label>
                <input
                  type="text"
                  name="departmentCode"
                  placeholder="Enter department code"
                  value={filters.departmentCode}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            <button
              onClick={generateReport}
              disabled={loading}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>

        {/* Report Results */}
        {reportData && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Report Results</h2>
            
            {/* Summary */}
            {reportData.summary && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Total Gross Salary</p>
                  <p className="text-2xl font-bold text-blue-600">
                    ${reportData.summary.totalGross.toFixed(2)}
                  </p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Total Deduction</p>
                  <p className="text-2xl font-bold text-red-600">
                    ${reportData.summary.totalDeduction.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Total Net Salary</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${reportData.summary.totalNet.toFixed(2)}
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm font-semibold">Records Count</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {reportData.summary.employeeCount || reportData.summary.recordCount}
                  </p>
                </div>
              </div>
            )}

            {/* Records Table */}
            {reportData.records && reportData.records.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Employee</th>
                      <th className="px-4 py-3 text-left font-semibold">Position</th>
                      <th className="px-4 py-3 text-left font-semibold">Department</th>
                      <th className="px-4 py-3 text-left font-semibold">Gross Salary</th>
                      <th className="px-4 py-3 text-left font-semibold">Deduction</th>
                      <th className="px-4 py-3 text-left font-semibold">Net Salary</th>
                      <th className="px-4 py-3 text-left font-semibold">Payment Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.records.map((record, idx) => (
                      <tr key={idx} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">
                          {record.firstName} {record.lastName}
                        </td>
                        <td className="px-4 py-3">{record.position}</td>
                        <td className="px-4 py-3">{record.departmentName}</td>
                        <td className="px-4 py-3">${parseFloat(record.grossSalary).toFixed(2)}</td>
                        <td className="px-4 py-3">${parseFloat(record.totalDeduction).toFixed(2)}</td>
                        <td className="px-4 py-3 font-semibold">
                          ${parseFloat(record.netSalary).toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          {new Date(record.monthOfPayment).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {reportData.records && reportData.records.length === 0 && (
              <div className="text-center py-8 text-gray-600">
                No records found for this report.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
