import Card from "./Card";
import { History } from "lucide-react";
const ReportsView = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Ringkasan Laporan</h1>

      <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none p-6">
        <p className="text-blue-100 text-sm">Pendapatan Hari Ini</p>
        <h2 className="text-3xl font-bold mt-1">Rp 1.250.000</h2>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium bg-white/20 w-fit px-3 py-1 rounded-full">
          <span>+12.5% dari kemarin</span>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <p className="text-xs text-slate-500 mb-1">Transaksi</p>
          <p className="text-lg font-bold text-slate-800">42</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500 mb-1">Produk Terlaris</p>
          <p className="text-sm font-bold text-blue-600">Kopi Susu</p>
        </Card>
      </div>

      <div>
        <h3 className="font-bold text-slate-700 text-sm mb-4">
          Riwayat Transaksi Terakhir
        </h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex justify-between items-center py-3 border-b border-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                  <History size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    #TRX-00{i + 20}
                  </p>
                  <p className="text-[10px] text-slate-400">14:20 • Tunai</p>
                </div>
              </div>
              <p className="font-bold text-slate-800 text-sm">Rp 45.000</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default ReportsView;
