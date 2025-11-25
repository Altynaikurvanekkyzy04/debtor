import React from 'react';
import ClientCard from './ClientCard';

export default function ClientsList({ clients = [], onDelete, onAddDebt, onMarkAsPaid, onClientClick }) {
  const list = Array.isArray(clients) ? clients : [];

  return (
    <div className="row g-3">
      {list.map(client => (
        <div className="col-12" key={client.id}>
          <ClientCard
            client={client}
            onDelete={onDelete}
            onAddDebt={onAddDebt}
            onMarkAsPaid={onMarkAsPaid}
            onClick={onClientClick}
          />
        </div>
      ))}
    </div>
  );
}

