import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import KaryawanTable from "../components/KaryawanTable.jsx";
import { deleteKaryawan, getKaryawans } from "../service/KaryawanService.js";

const HomePage = () => {
  const [karyawan, setKaryawan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filterPendidikan, setFilterPendidikan] = useState("Semua");
  const [filterGender, setFilterGender] = useState("Semua");

  useEffect(() => {
    async function loadKaryawan() {
      try {
        const data = await getKaryawans();
        setKaryawan(data);
      } catch (err) {
        setError("Gagal memuat data karyawan.");
      } finally {
        setLoading(false);
      }
    }
    loadKaryawan();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Yakin ingin menghapus data karyawan ini?")) return;
    try {
      setError("");
      await deleteKaryawan(id);
      const remainingKaryawan = karyawan.filter((item) => item.id !== id);
      setKaryawan(remainingKaryawan);
      alert("Data karyawan berhasil dihapus!");
    } catch (err) {
      setError("Gagal menghapus data karyawan.");
    }
  }

  const totalKaryawan = karyawan.length;
  const totalLakiLaki = karyawan.filter(
    (item) => (item.jeniskelamin || item.jenisKelamin)?.toLowerCase() === "laki-laki"
  ).length;
  const totalPerempuan = karyawan.filter(
    (item) => (item.jeniskelamin || item.jenisKelamin)?.toLowerCase() === "perempuan"
  ).length;

  const filteredKaryawan = karyawan.filter((item) => {
    const nama = item.namakaryawan || item.namakary || "";
    const matchSearch = nama.toLowerCase().includes(searchTerm.toLowerCase());

    const matchPendidikan =
      !filterPendidikan || filterPendidikan === "Semua"
        ? true
        : item.pendidikan?.toUpperCase() === filterPendidikan.toUpperCase();

    const genderItem = (item.jeniskelamin || item.jenisKelamin || "").toLowerCase();
    const matchGender =
      !filterGender || filterGender === "Semua"
        ? true
        : genderItem === filterGender.toLowerCase();

    return matchSearch && matchPendidikan && matchGender;
  });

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
               className="px-5 py-2.5 text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-2xl transition-all shadow-md shadow-violet-200 active:scale-95"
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

        {/* Ringkasan Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/70 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Staf</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-black text-slate-800">{totalKaryawan}</span>
              <span className="text-xs font-bold px-2.5 py-1 bg-violet-50 text-violet-600 rounded-full">Aktif</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/70 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Laki-Laki</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-black text-sky-600">{totalLakiLaki}</span>
              <span className="text-xs font-bold px-2.5 py-1 bg-sky-50 text-sky-600 rounded-full">Laki-laki</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/70 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Perempuan</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-3xl font-black text-rose-500">{totalPerempuan}</span>
              <span className="text-xs font-bold px-2.5 py-1 bg-rose-50 text-rose-500 rounded-full">Perempuan</span>
            </div>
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
              value={filterPendidikan}
              onChange={(e) => setFilterPendidikan(e.target.value)}
              className="px-3.5 py-2 text-xs font-bold border border-blue-200 rounded-2xl outline-none text-slate-700 bg-blue-50 focus:bg-blue focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="Semua">🎓 Semua Pendidikan</option>
              <option value="SMA">SMA</option>
              <option value="D3">D3</option>
              <option value="S1">S1</option>
              <option value="S2">S2</option>
              <option value="S3">S3</option>
            </select>

            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="px-3.5 py-2 text-xs font-bold border border-blue-200 rounded-2xl outline-none text-slate-700 bg-blue-50 focus:bg-blue focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="Semua">👤 Semua Gender</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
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
          <KaryawanTable
            loading={loading}
            karyawan={filteredKaryawan}
            onDelete={handleDelete}
          />
        </div>

      </div>
    </div>
  );
};

export default HomePage;