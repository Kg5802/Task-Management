import { Routes, Route } from "react-router-dom";

import Login from "../Pages/auth/Login";
import Signup from "../Pages/auth/Signup";
import ForgotPassword from "../Pages/auth/ForgotPassword";
import ResetPassword from "../Pages/auth/ResetPassword";

import Home from "../Pages/home/Home";
import Cities from "../Pages/cities/Cities";
import Countries from "../Pages/countries/Countries";
import States from "../Pages/states/States";
import Users from "../Pages/user/Users";
import Tasks from "../Pages/task/Tasks";

import MainLayout from "../layouts/Mainlayout";
import ProtectedRoute from "./ProtectedRoute";

import CountryForm from "../Components/countries/CountryForm";
import CityForm from "../Components/cities/CityForm";
import StateForm from "../Components/states/StateForm";

import AddTask from "../Components/task/AddTask";
import EditTask from "../Components/task/EditTask";

import AddUserForm from "../Components/users/AddUserForm";
import EditUserForm from "../Components/users/EditUserForm";
import Profile from "../Pages/profile/Profile";
import FrontPage from '../Pages/profile/FrontPage';

// ✅ Import your custom 404 page
import NotFoundPage from "../Pages/NotFoundPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<FrontPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<MainLayout />}>
          {/* Dashboard Home */}
          <Route index element={<Home />} />

          {/* Users */}
          <Route path="users">
            <Route index element={<Users />} />
            <Route path="new" element={<AddUserForm />} />
            <Route path="edit/:id" element={<EditUserForm />} />
          </Route>

          {/* Countries */}
          <Route path="countries">
            <Route index element={<Countries />} />
            <Route path="new" element={<CountryForm />} />
            <Route path="edit/:id" element={<CountryForm />} />
          </Route>

          {/* States */}
          <Route path="states">
            <Route index element={<States />} />
            <Route path="new" element={<StateForm />} />
            <Route path="edit/:id" element={<StateForm />} />
          </Route>

          {/* Cities */}
          <Route path="cities">
            <Route index element={<Cities />} />
            <Route path="new" element={<CityForm />} />
            <Route path="edit/:id" element={<CityForm />} />
          </Route>

          {/* Tasks */}
          <Route path="tasks">
            <Route index element={<Tasks />} />
            <Route path="new" element={<AddTask />} />
            <Route path="edit/:id" element={<EditTask />} />
          </Route>

          {/* Profile */}
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
