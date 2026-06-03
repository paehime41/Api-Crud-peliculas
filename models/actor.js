import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Actor = sequelize.define("Actor", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nacionalidad: {
    type: DataTypes.STRING
  }
});

export default Actor;