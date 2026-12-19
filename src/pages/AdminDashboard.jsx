import React, { useEffect, useState } from "react";
import axios from "../API/EndPoints";
import { toast } from "react-hot-toast";
import { FiShield, FiTrash2, FiUsers } from "react-icons/fi";
import Modal from "../components/Modal";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchData = async () => {
    try {
      const usersRes = await axios.get("/user/admin/users");
      setUsers(usersRes.data.users || []);
    } catch (error) {
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteUser = async (id) => {
    try {
      await axios.delete(`/user/admin/users/${id}`);
      toast.success("User deleted");
      fetchData();
    } catch (error) {
      toast.error("Failed to delete user");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading)
    return (
      <div className="container section">
        <div className="sk sk-line w40" style={{ height: 32 }} />
        <div className="sk sk-img" style={{ height: 220, marginTop: 24, borderRadius: 20 }} />
      </div>
    );

  const admins = users.filter((u) => u.role === "admin").length;

  return (
    <div className="container section admin-container">
      <div className="page-head">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="muted">Manage everyone who’s part of the community.</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-icon"><FiUsers /></span>
          <div>
            <strong>{users.length}</strong>
            <span>Total users</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon alt"><FiShield /></span>
          <div>
            <strong>{admins}</strong>
            <span>Admins</span>
          </div>
        </div>
      </div>

      <div className="card admin-section">
        <h3>Users</h3>
        {users.length === 0 ? (
          <p className="muted">No users found.</p>
        ) : (
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td data-label="User Name">
                      <div className="user-cell">
                        <span className="avatar">{(u.userName || "?").charAt(0).toUpperCase()}</span>
                        {u.userName}
                      </div>
                    </td>
                    <td data-label="Email">{u.email}</td>
                    <td data-label="Role">
                      <span className={`badge ${u.role === "admin" ? "badge-admin" : ""}`}>
                        {u.role}
                      </span>
                    </td>
                    <td data-label="Actions">
                      <button
                        className="btn btn-danger-soft btn-sm"
                        onClick={() => setDeleteTarget(u)}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteTarget && (
        <Modal title="Delete user?" onClose={() => setDeleteTarget(null)} size="sm">
          <p className="muted">
            {deleteTarget.userName} ({deleteTarget.email}) will be removed permanently.
          </p>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={() => handleDeleteUser(deleteTarget._id)}>
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminDashboard;
