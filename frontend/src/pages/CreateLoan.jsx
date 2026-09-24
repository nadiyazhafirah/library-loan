import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createLoan } from "../service/LoanService.js";

const CreateLoan = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nama_peminjam: "",
    judul_buku: "",
    kategori: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    status: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await createLoan(form);
      alert("Peminjaman berhasil ditambahkan");
      navigate("/");
    } catch (err) {
      // Menangkap pesan error khusus dari backend jika ID duplikat / terjadi eror lain
      if (err.response && err.response.data && err.response.data.msg) {
        setError(err.response.data.msg);
      } else {
        setError("Terjadi kesalahan saat menambah data peminjaman.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">
          Form Tambah Peminjaman
        </h1>

        {error && (
          <div className="bg-rose-50 text-rose-600 border border-rose-200 rounded-2xl p-3.5 text-sm mb-5 font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* ID Karyawan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="id" className="text-sm font-semibold text-slate-700">
              ID Peminjaman
            </label>
            <input
              type="text"
              name="id"
              id="id"
              placeholder="Contoh: 001"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800 placeholder:text-slate-400"
              value={form.id}
              onChange={handleChange}
              required
            />
          </div>

          {/* Nama Karyawan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nama_peminjam" className="text-sm font-semibold text-slate-700">
              Nama Peminjam
            </label>
            <input
              type="text"
              name="nama_peminjam"
              id="nama_peminjam"
              placeholder="Nama Lengkap"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800 placeholder:text-slate-400"
              value={form.nama_peminjam}
              onChange={handleChange}
              required
            />
          </div>

          {/* Jenis Kelamin */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="judul-buku" className="text-sm font-semibold text-slate-700">
              Judul Buku
            </label>
            <input
              name="judul-buku"
              id="judul-buku"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800"
              value={form.judul_buku}
              onChange={handleChange}
              required
            />
          </div>

          {/* Pendidikan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="kategori" className="text-sm font-semibold text-slate-700">
              Kategori
            </label>
            <input
              name="kategori"
              id="kategori"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800"
              value={form.kategori}
              onChange={handleChange}
              required
            />
          </div>
          {/* Pendidikan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tanggal-pinjam" className="text-sm font-semibold text-slate-700">
              Tanggal Pinjam
            </label>
            <input
              name="tanggal_pinjam"
              id="tanggal_pinjam"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800"
              value={form.tanggal_pinjam}
              onChange={handleChange}
              required
            />
          </div>
          {/* Pendidikan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="tanggal_kembali" className="text-sm font-semibold text-slate-700">
              Tanggal Kembali
            </label>
            <input
              name="tanggal_kembali"
              id="tanggal_kembali"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800"
              value={form.tanggal_kembali}
              onChange={handleChange}
              required
            />
          </div>

          {/* Pendidikan */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="status" className="text-sm font-semibold text-slate-700">
              Status
            </label>
            <select
              name="status"
              id="status"
              className="border border-slate-200/80 bg-slate-50/50 px-4 py-2.5 text-sm rounded-2xl outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all text-slate-800"
              value={form.status}
              onChange={handleChange}
              required
            >
              <option value="">-- Pilih Status --</option>
              <option value="Dipinjam">Dipinjam</option>
              <option value="Dikembalikan">Dikembalikan</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end pt-4">
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
            >
              Batal
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-violet-600 to-indigo-600 hover:opacity-90 rounded-full transition-all shadow-md shadow-violet-200 active:scale-95 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLoan;