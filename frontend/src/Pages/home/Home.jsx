import DashboardStats from "../../Components/home/DashboardStats";
import RecentTaskTable from "../../Components/home/RecentTaskTable";
import CalendarWidget from "../../Components/home/CalendarWidget";
import Header from "../../Components/common/Header";

const Home = () => {
  return (
    <div className="min-h-screen bg-sky-50 p-6">
      <Header/>

      <div className="mt-6">
        <DashboardStats />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">

        <div className="lg:col-span-2">
          <RecentTaskTable />
        </div>

        <CalendarWidget />

      </div>

    </div>  
  );
};

export default Home;