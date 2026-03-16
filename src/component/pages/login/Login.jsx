import { postApi } from "../../utlies/ApiMethod";
import { useNavigate } from "react-router-dom";
import LoginScreen from "./loginScreen/LoginScreen";
import { loginUrl } from "../../utlies/Routes";
import { loginSchema } from "../../../../schema/loginSchema/LoginSchema";
import React, { useState } from "react";

import { useFormik } from "formik";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const payload = {
          username: "emilys",
          password: "emilyspass",
        };

        const response = await postApi(loginUrl, payload);

        localStorage.setItem("user", JSON.stringify(response));

        navigate("/");
      } catch (error) {
        console.error("Login Failed:", error);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <LoginScreen
      togglePassword={() => setShowPassword(!showPassword)}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
      showPassword={showPassword}
      errors={formik.errors}
      touched={formik.touched}
      values={formik.values}
      loading={loading}
    />
  );
};

export default Login;
