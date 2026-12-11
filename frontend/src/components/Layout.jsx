import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth.js';
import styles from './Layout.module.css';

function navClass({ isActive }) {
    return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [theme, setTheme] = useState(() => {
        const savedTheme = window.localStorage.getItem('theme');
        if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem('theme', theme);
    }, [theme]);

    function handleLogout() {
        logout();
        navigate('/login');
    }

    return (
        <>
            <header className={styles.header}>
                <div className={styles.inner}>
                    <span className={styles.logo}>Real Estate Bucharest</span>
                    <nav className={styles.nav} data-testid="nav">
                        {user && (
                            <NavLink to="/" end className={navClass}>
                                Proprietati
                            </NavLink>
                        )}
                        <NavLink to="/despre" className={navClass}>
                            Despre
                        </NavLink>
                        {user ? (
                            <>
                                <span className={styles.user}>{user.nume}</span>
                                <button
                                    type="button"
                                    className={styles.logout}
                                    onClick={handleLogout}
                                    data-testid="logout"
                                >
                                    Iesire
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={navClass}>
                                    Autentificare
                                </NavLink>
                                <NavLink to="/register" className={navClass}>
                                    Cont nou
                                </NavLink>
                            </>
                        )}
                        <button
                            type="button"
                            className={styles.themeToggle}
                            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
                            aria-label={`Schimba la modul ${theme === 'dark' ? 'luminos' : 'intunecat'}`}
                            aria-pressed={theme === 'dark'}
                            data-testid="theme-toggle"
                        >
                            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
                            {theme === 'dark' ? 'Mod luminos' : 'Mod intunecat'}
                        </button>
                    </nav>
                </div>
            </header>
            <main className={styles.main}>
                <Outlet />
            </main>
        </>
    );
}
