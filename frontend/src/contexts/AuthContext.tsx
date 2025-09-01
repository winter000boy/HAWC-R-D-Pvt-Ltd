import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthResponse } from '../types';
import jwtDecode from 'jwt-decode';

interface AuthContextType {
    isAuthenticated: boolean;
    user: { email: string } | null;
    login: (response: AuthResponse) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    isAuthenticated: false,
    user: null,
    login: () => {},
    logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<{ email: string } | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode<{ sub: string }>(token);
                setUser({ email: decoded.sub });
                setIsAuthenticated(true);
            } catch (error) {
                localStorage.removeItem('token');
            }
        }
    }, []);

    const login = (response: AuthResponse) => {
        localStorage.setItem('token', response.token);
        setUser({ email: response.email });
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
