import Card from "./Card";
import { Package, Plus } from "lucide-react";

const ProductsView = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Daftar Produk</h1>
        <button className="bg-blue-600 text-white p-2 rounded-xl shadow-md">
          <Plus size={24} />
        </button>
      </div>

      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
              <Package size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-slate-800 text-sm">
                Produk Contoh #{i}
              </h4>
              <p className="text-xs text-slate-500">Kategori • 120 Terjual</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-slate-800 text-sm">Rp 25.000</p>
              <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                Tersedia
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- View: Stok & Bahan Baku ---
const StockView = () => {
  const materials = [
    { name: "Biji Kopi Arabica", qty: 2.5, unit: "kg", status: "Aman" },
    { name: "Susu UHT Full Cream", qty: 5, unit: "liter", status: "Menipis" },
    { name: "Gula Aren Cair", qty: 0.8, unit: "liter", status: "Kritis" },
    { name: "Paper Cup 8oz", qty: 150, unit: "pcs", status: "Aman" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Manajemen Stok</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card className="bg-blue-50 border-blue-100">
          <p className="text-xs text-blue-600 font-medium">Total Item</p>
          <p className="text-2xl font-bold text-blue-800">24</p>
        </Card>
        <Card className="bg-red-50 border-red-100">
          <p className="text-xs text-red-600 font-medium">Stok Tipis</p>
          <p className="text-2xl font-bold text-red-800">3</p>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-700 text-sm px-1">
          Bahan Baku Utama
        </h3>
        {materials.map((m, idx) => (
          <Card key={idx} className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-800">{m.name}</h4>
              <p className="text-xs text-slate-500">
                {m.qty} {m.unit} tersisa
              </p>
            </div>
            <span
              className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${
                m.status === "Kritis"
                  ? "bg-red-100 text-red-600"
                  : m.status === "Menipis"
                    ? "bg-orange-100 text-orange-600"
                    : "bg-green-100 text-green-600"
              }`}
            >
              {m.status}
            </span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { ProductsView, StockView };
