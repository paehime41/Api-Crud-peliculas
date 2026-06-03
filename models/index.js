// Crear relación Muchos a Muchos

import Pelicula from "./Pelicula.js";
import Actor from "./Actor.js";

Pelicula.belongsToMany(Actor, {
  through: "pelicula_actor"
});

Actor.belongsToMany(Pelicula, {
  through: "pelicula_actor"
});

export { Pelicula, Actor };