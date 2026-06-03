import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import peliculaRoutes from "./routes/peliculaRoutes.js";
import actorRoutes from "./routes/actorRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/peliculas", peliculaRoutes);
app.use("/actores", actorRoutes);

sequelize.sync({ alter: true });

const PORT = process.env.PORT || 3000;



app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});