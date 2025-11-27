import React from "react";
import { useNavigate } from "react-router-dom";
import { useActivities } from "../../context/ActivitiesContext";

const ActivityTable: React.FC = () => {
  const navigate = useNavigate();
  const { activities, deleteActivity } = useActivities();

  const handleDelete = (id?: string) => {
    if (!id) return;
    const ok = window.confirm("Yakin mau hapus kegiatan ini?");
    if (!ok) return;
    deleteActivity(id);
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <div className="flex justify-between items-center mb-4">
        <input
          placeholder="Telusuri"
          className="border rounded-full px-3 py-2 w-64"
        />
        <button
          onClick={() => navigate("/pengajuan/add")}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Tambah ▾
        </button>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="bg-green-50">
            <th className="p-3">NO</th>
            <th className="p-3">Judul Kegiatan</th>
            <th className="p-3">TOR</th>
            <th className="p-3">LPJ</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {!activities || activities.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-6 text-center text-gray-500">
                No data
              </td>
            </tr>
          ) : (
            activities.map((a, i) => (
              <tr key={a.id ?? i} className="border-t">
                <td className="p-3">{i + 1}.</td>
                <td className="p-3">{a.title}</td>

                {/* TOR */}
                <td className="p-3">
                  <button
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                    onClick={() => navigate(`/pengajuan/tor/${a.id ?? i}`)}
                  >
                    TOR
                  </button>
                </td>

                {/* LPJ */}
                <td className="p-3">
                  {a.torApproved ? (
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded"
                      onClick={() => navigate(`/pengajuan/lpj/${a.id ?? i}`)}
                    >
                      LPJ
                    </button>
                  ) : (
                    <button
                      className="bg-gray-300 text-gray-600 px-3 py-1 rounded cursor-not-allowed"
                      disabled
                      title="LPJ bisa dibuka setelah TOR disetujui"
                    >
                      LPJ
                    </button>
                  )}
                </td>

                {/* DELETE */}
                <td className="p-3">
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => handleDelete(a.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityTable;
