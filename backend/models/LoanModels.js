import { Sequelize } from "sequelize";
import db from "../config/Database.js"; // koneksi ke database

const { DataTypes } = Sequelize;

const Loan = db.define('peminjaman',{
    nama_peminjam: DataTypes.STRING,
    judul_buku: DataTypes.STRING,
    kategori: DataTypes.STRING,
    tanggal_pinjam: DataTypes.DATEONLY,
    tanggal_kembali: DataTypes.DATEONLY,
    status: DataTypes.STRING,
  },
  {
    freezeTableName: true,
  }
);

export default Loan;

// buat function untuk membaca tabel, gunakan async
(async () => {
  await db.sync();
})();



