import { useState, useEffect } from 'react';
import { getSalaries, getEmployees, createSalary, updateSalary, deleteSalary } from '../api';
import Navbar from '../components/Navbar';

export default function Salaries() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    employeeNumber: '',
    grossSalary: '',
    totalDeduction: '',
    monthOfPayment: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [salRes, empRes] = await Promise.all([
        getSalaries(),
        getEmployees(),
      ]);
      setSalaries(salRes.data);
      setEmployees(empRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateSalary(editingId, formData);
        alert('Salary record updated successfully');
      } else {
        await createSalary(formData);
        alert('Salary record created successfully');
      }
      setFormData({
        employeeNumber: '',
        grossSalary: '',
        totalDeduction: '',
        monthOfPayment: '',
      });
      setShowForm(false);
      setEditingId(null);
      fetchData();
    } catch (error) {
      console.error('Error:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await deleteSalary(id);
        alert('Salary record deleted successfully');
        fetchData();
      } catch (error) {
        console.error('Error:', error);
        alert('Error deleting salary record');
      }
    }
  };

  const calculateNetSalary = (gross, deduction) => {
    return (parseFloat(gross) - parseFloat(deduction)).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Salary Management</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({
                employeeNumber: '',
                grossSalary: '',
                totalDeduction: '',
                monthOfPayment: '',
              });
            }}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg"
          >
            {showForm ? 'Cancel' : 'Add Salary Record'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Edit Salary Record' : 'Add New Salary Record'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Employee</label>
                <select
                  name="employeeNumber"
                  value={formData.employeeNumber}
                  onChange={handleInputChange}
                  disabled={editingId}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp.employeeNumber} value={emp.employeeNumber}>
                      {emp.firstName} {emp.lastName} ({emp.employeeNumber})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Gross Salary</label>
                  <input
                    type="number"
                    name="grossSalary"
                    placeholder="0.00"
                    value={formData.grossSalary}
                    onChange={handleInputChange}
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Total Deduction</label>
                  <input
                    type="number"
                    name="totalDeduction"
                    placeholder="0.00"
                    value={formData.totalDeduction}
                    onChange={handleInputChange}
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
              </div>
              {formData.grossSalary && formData.totalDeduction && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-lg font-semibold text-gray-800">
                    Net Salary: ${calculateNetSalary(formData.grossSalary, formData.totalDeduction)}
                  </p>
                </div>
              )}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Month of Payment</label>
                <input
                  type="date"
                  name="monthOfPayment"
                  value={formData.monthOfPayment}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg"
              >
                {editingId ? 'Update Salary Record' : 'Create Salary Record'}
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Employee</th>
                  <th className="px-4 py-3 text-left font-semibold">Gross Salary</th>
                  <th className="px-4 py-3 text-left font-semibold">Deduction</th>
                  <th className="px-4 py-3 text-left font-semibold">Net Salary</th>
                  <th className="px-4 py-3 text-left font-semibold">Payment Date</th>
                  <th className="px-4 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {salaries.map(sal => (
                  <tr key={sal.salaryId} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{sal.firstName} {sal.lastName}</td>
                    <td className="px-4 py-3">${parseFloat(sal.grossSalary).toFixed(2)}</td>
                    <td className="px-4 py-3">${parseFloat(sal.totalDeduction).toFixed(2)}</td>
                    <td className="px-4 py-3 font-semibold">${parseFloat(sal.netSalary).toFixed(2)}</td>
                    <td className="px-4 py-3">{new Date(sal.monthOfPayment).toLocaleDateString()}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        onClick={() => {
                          setEditingId(sal.salaryId);
                          setFormData({
                            employeeNumber: sal.employeeNumber,
                            grossSalary: sal.grossSalary,
                            totalDeduction: sal.totalDeduction,
                            monthOfPayment: sal.monthOfPayment.split('T')[0],
                          });
                          setShowForm(true);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(sal.salaryId)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
