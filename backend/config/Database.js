import { Sequelize } from "sequelize";

const db = new Sequelize('karyawan',  'root','', {
    host: 'localhost',
    dialect: 'mysql'
});

export default db;