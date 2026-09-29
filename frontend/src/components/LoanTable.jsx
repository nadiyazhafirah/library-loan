import React from "react";
import { Link } from "react-router-dom";

const LoanTable = ({ loans, onDelete }) => {
  return (
    <div className="overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left text-gray-700 bg-white">
        <thead className="text-xs text-white uppercase bg-blue-950">
          <tr>
            <th scope="col" className="px-6 py-3">No</th>
            <th scope="col" className="px-6 py-3">ID Peminjam</th> {/* Header Kolom Baru */}
            <th scope="col" className="px-6 py-3">Nama Peminjam</th>
            <th scope="col" className="px-6 py-3">Judul Buku</th>
            <th scope="col" className="px-6 py-3">Kategori</th>
            <th scope="col" className="px-6 py-3">Tanggal Pinjam</th>
            <th scope="col" className="px-6 py-3">Tanggal Kembali</th>
            <th scope="col" className="px-6 py-3 text-center">Status</th>
            <th scope="col" className="px-6 py-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan, index) => (
            <tr key={loan.id} className="border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">{index + 1}</td>
              
              {/* Kolom ID Peminjam (Auto Increment dari Database) */}
              <td className="px-6 py-4 font-mono font-bold text-blue-600">
              #{String(loan.id).padStart(3, "0")}
              </td>

              <td className="px-6 py-4 font-semibold">{loan.nama_peminjam}</td>
              <td className="px-6 py-4">{loan.judul_buku}</td>
              <td className="px-6 py-4">
                <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded border border-gray-300">
                  {loan.kategori}
                </span>
              </td>
              <td className="px-6 py-4">
                {loan.tanggal_pinjam ? loan.tanggal_pinjam.split("T")[0] : ""}
              </td>
              <td className="px-6 py-4">
                {loan.tanggal_kembali ? loan.tanggal_kembali.split("T")[0] : ""}
              </td>
              <td className="px-6 py-4 text-center">
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full ${
                    loan.status === "Dipinjam"
                      ? "bg-amber-100 text-amber-800 border border-amber-300"
                      : "bg-green-100 text-green-800 border border-green-300"
                  }`}
                >
                  {loan.status}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="flex items-center justify-center space-x-2">
                  {/* Tombol Edit Hijau + Icon */}
                  <Link
                    to={`/peminjaman/${loan.id}/edit`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 text-white rounded-md text-xs font-semibold hover:bg-emerald-700 transition shadow-sm"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    Edit
                  </Link>

                  {/* Tombol Hapus Merah + Icon */}
                  <button
                    onClick={() => onDelete(loan.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-rose-600 text-white rounded-md text-xs font-semibold hover:bg-rose-700 transition shadow-sm"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoanTable;