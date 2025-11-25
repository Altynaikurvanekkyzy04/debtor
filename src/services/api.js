const API_URL = 'https://6916fac1a7a34288a27f1c00.mockapi.io/clients';

export const fetchClients = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const fetchClient = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
};

export const createClient = async (data) => {
  const response = await fetch(API_URL, {  
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const updateClient = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const deleteClient = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
};
