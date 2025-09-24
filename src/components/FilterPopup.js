import React, { useState } from 'react';

function FilterPopup({ show, handleClose, applyFilter }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    applyFilter({ firstName, lastName, email, department });
    handleClose();
  };

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Filter Users</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <input type="text" className="form-control mb-2" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} />
              <input type="email" className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} />
              <button className="btn btn-primary w-100" type="submit">Apply Filter</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterPopup;
