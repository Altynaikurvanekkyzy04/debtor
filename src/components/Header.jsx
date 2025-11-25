import React from 'react';

export default function Header({ onAddClient }) {
  return (
    <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <div className="bg-warning bg-opacity-10 p-2 rounded">
            <i className="bi bi-journal-text text-warning" style={{fontSize: '2rem'}}></i>
          </div>
          <div>
            <h2 className="mb-0 fw-bold">Тетрадь должников</h2>
            <p className="text-muted mb-0 small">Учёт долгов и расчётов с клиентами</p>
          </div>
        </div>
        <button 
          className="btn btn-warning rounded-pill px-4"
          onClick={onAddClient}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Добавить клиента
        </button>
      </div>
    </div>
  );
}