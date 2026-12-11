import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaProprietate } from "../validation.js";

const router = Router();

function mapProprietate(row) {
    return {
        ...row,
        id: Number(row.id),
        pret: Number(row.pret),
        suprafata: Number(row.suprafata),
        camere: Number(row.camere),
        categorie_id: row.categorie_id == null ? null : Number(row.categorie_id),
        vandut: Boolean(row.vandut),
        poze: Array.isArray(row.poze) ? row.poze : JSON.parse(row.poze || "[]"),
        data_publicarii: row.data_publicarii instanceof Date
            ? row.data_publicarii.toISOString().slice(0, 10)
            : String(row.data_publicarii).slice(0, 10)
    };
}

async function getProprietate(id, userId) {
    const [rows] = await pool.query(
        `SELECT p.id, p.titlu, p.descriere, p.pret, p.suprafata, p.camere,
                p.locatie, p.poze, p.tip_proprietate, p.status, p.vandut,
                p.utilizator, p.data_publicarii, p.created_at, p.categorie_id,
                c.cod AS categorie, c.nume AS categorie_nume
         FROM proprietati p
         LEFT JOIN categorii c ON c.id = p.categorie_id
         WHERE p.id = ? AND p.user_id = ?`,
        [id, userId]
    );
    return rows.length ? mapProprietate(rows[0]) : null;
}

async function loadProprietate(req, res) {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return null;
    }
    const proprietate = await getProprietate(id, req.user.id);
    if (!proprietate) {
        res.status(404).json({ error: "Proprietatea nu exista" });
        return null;
    }
    return proprietate;
}

router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        `SELECT p.id, p.titlu, p.descriere, p.pret, p.suprafata, p.camere,
                p.locatie, p.poze, p.tip_proprietate, p.status, p.vandut,
                p.utilizator, p.data_publicarii, p.created_at, p.categorie_id,
                c.cod AS categorie, c.nume AS categorie_nume
         FROM proprietati p
         LEFT JOIN categorii c ON c.id = p.categorie_id
         WHERE p.user_id = ?
         ORDER BY p.vandut ASC, p.created_at DESC, p.id DESC`,
        [req.user.id]
    );
    res.json(rows.map(mapProprietate));
});

router.get("/:id", async (req, res) => {
    const proprietate = await loadProprietate(req, res);
    if (proprietate) res.json(proprietate);
});

router.post("/", async (req, res) => {
    const { erori, date } = valideazaProprietate(req.body ?? {});
    if (erori.length) return res.status(400).json({ error: erori.join("; ") });
    const categorieId = req.body?.categorie_id !== undefined ? date.categorie_id : (date.categorie
        ? (await pool.query("SELECT id FROM categorii WHERE cod = ?", [date.categorie]))[0][0]?.id ?? null
        : null);
    const [result] = await pool.query(
        `INSERT INTO proprietati
         (user_id, categorie_id, titlu, descriere, pret, suprafata, camere, locatie, poze,
          tip_proprietate, status, vandut, utilizator, data_publicarii)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [req.user.id, categorieId, date.titlu, date.descriere, date.pret, date.suprafata,
            date.camere, date.locatie, JSON.stringify(date.poze), date.tip_proprietate,
            date.status, date.vandut, date.utilizator, date.data_publicarii]
    );
    res.status(201).json(await getProprietate(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
    const existing = await loadProprietate(req, res);
    if (!existing) return;
    const { erori, date } = valideazaProprietate(req.body ?? {}, { partial: true });
    if (erori.length) return res.status(400).json({ error: erori.join("; ") });
    if (date.categorie !== undefined && date.categorie_id === undefined) {
        const [rows] = await pool.query("SELECT id FROM categorii WHERE cod = ?", [date.categorie]);
        date.categorie_id = rows[0]?.id ?? null;
    }
    if (date.vandut !== undefined && date.status === undefined) {
        date.status = date.vandut ? "vandut" : "activ";
    } else if (date.status !== undefined && date.vandut === undefined) {
        date.vandut = date.status === "vandut";
    }
    const merged = { ...existing, ...date };
    const pozeJson = JSON.stringify(Array.isArray(merged.poze) ? merged.poze : existing.poze);
    if (Object.keys(date).length === 0) return res.status(400).json({ error: "Nimic de actualizat" });
    await pool.query(
        `UPDATE proprietati
         SET categorie_id = ?, titlu = ?, descriere = ?, pret = ?, suprafata = ?,
             camere = ?, locatie = ?, poze = ?, tip_proprietate = ?, status = ?,
             vandut = ?, utilizator = ?, data_publicarii = ?
         WHERE id = ? AND user_id = ?`,
        [
            merged.categorie_id, merged.titlu, merged.descriere, merged.pret, merged.suprafata,
            merged.camere, merged.locatie, pozeJson, merged.tip_proprietate, merged.status,
            merged.vandut, merged.utilizator, merged.data_publicarii, existing.id, req.user.id
        ]
    );
    res.json(await getProprietate(existing.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
    const existing = await loadProprietate(req, res);
    if (!existing) return;
    await pool.query("DELETE FROM proprietati WHERE id = ? AND user_id = ?", [existing.id, req.user.id]);
    res.status(204).end();
});

export default router;
