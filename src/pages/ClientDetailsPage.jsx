import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchClient, updateClient } from '../services/api';
import AddDebtModal from '../components/AddDebtModal';

export default function ClientDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddDebtModal, setShowAddDebtModal] = useState(false);


  useEffect(() => {
  const load = async () => {
    try {
      const data = await fetchClient(id);
      setClient(data);
    } catch (error) {
      console.error("Ошибка загрузки:", error);
    } finally {
      setLoading(false);
    }
  };

  load();
}, [id]);


  const handleAddDebt = async (amount, note) => {
    try {
      const updatedDebt = client.debt + parseFloat(amount);
      await updateClient(client.id, {
        ...client,
        debt: updatedDebt,
        isPaid: false
      });

      setClient({ ...client, debt: updatedDebt, isPaid: false });
      setShowAddDebtModal(false);
    } catch (error) {
      console.error('Ошибка добавления долга:', error);
    }
  };

  const handleMarkAsPaid = async () => {
    try {
      await updateClient(client.id, {
        ...client,
        isPaid: true,
        debt: 0
      });

      setClient({ ...client, isPaid: true, debt: 0 });
    } catch (error) {
      console.error('Ошибка оплаты:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <h3>Клиент не найден</h3>
          <button className="btn btn-warning mt-3" onClick={() => navigate('/')}>
            Вернуться назад
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <div className="mb-4">
          <button className="btn btn-outline-secondary rounded-pill" onClick={() => navigate('/')}>
            <i className="bi bi-arrow-left me-2"></i>
            Назад
          </button>
        </div>

        <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="bi bi-person-circle fs-4 text-muted"></i>
                <h2 className="mb-0 fw-bold">{client.name}</h2>
                {client.isPaid && (
                  <span className="badge bg-success rounded-pill">Долгов нет</span>
                )}
              </div>
              <div className="d-flex align-items-center gap-2 text-muted">
                <i className="bi bi-telephone"></i>
                <span>{client.phone}</span>
              </div>
              {client.note && (
                <div className="text-muted fst-italic mt-2">{client.note}</div>
              )}
            </div>
          </div>

          <div className={`p-4 rounded-3 text-center ${client.isPaid ? 'bg-success bg-opacity-10' : 'bg-danger bg-opacity-10'}`}>
            <div className={`small mb-2 ${client.isPaid ? 'text-success' : 'text-danger'}`}>
              {client.isPaid ? 'Расчёт завершён' : 'Текущий долг'}
            </div>
            <div className={`h1 mb-0 fw-bold ${client.isPaid ? 'text-success' : 'text-danger'}`}>
              {client.debt} сом
            </div>
          </div>

          {!client.isPaid && (
            <div className="d-flex gap-3 mt-4">
              <button 
                className="btn btn-danger flex-grow-1 rounded-pill py-2"
                onClick={() => setShowAddDebtModal(true)}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Добавить долг
              </button>
              <button 
                className="btn btn-success flex-grow-1 rounded-pill py-2"
                onClick={handleMarkAsPaid}
              >
                <i className="bi bi-check-circle me-2"></i>
                Принять оплату
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-4 shadow-sm p-4">
          <h4 className="mb-4 fw-bold">История операций</h4>
          <div className="text-center py-5 text-muted">
            <i className="bi bi-clock-history" style={{fontSize: '4rem'}}></i>
            <p className="mb-0 mt-3">Операций пока нет</p>
          </div>
        </div>

        {showAddDebtModal && (
          <AddDebtModal 
            client={client}
            onClose={() => setShowAddDebtModal(false)}
            onSubmit={handleAddDebt}
          />
        )}
      </div>
    </div>
  );
}
