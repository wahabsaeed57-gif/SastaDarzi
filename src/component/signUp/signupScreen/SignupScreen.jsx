import {
  FaFacebook,
  FaGoogle,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
} from "react-icons/fa";
import { UsersRound, Mail, MapPin, Phone, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { logoImages } from "../../../assets/logo";

const SignupScreen = ({
  showConfirmPassword,
  toggleConfirmPassword,
  handleChange,
  handleSubmit,
  showPassword,
  togglePassword,
  errors,
  touched,
  values,
}) => {
  return (
    <div className="min-h-screen bg-[#111826] flex items-center justify-center px-4 py-20">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl">
        <img
          src={logoImages.logo}
          className="w-25 h-25 mx-auto   object-cover"
          alt=""
        />
        <h2 className=" text-center mb-6">Create your acccount</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-sm text-black">
              <UsersRound size={15} className="text-gray-500" />
              Full Name *
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={values.name}
              onChange={handleChange}
              className={`border rounded-lg px-3 py-2 text-lg mt-3  ${
                errors.username && touched.username
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.name && touched.name && (
              <p className="text-red-500 text-xs ">{errors.username}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-sm text-black">
              <Mail size={15} className="text-gray-500" />
              Email *
            </label>

            <input
              type="text"
              name="username"
              placeholder="your@email.com"
              value={values.username}
              onChange={handleChange}
              className={`border rounded-lg px-3 py-2 text-lg mt-3  ${
                errors.username && touched.username
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.username && touched.username && (
              <p className="text-red-500 text-xs ">{errors.username}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-sm text-black">
              <Phone size={15} className="text-gray-500" />
              Phone *
            </label>

            <input
              type="text"
              name="phone"
              placeholder="+92 300 1234567 0r 0300 1234567 "
              value={values.phone}
              onChange={handleChange}
              className={`border rounded-lg px-3 text-sm py-2 text-lg mt-3 ${
                errors.phone && touched.phone
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.phone && touched.phone && (
              <p className="text-red-500 text-xs">{errors.phone}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label className="flex items-center text-sm gap-2 text-black">
              <MapPin size={15} className="text-gray-500" />
              City
            </label>

            <input
              type="text"
              name="city"
              placeholder="Karachi, Lahore, etc."
              value={values.city}
              onChange={handleChange}
              className={`border rounded-lg px-3 text-sm py-2 text-lg mt-3 ${
                errors.city && touched.city
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.city && touched.city && (
              <p className="text-red-500 text-xs">{errors.city}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="flex items-center gap-2  mb-2 text-sm text-black">
              <Lock size={15} className="text-gray-500" />
              Password *
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="crpassword"
                placeholder="At least 6 characters"
                value={values.crpassword}
                onChange={handleChange}
                className={`w-full border rounded-lg px-3 py-3 mt-1 pr-10 text-sm ${
                  errors.crpassword && touched.crpassword
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              <span
                onClick={togglePassword}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.crpassword && touched.crpassword && (
              <p className="text-red-500 text-xs mt-1">{errors.crpassword}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label className="flex items-center gap-2 text-sm mb-2 text-black">
              <Lock size={15} className="text-gray-500" />
              Confirm Password *
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="cnpassword"
                placeholder="Re-enter password"
                value={values.cnpassword}
                onChange={handleChange}
                className={`w-full border rounded-lg px-3 py-3 mt-1 pr-10 text-sm ${
                  errors.cnpassword && touched.cnpassword
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              <span
                onClick={toggleConfirmPassword}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.cnpassword && touched.cnpassword && (
              <p className="text-red-500 text-xs mt-1">{errors.cnpassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-[#E7AF08] to-[#AD7007] text-white py-3 rounded-lg cursor-pointer font-semibold hover:bg-sky-700 transition text-sm"
          >
            Create your Account
          </button>

          <div className="text-center mt-4">
            <p className="text-gray-500 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#CA901C] font-bold underline cursor-pointer"
              >
                Login here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupScreen;
