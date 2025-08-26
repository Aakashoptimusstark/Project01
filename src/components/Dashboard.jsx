import InsightsCard from "./InsightsCard";
import EarningsChart from "./EarningsChart";
import Leaderboard from "./Leaderboard";

function Dashboard(){
  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      {/* Top Insights */}
      <div className="col-span-3 grid grid-cols-4 gap-6">
        <InsightsCard title="Earnings Today" value="10,600" change={12} />
        <InsightsCard title="Earnings This Week" value="21,340" change={8} />
        <InsightsCard title="Transactions" value="10,162" change={-5} />
        <InsightsCard title="Active Users" value="3,890" change={6} />
      </div>

      {/* Chart & Leaderboard */}
      <div className="col-span-2">
        <EarningsChart />
      </div>
      <div>
        <Leaderboard />
      </div>
    </div>
  );
};

export default Dashboard;