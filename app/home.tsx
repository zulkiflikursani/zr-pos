"use client";
import { use, useState, useMemo } from "react";
import {
  Clock,
  ReceiptText,
  ShoppingBag,
  X,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  Minus,
  Plus,
  Package,
  Database,
  BarChart3,
  Search,
  User,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Navbar from "./components/Navbar";
import POSView from "./components/PosView";
import { ProductsView, StockView } from "./components/ProductsView";
import ReportsView from "./components/ReporstView";
import ProfileView from "./components/ProfileView";
import { User as UserType } from "@supabase/supabase-js";
interface UserData extends UserType {
  name: string;
  role: string;
}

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

const INITIAL_MATERIALS: RawMaterial[] = [
  { id: "m1", name: "Biji Kopi Arabica", stock: 5000, unit: "gr" },
  { id: "m2", name: "Susu UHT", stock: 10, unit: "L" },
  { id: "m3", name: "Gula Aren", stock: 2000, unit: "ml" },
];

export default function Home({ user }: { user: UserData | null }) {
  const [activeTab, setActiveTab] = useState("pos");

  const [cart, setCart] = useState<CartItem[]>([]);

  const [view, setView] = useState<"pos" | "history" | "inventory">("pos");
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [orderHistory, setOrderHistory] = useState<Transaction[]>([]);
  const [materials, setMaterials] = useState<RawMaterial[]>(INITIAL_MATERIALS);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );
  const handleChartUpdateFromChild = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(0, item.quantity + delta);
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );
  };
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);

    // Simulasi delay akses Database (Supabase)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const newOrder: Transaction = {
      id: `ZR-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      totalAmount: total,
      timestamp: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      date: new Date().toLocaleDateString("id-ID"),
    };

    // Logika Pengurangan Stok Otomatis (Simulasi)
    setMaterials((prev) =>
      prev.map((mat) => {
        if (mat.name.includes("Kopi"))
          return { ...mat, stock: mat.stock - cart.length * 18 };
        return mat;
      }),
    );

    setOrderHistory([newOrder, ...orderHistory]);
    setCart([]);
    setIsCartOpen(false);
    setLoading(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };
  const renderContent = () => {
    switch (activeTab) {
      case "pos":
        return (
          <POSView
            onChartUpdate={handleChartUpdateFromChild}
            cart={cart}
            user={null}
          />
        );
      case "products":
        return <ProductsView />;
      case "stock":
        return <StockView />;
      case "reports":
        return <ReportsView />;
      case "profile":
        return <ProfileView user={user} />;
      default:
        return (
          <POSView
            onChartUpdate={handleChartUpdateFromChild}
            cart={cart}
            user={null}
          />
        );
    }
  };

  return (
    <div className="h-screen bg-slate-50 font-sans text-slate-900 flex justify-center overflow-hidden">
      {/* Container Mobile Viewport */}
      <div className="w-full  bg-white h-screen shadow-2xl flex flex-col relative overflow-hidden">
        {/* 1. Status Bar (Fixed) */}
        <div className="bg-white px-6 pt-4 pb-2 flex justify-between items-center z-50">
          <span className="text-[10px] font-black text-slate-300 italic uppercase tracking-widest">
            POS ZR v1.0
          </span>
          <div className="flex gap-1">
            <div className="w-4 h-1.5 bg-slate-100 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* 2. Header (Fixed on top) */}

        <header className="bg-white px-6 py-6 rounded-b-[3rem] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] z-40">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1 leading-none">
                Sistem Kasir Pintar
              </p>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                POS ZR
              </h1>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setView(view === "history" ? "pos" : "history")}
                className={`p-3 rounded-2xl transition-all active:scale-90 ${
                  view === "history"
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                    : "bg-slate-50 text-slate-400"
                }`}
              >
                <ReceiptText size={22} />
              </button>
              <button
                onClick={() =>
                  setView(view === "inventory" ? "pos" : "inventory")
                }
                className={`p-3 rounded-2xl transition-all active:scale-90 ${
                  view === "inventory"
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-100"
                    : "bg-slate-50 text-slate-400"
                }`}
              >
                <Clock size={22} />
              </button>
            </div>
          </div>
        </header>

        {/* 3. Content Area (Scrollable) */}
        <main className="flex-1 overflow-y-auto p-4 scrollbar-hide bg-white">
          <div className="animate-in fade-in duration-500">
            {renderContent()}
          </div>
        </main>

        {/* 4. Navigation Bar (Fixed at bottom) */}
        {cart.length > 0 && activeTab === "pos" && (
          <div className="fixed bottom-20 left-6 right-6 z-40">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-slate-900 text-white p-5 rounded-[2.5rem] shadow-2xl flex justify-between items-center active:scale-95 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-2xl relative">
                  <ShoppingBag size={22} />
                  <span className="absolute -top-2 -right-2 bg-white text-slate-900 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
                    {cart.length}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-bold opacity-50 mb-0.5">
                    Total Bayar
                  </p>
                  <p className="font-black text-xl leading-none">
                    Rp {total.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>
              <div className="bg-white/10 p-2 rounded-xl">
                <ChevronRight size={24} />
              </div>
            </button>
          </div>
        )}
        {isCartOpen && activeTab === "pos" && (
          <div className="fixed inset-0 z-50">
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setIsCartOpen(false)}
            />
            <div className="absolute bottom-16 left-0 right-0 bg-white rounded-t-[4rem] max-h-[85vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-500">
              <div className="w-16 h-1.5 bg-slate-200 rounded-full mx-auto my-6" />
              <div className="px-10 flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-slate-900">
                  Pesanan Detail
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 bg-slate-100 rounded-full text-slate-400"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-10 space-y-6 pb-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 animate-in fade-in"
                  >
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300">
                      <Package size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 text-sm leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-xs font-bold text-blue-600 mt-1">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-100 rounded-[1.25rem] px-3 py-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-slate-500"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-black text-sm w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-slate-500"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-10 bg-slate-50/80 border-t border-slate-100 rounded-t-[3.5rem]">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                    Total Pembayaran
                  </span>
                  <span className="text-3xl font-black text-slate-900">
                    Rp {total.toLocaleString("id-ID")}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-blue-600 disabled:bg-slate-300 text-white py-6 rounded-[2rem] font-black text-lg flex items-center justify-center gap-4 shadow-xl shadow-blue-200 active:scale-95 transition-all"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={24} />
                  ) : (
                    <>
                      Selesaikan Pesanan <ChevronRight size={24} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Checkout Drawer */}

        {/* Success Notification */}
        {showSuccess && activeTab === "pos" && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
            <div className="absolute inset-0 bg-blue-600/20 backdrop-blur-xl animate-in fade-in" />
            <div className="relative text-center p-12 bg-white rounded-[4rem] shadow-2xl animate-in zoom-in duration-300 max-w-sm w-full">
              <div className="bg-green-100 text-green-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">
                Transaksi Berhasil!
              </h2>
              <p className="text-slate-500 mt-4 font-medium">
                Data stok telah diperbarui dan transaksi dicatat.
              </p>
            </div>
          </div>
        )}
        <div className="z-50 bg-white">
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes zoom-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .zoom-in {
          animation: zoom-in 0.2s ease-out forwards;
        }
      `}</style>
      {/* Floating Cart Button */}
    </div>
  );
}
