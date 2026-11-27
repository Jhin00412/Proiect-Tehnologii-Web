import { Router } from "express";
import { parseId, valideazaProprietate } from "../validation.js";

const router = Router();

let proprietati = [
    {
        id: 1,
        titlu: "Apartament 2 camere",
        descriere: "Apartament modern, luminos, situat aproape de metrou si de zona centrala.",
        pret: 89500,
        suprafata: 52,
        camere: 2,
        locatie: "Eroilor, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "apartament",
        status: "activ",
        vandut: false,
        categorie: "vanzare",
        utilizator: "Utilizator 1",
        data_publicarii: "2026-10-01"
    },
    {
        id: 2,
        titlu: "Casa cu gradina",
        descriere: "Casa spatioasa cu gradina proprie, potrivita pentru o familie.",
        pret: 1100,
        suprafata: 120,
        camere: 4,
        locatie: "Berceni, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "casa",
        status: "activ",
        vandut: false,
        categorie: "inchiriere",
        utilizator: "Utilizator 2",
        data_publicarii: "2026-10-02"
    },
    {
        id: 3,
        titlu: "Garsoniera Iancului",
        descriere: "Garsoniera renovata complet, cu acces rapid la mijloacele de transport.",
        pret: 62000,
        suprafata: 34,
        camere: 1,
        locatie: "Iancului, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "garsoniera",
        status: "vandut",
        vandut: true,
        categorie: "vanzare",
        utilizator: "Utilizator 3",
        data_publicarii: "2026-09-15"
    },
    {
        id: 4,
        titlu: "Apartament 3 camere",
        descriere: "Apartament spatios in zona Tineretului, disponibil initial pentru licitatie.",
        pret: 125000,
        suprafata: 75,
        camere: 3,
        locatie: "Tineretului, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "apartament",
        status: "retras",
        vandut: false,
        categorie: "licitatie",
        utilizator: "Utilizator 4",
        data_publicarii: "2026-09-20"
    },
    {
        id: 5,
        titlu: "Vila moderna Pipera",
        descriere: "Vila individuala cu finisaje premium, curte amenajata si garaj dublu.",
        pret: 320000,
        suprafata: 210,
        camere: 5,
        locatie: "Pipera, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "casa",
        status: "activ",
        vandut: false,
        categorie: "vanzare",
        utilizator: "Utilizator 5",
        data_publicarii: "2026-10-05"
    },
    {
        id: 6,
        titlu: "Studio Aviatiei",
        descriere: "Studio cochet complet mobilat si utilat, pozitionat excelent langa parcul Herastrau.",
        pret: 550,
        suprafata: 40,
        camere: 1,
        locatie: "Aviatiei, Bucuresti",
        poze: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80"
        ],
        tip_proprietate: "apartament",
        status: "activ",
        vandut: false,
        categorie: "inchiriere",
        utilizator: "Utilizator 6",
        data_publicarii: "2026-10-08"
    }
];
let nextId = 7;

function gasesteIndex(req, res) {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return -1;
    }
    const index = proprietati.findIndex((p) => p.id === id);
    if (index === -1) {
        res.status(404).json({ error: "Proprietatea nu exista" });
    }
    return index;
}

router.get("/", (req, res) => {
    res.json(proprietati);
});

router.get("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;
    res.json(proprietati[index]);
});

router.post("/", (req, res) => {
    const { erori, date } = valideazaProprietate(req.body ?? {});
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }
    const proprietate = { id: nextId++, ...date };
    proprietati.push(proprietate);
    res.status(201).json(proprietate);
});

router.patch("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;
    const { erori, date } = valideazaProprietate(req.body ?? {}, { partial: true });
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }
    proprietati[index] = { ...proprietati[index], ...date };
    res.json(proprietati[index]);
});

router.delete("/:id", (req, res) => {
    const index = gasesteIndex(req, res);
    if (index === -1) return;
    proprietati.splice(index, 1);
    res.status(204).end();
});

export default router;
