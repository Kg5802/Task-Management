import { useState } from "react";
import { TextField, Button, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { reset } from "../../Service/authService";
import { errorToast, successToast, warningToast } from "../../utils/toast";

const ResetPasswordForm = () => {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { state } = useLocation();

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginInfo({
      ...loginInfo,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (loginInfo.password !== loginInfo.confirmPassword) {
    warningToast("Passwords do not match");
    return;
  }

  try {
    const payload = {
      email: state?.email,
      password: loginInfo.password,
      confirmPassword: loginInfo.confirmPassword,
    };

    console.log(payload);

    const response = await reset(payload);

    successToast(response.message);

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  } catch (error) {
    errorToast(
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Something went wrong"
    );
  }
};

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <TextField
        fullWidth
        label="New Password"
        size="small"
        name="password"
        type={showPassword ? "text" : "password"}
        value={loginInfo.password}
        onChange={handleChange}
        inputprops={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        size="small"
        name="confirmPassword"
        type={showConfirmPassword ? "text" : "password"}
        value={loginInfo.confirmPassword}
        onChange={handleChange}
        inputprops={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{
          py: 1.5,
          borderRadius: 2,
          background: "linear-gradient(90deg,#3b82f6,#14b8a6)",
          textTransform: "none",
          fontWeight: "bold",
        }}
      >
        Reset Password
      </Button>

      <div className="text-center">
        <Link to="/login" className="text-blue-600 hover:underline text-sm">
          ← Back to Login
        </Link>
      </div>
    </form>
  );
};

export default ResetPasswordForm;
