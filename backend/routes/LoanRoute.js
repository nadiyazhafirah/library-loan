// pada aplikasi ini menggunakan express routers
import express from "express";
import { 
    createLoan,
    getLoans, 
    getLoanById,
    updateLoan,
    deleteLoan

} from "../controllers/LoanControllers.js";

const router = express.Router();

router.get('/peminjaman', getLoans);
router.post('/peminjaman', createLoan);
router.get('/peminjaman/:id', getLoanById);
router.patch('/peminjaman/:id', updateLoan);
router.delete('/peminjaman/:id', deleteLoan);


export default router;