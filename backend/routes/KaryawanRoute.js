// pada aplikasi ini menggunakan express routers
import express from "express";
import { 
    createKaryawans,
    getKaryawans, 
    getKaryawansById,
    updateKaryawans,
    deleteKaryawans

} from "../controllers/KaryawanControllers.js";

const router = express.Router();

router.get('/karyawan', getKaryawans);
router.post('/karyawan', createKaryawans);
router.get('/karyawan/:id', getKaryawansById);
router.patch('/karyawan/:id', updateKaryawans);
router.delete('/karyawan/:id', deleteKaryawans);


export default router;