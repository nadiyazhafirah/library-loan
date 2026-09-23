import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getKaryawans } from "../service/KaryawanService.js";

const LaporanKaryawan = () => {
  const [karyawan, setKaryawan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getKaryawans();
        setKaryawan(data || []);
      } catch (err) {
        setError("Gagal mengambil data laporan karyawan.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // --- RINGKASAN 1: Total Karyawan ---
  const totalKaryawan = karyawan.length;

  // --- RINGKASAN 2: Berdasarkan Jenis Kelamin ---
  const totalLakiLaki = karyawan.filter(
    (item) =>
      (item.jeniskelamin || item.jenisKelamin)?.toLowerCase() === "laki-laki"
  ).length;

  const totalPerempuan = karyawan.filter(
    (item) =>
      (item.jeniskelamin || item.jenisKelamin)?.toLowerCase() === "perempuan"
  ).length;

  // --- RINGKASAN 3: Berdasarkan Pendidikan ---
  const tingkatPendidikan = ["SMA", "D3", "S1", "S2", "S3"];

  const rekapPendidikan = tingkatPendidikan.reduce((acc, level) => {
    acc[level] = karyawan.filter(
      (item) => item.pendidikan?.toUpperCase() === level
    ).length;
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-200">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-medium text-sm">Memuat laporan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Laporan Karyawan
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Ringkasan statistik & eksekutif data karyawan
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-all"
          >
            ← Kembali
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-4 text-sm font-medium">
            {error}
          </div>
        )}

        {/* Top Cards: Total & Jenis Kelamin */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1: Total Karyawan */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Karyawan
              </span>
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-violet-600 flex items-center justify-center font-bold text-xs">
                ALL
              </span>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-800">
                {totalKaryawan}
              </p>
              <p className="text-xs text-slate-500 mt-1">Karyawan terdaftar</p>
            </div>
          </div>

          {/* Card 2: Laki-Laki */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Laki-Laki
              </span>
              <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                L
              </span>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-800">
                {totalLakiLaki}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {totalKaryawan > 0
                  ? `${Math.round((totalLakiLaki / totalKaryawan) * 100)}% dari total`
                  : "0% dari total"}
              </p>
            </div>
          </div>

          {/* Card 3: Perempuan */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Perempuan
              </span>
              <span className="w-8 h-8 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-xs">
                P
              </span>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-800">
                {totalPerempuan}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {totalKaryawan > 0
                  ? `${Math.round((totalPerempuan / totalKaryawan) * 100)}% dari total`
                  : "0% dari total"}
              </p>
            </div>
          </div>

        </div>

        {/* Section Table & Progress Bar: Berdasarkan Pendidikan */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Ringkasan Berdasarkan Pendidikan
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Distribusi jenjang pendidikan karyawan
            </p>
          </div>

          <div className="space-y-4">
            {tingkatPendidikan.map((level) => {
              const count = rekapPendidikan[level];
              const percentage =
                totalKaryawan > 0 ? Math.round((count / totalKaryawan) * 100) : 0;

              return (
                <div key={level} className="space-y-1.5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-slate-700 w-12">
                      {level}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400 font-mono">
                        {percentage}%
                      </span>
                      <span className="font-bold text-slate-800 text-sm">
                        {count} <span className="text-xs font-normal text-slate-500">Karyawan</span>
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-600 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default LaporanKaryawan;