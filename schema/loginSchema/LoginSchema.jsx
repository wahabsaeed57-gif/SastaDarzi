import * as Yup from "yup";
export const loginSchema = Yup.object({
   username: Yup.string()
    .matches(/^[A-Za-z]+$/, "Please enter a valid name") 
    .required("Please enter your first name"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(/[!@#$%^&*]/, "At least one special character required"),
});
