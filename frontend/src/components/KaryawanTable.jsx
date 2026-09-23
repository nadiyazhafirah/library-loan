import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const KaryawanTable = ({ loading, karyawan, onDelete }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Header Tabel */}
          <thead className="text-slate-700 text-xs font-semibold uppercase tracking-wider bg-violet-300 border-b border-slate-200 whitespace-nowrap">
            <tr>
              <th className="px-5 py-4">No</th>
              <th className="px-5 py-4">Nomor Karyawan</th>
              <th className="px-5 py-4">Nama Karyawan</th>
              <th className="px-5 py-4">Pendidikan</th>
              <th className="px-5 py-4">Jenis Kelamin</th>
              <th className="px-5 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="text-sm divide-y divide-slate-200">
            {loading ? (
              <tr>
                <td
                  className="px-5 py-8 text-center text-slate-500 font-medium"
                  colSpan={6}
                >
                  Memuat data karyawan...
                </td>
              </tr>
            ) : karyawan?.length === 0 ? (
              <tr>
                <td
                  className="px-5 py-8 text-center text-slate-500 font-medium"
                  colSpan={6}
                >
                  Data karyawan tidak ditemukan.
                </td>
              </tr>
            ) : (
              karyawan?.map((item, index) => (
                <tr
                  className="hover:bg-slate-50/80 transition-colors"
                  key={item.id || index}
                >
                  <td className="px-5 py-4 font-medium text-slate-400">
                    {index + 1}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-600">
                    {item.nomorkaryawan || item.idkary || "-"}
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {item.namakaryawan || item.namakary || "-"}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.pendidikan || "-"}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.jeniskelamin || item.jenisKelamin || "-"}
                  </td>

                  {/* 👇 GABUNGAN TOMBOL DETAIL, EDIT & DELETE DALAM SATU KOLOM ACTIONS */}
                  <td className="px-5 py-4 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      {/* Tombol Detail */}
                      <Link
                        to={`/karyawan/detail/${item.nomorkaryawan || item.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-all"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Detail
                      </Link>

                      {/* Tombol Edit */}
                      <Link
                        to={`/karyawan/${item.id}/edit`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </Link>

                      {/* Tombol Delete */}
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KaryawanTable;