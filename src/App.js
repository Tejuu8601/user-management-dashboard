import React, { useState } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

function App() {
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleSave = () => {
    // Hide form and reset editing user after add/edit
    setEditingUser(null);
    setShowForm(false);
  };

  const handleCancel = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  return (
    <div className="container mt-3">
      {!showForm && (
        <button
          className="btn btn-primary mb-3"
          onClick={() => setShowForm(true)}
        >
          Add User
        </button>
      )}

      {showForm && (
        <UserForm
          editingUser={editingUser}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <UserList
        setEditingUser={(user) => {
          setEditingUser(user);
          setShowForm(true);
        }}
      />
    </div>
  );
}

export default App;
