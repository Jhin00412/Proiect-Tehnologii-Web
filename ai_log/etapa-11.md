# Etapa 11: Autentificare (JWT)

## Unealta

- Google Antigravity / Gemini

## Cerinte si implementare

- Am instalat `bcryptjs` si `jsonwebtoken` in `backend/`, am adaugat `JWT_SECRET` si `JWT_EXPIRES_IN` in `backend/.env.example` si `backend/.env`, si am adaugat verificarea la pornire in `backend/src/server.js` astfel incat serverul sa refuze pornirea daca `JWT_SECRET` lipseste sau are sub 32 de caractere.
- Am actualizat `database/schema.sql` cu doi utilizatori demo (`ana@imobiliare.local` si `bogdan@imobiliare.local`, parola `parola123` salvata ca hash bcrypt `$2b$10$...`) si am impartit proprietatile demo intre ei pentru a demonstra separarea datelor.
- Am creat `backend/src/middleware/auth.js` cu functia `requireAuth` care verifica antetul `Authorization: Bearer <token>`, valideaza semnatura JWT si seteaza `req.user = { id: payload.sub, email: payload.email }`.
- Am creat `backend/src/routes/auth.js` cu rutele `POST /auth/register`, `POST /auth/login` si `GET /auth/me`:
  - parolele sunt salvate exclusiv ca hash bcrypt (cost 10) si nu sunt returnate niciodata catre client;
  - erorile de email duplicat intorc `409 Conflict`;
  - autentificarea esuata intoarce `401` cu acelasi mesaj indiferent daca emailul nu exista sau parola este gresita.
- Am protejat ruta `/proprietati` in `backend/src/app.js` cu `requireAuth` si am eliminat `DEMO_USER_ID` din `backend/src/routes/proprietati.js`, inlocuind peste tot cu `req.user.id` (listare, citire dupa id, creare, modificare, stergere). Accesarea unei proprietati apartinand altui utilizator intoarce `404`.
- In frontend:
  - am actualizat `frontend/src/api.js` pentru salvarea token-ului in `localStorage`, trimiterea automata a antetului `Authorization`, deconectarea automata pe `401` pe rute protejate si functiile `login`, `register`, `fetchMe`;
  - am creat `frontend/src/auth/context.js`, `frontend/src/auth/useAuth.js`, `frontend/src/auth/AuthContext.jsx` si `frontend/src/auth/ProtectedRoute.jsx`;
  - am creat paginile `frontend/src/pages/LoginPage.jsx`, `frontend/src/pages/RegisterPage.jsx` si stilurile `frontend/src/pages/AuthForm.module.css`, cu atributele `data-testid` (`login-email`, `login-password`, `login-submit`, `login-error`);
  - am actualizat `frontend/src/main.jsx`, `frontend/src/App.jsx` (rute publice vs rute protejate), `frontend/src/components/Layout.jsx` (afisare nume utilizator, buton `Iesire` cu `data-testid="logout"`, linkuri `Autentificare` si `Cont nou` pentru vizitatori) si `frontend/src/components/Layout.module.css`.
- Toate fisierele respecta cerinta de a nu avea comentarii in cod si de a nu folosi diacritice.

## Verificari

- Verificare sintaxa backend (`import('./backend/src/app.js')`) si verificare refuz pornire `server.js` fara `JWT_SECRET`.
- Build de productie frontend (`npm run build` in `frontend/`) si verificare ESLint pe fisierele modificate.
- Pornirea Docker/MariaDB (`docker compose down -v && docker compose up -d`) si testarea cu `curl` si in browser pentru doi utilizatori se ruleaza local cu Docker Desktop pornit.
