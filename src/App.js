import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function HortikulturaApp() {
  const [dataHarga, setDataHarga] = useState([
    { komoditas: "Cabai Merah", harga: 45000, pasar: "Pasar Induk", tanggal: "2025-10-20" },
    { komoditas: "Tomat", harga: 12000, pasar: "Pasar Anyar", tanggal: "2025-10-21" },
    { komoditas: "Bawang", harga: 30000, pasar: "Pasar Pagi", tanggal: "2025-10-22" },
  ]);

  const [form, setForm] = useState({
    komoditas: "",
    harga: "",
    pasar: "",
    tanggal: new Date().toISOString().substring(0, 10),
  });

  const tambahData = () => {
    if (!form.komoditas || !form.harga || !form.pasar)
      return alert("Lengkapi semua kolom!");
    setDataHarga([...dataHarga, { ...form, harga: parseInt(form.harga) }]);
    setForm({ ...form, komoditas: "", harga: "", pasar: "" });
  };

  const hapusData = (i) => setDataHarga(dataHarga.filter((_, idx) => idx !== i));

  return (
    <div className="min-h-screen bg-green-50 p-6 text-gray-800 font-sans">
      {/* ================= Header ================= */}
      <header className="max-w-5xl mx-auto mb-6 bg-green-600 text-white p-4 rounded-lg shadow">
        <h1 className="text-2xl font-bold">🌾 Dashboard Harga Hortikultura</h1>
        <p className="text-sm text-green-100">
          Pemantauan harga harian komoditas hortikultura — Dinas Pertanian Kab. Ende
        </p>
      </header>

      {/* ================= Grafik di Halaman Depan ================= */}
      <section className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold text-green-700 mb-4">📈 Trend Harga Komoditas</h2>
        <p className="text-sm text-gray-600 mb-3">
          Grafik ini menampilkan perkembangan harga Cabai Merah, Tomat, dan Bawang selama beberapa hari terakhir.
        </p>
        <div className="bg-gray-50 border rounded-lg p-3">
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={dataHarga}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tanggal" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="harga" stroke="#16a34a" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ================= Input Form ================= */}
      <main className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold text-green-700 mb-3">✏️ Input Harga Baru</h2>

        <div className="grid md:grid-cols-2 gap-3">
          <input
            className="border rounded p-2"
            placeholder="Komoditas"
            value={form.komoditas}
            onChange={(e) => setForm({ ...form, komoditas: e.target.value })}
          />
          <input
            className="border rounded p-2"
            type="number"
            placeholder="Harga (Rp/kg)"
            value={form.harga}
            onChange={(e) => setForm({ ...form, harga: e.target.value })}
          />
          <input
            className="border rounded p-2"
            placeholder="Pasar"
            value={form.pasar}
            onChange={(e) => setForm({ ...form, pasar: e.target.value })}
          />
          <input
            className="border rounded p-2"
            type="date"
            value={form.tanggal}
            onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
          />
        </div>

        <button
          onClick={tambahData}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          + Tambah Data
        </button>
      </main>

      {/* ================= Tabel Data ================= */}
      <section className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-green-700 mb-3">📋 Daftar Harga Komoditas</h2>

        {dataHarga.length === 0 ? (
          <p className="text-gray-500 text-sm mt-2">Belum ada data harga.</p>
        ) : (
          <table className="w-full text-sm border mt-3">
            <thead className="bg-green-100">
              <tr>
                <th className="border p-2">No</th>
                <th className="border p-2">Komoditas</th>
                <th className="border p-2">Harga (Rp/kg)</th>
                <th className="border p-2">Pasar</th>
                <th className="border p-2">Tanggal</th>
                <th className="border p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataHarga.map((d, i) => (
                <tr key={i}>
                  <td className="border p-2 text-center">{i + 1}</td>
                  <td className="border p-2">{d.komoditas}</td>
                  <td className="border p-2">{d.harga.toLocaleString()}</td>
                  <td className="border p-2">{d.pasar}</td>
                  <td className="border p-2">{d.tanggal}</td>
                  <td className="border p-2 text-center">
                    <button
                      onClick={() => hapusData(i)}
                      className="text-red-600 hover:underline text-xs"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* ================= Footer ================= */}
      <footer className="max-w-5xl mx-auto text-center text-xs text-gray-500 mt-6">
        © 2025 Dinas Pertanian Kab. Ende — Dashboard Harga Hortikultura
      </footer>
    </div>
  );
}
