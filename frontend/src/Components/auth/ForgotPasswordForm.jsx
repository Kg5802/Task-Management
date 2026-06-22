import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { forgot } from "../../Service/authService";
import { errorToast, successToast } from "../../utils/toast";

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await forgot({email});
      successToast(response.message);
      setTimeout(() => {
        navigate("/reset-password",{state : {email}});
      }, 2000);
    } catch (error) {
      errorToast(error);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form 
        className="flex flex-col gap-5"
        onSubmit={handleSubmit}
        method='POST'
      >
        <TextField
          fullWidth
          label="Email Address"
          type="email"
          size="small"
          name="email"
          value={email}
          onChange={handleChange}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{
            backgroundColor: "#06b6d4",
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: "bold",
          }}
        >
          Send Reset Link
        </Button>

        <div className="text-center">
          <Link
            to="/login"
            className="text-cyan-600 hover:underline text-sm font-medium"
          >
            ← Back to Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPasswordForm;