import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Statistics from '../components/Statistics';
import ClientsList from '../components/ClientsList';
import AddClientModal from '../components/AddClientModal';
import AddDebtModal from '../components/AddDebtModal';
import { fetchClients, createClient, updateClient, deleteClient } from '../services/api';

export default function HomePage() {
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await fetchClients();
        setClients(Array.isArray(data) ? data : []); 
      } catch (error) {
        console.error('Ошибка загрузки:', error);
        setClients([]);
      } finally {
        setLoading(false);
      }
    };

    loadClients();
  }, []);

  const handleAddClient = async (formData) => {
    try {
      const newClient = await createClient({
        ...formData,
        isPaid: false,
        debt: 0,
        createdAt: new Date().toISOString()
      });
      setClients([...clients, newClient]);
      setShowAddClientModal(false);
    } catch (error) {
      console.error('Ошибка добавления:', error);
    }
  };

const handleDeleteClient = async (id) => {
  try {
    await deleteClient(id); 
    setClients(clients.filter(c => c.id !== id));
  } catch (error) {
    console.error('Ошибка удаления:', error);
  }
};


  const handleAddDebt = async (amount, note) => {
    if (!selectedClient) return;

    try {
      const updatedDebt = selectedClient.debt + parseFloat(amount);
      await updateClient(selectedClient.id, {
        ...selectedClient,
        debt: updatedDebt,
        isPaid: false
      });

      setClients(clients.map(c => 
        c.id === selectedClient.id 
          ? { ...c, debt: updatedDebt, isPaid: false }
          : c
      ));
      
      setSelectedClient(null);
    } catch (error) {
      console.error('Ошибка добавления долга:', error);
    }
  };

  const handleMarkAsPaid = async (client) => {
    try {
      await updateClient(client.id, {
        ...client,
        isPaid: true,
        debt: 0
      });

      setClients(clients.map(c => 
        c.id === client.id 
          ? { ...c, isPaid: true, debt: 0 }
          : c
      ));
    } catch (error) {
      console.error('Ошибка оплаты:', error);
    }
  };

  const handleClientClick = (clientId) => {
    navigate(`/client/${clientId}`);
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

  return (
    <div className="min-vh-100 bg-light py-4">
      <div className="container">
        <Header onAddClient={() => setShowAddClientModal(true)} />
        <Statistics clients={clients} />
        <ClientsList 
          clients={clients}
          onDelete={handleDeleteClient}
          onAddDebt={setSelectedClient}
          onMarkAsPaid={handleMarkAsPaid}
          onClientClick={handleClientClick}
        />

        {showAddClientModal && (
          <AddClientModal 
            onClose={() => setShowAddClientModal(false)}
            onSubmit={handleAddClient}
          />
        )}

        {selectedClient && (
          <AddDebtModal 
            client={selectedClient}
            onClose={() => setSelectedClient(null)}
            onSubmit={handleAddDebt}
          />
        )}
      </div>
    </div>
  );
}
