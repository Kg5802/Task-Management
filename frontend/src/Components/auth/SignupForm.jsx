import { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Grid,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import { signup } from "../../Service/authService";
import {
  errorToast,
  successToast,
} from "../../utils/toast";

import useCity from "../../hooks/useCity";
import useCountry from "../../hooks/useCountry";
import useStates from "../../hooks/useStates";

const SignupForm = () => {
  const navigate = useNavigate();

  const { cities = [] } = useCity();
  const { countries = [] } = useCountry();
  const { states = [] } = useStates();

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [signupInfo, setSignupInfo] =
    useState({
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      country: "",
      state: "",
      city: "",
      zipCode: "",
      password: "",
      confirmPassword: "",
    });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSignupInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCountryChange = (e) => {
    const { value } = e.target;

    setSignupInfo((prev) => ({
      ...prev,
      country: value,
      state: "",
      city: "",
      zipCode: "",
    }));
  };

  const handleStateChange = (e) => {
    const { value } = e.target;

    setSignupInfo((prev) => ({
      ...prev,
      state: value,
      city: "",
      zipCode: "",
    }));
  };

  const handleCityChange = (e) => {
    const { value } = e.target;
    const selectedCity = cities.find(
      (city) =>
        city.city === value &&
        city.state?.state === signupInfo.state
    );

    setSignupInfo((prev) => ({
      ...prev,
      city: value,
      zipCode: selectedCity?.zipCodes || "",
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (
      signupInfo.password !==
      signupInfo.confirmPassword
    ) {
      return errorToast(
        "Passwords do not match"
      );
    }

    try {
      await signup(signupInfo);

      successToast(
        "Account Created Successfully"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error(error);
      errorToast(
        "Registration Failed"
      );
    }
  };

  return (
    <form
      onSubmit={handleSignup}
      className="flex flex-col gap-4"
    >
      <Grid container spacing={2}>
        <Grid item size={6} md={6}>
          <TextField
            fullWidth
            label="First Name"
            size="small"
            name="firstName"
            value={signupInfo.firstName}
            onChange={handleChange}
            required
          />
        </Grid>

        <Grid item size={6} md={6}>
          <TextField
            fullWidth
            label="Last Name"
            size="small"
            name="lastName"
            value={signupInfo.lastName}
            onChange={handleChange}
            required
          />
        </Grid>
      </Grid>

      <TextField
        fullWidth
        label="Email Address"
        size="small"
        type="email"
        name="email"
        value={signupInfo.email}
        onChange={handleChange}
        required
      />

      <TextField
        fullWidth
        label="Address"
        size="small"
        name="address"
        value={signupInfo.address}
        onChange={handleChange}
        required
      />

      {/* Country */}
      <TextField
        fullWidth
        select
        label="Country"
        size="small"
        name="country"
        value={signupInfo.country}
        onChange={handleCountryChange}
        required
      >
        <MenuItem value="">
          Select Country
        </MenuItem>

        {countries.map((country) => (
          <MenuItem
            key={country._id}
            value={country.country}
          >
            {country.country}
          </MenuItem>
        ))}
      </TextField>

      <Grid container spacing={2}>
        {/* State */}
        <Grid item size={6} md={6}>
          <TextField
            fullWidth
            select
            label="State"
            size="small"
            name="state"
            value={signupInfo.state}
            onChange={handleStateChange}
            required
          >
            <MenuItem value="">
              Select State
            </MenuItem>

            {states
              .filter(
                (state) =>
                  state.country?.country ===
                  signupInfo.country
              )
              .map((state) => (
                <MenuItem
                  key={state._id}
                  value={state.state}
                >
                  {state.state}
                </MenuItem>
              ))}
          </TextField>
        </Grid>

        {/* City */}
        <Grid item size={6} md={6}>
          <TextField
            fullWidth
            select
            label="City"
            size="small"
            name="city"
            value={signupInfo.city}
            onChange={handleCityChange}
            required
          >
            <MenuItem value="">
              Select City
            </MenuItem>

            {cities
              .filter(
                (city) =>
                  city.state?.state ===
                  signupInfo.state
              )
              .map((city) => (
                <MenuItem
                  key={city._id}
                  value={city.city}
                >
                  {city.city}
                </MenuItem>
              ))}
          </TextField>
        </Grid>
      </Grid>

      <TextField
        fullWidth
        label="ZIP Code"
        size="small"
        name="zipCode"
        value={signupInfo.zipCode}
        onChange={handleChange}
        required
      />

      {/* Password */}
      <TextField
        fullWidth
        label="Password"
        size="small"
        name="password"
        type={
          showPassword
            ? "text"
            : "password"
        }
        value={signupInfo.password}
        onChange={handleChange}
        required
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                {showPassword ? (
                  <VisibilityOff />
                ) : (
                  <Visibility />
                )}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {/* Confirm Password */}
      <TextField
        fullWidth
        label="Confirm Password"
        size="small"
        name="confirmPassword"
        type={
          showConfirmPassword
            ? "text"
            : "password"
        }
        value={
          signupInfo.confirmPassword
        }
        onChange={handleChange}
        required
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <VisibilityOff />
                ) : (
                  <Visibility />
                )}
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
          mt: 1,
          py: 1.5,
          borderRadius: 2,
          background:
            "linear-gradient(90deg,#3b82f6,#14b8a6)",
          textTransform: "none",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        Create Account
      </Button>

      <div className="text-center pt-2">
        <Link
          to="/login"
          className="text-blue-600 hover:underline text-sm font-medium"
        >
          ← Back to Login
        </Link>
      </div>
    </form>
  );
};

export default SignupForm;
