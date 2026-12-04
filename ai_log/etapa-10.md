# Etapa 10: MariaDB si CRUD complet

## Unealta

- OpenAI Codex

## Cerinte si implementare

- Am mutat proprietatile si categoriile din memoria backendului in MariaDB, rulata cu Docker Compose.
- Am adaugat tabelele `users`, `categorii` si `proprietati`, chei straine cu reguli de stergere, valori ENUM, BOOLEAN, date demo si schema pentru resetare.
- Backendul foloseste un pool `mysql2`, incarca secretele prin dotenv si verifica legatura la baza inainte sa porneasca API-ul.
- Rutele de proprietati si categorii folosesc interogari parametrizate. Lista, detaliul si raspunsurile dupa scriere includ categoria prin `LEFT JOIN`.
- Formularul de proprietate poate fi folosit pentru adaugare si editare, incarca categoriile din API, iar pagina de detaliu permite modificarea si stergerea.
- Am actualizat `tw.json`, README-ul, configuratia de mediu si exemplele de pornire pentru etapa.

## Verificari

- Verificare statica a fisierelor si rutelor implementate.
- Pornirea Docker/MariaDB si verificarea CRUD complet cu interfata trebuie rulate local folosind comenzile din README, cu Docker Desktop pornit.
