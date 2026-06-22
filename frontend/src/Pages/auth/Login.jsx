import LoginForm from "../../Components/auth/LoginForm.jsx";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-cyan-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
