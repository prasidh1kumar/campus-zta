import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SecureStorage from './pages/SecureStorage';

export default function App() {
    const [auth, setAuth] = useState(null);

    return (
        <Router>
            <Routes>
                <Route path="/" element={!auth ? <Login setAuth={setAuth} /> : <Navigate to="/dashboard" />} />
                <Route path="/dashboard" element={auth ? <Dashboard user={auth} setAuth={setAuth} /> : <Navigate to="/" />} />
                <Route path="/storage" element={auth ? <SecureStorage user={auth} setAuth={setAuth} /> : <Navigate to="/" />} />
            </Routes>
        </Router>
    );
}
