import React from 'react';

export default function ClientCard({ client, onDelete, onAddDebt, onMarkAsPaid, onClick }) {
  return (
    <div 
      className={`border rounded-3 p-3 ${client.isPaid ? 'bg-success bg-opacity-10' : client.debt > 0 ? 'bg-white' : 'bg-light'}`}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      onClick={() => onClick && onClick(client.id)}
    >
      <div className="d-flex justify-content-between align-items-start">
        <div className="flex-grow-1">
          <div className="d-flex align-items-center gap-2 mb-2">
            <i className="bi bi-person-circle text-muted"></i>
            <span className="fw-bold">{client.name}</span>
            {client.isPaid && (
              <span className="badge bg-success rounded-pill">Расплатился</span>
            )}
            {!client.isPaid && client.debt === 0 && (
              <span className="badge bg-secondary rounded-pill">Долгов нет</span>
            )}
          </div>
          <div className="d-flex align-items-center gap-2 text-muted small mb-1">
            <i className="bi bi-telephone"></i>
            <span>{client.phone}</span>
          </div>
          {client.note && (
            <div className="text-muted small fst-italic">{client.note}</div>
          )}
          {client.debt > 0 && !client.isPaid && (
            <div className="small text-muted mt-2">Записей: 1</div>
          )}
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <div className={`h4 mb-0 fw-bold ${client.isPaid ? 'text-success' : client.debt > 0 ? 'text-danger' : 'text-muted'}`}>
            {client.debt} сом
          </div>
          
          {!client.isPaid && (
            <button 
              className="btn btn-sm btn-outline-danger rounded-circle"
              style={{width: '36px', height: '36px'}}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(client.id);
              }}
            >
              <i className="bi bi-trash"></i>
            </button>
          )}
        </div>
      </div>
      
      {!client.isPaid && client.debt === 0 && (
        <button 
          className="btn btn-danger btn-sm mt-3 w-100"
          onClick={(e) => {
            e.stopPropagation();
            onAddDebt(client);
          }}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Добавить долг
        </button>
      )}

      {!client.isPaid && client.debt > 0 && (
        <div className="d-flex gap-2 mt-3">
          <button 
            className="btn btn-danger btn-sm flex-grow-1"
            onClick={(e) => {
              e.stopPropagation();
              onAddDebt(client);
            }}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Добавить долг
          </button>
          <button 
            className="btn btn-success btn-sm flex-grow-1"
            onClick={(e) => {
              e.stopPropagation();
              onMarkAsPaid(client);
            }}
          >
            <i className="bi bi-check-circle me-2"></i>
            Принять оплату
          </button>
        </div>
      )}
    </div>
  );
}
