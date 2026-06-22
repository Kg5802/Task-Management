import { Outlet } from "react-router-dom";
import Sidebar from "../Components/common/Sidebar";
import Navbar from "../Components/common/Navbar";

export default function Mainlayout() {


  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />
      <div className="ml-16 md:ml-64">
        <Navbar />
        <main className="pt-16">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
