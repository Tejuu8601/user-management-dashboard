import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Pagination from './Pagination';
import FilterPopup from './FilterPopup';

function UserList({ setEditingUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5); // You can change to 10, 25, etc.
  const [searchTerm, setSearchTerm] = useState('');

  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(() => setError('Failed to fetch users'))
      .finally(() => setLoading(false));
  };

  const deleteUser = (id) => {
    axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        alert('User deleted successfully');
        // Remove user locally so UI updates immediately
        setUsers(users.filter(user => user.id !== id));
      })
      .catch(() => alert('Error deleting user'));
  };

  // 🔎 Filter users based on search term
  let filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Apply additional filter popup values
  if (filters.firstName) {
    filteredUsers = filteredUsers.filter(u => u.name.split(' ')[0].toLowerCase().includes(filters.firstName.toLowerCase()));
  }
  if (filters.lastName) {
    filteredUsers = filteredUsers.filter(u => u.name.split(' ')[1] && u.name.split(' ')[1].toLowerCase().includes(filters.lastName.toLowerCase()));
  }
  if (filters.email) {
    filteredUsers = filteredUsers.filter(u => u.email.toLowerCase().includes(filters.email.toLowerCase()));
  }
  if (filters.department) {
    filteredUsers = filteredUsers.filter(u => u.company.name.toLowerCase().includes(filters.department.toLowerCase()));
  }

  // 📄 Pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>User List</h2>

      <div className="d-flex mb-2">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search by name, email or department"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-secondary" onClick={() => setShowFilter(true)}>Filter</button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th><th>First Name</th><th>Last Name</th><th>Email</th><th>Department</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name.split(' ')[0]}</td>
              <td>{user.name.split(' ')[1]}</td>
              <td>{user.email}</td>
              <td>{user.company.name}</td>
              <td>
                <button className="btn btn-primary btn-sm me-2" onClick={() => setEditingUser(user)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        totalUsers={filteredUsers.length}
        usersPerPage={usersPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <FilterPopup
        show={showFilter}
        handleClose={() => setShowFilter(false)}
        applyFilter={(f) => setFilters(f)}
      />
    </div>
  );
}

export default UserList;
