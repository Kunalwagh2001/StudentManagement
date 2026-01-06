import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit, FiTrash2, FiSave, FiX, FiAlertTriangle, FiSearch, FiPlus, FiDatabase } from 'react-icons/fi';
import '../styles/ShowDepartments.css';

export default function ShowDepartments() {
  const [departments, setDepartments] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editFields, setEditFields] = useState({
    depnamet: '',
    intake: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newDepartment, setNewDepartment] = useState({
    depnamet: '',
    intake: ''
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const fetchDepartments = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get("http://localhost:9090/api/Departments/getallDepartment");
      setDepartments(res.data);
    } catch (err) {
      showNotification("Failed to load departments", 'error');
      console.error("Error fetching departments:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredDepartments = departments.filter(dep => 
    dep.depnamet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dep.id.toString().includes(searchTerm) ||
    dep.intake.toString().includes(searchTerm)
  );

  const handleAddClick = () => {
    setIsAdding(true);
    setNewDepartment({ depnamet: '', intake: '' });
  };

  const handleAddCancel = () => {
    setIsAdding(false);
  };

  const handleAddSave = async () => {
    if (!newDepartment.depnamet.trim() || newDepartment.intake === '') {
      showNotification("Please fill in both department name and intake", 'warning');
      return;
    }

    try {
      await axios.post('http://localhost:9090/api/Departments/addDepartment', {
        depnamet: newDepartment.depnamet,
        intake: newDepartment.intake
      });
      showNotification("Department added successfully");
      fetchDepartments();
      setIsAdding(false);
    } catch (err) {
      showNotification("Failed to add department", 'error');
      console.error('Error adding department:', err);
    }
  };

  const handleEditClick = (dep) => {
    setEditId(dep.id);
    setEditFields({
      depnamet: dep.depnamet,
      intake: dep.intake
    });
  };

  const handleCancel = () => {
    setEditId(null);
  };

  const handleSave = async (dep) => {
    if (!editFields.depnamet.trim() || editFields.intake === '') {
      showNotification("Please fill in both department name and intake", 'warning');
      return;
    }

    setModalConfig({
      title: "Confirm Changes",
      message: "Are you sure you want to save these changes?",
      onConfirm: async () => {
        try {
          await Promise.all([
            axios.put('http://localhost:9090/api/Departments/updateDepartmentName', {
              id: dep.id,
              depnamet: editFields.depnamet
            }),
            axios.put('http://localhost:9090/api/Departments/updateDepartmentIntake', {
              id: dep.id,
              intake: editFields.intake
            })
          ]);

          fetchDepartments();
          setEditId(null);
          showNotification("Department updated successfully");
        } catch (err) {
          showNotification("Failed to update department", 'error');
          console.error('Error updating department:', err);
        }
      }
    });
    setShowConfirmModal(true);
  };

  const handleDelete = async (id) => {
    setModalConfig({
      title: "Delete Department",
      message: "Are you sure you want to delete this department? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await axios.delete('http://localhost:9090/api/Departments/deleteDepartment', {
            data: { id }
          });
          fetchDepartments();
          showNotification("Department deleted successfully");
        } catch (err) {
          showNotification("Failed to delete department", 'error');
          console.error("Error deleting department:", err);
        }
      }
    });
    setShowConfirmModal(true);
  };

  const handleDeleteAll = () => {
    if (departments.length === 0) return;
    
    setModalConfig({
      title: "Delete All Departments",
      message: "Are you sure you want to delete ALL departments? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await axios.delete("http://localhost:9090/api/Departments/DeleteAllDep");
          showNotification("All departments deleted successfully");
          fetchDepartments();
        } catch (error) {
          showNotification("Failed to delete all departments", 'error');
          console.error("Error deleting all departments:", error);
        }
      }
    });
    setShowConfirmModal(true);
  };

  return (
    <div className="departments-container">
      {/* Notification */}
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
              <FiAlertTriangle className="modal-icon" />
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

      <div className="departments-header">
        <div className="header-content">
          <h1><FiDatabase className="header-icon" /> Department Management</h1>
          <p>View and manage all department records</p>
        </div>
        
        <div className="search-controls">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchDepartments()}
            />
          </div>
        </div>
      </div>

      <div className="table-actions">
        
        <button
          onClick={handleDeleteAll}
          disabled={departments.length === 0}
          className="btn btn-delete-all"
        >
          Delete All Departments
        </button>
      </div>

      <div className="content-container">
        {isLoading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading departments...</p>
          </div>
        ) : filteredDepartments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <FiDatabase size={48} />
            </div>
            <h3>{searchTerm ? 'No departments match your search' : 'No departments available'}</h3>
            <p>{searchTerm ? 'Try a different search term' : 'Add new departments to get started'}</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="departments-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Intake</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Add new department row */}
                {isAdding && (
                  <tr className="adding-row">
                    <td>New</td>
                    <td>
                      <input
                        className="edit-input"
                        value={newDepartment.depnamet}
                        onChange={(e) => setNewDepartment({ ...newDepartment, depnamet: e.target.value })}
                        placeholder="Department name"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        className="edit-input"
                        value={newDepartment.intake}
                        onChange={(e) => setNewDepartment({ ...newDepartment, intake: e.target.value })}
                        placeholder="Intake capacity"
                      />
                    </td>
                    <td className="actions-cell">
                      <div className="action-buttons">
                        <button
                          onClick={handleAddSave}
                          className="btn btn-save"
                        >
                          <FiSave /> Save
                        </button>
                        <button
                          onClick={handleAddCancel}
                          className="btn btn-cancel"
                        >
                          <FiX /> Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
                
                {filteredDepartments.map(dep => (
                  <tr key={dep.id} className={editId === dep.id ? 'editing-row' : ''}>
                    <td>{dep.id}</td>
                    <td>
                      {editId === dep.id ? (
                        <input
                          className="edit-input"
                          value={editFields.depnamet}
                          onChange={(e) => setEditFields({ ...editFields, depnamet: e.target.value })}
                        />
                      ) : (
                        dep.depnamet
                      )}
                    </td>
                    <td>
                      {editId === dep.id ? (
                        <input
                          type="number"
                          className="edit-input"
                          value={editFields.intake}
                          onChange={(e) => setEditFields({ ...editFields, intake: e.target.value })}
                        />
                      ) : (
                        dep.intake
                      )}
                    </td>
                    <td className="actions-cell">
                      <div className="action-buttons">
                        {editId === dep.id ? (
                          <>
                            <button
                              onClick={() => handleSave(dep)}
                              className="btn btn-save"
                            >
                              <FiSave /> Save
                            </button>
                            <button
                              onClick={handleCancel}
                              className="btn btn-cancel"
                            >
                              <FiX /> Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditClick(dep)}
                              className="btn btn-edit"
                            >
                              <FiEdit />
                            </button>
                            <button
                              onClick={() => handleDelete(dep.id)}
                              className="btn btn-delete"
                            >
                              <FiTrash2 />
                            </button>
                          </>
                        )}
                      </div>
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