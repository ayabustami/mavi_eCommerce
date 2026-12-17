import * as yup from "yup"

export const registerSchema = yup.object({
    userName: yup.string().required("User name is required").min(3, "User name must be at least 3 characters"),
    fullName: yup.string().required("Full name is required").min(10, "Full name must be at least 10 characters"),
    email: yup.string().email("Invalid email address").required("Email is required"),
    phoneNumber: yup.string().required("Phone number is required").matches(/^05\d{8}$/, "Phone number must be 10 digits"),
    password: yup.string().required("Password is required").min(8, "Password must be at least 8 characters").matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/[^A-Za-z0-9]/, "Must contain at least one special character"),
     confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match').required("Confirm password is required"),


})
export const loginSchema = yup.object({
    email: yup.string().email("Invalid email address").required("Email is required"),
    password: yup.string().required("Password is required").min(8, "Password must be at least 8 characters"),


})
export const forgotPasswordSchema = yup.object({
    email: yup.string().email("Invalid email address").required("Email is required"),
})
export const verifyCodeSchema = yup.object({
    code: yup.string().required("Code is required").matches(/^\d{4}$/, "Code must be 4 digits"),
})

export const resetPasswordSchema = yup.object({
    newPassword: yup.string().required("New password is required").min(8, "New password must be at least 8 characters").matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    confirmNewPassword: yup.string().oneOf([yup.ref('newPassword'), null], 'Passwords must match').required("Confirm new password is required"),
})  

export const changePasswordSchema = yup.object({
 currentPassword: yup.string().required("Current password is required"),
  newPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("New password is required"),

  confirmNewPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords do not match")
    .required("Please confirm your password")

}) 