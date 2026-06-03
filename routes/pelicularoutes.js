import express from "express";

import {
    obtenerPeliculas,
    obtenerPeliculaPorId,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
} from "../controllers/peliculaController.js";

const router = express.Router();

router.get("/", obtenerPeliculas);

router.get("/:id", obtenerPeliculaPorId);

router.post("/", crearPelicula);

router.put("/:id", actualizarPelicula);

router.delete("/:id", eliminarPelicula);

export default router;