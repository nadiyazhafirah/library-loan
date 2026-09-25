import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getLoanById, updateLoan } from "../service/LoanService.js";

const EditLoan = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nama_peminjam: "",
    judul_buku: "",
    kategori: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    status: "Dipinjam",
  });

  const [loading, setLoading] = useState(true);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    const fetchLoanData = async () => {
      try {
        const data = await getLoanById(id);
        setFormData({
          nama_peminjam: data.nama_peminjam || "",
          judul_buku: data.judul_buku || "",
          kategori: data.kategori || "",
          tanggal_pinjam: data.tanggal_pinjam || "",
          tanggal_kembali: data.tanggal_kembali || "",
          status: data.status || "Dipinjam",
        });
      } catch (error) {
        setValidationError("Gagal mengambil data peminjaman berdasarkan ID.");
      } finally {
        setLoading(false);
      }
    };

    fetchLoanData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const { nama_peminjam, judul_buku, kategori, tanggal_pinjam, tanggal_kembali } = formData;

    if (!nama_peminjam || !judul_buku || !kategori || !tanggal_pinjam || !tanggal_kembali) {
      return "Semua field input wajib diisi!";
    }
    if (nama_peminjam.length < 3) {
      return "Nama peminjam minimal 3 karakter!";
    }
    if (judul_buku.length < 3) {
      return "Judul buku minimal 3 karakter!";
    }
    if (new Date(tanggal_kembali) < new Date(tanggal_pinjam)) {
      return "Tanggal kembali tidak boleh lebih awal dari tanggal pinjam!";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    try {
      await updateLoan(id, formData);
      navigate("/");
    } catch (error) {
      setValidationError("Gagal memperbarui data peminjaman.");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <p className="text-gray-500 font-medium">Memuat data peminjaman...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Edit Peminjaman</h2>

      {validationError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded border border-red-300">
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Peminjam</label>
          <input
            type="text"
            name="nama_peminjam"
            value={formData.nama_peminjam}
            onChange={handleChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Judul Buku</label>
          <input
            type="text"
            name="judul_buku"
            value={formData.judul_buku}
            onChange={handleChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Kategori</label>
          <input
            type="text"
            name="kategori"
            value={formData.kategori}
            onChange={handleChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tanggal Pinjam</label>
            <input
              type="date"
              name="tanggal_pinjam"
              value={formData.tanggal_pinjam}
              onChange={handleChange}
              className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Tanggal Kembali</label>
            <input
              type="date"
              name="tanggal_kembali"
              value={formData.tanggal_kembali}
              onChange={handleChange}
              className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="Dipinjam">Dipinjam</option>
            <option value="Dikembalikan">Dikembalikan</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Update Data
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditLoan;