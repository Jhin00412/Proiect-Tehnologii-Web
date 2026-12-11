import { useCallback, useEffect, useState } from "react";
import * as api from "../api.js";
import { AuthContext } from "./context.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [verificare, setVerificare] = useState(Boolean(api.getToken()));

    const logout = useCallback(() => {
        api.setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        api.setUnauthorizedHandler(logout);
        if (!api.getToken()) return;
        api
            .fetchMe()
            .then(setUser)
            .catch(logout)
            .finally(() => setVerificare(false));
    }, [logout]);

    async function login(email, parola) {
        const { token, user: loggedUser } = await api.login(email, parola);
        api.setToken(token);
        setUser(loggedUser);
    }

    async function register(nume, email, parola) {
        const { token, user: registeredUser } = await api.register(nume, email, parola);
        api.setToken(token);
        setUser(registeredUser);
    }

    return (
        <AuthContext.Provider value={{ user, verificare, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
