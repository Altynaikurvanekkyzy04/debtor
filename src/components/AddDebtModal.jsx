import React, { useState } from 'react';

export default function AddDebtModal({ client, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    amount: '',
    note: ''
  });

  const handleSubmit = () => {
    if (!formData.amount) return;
    onSubmit(formData.amount, formData.note);
    setFormData({ amount: '', note: '' });
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content rounded-4">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">Добавить долг</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <div className="alert alert-info mb-3">
              Клиент: <strong>{client.name}</strong><br/>
              Текущий долг: <strong>{client.debt} сом</strong>
            </div>
            <div className="mb-3">
              <label className="form-label small">Сумма долга *</label>
              <input 
                type="number" 
                className="form-control rounded-3" 
                placeholder="1000"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                min="1"
              />
            </div>
            <div className="mb-3">
              <label className="form-label small">Примечание (необязательно)</label>
              <textarea 
                className="form-control rounded-3" 
                rows="2"
                placeholder="За продукты"
                value={formData.note}
                onChange={(e) => setFormData({...formData, note: e.target.value})}
              ></textarea>
            </div>
          </div>
          <div className="modal-footer border-0">
            <button onClick={handleSubmit} className="btn btn-danger rounded-pill w-100 py-2">
              Добавить долг
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
