import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getKaryawanById, updateKaryawan } from "../service/KaryawanService.js";

const EditKaryawan = () => {
  const [karyawan, setKaryawan] = useState({
    idkary: "",
    namakary: "",
    jeniskelamin: "",
    jabatan: "",
    pendidikan: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setKaryawan({ ...karyawan, [name]: value });
  }

  useEffect(() => {
    async function loadKaryawan() {
      try {
        const data = await getKaryawanById(id);
        setKaryawan(data);
      } catch (err) {
        setError("Gagal memuat data karyawan.");
      } finally {
        setLoading(false);
      }
    }
    loadKaryawan();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      await updateKaryawan(id, karyawan);
      alert("Data karyawan berhasil diperbarui!");
      navigate("/");
    } catch (err) {
      setError("Gagal memperbarui data karyawan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold mb-6 text-slate-800">
          Form Edit Karyawan
        </h1>

        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-3 text-sm mb-5">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8 text-slate-500 font-medium">
            Memuat data karyawan...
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
                name="idkary"
                id="idkary"
                placeholder="Contoh: K-001"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800"
                value={karyawan.idkary}
                onChange={handleChange}
                required
              />
            </div>

            {/* Nama Karyawan */}
            <div className="flex flex-col gap-1">
              <label htmlFor="namakary" className="text-sm font-medium text-slate-700">
                Nama Karyawan
              </label>
              <input
                type="text"
                name="namakary"
                id="namakary"
                placeholder="Nama Lengkap"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800"
                value={karyawan.namakary}
                onChange={handleChange}
                required
              />
            </div>

            {/* Jenis Kelamin */}
            <div className="flex flex-col gap-1">
              <label htmlFor="jeniskelamin" className="text-sm font-medium text-slate-700">
                Jenis Kelamin
              </label>
              <select
                name="jeniskelamin"
                id="jeniskelamin"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={karyawan.jeniskelamin}
                onChange={handleChange}
                required
              >
                <option value="">-- Pilih Jenis Kelamin --</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            {/* Pendidikan (Dropdown Select) */}
            <div className="flex flex-col gap-1">
              <label htmlFor="pendidikan" className="text-sm font-medium text-slate-700">
                Pendidikan
              </label>
              <select
                name="pendidikan"
                id="pendidikan"
                className="border border-slate-300 px-3.5 py-2 text-sm rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-violet-500 transition-all text-slate-800 bg-white"
                value={karyawan.pendidikan}
                onChange={handleChange}
                required
              >
                <option value="">-- Pilih Pendidikan --</option>
                <option value="SMA">SMA</option>
                <option value="D3">D3</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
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

export default EditKaryawan;