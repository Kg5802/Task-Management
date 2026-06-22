import { FaArrowRight, FaTasks } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import heroImg from "../../assets/Photo.png";

export default function FrontPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#210142]">
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-gray-100 bg-white/95 px-4 py-3 shadow-sm backdrop-blur md:px-16">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex min-w-0 items-center gap-3"
          >
            <FaTasks className="h-10 w-10 shrink-0 rounded-md bg-[#944ee1] p-2 text-white" />
            <span className="truncate text-lg font-bold sm:text-xl">
              TaskManager
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="h-10 rounded-md border border-[#944ee1] px-4 text-sm font-semibold text-[#944ee1] transition hover:bg-[#944ee1] hover:text-white sm:px-5"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="hidden h-10 rounded-md bg-[#944ee1] px-5 text-sm font-semibold text-white transition hover:bg-[#7c3cc8] sm:inline-flex sm:items-center sm:gap-2"
            >
              Sign Up
              <FaArrowRight size={12} />
            </button>
          </div>
        </div>
      </nav>

      <main className="relative min-h-screen pt-20">
        <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-10 md:px-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10 max-w-2xl text-center lg:text-left">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#944ee1]">
              TaskManager
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Simplify your work with smarter task management.
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600 lg:mx-0">
              Manage tasks, track progress, and stay organized effortlessly.
              TaskManager helps you focus on what matters most: productivity.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#944ee1] px-6 font-semibold text-white transition hover:bg-[#7c3cc8]"
              >
                Create New Account
                <FaArrowRight size={13} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="h-12 rounded-md border border-[#944ee1] px-6 font-semibold text-[#944ee1] transition hover:bg-[#944ee1] hover:text-white"
              >
                Login
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center lg:min-h-[520px]">
            <div className="absolute inset-x-4 bottom-6 top-10 rounded-2xl bg-[#f3edff]" />
            <img
              src={heroImg}
              alt="Task Manager dashboard preview"
              className="relative z-10 h-auto w-full max-w-[560px] object-contain drop-shadow-2xl"
            />
          </div>
        </section>

        <section className="border-t border-gray-100 bg-gray-50 px-4 py-8 md:px-16">
          <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
            {["Organize tasks", "Track progress", "Manage teams"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-lg border border-gray-200 bg-white p-5 text-center text-sm font-semibold text-gray-700 shadow-sm"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
