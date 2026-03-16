import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { logoImages } from "../../../../assets/logo";

const LoginScreen = ({
  togglePassword,
  showPassword,
  handleChange,
  handleSubmit,
  loading,
  touched,
  errors,
  values,
}) => {
  return (
    <div className="min-h-screen bg-[#090D15] flex items-center justify-center px-6 py-20">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-2xl">
        <img
          src={logoImages.logo}
          className="w-25 h-25 mx-auto   object-cover"
          alt=""
        />
        <h2 className=" text-center text-lg mb-6">Coustomer Portal</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <div className="flex flex-col">
              <label className="flex items-center gap-2 text-sm text-blacl">
                <FaEnvelope className="text-gray-500" />
                Email
              </label>

              <input
                type="text"
                name="username"
                placeholder="Enter your email"
                value={values.username}
                onChange={handleChange}
                className={`border rounded-lg px-3 py-2 text-lg mt-3 mb-3 ${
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
              <label className="flex items-center gap-2 text-sm  mb-1  ">
                <FaLock className="text-gray-500" />
                Password
              </label>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-3 py-2 pr-10 text-lg ${
                    errors.password && touched.password
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

                <span
                  onClick={togglePassword}
                  className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {errors.password && touched.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end text-[#CA8A04]  text-md ">
            Forgot password?
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`bg-gradient-to-r from-[#E7AF08] to-[#AD7007] text-black py-3 rounded-lg font-semibold transition text-sm
  ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:opacity-90"}`}
          >
            {loading ? "Loading..." : "Login"}
          </button>
          <div className="text-center mt-1">
            <p className="text-gray-500 text-sm">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-[#CA901C] hover:underline font-bold "
              >
                Register here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
