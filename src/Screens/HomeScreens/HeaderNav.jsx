import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import logo from '../Assets/cricket_logo.png';
import { auth } from '../BackEnd/firebaseConfig';
import { getDisplayName, useAuth } from '../BackEnd/AuthContext';

const linkClass = ({ isActive }) =>
    `block py-2 px-3 hover:bg-pink-600 md:hover:shadow-none hover:shadow hover:text-white md:hover:bg-transparent rounded-none border-transparent md:border-b-2 md:hover:border-pink-800 md:hover:text-pink-200 md:p-0 ${
        isActive ? 'text-white md:border-pink-200' : 'text-gray-100'
    }`;

function HeaderNav() {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();

    const closeMenu = () => setMobileMenuOpen(false);

    const handleLogout = async () => {
        closeMenu();
        if (auth) await signOut(auth);
        navigate('/');
    };

    return (
        <nav style={{ backgroundColor: 'rgb(178 26 83 / 83%)' }}>
            <div className="max-w-full px-5 flex flex-wrap items-center justify-between mx-auto p-4">
                <Link to="/" onClick={closeMenu} className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img className="h-12 w-auto" src={logo} alt="Live Cricket logo" />
                    <span className="self-center text-xl font-semibold whitespace-nowrap text-white">Live Cricket</span>
                </Link>

                <button
                    onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                    type="button"
                    className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-blue-50 hover:text-blue-300 focus:outline-none"
                    aria-controls="navbar-default"
                    aria-expanded={isMobileMenuOpen}
                    aria-label="Toggle menu"
                >
                    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="#fcfcfc" viewBox="0 0 17 14">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
                    </svg>
                </button>

                <div id="navbar-default" className={`${isMobileMenuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:items-center md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
                        <li>
                            <NavLink to="/" end onClick={closeMenu} className={linkClass}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/dashboard" onClick={closeMenu} className={linkClass}>Live Scores</NavLink>
                        </li>

                        {user ? (
                            <>
                                <li className="block py-2 px-3 text-white md:p-0">
                                    Hi, <span className="font-extrabold">{getDisplayName(user)}</span>
                                </li>
                                <li>
                                    <button type="button" onClick={handleLogout} className={linkClass({ isActive: false })}>
                                        Log out
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <NavLink to="/login" onClick={closeMenu} className={linkClass}>Login</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/registration" onClick={closeMenu} className={linkClass}>Sign up</NavLink>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default HeaderNav;
