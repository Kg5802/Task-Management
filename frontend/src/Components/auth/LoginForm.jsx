import { useState } from "react";
import { TextField, Button, Checkbox, FormControlLabel } from "@mui/material";
import { Assignment } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../Service/authService";
import { errorToast, successToast } from "../../utils/toast";
import useAuth from "../../hooks/useAuth";

const LoginForm = () => {

  const auth = useAuth();

  const navigate = useNavigate();

  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginInfo({
      ...loginInfo,
      [name]: value,
    });
  };

  const handleLogin = async (e) => {
   e.preventDefault(); 
    try {
      const response = await login(loginInfo);
      successToast("Login Successful");
      auth.login(response.user, response.jwtToken);
      setTimeout(()=>{
        navigate("/dashboard");
      },1000);
    } catch (error) {
      errorToast(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      {/* Logo */}
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center">
          <Assignment className="text-white" />
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Sign in to Task Manager
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Welcome back! Please enter your details.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="space-y-4" method="POST">
        <div className="flex flex-col gap-4">
          <TextField
            fullWidth
            label="Email"
            type="email"
            size="small"
            name="email"
            variant="outlined"
            value={loginInfo.email}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            size="small"
            variant="outlined"
            name="password"
            value={loginInfo.password}
            onChange={handleChange}
          />
        </div>

        <div className="flex justify-between items-center">
          <FormControlLabel
            control={<Checkbox size="small" />}
            label="Remember me"
          />

          <Link
            to="/forgot-password"
            className="text-cyan-600 text-sm hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: "#06b6d4",
            py: 1.2,
            borderRadius: 2,
            textTransform: "none",
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Sign In
        </Button>
      </form>

      {/* Footer */}
      <div className="text-center mt-6">
        <p className="text-sm text-gray-500">
          Don't have an account?
          <Link
            to="/signup"
            className="text-cyan-600 ml-1 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
