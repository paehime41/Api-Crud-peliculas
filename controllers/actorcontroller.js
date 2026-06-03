import { Actor } from "../models/index.js";

export const obtenerActores = async (req, res) => {
    try {
        const actores = await Actor.findAll();
        res.status(200).json(actores);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const obtenerActorPorId = async (req, res) => {
    try {
        const actor = await Actor.findByPk(req.params.id);

        if (!actor) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        res.status(200).json(actor);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const crearActor = async (req, res) => {
    try {
        const actor = await Actor.create(req.body);

        res.status(201).json(actor);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const actualizarActor = async (req, res) => {
    try {
        const actor = await Actor.findByPk(req.params.id);

        if (!actor) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        await actor.update(req.body);

        res.status(200).json(actor);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const eliminarActor = async (req, res) => {
    try {
        const actor = await Actor.findByPk(req.params.id);

        if (!actor) {
            return res.status(404).json({
                mensaje: "Actor no encontrado"
            });
        }

        await actor.destroy();

        res.status(200).json({
            mensaje: "Actor eliminado correctamente"
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};