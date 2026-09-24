import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoanTable from "../components/LoanTable.jsx";
import { deleteLoan, getLoans } from "../service/LoanService.js";

const Home = () => {
  const [Loan, setLoan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  useEffect(() => {
    async function loadLoan() {
      try {
        const data = await getLoans();
        setLoan(data);
      } catch (err) {
        setError("Gagal memuat data peminjaman.");
      } finally {
        setLoading(false);
      }
    }
    loadLoan();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Yakin ingin menghapus data peminjaman ini?")) return;
    try {
      setError("");
      await deleteLoan(id);
      const remainingLoan = Loan.filter((item) => item.id !== id);
      setLoan(remainingLoan);
      alert("Data peminjaman berhasil dihapus!");
    } catch (err) {
      setError("Gagal menghapus data peminjaman.");
    }
  }


  return (
    <div className="min-h-screen bg-slate-100/60 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-violet-200">
              👥
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Data Karyawan
              </h1>
              <p className="text-xs text-slate-500 font-medium">
               Kelola Data Karyawan Perusahaan.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/karyawan/laporan"
               className="px-5 py-2.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-2xl transition-all shadow-md shadow-violet-200 active:scale-95"
            >
              📑 Unduh Laporan
            </Link>
            <Link
              to="/karyawan/create"
              className="px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-2xl transition-all shadow-md shadow-violet-200 active:scale-95"
            >
              + Tambah Anggota
            </Link>
          </div>
        </div>


        

        {/* Bar Filter */}
        <div className="bg-white p-3.5 rounded-3xl border border-slate-200/70 shadow-sm flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="w-full sm:w-80">
            <input
              type="text"
              placeholder="Cari berdasarkan nama..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 text-xs font-medium bg-blue-50 border border-blue-200 rounded-2xl outline-none focus:bg-blue-70 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all text-slate-800 placeholder-blue-400"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto justify-end">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3.5 py-2 text-xs font-bold border border-blue-200 rounded-2xl outline-none text-slate-700 bg-blue-50 focus:bg-blue focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="Semua">Semua</option>
              <option value="SMA">Dipinjam</option>
              <option value="D3">Dikembalikan</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-bold">
            🚨 {error}
          </div>
        )}

        {/* Tabel Data */}
        <div className="bg-white rounded-3xl border border-slate-200/70 shadow-sm overflow-hidden">
          <LoanTable
            loading={loading}
            peminjaman={filteredLoan}
            onDelete={handleDelete}
          />
        </div>

      </div>
      </div>
  );
};

export default Home;