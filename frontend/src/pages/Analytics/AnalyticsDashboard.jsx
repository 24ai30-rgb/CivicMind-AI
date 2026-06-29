import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

import AnalyticsOverview from "../../components/AnalyticsOverview";
import CategoryChart from "../../components/CategoryChart";
import PriorityChart from "../../components/PriorityChart";
import StatusChart from "../../components/StatusChart";
import TrendChart from "../../components/TrendChart";
import AIAnalytics from "../../components/AIAnalytics";
import AIRecommendations from "../../components/AIRecommendations";

export default function AnalyticsDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#16213E] to-[#020617] text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8 overflow-y-auto">

          {/* Header */}

          <div className="mb-8">

            <h1 className="text-4xl font-bold">
              📊 Analytics Dashboard
            </h1>

            <p className="text-gray-400 mt-2">
              Real-time analytics powered by Firebase, Gemini AI and CivicMind Intelligence.
            </p>

          </div>

          {/* Overview Cards */}

          <AnalyticsOverview />

          {/* Charts Row 1 */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">

            <CategoryChart />

            <PriorityChart />

          </div>

          {/* Charts Row 2 */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">

            <StatusChart />

            <TrendChart />

          </div>

          {/* AI Analytics */}

          <div className="mt-10">

            <AIAnalytics />

          </div>

          {/* AI Recommendations */}

          <div className="mt-10">

            <AIRecommendations />

          </div>

        </main>

      </div>

    </div>
  );
}