import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getKaryawans } from "../service/KaryawanService.js";

const DetailKaryawan = () => {
  const { id } = useParams(); // Mengambil parameter ID dari URL
  const [karyawan, setKaryawan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetail() {
      try {
        const data = await getKaryawans();
        // Mencari karyawan yang sesuai dengan ID atau nomorkaryawan dari parameter URL
        const found = data.find(
          (item) =>
            String(item.id) === String(id) ||
            String(item.nomorkaryawan || item.idkary) === String(id)
        );

        if (found) {
          setKaryawan(found);
        } else {
          setError("Data karyawan tidak ditemukan.");
        }
      } catch (err) {
        setError("Gagal memuat detail karyawan.");
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500 font-medium">Memuat detail karyawan...</p>
      </div>
    );
  }

  if (error || !karyawan) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-xl mx-auto bg-white p-6 rounded-xl border border-slate-200 text-center space-y-4">
          <p className="text-red-600 font-medium">{error || "Data tidak ditemukan."}</p>
          <Link
            to="/"
            className="inline-block px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            ← Kembali ke Daftar Karyawan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Detail Karyawan</h1>
            <p className="text-sm text-slate-500 mt-1">
              Informasi lengkap profil karyawan.
            </p>
          </div>
          <Link
            to="/"
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors"
          >
            ← Kembali
          </Link>
        </div>

        {/* Kartu Detail Profil */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">
              {karyawan.namakaryawan || karyawan.namakary || "-"}
            </h2>
            <p className="text-sm text-slate-500 font-mono mt-1">
              ID: {karyawan.nomorkaryawan || karyawan.idkary || "-"}
            </p>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Jenis Kelamin
              </p>
              <p className="text-base font-medium text-slate-700 mt-1">
                {karyawan.jeniskelamin || karyawan.jenisKelamin || "-"}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Pendidikan
              </p>
              <p className="text-base font-medium text-slate-700 mt-1">
                {karyawan.pendidikan || "-"}
              </p>
            </div>

            {karyawan.alamat && (
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Alamat
                </p>
                <p className="text-base font-medium text-slate-700 mt-1">
                  {karyawan.alamat}
                </p>
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
            <Link
              to={`/karyawan/${karyawan.id}/edit`}
              className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors"
            >
              Edit Data
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailKaryawan;