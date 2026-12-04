export const TIPURI_PROPRIETATI = ["apartament", "casa", "garsoniera"];
export const STATUSURI = ["activ", "vandut", "retras"];
export const CATEGORII = ["vanzare", "inchiriere", "licitatie"];

const TITLU_MAX = 100;
const LOCATIE_MAX = 150;
const DEFAULT_POZA =
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80";

export function valideazaProprietate(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (!partial || body.titlu !== undefined) {
        if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
            erori.push("titlu este obligatoriu");
        } else if (body.titlu.trim().length > TITLU_MAX) {
            erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
        } else {
            date.titlu = body.titlu.trim();
        }
    }

    if (!partial || body.tip_proprietate !== undefined) {
        const tip = body.tip_proprietate ?? "apartament";
        if (!TIPURI_PROPRIETATI.includes(tip)) {
            erori.push(`tip_proprietate trebuie sa fie una din: ${TIPURI_PROPRIETATI.join(", ")}`);
        } else {
            date.tip_proprietate = tip;
        }
    }

    if (body.vandut !== undefined) {
        if (typeof body.vandut !== "boolean") {
            erori.push("vandut trebuie sa fie true sau false");
        } else {
            date.vandut = body.vandut;
        }
    } else if (!partial) {
        date.vandut = false;
    }

    if (!partial || body.status !== undefined) {
        const fallbackStatus = date.vandut ? "vandut" : "activ";
        const status = body.status ?? fallbackStatus;
        if (!STATUSURI.includes(status)) {
            erori.push(`status trebuie sa fie una din: ${STATUSURI.join(", ")}`);
        } else {
            date.status = status;
        }
    }

    if (!partial || body.categorie !== undefined) {
        const categorie = body.categorie ?? "vanzare";
        if (!CATEGORII.includes(categorie)) {
            erori.push(`categorie trebuie sa fie una din: ${CATEGORII.join(", ")}`);
        } else {
            date.categorie = categorie;
        }
    }

    if (!partial || body.categorie_id !== undefined) {
        const categorieId = body.categorie_id == null ? null : Number(body.categorie_id);
        if (categorieId !== null && (!Number.isInteger(categorieId) || categorieId <= 0)) {
            erori.push("categorie_id trebuie sa fie un id valid sau null");
        } else {
            date.categorie_id = categorieId;
        }
    }

    if (!partial || body.pret !== undefined) {
        const pret = body.pret === undefined ? 85000 : Number(body.pret);
        if (!Number.isFinite(pret) || pret <= 0) {
            erori.push("pret trebuie sa fie un numar pozitiv");
        } else {
            date.pret = pret;
        }
    }

    if (!partial || body.suprafata !== undefined) {
        const suprafata = body.suprafata === undefined ? 50 : Number(body.suprafata);
        if (!Number.isFinite(suprafata) || suprafata <= 0) {
            erori.push("suprafata trebuie sa fie un numar pozitiv");
        } else {
            date.suprafata = suprafata;
        }
    }

    if (!partial || body.camere !== undefined) {
        const camere = body.camere === undefined ? 2 : Number(body.camere);
        if (!Number.isInteger(camere) || camere <= 0) {
            erori.push("camere trebuie sa fie un numar intreg pozitiv");
        } else {
            date.camere = camere;
        }
    }

    if (!partial || body.locatie !== undefined) {
        if (body.locatie === undefined) {
            date.locatie = "Bucuresti";
        } else if (typeof body.locatie !== "string" || body.locatie.trim() === "") {
            erori.push("locatie trebuie sa fie un text nevid");
        } else if (body.locatie.trim().length > LOCATIE_MAX) {
            erori.push(`locatie are maximum ${LOCATIE_MAX} de caractere`);
        } else {
            date.locatie = body.locatie.trim();
        }
    }

    if (!partial || body.descriere !== undefined) {
        if (body.descriere === undefined) {
            date.descriere = "Proprietate adaugata recent";
        } else if (typeof body.descriere !== "string" || body.descriere.trim() === "") {
            erori.push("descriere trebuie sa fie un text nevid");
        } else {
            date.descriere = body.descriere.trim();
        }
    }

    if (!partial || body.poze !== undefined) {
        if (body.poze === undefined) {
            date.poze = [DEFAULT_POZA];
        } else if (
            !Array.isArray(body.poze) ||
            body.poze.length === 0 ||
            body.poze.some((url) => typeof url !== "string" || url.trim() === "")
        ) {
            erori.push("poze trebuie sa fie o lista nevida de URL-uri");
        } else {
            date.poze = body.poze.map((url) => url.trim());
        }
    }

    if (!partial || body.utilizator !== undefined) {
        if (body.utilizator === undefined) {
            date.utilizator = "Utilizator nou";
        } else if (typeof body.utilizator !== "string" || body.utilizator.trim() === "") {
            erori.push("utilizator trebuie sa fie un text nevid");
        } else {
            date.utilizator = body.utilizator.trim();
        }
    }

    if (!partial || body.data_publicarii !== undefined) {
        if (body.data_publicarii === undefined) {
            date.data_publicarii = new Date().toISOString().slice(0, 10);
        } else if (typeof body.data_publicarii !== "string" || body.data_publicarii.trim() === "") {
            erori.push("data_publicarii trebuie sa fie un text nevid");
        } else {
            date.data_publicarii = body.data_publicarii.trim();
        }
    }

    return { erori, date };
}

export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}
