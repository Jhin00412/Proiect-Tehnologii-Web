import { useState } from 'react';
import { TIPURI_PROPRIETATI } from '../constants.js';
import styles from './PropertyForm.module.css';

const TITLU_MAX = 100;
const LOCATIE_MAX = 150;
const DEFAULT_POZA = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80';

export default function PropertyForm({ onSubmit, onAdd, categorii = [], initial, submitLabel = 'Adauga anuntul', arataStatus = false }) {
    const [titlu, setTitlu] = useState(initial?.titlu ?? '');
    const [tipProprietate, setTipProprietate] = useState(initial?.tip_proprietate ?? 'apartament');
    const [categorieId, setCategorieId] = useState(initial?.categorie_id == null ? '' : String(initial.categorie_id));
    const [locatie, setLocatie] = useState(initial?.locatie ?? '');
    const [pret, setPret] = useState(initial?.pret ?? '');
    const [suprafata, setSuprafata] = useState(initial?.suprafata ?? '');
    const [camere, setCamere] = useState(initial?.camere ?? '');
    const [descriere, setDescriere] = useState(initial?.descriere ?? '');
    const [poza, setPoza] = useState(initial?.poze?.join(', ') ?? '');
    const [status, setStatus] = useState(initial?.status ?? 'activ');
    const [eroare, setEroare] = useState('');
    const [trimite, setTrimite] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (!titlu.trim()) return setEroare('Titlul este obligatoriu.');
        if (titlu.trim().length > TITLU_MAX) return setEroare(`Titlul are maximum ${TITLU_MAX} de caractere.`);
        if (locatie.trim().length > LOCATIE_MAX) return setEroare(`Locatia are maximum ${LOCATIE_MAX} de caractere.`);
        setEroare('');
        setTrimite(true);
        const poze = poza.split(',').map((url) => url.trim()).filter(Boolean);
        const submit = onSubmit ?? onAdd;
        const values = {
            titlu: titlu.trim(), tip_proprietate: tipProprietate, categorie_id: categorieId ? Number(categorieId) : null,
            status, vandut: status === 'vandut', pret: Number(pret) > 0 ? Number(pret) : 85000,
            suprafata: Number(suprafata) > 0 ? Number(suprafata) : 50, camere: Number(camere) > 0 ? Number(camere) : 2,
            locatie: locatie.trim() || 'Bucuresti', descriere: descriere.trim() || 'Proprietate adaugata recent',
            poze: poze.length ? poze : (initial?.poze?.length ? initial.poze : [DEFAULT_POZA]),
            utilizator: initial?.utilizator ?? 'Utilizator Demo',
            data_publicarii: initial?.data_publicarii ?? new Date().toISOString().slice(0, 10)
        };
        try {
            await submit(values);
            if (!initial) {
                setTitlu(''); setTipProprietate('apartament'); setCategorieId(''); setLocatie('');
                setPret(''); setSuprafata(''); setCamere(''); setDescriere(''); setPoza(''); setStatus('activ');
            }
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
            <label>Titlu<input type="text" value={titlu} onChange={(e) => setTitlu(e.target.value)} maxLength={TITLU_MAX} aria-invalid={Boolean(eroare)} data-testid="form-title" /></label>
            <div className={styles.row}>
                <label>Tip proprietate<select value={tipProprietate} onChange={(e) => setTipProprietate(e.target.value)} data-testid="form-tip_proprietate">
                    {TIPURI_PROPRIETATI.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select></label>
                <label>Categorie<select value={categorieId} onChange={(e) => setCategorieId(e.target.value)} data-testid="form-categorie">
                    <option value="">Fara categorie</option>{categorii.map((c) => <option key={c.id} value={c.id}>{c.nume}</option>)}
                </select></label>
            </div>
            <label>Locatie<input value={locatie} onChange={(e) => setLocatie(e.target.value)} maxLength={LOCATIE_MAX} data-testid="form-locatie" /></label>
            <div className={styles.rowThree}>
                <label>Pret (EUR)<input type="number" min="1" value={pret} onChange={(e) => setPret(e.target.value)} data-testid="form-pret" /></label>
                <label>Suprafata (m2)<input type="number" min="1" value={suprafata} onChange={(e) => setSuprafata(e.target.value)} data-testid="form-suprafata" /></label>
                <label>Camere<input type="number" min="1" value={camere} onChange={(e) => setCamere(e.target.value)} data-testid="form-camere" /></label>
            </div>
            <label>Descriere<textarea rows={2} value={descriere} onChange={(e) => setDescriere(e.target.value)} data-testid="form-descriere" /></label>
            <label>URL poza<input type="text" value={poza} onChange={(e) => setPoza(e.target.value)} placeholder="URL-uri separate prin virgula" data-testid="form-poze" /></label>
            {arataStatus && <label>Status<select value={status} onChange={(e) => setStatus(e.target.value)} data-testid="form-status">
                <option value="activ">Activ</option><option value="vandut">Vandut</option><option value="retras">Retras</option>
            </select></label>}
            {eroare && <p className="error" data-testid="form-error">{eroare}</p>}
            <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">{trimite ? 'Se salveaza...' : submitLabel}</button>
        </form>
    );
}
