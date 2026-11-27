# Stage 9: AI log

## Tool

- Google Antigravity / Gemini

## Key Request

### 1. Implementare Etapa 9: Backend propriu (Node.js si Express)

- Asked:
  Inlocuirea json-server cu un API propriu scris in Node.js cu Express in folderul backend/, cu rute REST pentru toate cele cinci operatii pe /proprietati, validare pe server, coduri HTTP corecte, CORS, tratare centralizata a erorilor, actualizarea frontend/src/api.js pentru citirea mesajelor de eroare din corpul raspunsului si eliminarea completa a json-server din frontend/.

- Got:
  - Crearea proiectului Node.js cu ESM ("type": "module") in backend/package.json, instalarea express si cors, plus backend/.gitignore si backend/.env.example.
  - Crearea backend/src/validation.js cu valorile fixe sincronizate cu frontend/src/constants.js (TIPURI_PROPRIETATI, STATUSURI, CATEGORII), lista alba de campuri in valideazaProprietate (cu suport partial pentru PATCH) si parseId.
  - Crearea routerului backend/src/routes/proprietati.js cu datele initiale in memorie si cele 5 rute REST: GET /, GET /:id, POST /, PATCH /:id, DELETE /:id.
  - Separarea backend/src/app.js (middleware cors si express.json, /health, /proprietati, 404 si handler centralizat de erori) de backend/src/server.js (pornirea pe portul 3001).
  - Actualizarea frontend/src/api.js pentru a citi body.error la raspunsuri non-ok.
  - Stergerea frontend/db.json, eliminarea json-server si a scriptului api din frontend/package.json si actualizarea frontend/package-lock.json prin npm install.
  - Actualizarea README.md cu sectiunea Stage 9, modul de rulare si tabelul de verificare.

### 2. Verificari efectuate

- npm run lint si npm run build in frontend/ au trecut fara erori.
- Testarea rutelor Express (/health, GET/POST/PATCH/DELETE /proprietati, validare 400 pe obiect gol si titlu gol, 404 pe id inexistent si ruta necunoscuta, antet Access-Control-Allow-Origin) a confirmat codurile HTTP si raspunsurile asteptate.
