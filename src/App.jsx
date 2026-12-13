import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HeaderNav from './Screens/HomeScreens/HeaderNav';
import HomePage from './Screens/HomeScreens/HomePage';
import AllLiveMathces from './Screens/CricketScreens/AllLiveMathces';
import Login from './Screens/BackEnd/Login';
import SignUp from './Screens/BackEnd/SignUp';
import { AuthProvider } from './Screens/BackEnd/AuthContext';
import ProtectedRoute from './Screens/BackEnd/ProtectedRoute';
import NotFound from './Screens/NotFound';

function App() {
    return (
        <AuthProvider>
            <Router>
                <HeaderNav />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <AllLiveMathces />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/login" element={<Login />} />
                    <Route path="/registration" element={<SignUp />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
