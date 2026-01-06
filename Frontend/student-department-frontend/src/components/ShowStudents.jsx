import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit, FiTrash2, FiSave, FiX, FiSearch, FiUser, FiPhone, FiMail, FiBook } from 'react-icons/fi';
import '../styles/ShowStudents.css';

export default function ShowStudents() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchId, setSearchId] = useState('');
  const [editFields, setEditFields] = useState({
    fname: '',
    lname: '',
    conno: '',
    email: '',
    departmentId: ''
  });
  const [notification, setNotification] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchDepartments();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('http://localhost:9090/api/Students/getallstud');
      setStudents(res.data);
    } catch (err) {
      showNotification('Failed to load students. Please try again.', 'error');
      console.error('Error fetching students:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:9090/api/Departments/getallDepartment');
      setDepartments(res.data);
    } catch (err) {
      console.error('Error fetching departments:', err);
    }
  };

  const handleEditClick = (student) => {
    setEditId(student.id);
    setEditFields({
  fname: String(student.fname || ''),
  lname: String(student.lname || ''),
  conno: String(student.conno || ''),
  email: String(student.email || ''),
  departmentId: String(student.departMod?.id || '')
});

  };

  const handleCancel = () => {
    setEditId(null);
    setEditFields({
      fname: '',
      lname: '',
      conno: '',
      email: '',
      departmentId: ''
    });
  };

  const validateStudentFields = () => {
    if (!editFields.fname.trim()) {
      showNotification('First name is required', 'warning');
      return false;
    }
    if (!editFields.lname.trim()) {
      showNotification('Last name is required', 'warning');
      return false;
    }
    if (!editFields.email.trim()) {
      showNotification('Email is required', 'warning');
      return false;
    }
    if (!editFields.conno.trim()) {
      showNotification('Contact number is required', 'warning');
      return false;
    }
    if (!editFields.departmentId) {
      showNotification('Department is required', 'warning');
      return false;
    }
    return true;
  };

  const handleSave = (student) => {
    if (!validateStudentFields()) return;

    setModalConfig({
      title: "Confirm Changes",
      message: "Are you sure you want to update this student's information?",
      onConfirm: async () => {
        try {
          await Promise.all([
            axios.put('http://localhost:9090/api/Students/updatefname', {
              id: student.id,
              fname: editFields.fname
            }),
            axios.put('http://localhost:9090/api/Students/updateContact', {
              id: student.id,
              conno: editFields.conno
            }),
            axios.put('http://localhost:9090/api/Students/updateDepartment', {
              id: student.id,
               departMod: { id: editFields.departmentId }

            }),
            axios.put('http://localhost:9090/api/Students/updateEmail', {
              id: student.id,
              email: editFields.email
            }),
            axios.put('http://localhost:9090/api/Students/updateLname', {
              id: student.id,
              lname: editFields.lname
            })
          ]);

          fetchStudents();
          setEditId(null);
          showNotification('Student information updated successfully!');
        } catch (err) {
          showNotification('Failed to update student. Please try again.', 'error');
          console.error('Error updating student:', err);
        }
      }
    });
    setShowConfirmModal(true);
  };

  const handleDelete = (id) => {
    setModalConfig({
      title: "Confirm Deletion",
      message: "This will permanently delete the student record. Are you sure?",
      onConfirm: async () => {
        try {
          await axios.delete('http://localhost:9090/api/Students/deletestudent', {
            data: { id }
          });
          fetchStudents();
          showNotification('Student record deleted successfully');
        } catch (err) {
          showNotification('Failed to delete student. Please try again.', 'error');
          console.error('Error deleting student:', err);
        }
      }
    });
    setShowConfirmModal(true);
  };

  const handleSearch = async () => {
    if (!searchId.trim()) {
      showNotification('Please enter a student ID to search', 'warning');
      return;
    }
    setIsLoading(true);
    try {
      const res = await axios.get(`http://localhost:9090/api/Students/getById/${searchId}`);
      setStudents(res.data ? [res.data] : []);
      if (!res.data) {
        showNotification(`No student found with ID: ${searchId}`, 'info');
      }
    } catch (err) {
      showNotification('Error searching for student. Please try again.', 'error');
      console.error('Error fetching student by ID:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSearchId('');
    fetchStudents();
  };

  return (
    <div className="students-container">
      {/* Custom Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          <div className="notification-content">
            <div className="notification-message">{notification.message}</div>
            <div className="notification-progress"></div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{modalConfig.title}</h3>
            </div>
            <div className="modal-body">
              <p>{modalConfig.message}</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-cancel" 
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-confirm" 
                onClick={() => {
                  modalConfig.onConfirm();
                  setShowConfirmModal(false);
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="students-header">
        <div className="header-content">
          <h1><FiUser className="header-icon" /> Student Management</h1>
          <p>View and manage all student records</p>
        </div>
        
        <div className="search-controls">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="number"
              placeholder="Enter student ID..."
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="btn btn-search">
              Search
            </button>
            <button onClick={handleReset} className="btn btn-reset">
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="content-container">
        {isLoading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading student data...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <FiUser size={48} />
            </div>
            <h3>{searchId ? 'No student found' : 'No students enrolled yet'}</h3>
            <p>{searchId ? 'Try a different student ID' : 'Add new students to get started'}</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th><FiMail /> Email</th>
                  <th><FiPhone /> Contact</th>
                  <th><FiBook /> Department</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((stud) => (
                  <tr key={stud.id} className={editId === stud.id ? 'editing-row' : ''}>
                    <td>{stud.id}</td>
                    <td>
                      {editId === stud.id ? (
                        <input
                          className="edit-input"
                          value={editFields.fname}
                          onChange={(e) => setEditFields({ ...editFields, fname: e.target.value })}
                          placeholder="First name"
                        />
                      ) : (
                        stud.fname
                      )}
                    </td>
                    <td>
                      {editId === stud.id ? (
                        <input
                          className="edit-input"
                          value={editFields.lname}
                          onChange={(e) => setEditFields({ ...editFields, lname: e.target.value })}
                          placeholder="Last name"
                        />
                      ) : (
                        stud.lname
                      )}
                    </td>
                    <td>
                      {editId === stud.id ? (
                        <input
                          className="edit-input"
                          value={editFields.email}
                          onChange={(e) => setEditFields({ ...editFields, email: e.target.value })}
                          placeholder="Email"
                          type="email"
                        />
                      ) : (
                        stud.email
                      )}
                    </td>
                    <td>
                      {editId === stud.id ? (
                        <input
                          className="edit-input"
                          value={editFields.conno}
                          onChange={(e) => setEditFields({ ...editFields, conno: e.target.value })}
                          placeholder="Contact no"
                          type="tel"
                        />
                      ) : (
                        stud.conno
                      )}
                    </td>
                    <td>
                      {editId === stud.id ? (
                        <select
                          className="edit-select"
                          value={editFields.departmentId}
                          onChange={(e) => setEditFields({ ...editFields, departmentId: e.target.value })}
                        >
                          <option value="">Select Department</option>
                          {departments.map(dep => (
                            <option key={dep.id} value={dep.id}>{dep.depnamet}</option>
                          ))}
                        </select>
                      ) : (
                        stud.departMod?.depnamet || 'N/A'
                      )}
                    </td>
                    <td className="actions-cell">
                      {editId === stud.id ? (
                        <div className="action-buttons">
                          <button
                            onClick={() => handleSave(stud)}
                            className="btn btn-save"
                            title="Save changes"
                          >
                            <FiSave /> Save
                          </button>
                          <button
                            onClick={handleCancel}
                            className="btn btn-cancel"
                            title="Cancel editing"
                          >
                            <FiX /> Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="action-buttons">
                          <button
                            onClick={() => handleEditClick(stud)}
                            className="btn btn-edit"
                            title="Edit student"
                          >
                            <FiEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(stud.id)}
                            className="btn btn-delete"
                            title="Delete student"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}