import { Sequelize } from "sequelize";
import db from "../config/Database.js"; // koneksi ke database

const { DataTypes } = Sequelize;

const Karyawan = db.define(
  "karyawan",
  {
    idkary: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // 👈 Memastikan idkary bersifat unik/tidak boleh sama
    },
    namakary: DataTypes.STRING,
    jeniskelamin: DataTypes.STRING,
    pendidikan: DataTypes.STRING,
  },
  {
    freezeTableName: true,
  }
);

export default Karyawan;

// buat function untuk membaca tabel, gunakan async
(async () => {
  await db.sync();
})();