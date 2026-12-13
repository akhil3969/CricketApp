import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';

const AuthContext = createContext({ user: null, loading: true });

/** Keeps track of the logged-in Firebase user for the whole app. */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    // Without Firebase there is nothing to wait for.
    const [loading, setLoading] = useState(Boolean(auth));

    useEffect(() => {
        if (!auth) return undefined;
        return onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
    }, []);

    return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}

export function getDisplayName(user) {
    if (!user) return '';
    return user.displayName || user.email?.split('@')[0] || 'Player';
}
