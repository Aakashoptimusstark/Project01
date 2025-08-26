import { Home, BarChart, Wallet, Users, Settings, LogOut } from "lucide-react";
import razorpayLogo from "/public/razorpay.png";

function Sidebar(){
  return (
    <div className="w-64 bg-gray-900 h-100% text-white flex flex-col p-4">
      <img src={razorpayLogo} alt="Razorpay" className="h-8 w-30 rounded-sm" />

      <h1 className="flex items-center justify-center text-sm mt-2 rounded-sm font-bold mb-8 h-8 w-30 text-black bg-green-200">Dashboard</h1>
      <nav className="flex-1 space-y-4">
        <button className="flex items-center gap-3 hover:text-blue-400">
          <Home size={20} /> Dashboard
        </button>
        <button className="flex items-center gap-3 hover:text-blue-400">
          <BarChart size={20} /> Earnings
        </button>
        <button className="flex items-center gap-3 hover:text-blue-400">
          <Wallet size={20} /> Transactions
        </button>
        <button className="flex items-center gap-3 hover:text-blue-400">
          <Users size={20} /> Teams
        </button>
        <button className="flex items-center gap-3 hover:text-blue-400">
          <Settings size={20} /> Settings
        </button>
      </nav>
      <button className="flex items-center gap-3 hover:text-red-400">
        <LogOut size={20} /> Log out
      </button>
    </div>
  );
};

export default Sidebar;