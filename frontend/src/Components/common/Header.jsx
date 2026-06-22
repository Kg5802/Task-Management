import useAuth from "../../hooks/useAuth";

const Header = () => {
  const { user } = useAuth();

  return (
    <div className="p-4 md:p-6 bg-gray-100">
      <div>
        <h2 className="text-lg md:text-2xl font-bold mb-1">
          Welcome back, {`${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "User"} 👋
        </h2>

        <p className="text-gray-600 text-sm md:text-base">
          Here's what's happening today in your workspace.
        </p>
      </div>
    </div>
  );
};

export default Header;