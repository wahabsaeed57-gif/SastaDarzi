import SignupScreen from "./signupScreen/SignupScreen";
import { postApi } from "../utlies/ApiMethod";
import { signUpUrl } from "../utlies/Routes";
import { useNavigate } from "react-router-dom";
import { signupSchema } from "../../../schema/signupSchema/SignupSchema";
import React, { useState } from "react";
import { useFormik } from "formik";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      crpassword: "",
      cnpassword: "",
      name: "",
      city: "",
      phone: "",
    },
    validationSchema: signupSchema,
    onSubmit: async (values, action) => {
      setLoading(true);
    navigate("/")
    },
  });

  return (
    <>
      <SignupScreen
        handleSubmit={formik.handleSubmit}
        handleChange={formik.handleChange}
        handleBlur={formik.handleBlur}
        values={formik.values}
        errors={formik.errors}
        touched={formik.touched}
        showPassword={showPassword}
        showConfirmPassword={showConfirmPassword}
        togglePassword={() => setShowPassword(!showPassword)}
        toggleConfirmPassword={() =>
          setShowConfirmPassword(!showConfirmPassword)
        }
        loading={loading}
      />
    </>
  );
};

export default Signup;
