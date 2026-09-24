import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getLoanById, updateLoan } from "../service/LoanService.js";

const EditLoan = () => {
  const [Loan, setLoan] = useState({
    nama_peminjam: "",
    judul_buku: "",
    kategori: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    status: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setKaryawan({ ...Loan, [name]: value });
  }

  useEffect(() => {
    async function loadLoan() {
      try {
        const data = await getLoanById(id);
        setLoan(data);
      } catch (err) {
        setError("Gagal memuat data peminjaman.");
      } finally {
        setLoading(false);
      }
    }
    loadLoan();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      await updateLoan(id, Loan);
      alert("Data peminjaman berhasil diperbarui!");
      navigate("/");
    } catch (err) {
      setError("Gagal memperbarui data peminjaman.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">
          Form Edit Peminjaman
        </h1>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-3 text-sm mb-5">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8 text-slate-500 font-medium">
            Memuat data Peminjaman...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* ID Karyawan */}
            <div className="flex flex-col gap-1">
              <label htmlFor="idkary" className="text-sm font-medium text-slate-700">
                ID Karyawan
              </label>
              <input
                type="text"
                name="id"
                id="id"
                placeholder="Contoh: 001"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800"
                value={Loan.id}
                onChange={handleChange}
                required
              />
            </div>

            {/* Nama Karyawan */}
            <div className="flex flex-col gap-1">
              <label htmlFor="nama_peminjam" className="text-sm font-medium text-slate-700">
                Nama Peminjam
              </label>
              <input
                type="text"
                name="nama_peminjam"
                id="nama_peminjam"
                placeholder="Nama Lengkap"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800"
                value={Loan.nama_peminjam}
                onChange={handleChange}
                required
              />
            </div>

            {/* Jenis Kelamin */}
            <div className="flex flex-col gap-1">
              <label htmlFor="judul_buku" className="text-sm font-medium text-slate-700">
                Judul Buku
              </label>
              <input
                name="judul_buku"
                id="judul_buku"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={Loan.judul_buku}
                onChange={handleChange}
                required
              />
            </div>

            {/* Pendidikan (Dropdown Select) */}
            <div className="flex flex-col gap-1">
              <label htmlFor="kategori" className="text-sm font-medium text-slate-700">
                Kategori
              </label>
              <input
                name="kategori"
                id="kategori"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={Loan.kategori}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="tanggal_pinjam" className="text-sm font-medium text-slate-700">
                Tanggal Pinjam
              </label>
              <input
                name="tanggal_pinjam"
                id="tanggal-pinjam"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={Loan.tanggal-pinjam}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="tanggal_kembali" className="text-sm font-medium text-slate-700">
                Tanggal Kembali
              </label>
              <input
                name="tanggal_kembali"
                id="tanggal-kembali"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={Loan.tanggal-tanggal_kembaliz}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="status" className="text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                name="status"
                id="status"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={Loan.status}
                onChange={handleChange}
                required
              >
                <option value="">-- Pilih Status --</option>
                <option value="Dipinjam"> Dipinjam </option>
                <option value="Dikembalikan"> Dikembalikan </option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 justify-end pt-4">
              <Link
                to="/"
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Batal
              </Link>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors disabled:opacity-50"
                disabled={saving}
              >
                {saving ? "Menyimpan..." : "Update"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditLoan;