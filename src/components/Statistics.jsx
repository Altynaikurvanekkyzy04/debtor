import React from 'react';

export default function Statistics({ clients }) {
  const list = Array.isArray(clients) ? clients : [];

  const totalDebt = list.reduce((sum, c) => sum + (c.isPaid ? 0 : c.debt), 0);
  const debtorsCount = list.filter(c => !c.isPaid && c.debt > 0).length;
  const paidCount = list.filter(c => c.isPaid).length;

  return (
    <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
      <div className="row g-3">
        <div className="col-md-4">
          <div className="bg-danger bg-opacity-10 p-3 rounded-3">
            <div className="text-danger small mb-1">
              <i className="bi bi-currency-dollar me-1"></i>
              Общий долг
            </div>
            <div className="h3 mb-0 fw-bold text-danger">{totalDebt} ₽</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bg-warning bg-opacity-10 p-3 rounded-3">
            <div className="text-warning small mb-1">
              <i className="bi bi-exclamation-triangle me-1"></i>
              Должников
            </div>
            <div className="h3 mb-0 fw-bold text-dark">{debtorsCount}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="bg-success bg-opacity-10 p-3 rounded-3">
            <div className="text-success small mb-1">
              <i className="bi bi-check-circle me-1"></i>
              Расплатились
            </div>
            <div className="h3 mb-0 fw-bold text-dark">{paidCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
