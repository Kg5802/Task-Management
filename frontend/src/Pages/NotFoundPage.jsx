import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#fdf6fe] to-[#f0e7ff] text-center px-6">
      {/* Error Code */}
      <h1 className="text-9xl font-extrabold text-[#944ee1] drop-shadow-lg">
        404
      </h1>

      {/* Message */}
      <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-800">
        Page Not Found
      </h2>
      <p className="mt-2 text-lg text-gray-600 max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Illustration */}
      <div className="mt-8">
        <img
          src="https://illustrations.popsy.co/gray/404-error.svg"
          alt="404 Illustration"
          className="w-full max-w-sm mx-auto"
        />
      </div>

      {/* CTA */}
      <button
        onClick={() => navigate("/")}
        className="mt-10 flex items-center gap-2 bg-[#944ee1] text-white px-6 py-3 rounded-lg shadow-md hover:bg-[#7a3ccf] transition"
      >
        <FaHome /> Back to Home
      </button>
    </div>
  );
}
