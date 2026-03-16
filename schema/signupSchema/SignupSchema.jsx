import * as Yup from "yup";
export const signupSchema = Yup.object({
  usernamea: Yup.string()
    .email("Please enter a valid email")
    .required("Please enter your email"),
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),
  phone: Yup.string()
    .matches(/^[0-9]{11}$/, "Phone must be 11 digits")
    .required("Phone number is required"),

  city: Yup.string().required("City is required"),

  crpassword: Yup.string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(/[!@#$%^&*]/, "At least one special character required"),

  cnpassword: Yup.string()
    .oneOf([Yup.ref("crpassword"), null], "Passwords do not match")
    .required("Please confirm your password"),
});
