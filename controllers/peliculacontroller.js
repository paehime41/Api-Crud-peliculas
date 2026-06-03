import { Pelicula } from "../models/index.js";

export const obtenerPeliculas = async (req, res) => {
    try {
        const peliculas = await Pelicula.findAll();
        res.status(200).json(peliculas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const obtenerPeliculaPorId = async (req, res) => {
    try {
        const pelicula = await Pelicula.findByPk(req.params.id);

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        res.status(200).json(pelicula);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const crearPelicula = async (req, res) => {
    try {
        const pelicula = await Pelicula.create(req.body);
        res.status(201).json(pelicula);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const actualizarPelicula = async (req, res) => {
    try {
        const pelicula = await Pelicula.findByPk(req.params.id);

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        await pelicula.update(req.body);

        res.status(200).json(pelicula);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const eliminarPelicula = async (req, res) => {
    try {
        const pelicula = await Pelicula.findByPk(req.params.id);

        if (!pelicula) {
            return res.status(404).json({
                mensaje: "Película no encontrada"
            });
        }

        await pelicula.destroy();

        res.status(200).json({
            mensaje: "Película eliminada correctamente"
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};