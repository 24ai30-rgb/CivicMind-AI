import Layout from "../../components/layout";

import Navbar from "../../components/Navbar";
import WelcomeCard from "../../components/WelcomeCard";
import StatsCards from "../../components/StatsCards";
import ReportForm from "../../components/ReportForm";
import RecentReports from "../../components/RecentReports";
import AIInsights from "../../components/AIInsights";
import LiveMap from "../../components/LiveMap";
import MyReports from "../../components/MyReports";

export default function CitizenDashboard() {
  return (
    <Layout>

      <div className="space-y-8">

        <Navbar />

        <WelcomeCard />

        <StatsCards />

        {/* Report Form + Recent Reports */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          <ReportForm />

          <RecentReports />

        </div>

        {/* AI Insights + Live Map */}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

          <AIInsights />

          <LiveMap />

        </div>

        {/* My Reports */}

        <MyReports />

      </div>

    </Layout>
  );
}