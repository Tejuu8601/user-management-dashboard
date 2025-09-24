import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserForm({ editingUser, setEditingUser, refreshUsers }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  // If editing, prefill the form
  useEffect(() => {
    if (editingUser) {
      setFullName(editingUser.name);
      setEmail(editingUser.email);
      setDepartment(editingUser.company.name);
    } else {
      setFullName('');
      setEmail('');
      setDepartment('');
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName || !email || !department) {
      alert("Please fill all fields");
      return;
    }

    const userData = {
      name: fullName,
      email,
      company: { name: department }
    };

    if (editingUser) {
      // 🔹 Edit existing user
      axios.put(`https://jsonplaceholder.typicode.com/users/${editingUser.id}`, userData)
        .then(() => {
          alert("User updated successfully");
          refreshUsers();       // ✅ Refresh user list
          setEditingUser(null); // Exit edit mode
        })
        .catch(() => alert("Error updating user"));
    } else {
      // 🔹 Add new user
      axios.post('https://jsonplaceholder.typicode.com/users', userData)
        .then(() => {
          alert("User added successfully");
          refreshUsers();       // ✅ Refresh user list
        })
        .catch(() => alert("Error adding user"));
    }

    // Reset form fields
    setFullName('');
    setEmail('');
    setDepartment('');
  };

  return (
    <div className="mb-4">
      <h2>{editingUser ? "Edit User" : "Add User"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <button type="submit" className="btn btn-success">
          {editingUser ? "Update" : "Add"}
        </button>
        {editingUser && (
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => setEditingUser(null)}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default UserForm;

