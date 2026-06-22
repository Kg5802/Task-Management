import ForgotPasswordForm from '../../Components/auth/ForgotPasswordForm.jsx'
import { Assignment } from '@mui/icons-material'

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-cyan-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Circles */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-blue-100 rounded-full opacity-50"></div>
      <div className="absolute top-20 right-20 w-32 h-32 bg-cyan-100 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-indigo-100 rounded-full opacity-40"></div>

      {/* Card */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 z-10">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center">
            <Assignment className="text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-center text-2xl font-bold text-gray-800">
          Task Manager
        </h1>

        <h2 className="text-center text-xl font-semibold mt-6 text-gray-700">
          Forgot your password?
        </h2>

        <p className="text-center text-gray-500 text-sm mt-2 mb-6">
          Enter your registered email address and we'll send you a reset link.
        </p>

        {/* Form */}
        <ForgotPasswordForm />
      
      </div>
    </div>
  )
}

export default ForgotPassword
