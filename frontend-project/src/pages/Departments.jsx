import { useState, useEffect } from 'react';
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from '../api';
import Navbar from '../components/Navbar';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCode, setEditingCode] = useState(null);
  const [formData, setFormData] = useState({
    departmentCode: '',
    departmentName: '',
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await getDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
      alert('Error fetching departments');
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
      if (editingCode) {
        await updateDepartment(editingCode, formData);
        alert('Department updated successfully');
      } else {
        await createDepartment(formData);
        alert('Department created successfully');
      }
      setFormData({ departmentCode: '', departmentName: '' });
      setShowForm(false);
      setEditingCode(null);
      fetchDepartments();
    } catch (error) {
      console.error('Error:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (code) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await deleteDepartment(code);
        alert('Department deleted successfully');
        fetchDepartments();
      } catch (error) {
        console.error('Error:', error);
        alert('Error deleting department');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Departments</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingCode(null);
              setFormData({ departmentCode: '', departmentName: '' });
            }}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg"
          >
            {showForm ? 'Cancel' : 'Add Department'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">
              {editingCode ? 'Edit Department' : 'Add New Department'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Department Code</label>
                <input
                  type="text"
                  name="departmentCode"
                  placeholder="e.g., DEPT001"
                  value={formData.departmentCode}
                  onChange={handleInputChange}
                  disabled={editingCode}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Department Name</label>
                <input
                  type="text"
                  name="departmentName"
                  placeholder="e.g., Human Resources"
                  value={formData.departmentName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg"
              >
                {editingCode ? 'Update Department' : 'Create Department'}
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map(dept => (
              <div key={dept.departmentCode} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{dept.departmentName}</h3>
                <p className="text-gray-600 text-sm mb-4">Code: {dept.departmentCode}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingCode(dept.departmentCode);
                      setFormData(dept);
                      setShowForm(true);
                    }}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(dept.departmentCode)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
