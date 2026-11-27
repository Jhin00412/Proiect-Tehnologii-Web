import { useState } from 'react';
import { CATEGORII, TIPURI_PROPRIETATI } from '../constants.js';
import styles from './PropertyForm.module.css';

const TITLU_MAX = 100;
const LOCATIE_MAX = 150;
const DEFAULT_POZA =
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80';

export default function PropertyForm({ onAdd }) {
    const [titlu, setTitlu] = useState('');
    const [tipProprietate, setTipProprietate] = useState('apartament');
    const [categorie, setCategorie] = useState('vanzare');
    const [locatie, setLocatie] = useState('');
    const [pret, setPret] = useState('');
    const [suprafata, setSuprafata] = useState('');
    const [camere, setCamere] = useState('');
    const [descriere, setDescriere] = useState('');
    const [poza, setPoza] = useState('');
    const [eroare, setEroare] = useState('');
    const [trimite, setTrimite] = useState(false);

    function valideaza() {
        const t = titlu.trim();
        if (t === '') {
            return 'Titlul este obligatoriu.';
        }
        if (t.length > TITLU_MAX) {
            return `Titlul are maximum ${TITLU_MAX} de caractere.`;
        }
        if (locatie.trim().length > LOCATIE_MAX) {
            return `Locatia are maximum ${LOCATIE_MAX} de caractere.`;
        }
        return '';
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const mesaj = valideaza();
        if (mesaj) {
            setEroare(mesaj);
            return;
        }

        setEroare('');
        setTrimite(true);

        const pozeList = poza
            .split(',')
            .map((url) => url.trim())
            .filter(Boolean);

        try {
            await onAdd({
                titlu: titlu.trim(),
                tip_proprietate: tipProprietate,
                status: 'activ',
                vandut: false,
                categorie,
                pret: Number(pret) > 0 ? Number(pret) : 85000,
                suprafata: Number(suprafata) > 0 ? Number(suprafata) : 50,
                camere: Number(camere) > 0 ? Number(camere) : 2,
                locatie: locatie.trim() || 'Bucuresti',
                descriere: descriere.trim() || 'Proprietate adaugata recent',
                poze: pozeList.length > 0 ? pozeList : [DEFAULT_POZA],
                utilizator: 'Utilizator nou',
                data_publicarii: new Date().toISOString().slice(0, 10)
            });

            setTitlu('');
            setTipProprietate('apartament');
            setCategorie('vanzare');
            setLocatie('');
            setPret('');
            setSuprafata('');
            setCamere('');
            setDescriere('');
            setPoza('');
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
            <label>
                Titlu
                <input
                    type="text"
                    value={titlu}
                    onChange={(event) => setTitlu(event.target.value)}
                    placeholder="Ex: Apartament 2 camere"
                    maxLength={TITLU_MAX}
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-title"
                />
            </label>

            <div className={styles.row}>
                <label>
                    Tip proprietate
                    <select
                        value={tipProprietate}
                        onChange={(event) => setTipProprietate(event.target.value)}
                        data-testid="form-tip_proprietate"
                    >
                        {TIPURI_PROPRIETATI.map((p) => (
                            <option key={p.value} value={p.value}>
                                {p.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Categorie
                    <select
                        value={categorie}
                        onChange={(event) => setCategorie(event.target.value)}
                        data-testid="form-categorie"
                    >
                        {CATEGORII.map((c) => (
                            <option key={c.value} value={c.value}>
                                {c.label}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <label>
                Locatie
                <input
                    type="text"
                    value={locatie}
                    onChange={(event) => setLocatie(event.target.value)}
                    placeholder="Ex: Eroilor, Bucuresti"
                    maxLength={LOCATIE_MAX}
                    data-testid="form-locatie"
                />
            </label>

            <div className={styles.rowThree}>
                <label>
                    Pret (EUR)
                    <input
                        type="number"
                        min="1"
                        value={pret}
                        onChange={(event) => setPret(event.target.value)}
                        placeholder="85000"
                        data-testid="form-pret"
                    />
                </label>

                <label>
                    Suprafata (m2)
                    <input
                        type="number"
                        min="1"
                        value={suprafata}
                        onChange={(event) => setSuprafata(event.target.value)}
                        placeholder="50"
                        data-testid="form-suprafata"
                    />
                </label>

                <label>
                    Camere
                    <input
                        type="number"
                        min="1"
                        value={camere}
                        onChange={(event) => setCamere(event.target.value)}
                        placeholder="2"
                        data-testid="form-camere"
                    />
                </label>
            </div>

            <label>
                Descriere
                <textarea
                    rows={2}
                    value={descriere}
                    onChange={(event) => setDescriere(event.target.value)}
                    placeholder="Descriere scurta a proprietatii"
                    data-testid="form-descriere"
                />
            </label>

            <label>
                URL poza
                <input
                    type="url"
                    value={poza}
                    onChange={(event) => setPoza(event.target.value)}
                    placeholder="https://... (optional, separate prin virgula)"
                    data-testid="form-poze"
                />
            </label>

            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}

            <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
                {trimite ? 'Se salveaza...' : 'Adauga anuntul'}
            </button>
        </form>
    );
}
