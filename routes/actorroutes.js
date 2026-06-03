import express from "express";

import {
    obtenerActores,
    obtenerActorPorId,
    crearActor,
    actualizarActor,
    eliminarActor
} from "../controllers/actorController.js";

const router = express.Router();

router.get("/", obtenerActores);

router.get("/:id", obtenerActorPorId);

router.post("/", crearActor);

router.put("/:id", actualizarActor);

router.delete("/:id", eliminarActor);

export default router;