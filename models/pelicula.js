import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Pelicula = sequelize.define("Pelicula", {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genero: {
    type: DataTypes.STRING
  }
});

export default Pelicula;