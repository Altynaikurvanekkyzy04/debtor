import React, { useState } from 'react';

export default function AddClientModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    note: ''
  });

  const handleSubmit = () => {
    if (!formData.name) return;
    onSubmit(formData);
    setFormData({ name: '', phone: '', note: '' });
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">Добавить клиента</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label small">Имя клиента *</label>
              <input 
                type="text" 
                className="form-control rounded-3" 
                placeholder="Самат Саматович"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label className="form-label small">Телефон (необязательно)</label>
              <input 
                type="tel" 
                className="form-control rounded-3" 
                placeholder="+996 555 55 55"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label className="form-label small">Примечание (необязательно)</label>
              <textarea 
                className="form-control rounded-3" 
                rows="3"
                placeholder="Постоянный клиент, квартира 3"
                value={formData.note}
                onChange={(e) => setFormData({...formData, note: e.target.value})}
              ></textarea>
            </div>
          </div>
          <div className="modal-footer border-0">
            <button onClick={handleSubmit} className="btn btn-warning rounded-pill w-100 py-2">
              Добавить клиента
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
