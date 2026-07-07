import React, { useState, useMemo, useEffect } from "react";
import {
  ChevronRight,
  Package,
  Search,
  Plus,
  Minus,
  X,
  ShoppingBag,
  CheckCircle2,
  Loader2,
  ReceiptText,
  Clock,
  ChevronLeft,
  AlertTriangle,
} from "lucide-react";

// --- Definisi Tipe Data (TypeScript Interfaces) ---

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image?: string;
}

interface CartItem extends Product {
  quantity: number;
}
interface UserData {
  name: string;
  email: string;
  role: string;
}

interface Transaction {
  id: string;
  items: CartItem[];
  totalAmount: number;
  timestamp: string;
  date: string;
}

interface RawMaterial {
  id: string;
  name: string;
  stock: number;
  unit: string;
}

// --- Mock Database / Backend Logic ---

const INITIAL_MATERIALS: RawMaterial[] = [
  { id: "m1", name: "Biji Kopi Arabica", stock: 5000, unit: "gr" },
  { id: "m2", name: "Susu UHT", stock: 10, unit: "L" },
  { id: "m3", name: "Gula Aren", stock: 2000, unit: "ml" },
];
interface POSViewProps {
  onChartUpdate: (newCart: CartItem) => void;
  user: UserData | null;
  cart: CartItem[];
}

const POSView = ({ onChartUpdate, user, cart }: POSViewProps) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [view, setView] = useState<"pos" | "history" | "inventory">("pos");
  const [orderHistory, setOrderHistory] = useState<Transaction[]>([]);
  const [materials, setMaterials] = useState<RawMaterial[]>(INITIAL_MATERIALS);

  const products: Product[] = [
    { id: 1, name: "Kopi Susu Gula Aren", price: 18000, category: "Minuman" },
    { id: 2, name: "Croissant Coklat", price: 25000, category: "Makanan" },
    { id: 3, name: "Americano Ice", price: 15000, category: "Minuman" },
    { id: 4, name: "Red Velvet Cake", price: 32000, category: "Makanan" },
    { id: 5, name: "Caffe Latte", price: 22000, category: "Minuman" },
    { id: 6, name: "Almond Croissant", price: 28000, category: "Makanan" },
  ];

  // --- Komputasi Data ---
  const filteredProducts = useMemo(
    () =>
      products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  );

  const handleAddToCart = (product: Product) => {
    const newCartItem: CartItem = { ...product, quantity: 1 };
    onChartUpdate(newCartItem);
  };

  // --- Sub-Views ---

  const POSGrid = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4">
      {filteredProducts.map((p) => (
        <button
          key={p.id}
          onClick={() => handleAddToCart(p)}
          className="text-left bg-white p-4 rounded-4xl shadow-sm border border-slate-100 active:scale-95 transition-all relative overflow-hidden group"
        >
          <div className="w-full h-24 bg-slate-50 rounded-2xl mb-3 flex items-center justify-center text-slate-300 group-hover:bg-blue-50 transition-colors">
            <Package size={32} />
          </div>
          <div className="px-1">
            <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">
              {p.category}
            </span>
            <h3 className="font-bold text-slate-800 text-sm mt-0.5 line-clamp-1">
              {p.name}
            </h3>
            <p className="text-slate-900 font-black mt-1 text-sm">
              Rp {p.price.toLocaleString("id-ID")}
            </p>
          </div>
          {cart.find((i) => i.id === p.id) && (
            <div className="absolute top-3 right-3 bg-blue-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold animate-in zoom-in">
              {cart.find((i) => i.id === p.id)?.quantity}
            </div>
          )}
        </button>
      ))}
    </div>
  );

  const InventoryView = () => (
    <div className="space-y-4 animate-in fade-in">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => setView("pos")}
          className="p-2 bg-white rounded-xl shadow-sm border border-slate-100"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">
          Manajemen Bahan Baku
        </h2>
      </div>
      {materials.map((m) => (
        <div
          key={m.id}
          className="bg-white p-2 rounded-3xl flex justify-between items-center border border-slate-100 shadow-sm"
        >
          <div>
            <h4 className="font-bold text-slate-800">{m.name}</h4>
            <p className="text-xs text-slate-400">ID: {m.id}</p>
          </div>
          <div className="text-right">
            <p
              className={`font-black ${m.stock < 1000 ? "text-red-500" : "text-slate-900"}`}
            >
              {m.stock} {m.unit}
            </p>
            {m.stock < 1000 && (
              <span className="text-[10px] font-bold text-red-500 flex items-center gap-1 justify-end mt-1">
                <AlertTriangle size={10} /> Stok Rendah
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-32">
      {/* Dynamic Header */}

      <main className="px-2">
        {view === "pos" && (
          <div className="space-y-6">
            <div className="relative group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="Cari menu kopi atau makanan..."
                className="w-full bg-white border border-slate-200 rounded-3xl py-4 pl-12 pr-4 focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <POSGrid />
          </div>
        )}

        {view === "inventory" && <InventoryView />}

        {view === "history" && (
          <div className="space-y-4 animate-in slide-in-from-right duration-300">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setView("pos")}
                className="p-2 bg-white rounded-xl shadow-sm border border-slate-100"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-xl font-bold text-slate-800">
                Riwayat Penjualan
              </h2>
            </div>
            {orderHistory.length === 0 ? (
              <div className="text-center py-20 opacity-30">
                <ShoppingBag size={48} className="mx-auto mb-4" />
                <p className="font-medium">Belum ada transaksi</p>
              </div>
            ) : (
              orderHistory.map((order) => (
                <div
                  key={order.id}
                  className="bg-white p-5 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase mb-1">
                        {order.id}
                      </p>
                      <p className="text-xs text-slate-400">
                        {order.date} • {order.timestamp}
                      </p>
                    </div>
                    <p className="font-black text-slate-800">
                      Rp {order.totalAmount.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-dashed border-slate-100">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-xs py-1"
                      >
                        <span className="text-slate-600 font-medium">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="text-slate-400">
                          Rp{" "}
                          {(item.price * item.quantity).toLocaleString("id-ID")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default POSView;
