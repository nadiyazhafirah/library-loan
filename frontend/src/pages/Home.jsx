import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getLoans, deleteLoan } from "../service/LoanService.js";
import LoanTable from "../components/LoanTable";

const Home = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const data = await getLoans();
      setLoans(data);
      setError("");
    } catch (err) {
      setError("Gagal memuat data peminjaman.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data peminjaman ini?")) {
      try {
        await deleteLoan(id);
        fetchLoans();
      } catch (err) {
        alert("Gagal menghapus data!");
      }
    }
  };

  // Tantangan Bonus 1 & 2: Search dan Filter Status
  const filteredLoans = loans.filter((loan) => {
    const matchesSearch =
      loan.nama_peminjam.toLowerCase().includes(search.toLowerCase()) ||
      loan.judul_buku.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "Semua" || loan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Tantangan Bonus 3: Statistik
  const totalLoans = loans.length;
  const dipinjamCount = loans.filter((l) => l.status === "Dipinjam").length;
  const dikembalikanCount = loans.filter((l) => l.status === "Dikembalikan").length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Daftar Peminjaman Buku</h1>
          <p className="text-sm text-gray-500">Kelola peminjaman buku perpustakaan digital BPVP Padang</p>
        </div>
        <Link
          to="/peminjaman/create"
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
        >
          + Tambah Peminjaman
        </Link>
      </div>

      {/* Cards Statistik (Bonus 3) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">Total Peminjaman</p>
          <p className="text-2xl font-bold text-gray-800">{totalLoans}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-amber-500">
          <p className="text-sm text-gray-500">Sedang Dipinjam</p>
          <p className="text-2xl font-bold text-amber-600">{dipinjamCount}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
          <p className="text-sm text-gray-500">Sudah Dikembalikan</p>
          <p className="text-2xl font-bold text-green-600">{dikembalikanCount}</p>
        </div>
      </div>

      {/* Filter & Search (Bonus 1 & 2) */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <input
          type="text"
          placeholder="Cari nama peminjam atau judul buku..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
        <div className="flex items-center gap-2 w-full md:w-auto">
          <label className="text-sm font-medium text-gray-600">Filter Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Semua">Semua</option>
            <option value="Dipinjam">Dipinjam</option>
            <option value="Dikembalikan">Dikembalikan</option>
          </select>
        </div>
      </div>

      {/* Conditional Rendering State */}
      {loading && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 font-medium">Memuat data...</p>
        </div>
      )}

      {error && (
        <div className="text-center py-12 bg-red-50 text-red-600 rounded-lg shadow border border-red-200">
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && filteredLoans.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 font-medium">Belum ada data peminjaman.</p>
        </div>
      )}

      {!loading && !error && filteredLoans.length > 0 && (
        <LoanTable loans={filteredLoans} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default Home;