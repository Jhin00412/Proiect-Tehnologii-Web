import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteProprietate, fetchCategorii, fetchProprietate, updateProprietate } from '../api.js';
import PropertyForm from '../components/PropertyForm.jsx';
import { STATUS_LABELS } from '../constants.js';
import styles from './ProprietateDetaliuPage.module.css';

export default function ProprietateDetaliuPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [proprietate, setProprietate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [editare, setEditare] = useState(false);

    useEffect(() => {
        let ignore = false;

        Promise.all([fetchProprietate(id), fetchCategorii()])
            .then(([data, categories]) => {
                if (!ignore) {
                    setProprietate(data);
                    setCategorii(categories);
                    setError(null);
                }
            })
            .catch((err) => {
                if (!ignore) {
                    setError(err.message);
                }
            })
            .finally(() => {
                if (!ignore) {
                    setLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, [id]);

    async function handleSave(values) {
        try {
            setProprietate(await updateProprietate(proprietate.id, values));
            setEditare(false);
            setError(null);
        } catch (err) {
            setError(err.message);
            throw err;
        }
    }

    async function handleDelete() {
        if (!window.confirm(`Stergi „${proprietate.titlu}”?`)) return;
        try {
            await deleteProprietate(proprietate.id);
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Se incarca...
            </p>
        );
    }

    if (error && !proprietate) {
        return (
            <section className="panel">
                <p className="error" data-testid="error">
                    Proprietatea nu a putut fi incarcata: {error}
                </p>
                <Link to="/">Inapoi la lista</Link>
            </section>
        );
    }

    const isSold = Boolean(proprietate.vandut || proprietate.status === 'vandut');

    if (editare) {
        return <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>Inapoi la lista</Link>
            <h2>Editeaza anuntul</h2>
            <PropertyForm categorii={categorii} initial={proprietate} onSubmit={handleSave} submitLabel="Salveaza" arataStatus />
            <button type="button" className={styles.cancel} onClick={() => setEditare(false)}>Renunta</button>
        </section>;
    }

    return (
        <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>
                Inapoi la lista
            </Link>
            <p className={styles.category}>{proprietate.categorie_nume ?? 'Fara categorie'}</p>
            <h2 className={isSold ? styles.done : undefined} data-testid="detail-title">
                {proprietate.titlu}
            </h2>
            {Array.isArray(proprietate.poze) && proprietate.poze.length > 0 && (
                <div className={styles.gallery}>
                    {proprietate.poze.map((url, index) => (
                        <img
                            key={`${url}-${index}`}
                            src={url}
                            alt={`${proprietate.titlu} - poza ${index + 1}`}
                            className={styles.photo}
                        />
                    ))}
                </div>
            )}
            <dl className={styles.fields}>
                <dt>Status</dt>
                <dd>
                    <span className={`badge badge-${proprietate.status}`}>
                        {STATUS_LABELS[proprietate.status] || proprietate.status}
                    </span>
                </dd>
                <dt>Locatie</dt>
                <dd>{proprietate.locatie}</dd>
                <dt>Pret</dt>
                <dd>{proprietate.pret} EUR</dd>
                <dt>Suprafata</dt>
                <dd>{proprietate.suprafata} m2</dd>
                <dt>Camere</dt>
                <dd>{proprietate.camere}</dd>
                <dt>Tip</dt>
                <dd>{proprietate.tip_proprietate}</dd>
                <dt>Descriere</dt>
                <dd>{proprietate.descriere}</dd>
                <dt>Data publicarii</dt>
                <dd>{proprietate.data_publicarii}</dd>
                <dt>Creat la</dt>
                <dd>{proprietate.created_at ? new Date(proprietate.created_at).toLocaleString('ro-RO') : proprietate.data_publicarii}</dd>
                <dt>ID</dt>
                <dd>{proprietate.id}</dd>
            </dl>
            {error && <p className="error" data-testid="error">{error}</p>}
            <div className={styles.actions}>
                <button type="button" className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">Editeaza</button>
                <button type="button" className="btn-danger" onClick={handleDelete} data-testid="detail-delete">Sterge</button>
            </div>
        </section>
    );
}
