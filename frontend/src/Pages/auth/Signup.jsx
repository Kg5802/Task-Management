import { Assignment } from "@mui/icons-material";
import { Paper, Typography } from "@mui/material";
import SignupForm from "../../Components/auth/SignupForm";

const Signup = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-blue-200 flex items-center justify-center px-4 py-10">
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          maxWidth: "500px",
          padding: "32px",
          borderRadius: "24px",
        }}
      >
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center">
            <Assignment sx={{ color: "white", fontSize: 30 }} />
          </div>
        </div>

        {/* Heading */}
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Create your account
        </Typography>

        <Typography
          variant="body2"
          align="center"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Sign up to start managing tasks with your team
        </Typography>

        {/* Signup Form */}
        <SignupForm />
      </Paper>
    </div>
  );
};

export default Signup;