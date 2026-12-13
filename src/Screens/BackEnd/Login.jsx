import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, FIREBASE_NOT_CONFIGURED, getAuthErrorMessage } from './firebaseConfig';
import GoogleSignInButton from './GoogleSignInButton';

const inputClass =
    'block w-full pl-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6';

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    // Send the user back to the page they tried to open, or the dashboard.
    const redirectTo = location.state?.from?.pathname || '/dashboard';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const goToApp = () => navigate(redirectTo, { replace: true });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setInfo('');
        if (!auth) {
            setError(FIREBASE_NOT_CONFIGURED);
            return;
        }

        setSubmitting(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            goToApp();
        } catch (err) {
            setError(getAuthErrorMessage(err));
            setSubmitting(false);
        }
    };

    const handleForgotPassword = async () => {
        setError('');
        setInfo('');
        if (!auth) {
            setError(FIREBASE_NOT_CONFIGURED);
            return;
        }
        if (!email) {
            setError('Enter your email address first, then click "Forgot password?".');
            return;
        }
        try {
            await sendPasswordResetEmail(auth, email);
            setInfo(`If an account exists for ${email}, a password reset email is on its way.`);
        } catch (err) {
            setError(getAuthErrorMessage(err));
        }
    };

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                    Sign in to your account
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                {error && <p className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                {info && <p className="mb-4 rounded-md bg-green-50 p-3 text-sm text-green-700">{info}</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                            Email address
                        </label>
                        <div className="mt-2">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                                Password
                            </label>
                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
                            >
                                Forgot password?
                            </button>
                        </div>
                        <div className="mt-2">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        {submitting ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <GoogleSignInButton onSuccess={goToApp} onError={setError} />

                <p className="mt-10 text-center text-sm text-gray-500">
                    Not a member?{' '}
                    <Link to="/registration" className="font-semibold leading-6 text-indigo-600 hover:text-indigo-500">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
