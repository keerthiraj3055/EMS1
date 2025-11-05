
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Login from '../components/Login';
import ForgotPassword from '../components/ForgotPassword';

export default function LoginPage() {
  const { user } = useAuth();
  const [showForgot, setShowForgot] = useState(false);
  if (user) return <Navigate to="/dashboard" replace />;
  return showForgot ? (
    <ForgotPassword />
  ) : (
    <>
      <Login />
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <button
          type="button"
          onClick={() => setShowForgot(true)}
          style={{ background: 'none', border: 'none', color: '#1976d2', textDecoration: 'underline', cursor: 'pointer', padding: 0, font: 'inherit' }}
        >
          Forgot password?
        </button>
      </div>
    </>
  );
}
