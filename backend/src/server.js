import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

try {
    await pool.query("SELECT 1");
    console.log("Conectat la MariaDB");
    app.listen(PORT, () => console.log(`API pornit pe http://localhost:${PORT}`));
} catch (err) {
    console.error("Nu ma pot conecta la MariaDB:", err.message);
    process.exit(1);
}
