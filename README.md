# Real_Estate_Bucharest

Aplicatia are ca scop publicarea de anunturi imobiliare si posibilitatea celor care sunt interesati sa caute o noua locuinta, sa participe la licitatii sau sa programeze vizionari.

De asemenea, utilizatorii pot face oferte de pret direct din site, iar cel care a publicat anuntul le poate accepta, refuza sau poate depune o contraoferta.

## Stage 1

## Data model

| Field | Type | Notes |
| ----------- | ------------ | -------------------------------------------------------- |
| titlu | text | obligatoriu, max 100 caractere, titlul anuntului |
| descriere | text | obligatoriu, descrierea proprietatii |
| pret | numar | obligatoriu, pretul proprietatii in EUR |
| suprafata | numar | obligatoriu, suprafata proprietatii in metri patrati |
| camere | numar | obligatoriu, numarul de camere |
| locatie | text | obligatoriu, max 150 caractere, zona sau adresa proprietatii |
| poze | imagine/fisier | obligatoriu, una sau mai multe fotografii ale proprietatii |
| tip_proprietate | valori fixe | apartament, casa, garsoniera |
| status | valori fixe | activ, vandut, retras |
| categorie | relatie | vanzare, inchiriere, licitatie |
| utilizator | relatie | proprietarul anuntului |
| data_publicarii | data | data publicarii anuntului |

## Sample data

Sample data used across all stages:

1. Apartament 2 camere - Eroilor, activ, vanzare

2. Casa - Berceni, activ, inchiriere

3. Garsoniera - Iancului, vandut, vanzare

4. Apartament 3 camere - Tineretului, retras, licitatie

## AI usage

| Tool | Used for |
| --- | --- |
| ChatGPT | Definire set de date pentru test; see [ai-log/etapa-01.md](ai-log/etapa-01.md). |

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) | Read |
| S1-R2 | AI usage section | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) | Read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/ai_log/etapa-01.md#L1-L84) | Read |
| S1-R4 | Header, form (text + select), 3 cards with own data | [index.html](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/ee5223c54cf586966707c72d616cda7bcfcf0f20/index.html#L12-L230) | Open the page |
| S1-R5 | Finished card looks different | [style.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/ee5223c54cf586966707c72d616cda7bcfcf0f20/style.css#L445-L454) | Look at the sold card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/ee5223c54cf586966707c72d616cda7bcfcf0f20/style.css#L490-L539) | Resize below 700px |
| S1-R7 | Visible keyboard focus and readable dark theme | [Stage 1 focus in `style.css`](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/ee5223c54cf586966707c72d616cda7bcfcf0f20/style.css#L478-L484) - [Dark theme in `frontend/src/App.css`](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.css#L31-L115) | Press Tab to verify focus; use the theme button to verify dark mode. Note: the original Stage 1 mockup commit contains the focus style; the dark theme is implemented in the React app by Stage 5. |
| S1-R8 | Stage 1 commit pushed | [Stage 1 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/ee5223c54cf586966707c72d616cda7bcfcf0f20) | Check commit history |

## Stage 2: data logic

The original mockup in `mockup/` keeps its plain JavaScript data and logic

separate from the DOM.

## AI usage

| Tool | Used for |
| --- | --- |
| ChatGPT | Set de date pentru a testa functia `adaugaAnunt`; see [ai-log/etapa-02.md](ai-log/etapa-02.md). |

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked; logs on page load | [index.html](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/fabfbc374dd55f72b99bcfe46afcc7400ec4623d/index.html#L1-L12) | Open page, press F12 |
| S2-R2 | 3+ items with id, name, state and tag | [proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/fabfbc374dd55f72b99bcfe46afcc7400ec4623d/proprietati.js#L19-L95) | Read the initial array |
| S2-R3 | List, count, search, add, toggle and delete | [proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/fabfbc374dd55f72b99bcfe46afcc7400ec4623d/proprietati.js#L97-L295) | Inspect console output |
| S2-R4 | Add rejects empty name and invalid tag | [proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/fabfbc374dd55f72b99bcfe46afcc7400ec4623d/proprietati.js#L127-L271) | Check the validation messages |
| S2-R5 | Original array unchanged after add | [proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/fabfbc374dd55f72b99bcfe46afcc7400ec4623d/proprietati.js#L324-L345) | Compare new and original list lengths |
| S2-R6 | README Stage 2 section and AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) - [ai-log/etapa-02.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/ai_log/etapa-02.md#L1-L292) | Read |
| S2-R7 | Stage 2 commit pushed | [Stage 2 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/fabfbc374dd55f72b99bcfe46afcc7400ec4623d) | Check commit history |

## Stage 3: Vite and React project

The application lives in `frontend/`, built with Vite and React. The property

data is defined in `frontend/src/data/properties.js`.

### How to run

From the project root:

```sh

cd frontend

npm install

npm run dev

```

Open the address printed in the terminal (usually http://localhost:5173).

## AI usage

| Tool | Used for |
| --- | --- |
| Not used; see [ai-log/etapa-03.md](ai-log/etapa-03.md). |

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | `npm run dev` starts without errors | [frontend/package.json](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/package.json#L6-L10) | Run `npm install`, then `npm run dev` in `frontend/` |
| S3-R2 | App name and counter computed from data | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/src/App.jsx#L1-L88) | Change data and save |
| S3-R3 | Data from the project README, not the example | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/src/App.jsx#L1-L77) | Compare the properties with README sample data |
| S3-R4 | Stage 1 styles reused | [frontend/src/App.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/src/App.css#L1-L150) | Inspect the rendered page |
| S3-R5 | `node_modules` ignored and build configured | [frontend/.gitignore](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/.gitignore#L1-L14) - [frontend/package.json](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/e0d6f56ebb780ca46e65a9973e58188a21d8fff6/frontend/package.json#L6-L10) | Run `npm run build`; confirm `node_modules/` and `dist/` are ignored |
| S3-R6 | README Stage 3 section and AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) - [ai-log/etapa-03.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/ai_log/etapa-03.md#L1-L10) | Read |
| S3-R7 | Stage 3 commit pushed | [Stage 3 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/e0d6f56ebb780ca46e65a9973e58188a21d8fff6) | Check commit history |

## Stage 4: components

`PropertyList` renders the properties it receives, and `PropertyCard` displays

each property through props.

## AI usage

| Tool | Used for |
| --- | --- |
| Gemini AI | Set de carduri pentru a folosi datele existente in format JSON si pentru a curata `App.css` si `App.jsx`; see [ai-log/etapa-04.md](ai-log/etapa-04.md). |

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | At least two components in `src/components/` | [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyCard.jsx#L1-L54) - [frontend/src/components/PropertyList.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyList.jsx#L1-L70) | Open the components folder |
| S4-R2 | Card receives data through props | [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyCard.jsx#L5-L35) | Read the component parameters and rendered fields |
| S4-R3 | `map` + `key={id}`, no console warnings | [frontend/src/components/PropertyList.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyList.jsx#L58-L66) | Open DevTools Console |
| S4-R4 | Message for empty list | [frontend/src/components/PropertyList.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyList.jsx#L55-L57) | Temporarily set the properties array to `[]` |
| S4-R5 | State changes the card look | [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/4a6dc04d6d34e1aee2096952ca73af68670b91ed/frontend/src/components/PropertyCard.jsx#L5-L21) | Change a property's status |
| S4-R6 | README Stage 4 section and AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) - [ai-log/etapa-04.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/ai_log/etapa-04.md#L1-L396) | Read |
| S4-R7 | Stage 4 commit pushed | [Stage 4 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/4a6dc04d6d34e1aee2096952ca73af68670b91ed) | Check commit history |

## Stage 5: local state and events

The list lives in React state. Checking and deleting work from the page,

and the counters in the header follow automatically. A button in the

header switches between light and dark mode. Changes are lost on refresh,

which is what stage 6 and stage 10 fix.

## AI usage

| Tool | Used for |
| --- | --- |
| ChatGPT | Generating sample property data for testing. |
| Copilot SDK in VS Code | Implementare stare suplimentara pentru schimb de status al cardului; see [ai-log/etapa-05.md](ai-log/etapa-05.md). |

Details per stage are in the `ai-log/` folder.

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | List kept in `useState`, in App | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L17-L25) | Read |
| S5-R2 | Toggling changes state and card look | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L74-L82) - [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/components/PropertyCard.jsx#L37-L54) | Click a sold-status checkbox |
| S5-R3 | Delete removes the item | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L84-L88) - [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/components/PropertyCard.jsx#L70-L77) | Click Delete |
| S5-R4 | Header counter derived, not in state | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L25-L25) | Toggle a property's status and watch the header |
| S5-R5 | Immutable updates (no `push`, `splice` or direct assignment) | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L66-L88) | Read the state update functions |
| S5-R6 | Light/dark toggle: state + `data-theme` on `html` | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L13-L14) - [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.jsx#L90-L96) - [frontend/src/App.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/frontend/src/App.css#L31-L115) | Click the theme button in both OS theme settings |
| S5-R7 | No console warnings; README and AI log updated | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/README.md#L1-L105) - [ai-log/etapa-05.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/bca6a1720fc13b3876236d7118c5a0e3874a7cf7/ai_log/etapa-05.md#L1-L1250) | Open DevTools Console |
| S5-R8 | Stage 5 commit pushed | [Stage 5 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/bca6a1720fc13b3876236d7118c5a0e3874a7cf7) | Check commit history |

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load
and shows a loading state and an error state.

```sh
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173
```

## AI usage

| Tool | Used for |
| --- | --- |
| Google Antigravity / Gemini | Mutare date in db.json cu json-server, apel fetchProprietati in api.js, incarcare useEffect si tratare stari loading/eroare; see [ai-log/etapa-06.md](ai-log/etapa-06.md). |

Details per stage are in the `ai-log/` folder.

### Checklist Etapa 6

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/package.json#L11) - [frontend/db.json](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/db.json) | open localhost:3001/proprietati |
| S6-R2 | data no longer in React code | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/src/App.jsx#L15) (useState([])) | read |
| S6-R3 | loading message while waiting | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/src/App.jsx#L140-L145) | --delay 4000 |
| S6-R4 | error message when API is down | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/src/App.jsx#L147-L154) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [frontend/src/api.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/src/api.js#L1-L9) - [frontend/.env.example](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/frontend/.env.example#L1) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/README.md) - [ai-log/etapa-06.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/73c8abadaf276434dec2dae62d613619e8d738b5/ai_log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6: data from a mock API" pushed | [Stage 6 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/73c8abadaf276434dec2dae62d613619e8d738b5) | check commit history |

## Stage 7: form and validation
Tasks can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

## AI usage

| Tool | Used for |
| --- | --- |
| Google Antigravity / Gemini | Formular controlat si validat, operatii CRUD (POST, PATCH, DELETE) prin functia request in api.js, atribute data-testid si configurare tw.json; see [ai-log/etapa-07.md](ai-log/etapa-07.md). |

Details per stage are in the `ai-log/` folder.

### Checklist Etapa 7

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [frontend/src/components/PropertyForm.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/components/PropertyForm.jsx) | read |
| S7-R2 | empty title shows an error, nothing is sent | [frontend/src/components/PropertyForm.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/components/PropertyForm.jsx#L17-L29) (valideaza) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/App.jsx#L67-L70) (handleAdd), [frontend/src/api.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/api.js#L18-L23) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/App.jsx#L72-L102) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [frontend/src/components/PropertyForm.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/components/PropertyForm.jsx#L31-L77) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/tw.json), [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/frontend/src/components/PropertyCard.jsx) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/README.md) - [ai-log/etapa-07.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/dbf213d32767ff09052582a33f4548504399f4f1/ai_log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7: form and validation" pushed | [Stage 7 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/dbf213d32767ff09052582a33f4548504399f4f1) | check commit history |

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/proprietati/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.

## AI usage

| Tool | Used for |
| --- | --- |
| Google Antigravity / Gemini | Configurare rute cu React Router (BrowserRouter, Routes, Route, NavLink, Outlet, useParams), pagini de lista, detaliu, despre si 404, migrare stiluri catre CSS Modules (.module.css) si configurare data-testid; see [ai-log/etapa-08.md](ai-log/etapa-08.md). |

Details per stage are in the `ai-log/` folder.

### Checklist Etapa 8

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/App.jsx#L8-L18) - [frontend/src/components/Layout.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/components/Layout.jsx#L14-L21) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/components/PropertyCard.jsx#L25-L30) - [frontend/src/pages/ProprietateDetaliuPage.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/ProprietateDetaliuPage.jsx#L61-L93) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [frontend/src/pages/ProprietateDetaliuPage.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/ProprietateDetaliuPage.jsx#L14-L58) | refresh /proprietati/1, open /proprietati/999 |
| S8-R4 | unknown URL shows the app 404 page | [frontend/src/App.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/App.jsx#L14) - [frontend/src/pages/NotFoundPage.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/NotFoundPage.jsx#L3-L11) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [frontend/src/components/Layout.module.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/components/Layout.module.css), [frontend/src/pages/ProprietateDetaliuPage.module.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/ProprietateDetaliuPage.module.css) - [frontend/src/index.css](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/index.css#L1-L157) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [frontend/src/components/Layout.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/components/Layout.jsx#L14), [frontend/src/components/PropertyCard.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/components/PropertyCard.jsx#L11-L42), [frontend/src/pages/ProprietateDetaliuPage.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/ProprietateDetaliuPage.jsx#L41-L65), [frontend/src/pages/NotFoundPage.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/frontend/src/pages/NotFoundPage.jsx#L5) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/README.md) - [ai-log/etapa-08.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/83bc05d544177d2c781c2cb66b034c46ae735902/ai_log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8: routing and detail page" pushed | [Stage 8 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/83bc05d544177d2c781c2cb66b034c46ae735902) | check commit history |

## Stage 9: own backend

`json-server` is gone. The API is an Express server in `backend/`, with REST routes (`/proprietati`), server-side validation, and CORS. Data is still kept in memory and resets on restart.

### How to run

```sh
cd backend && npm install && npm run dev    # terminal 1, port 3001
cd frontend && npm install && npm run dev   # terminal 2, port 5173
```

## AI usage

| Tool | Used for |
| --- | --- |
| Google Antigravity / Gemini | Creare server Express in `backend/` (rute REST `/proprietati`, validare pe server, CORS, tratare erori), actualizare `frontend/src/api.js` pentru `body.error`, eliminare `json-server`; see [ai-log/etapa-09.md](ai-log/etapa-09.md). |

Details per stage are in the `ai-log/` folder.

### Checklist Etapa 9

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | `backend/package.json`, `backend/src/server.js` | run it, open `/health` |
| S9-R2 | all five routes answer with the right codes | `backend/src/routes/proprietati.js` | curl commands on `/proprietati` |
| S9-R3 | invalid data returns 400 with a clear message | `backend/src/validation.js` | `POST` with empty title |
| S9-R4 | React app works with `json-server` removed | `frontend/package.json`, `frontend/src/api.js` | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | `backend/src/app.js` | open console |
| S9-R6 | README Stage 9 section + AI log | `README.md`, `ai-log/etapa-09.md` | read |
| S9-R7 | commit "Stage 9" pushed | — | commit history |

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker Compose and stores properties, categories, and users. The Express API uses a connection pool, parameterized SQL, and a `LEFT JOIN` for category names. The detail page reuses the property form for editing and supports deletion. The demo user is fixed until authentication is added in Stage 11.

For local development, the MariaDB application user's password is `12345688` in both example environment files. The MariaDB root password remains configured separately in the root `.env`.

### How to run

```sh
cp .env.example .env
# Set the private passwords in .env, then:
docker compose up -d

# Terminal 1, from the repository root:
cd backend && cp .env.example .env && npm install && npm start

# Terminal 2, from the repository root:
cd frontend && npm install && npm run dev
```

Reset the database and restore its sample rows with `docker compose down -v` followed by `docker compose up -d`. A normal `docker compose down` preserves the database volume.

### Checklist Etapa 10

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S10-R1 | Three related tables with primary and foreign keys | `database/schema.sql` | Inspect schema and `SHOW TABLES` |
| S10-R2 | Records persist across API and DB restarts | `docker-compose.yml` volume | Add a property, restart, reload |
| S10-R3 | Category name comes from a `LEFT JOIN` | `backend/src/routes/proprietati.js` | Open the list |
| S10-R4 | Add, edit, toggle, and delete work in the UI | `frontend/src/pages/ProprietateDetaliuPage.jsx` | Use the list and detail page |
| S10-R5 | Client values are parameterized | `backend/src/routes/proprietati.js` | Inspect queries for `?` placeholders |
| S10-R6 | `.env` is ignored and app connects as a non-root user | `.gitignore`, `backend/.env.example` | Check tracked files and DB settings |
| S10-R7 | Compose starts the DB and `down -v` resets sample data | `docker-compose.yml`, `database/schema.sql` | Run both Compose commands |
| S10-R8 | Stage section and AI log are present | `README.md`, `ai-log/etapa-10.md` | Read |
| S10-R9 | Stage 10 commit is published | — | Check commit history after push |

## Stage 11: authentication

Register and login with hashed passwords (`bcryptjs`) and JWT. Every property belongs to a user, and the user id always comes from the token (`req.user.id`), never from the request body. Demo accounts: `ana@imobiliare.local` and `bogdan@imobiliare.local`, password `parola123`.

## AI usage

| Tool | Used for |
| --- | --- |
| Google Antigravity / Gemini | Implementare autentificare JWT in backend (`auth.js`, `middleware/auth.js`, `server.js`, `app.js`, regula de proprietate `req.user.id` in `proprietati.js`), actualizare `database/schema.sql` cu doi utilizatori demo, si adaugare `AuthContext`, `ProtectedRoute`, `LoginPage`, `RegisterPage`, header autentificare si interceptare 401 in frontend; see [ai-log/etapa-11.md](ai-log/etapa-11.md). |

Details per stage are in the `ai-log/` folder.

### Checklist Etapa 11

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/routes/auth.js#L25-L54) | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/routes/auth.js#L56-L71) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/app.js#L17), [backend/src/middleware/auth.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/middleware/auth.js#L3-L17) | curl without header |
| S11-R4 | two users see different lists | [backend/src/routes/proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/routes/proprietati.js#L50-L56) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/routes/proprietati.js#L36-L48) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [backend/src/routes/proprietati.js](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/backend/src/routes/proprietati.js#L31-L116) | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/frontend/src/auth/AuthContext.jsx#L1-L42), [frontend/src/components/Layout.jsx](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/frontend/src/components/Layout.jsx#L25-L58) | refresh, then Iesire |
| S11-R8 | README Stage 11 section + AI log | [README.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/README.md) - [ai-log/etapa-11.md](https://github.com/Jhin00412/Proiect-Tehnologii-Web/blob/f42df652df0e986a3415b792d667f5d4ca0303da/ai_log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [Stage 11 commit](https://github.com/Jhin00412/Proiect-Tehnologii-Web/commit/f42df652df0e986a3415b792d667f5d4ca0303da) | commit history |

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

