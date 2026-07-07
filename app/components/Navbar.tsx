interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
import { BarChart3, Database, Package, ShoppingCart, User } from "lucide-react";

const Navbar = ({ activeTab, setActiveTab }: NavbarProps) => {
  const tabs = [
    { id: "pos", icon: ShoppingCart, label: "Kasir" },
    { id: "products", icon: Package, label: "Produk" },
    { id: "stock", icon: Database, label: "Stok" },
    { id: "reports", icon: BarChart3, label: "Laporan" },
    { id: "profile", icon: User, label: "Profil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === tab.id ? "text-blue-600" : "text-slate-400"
          }`}
        >
          <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium uppercase tracking-wider">
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
