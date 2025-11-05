import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { userSignup } from "../../redux/apis/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import toast, { Toaster } from "react-hot-toast";
import CONSTANTS from "../../constants.json";

const Signup_Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [toastId, setToastId] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required"),
    username: Yup.string().required("Username is required"),
    password: Yup.string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
    role: Yup.string().required("Role is required").notOneOf(["0"], "Role is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phoneNumber: Yup.string()
      .required("Phone number is required")
      .matches(/^[0-9]{10}$/, "Enter valid 10-digit number"),
    address: Yup.string().required("Address is required"),
  });

  const initialValues = {
    fullName: "",
    username: "",
    password: "",
    role: "0",
    email: "",
    phoneNumber: "",
    address: "",
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    const res = await dispatch(userSignup(values));

    if (res.success) {
      if (toastId) toast.dismiss(toastId);
      toast.success("Signup successful! Redirecting to login...");
      resetForm();
      setTimeout(() => navigate("/admin"), 1500);
    } else {
      if (toastId) toast.dismiss(toastId);
      const id = toast.error(res.message || "Signup failed");
      setToastId(id);
    }
    setSubmitting(false);
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#264653] via-[#2c5968] to-[#264658] overflow-y-auto p-6">
      {/* Background Radial Gradients */}
      <div className="pointer-events-none absolute w-[45rem] h-[45rem] bg-gradient-radial from-[#71B3CE]/40 to-transparent rounded-full blur-[160px] opacity-70 -top-32 -left-32"></div>
      <div className="pointer-events-none absolute w-[35rem] h-[35rem] bg-gradient-radial from-[#71B3CE]/30 to-transparent rounded-full blur-[150px] opacity-60 bottom-10 right-10"></div>

      <div className="relative z-10 w-full max-w-md bg-white/40 backdrop-blur-lg border border-white/30 rounded-2xl shadow-2xl p-8 overflow-y-auto max-h-[90vh]">
        <h3 className="text-center text-gray-800 font-bold text-xl mb-6 uppercase">
          {CONSTANTS.PAGE.SIGN_UP}
        </h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Full Name
                </label>
                <Field
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <ErrorMessage
                  name="fullName"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="username"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Username
                </label>
                <Field
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Enter username"
                  onKeyDown={(e) => e.key === " " && e.preventDefault()}
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div className="relative">
                <label
                  htmlFor="password"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Password
                </label>
                <Field
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <span
                  className="absolute right-3 top-[38px] flex items-center cursor-pointer select-none"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      togglePasswordVisibility();
                    }
                  }}
                >
                  <FontAwesomeIcon
                    icon={showPassword ? faEyeSlash : faEye}
                    className="text-gray-600"
                  />
                </span>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Role
                </label>
                <Field
                  as="select"
                  id="role"
                  name="role"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                >
                  <option value="0" disabled>
                    Select Role
                  </option>
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                </Field>
                <ErrorMessage
                  name="role"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Email
                </label>
                <Field
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Phone Number
                </label>
                <Field
                  id="phoneNumber"
                  type="text"
                  name="phoneNumber"
                  placeholder="Enter phone number"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <ErrorMessage
                  name="phoneNumber"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-left text-sm font-medium text-gray-900"
                >
                  Address
                </label>
                <Field
                  as="textarea"
                  id="address"
                  name="address"
                  placeholder="Enter address"
                  rows="3"
                  className="w-full mt-1 p-2 rounded-lg border border-gray-300 bg-white/50 focus:outline-none focus:ring-2 focus:ring-[#2a9d8f]"
                />
                <ErrorMessage
                  name="address"
                  component="div"
                  className="text-xs text-red-500 text-left"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 bg-[#2a9d8f] text-white font-semibold py-3 w-full rounded-lg shadow-md hover:bg-[#21867a] transition duration-300"
              >
                {isSubmitting ? "Signing Up..." : CONSTANTS.BUTTON.SIGN_UP}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      <Toaster />
    </div>
  );
};

export default Signup_Page;