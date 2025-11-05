// API utility for EMS
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  try {
    const res = await fetch(`${API_URL}${path}`, options);
    // Try to parse JSON; if parsing fails, return raw text
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (e) {
      return { status: res.status, text };
    }
  } catch (err) {
    // Network or CORS error
    return { error: 'network_error', message: err.message || 'Network error' };
  }
}

export const deleteEmployee = async (token, id) => {
  return request(`/users/employee/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const login = async (email, password) => {
  return request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
};

export const changePassword = async (token, newPassword) => {
  return request('/auth/change-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ newPassword })
  });
};

export const addEmployee = async (token, data) => {
  return request('/users/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  });
};

export const listEmployees = async (token) => {
  return request('/users/employees', {
    headers: { Authorization: `Bearer ${token}` }
  });
};

export const applyLeave = async (token, data) => {
  return request('/leaves/apply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  });
};

export const listMyLeaves = async (token) => {
  const res = await fetch(`${API_URL}/leaves/my`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const listAllLeaves = async (token) => {
  const res = await fetch(`${API_URL}/leaves/all`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const decideLeave = async (token, id, status) => {
  const res = await fetch(`${API_URL}/leaves/${id}/decision`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status })
  });
  return res.json();
};

export const markAttendance = async (token) => {
  const res = await fetch(`${API_URL}/attendance/mark`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const listMyAttendance = async (token) => {
  const res = await fetch(`${API_URL}/attendance/my`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const listAllAttendance = async (token) => {
  const res = await fetch(`${API_URL}/attendance/all`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const getProfile = async (token) => {
  const res = await fetch(`${API_URL}/profile/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const updateProfile = async (token, data) => {
  const res = await fetch(`${API_URL}/profile/me`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const createHR = async (token, data) => {
  const res = await fetch(`${API_URL}/admin/create-hr`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const listHRs = async (token) => {
  const res = await fetch(`${API_URL}/admin/hrs`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const getStats = async (token) => {
  const res = await fetch(`${API_URL}/admin/stats`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};
