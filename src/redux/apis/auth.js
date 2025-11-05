import Cookies from "js-cookie";
import { handleApiError } from "../../utils/apiError";
import apiClient from "../../utils/axois";
import {
  removeUserDetails,
  updateUserDetails,
} from "../slices/userDetailsSlice";
import encryptData from "../../utils/encrypt";
import CryptoJS from "crypto-js";

export const userLogin = (params) => async (dispatch) => {
  dispatch(removeUserDetails());

  try {
    const payload = {
      username: params.username,
      password: params.password,
      role: params.role,
      captchaToken: params.captchaToken,
    };
    console.log("Login payload:", payload);

    const response = await apiClient.post("login", payload, {
      withCredentials: true,
      headers: { skipAuth: true },
    });
    console.log("Login API response:", response);

    const { data } = response;

    if (response.status === 200 && data.accessToken) {
      const userDetails = {
        username: data.username,
        userRole: data.role,
        accessToken: data.accessToken,
      };

      Cookies.set("accessToken", data.accessToken, { expires: 1 });
      dispatch(updateUserDetails(userDetails));

      return {
        success: true,
        message: data.message || "Login successful",
      };
    } else {
      return {
        success: false,
        message: data.message || "Login failed",
      };
    }
  } catch (error) {
    const errRes = error?.response?.data;
    return {
      success: false,
      message: errRes?.message || "Something went wrong during login.",
    };
  }
};
export const userSignup = (params) => async (dispatch) => {
  try {
    const payload = {
      fullName: params.fullName,
      username: params.username,
      password: params.password,
      role: params.role,
      email: params.email,
      phoneNumber: params.phoneNumber,
      address: params.address,
    };

    console.log("Signup Payload:", payload); // Debugging line

    const response = await apiClient.post("signup", payload);

    const { data } = response;

    if (response.status === 201) {
      return { success: true, data };
    } else {
      return {
        success: false,
        message: data.message || "Signup failed",
      };
    }
  } catch (error) {
    return handleApiError(error);
  }
};

export const changePassword = (params) => async (dispatch) => {
  try {
    const payload = {
      currentPassword: encryptData(params.currentPassword),
      newPassword: encryptData(params.newPassword),
      confirmPassword: encryptData(params.confirmPassword), // ✅ Add this line
    };
    const response = await apiClient.post("/user/change-password", payload, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// Change Password API
export const resetPassword = (params) => async (dispatch) => {
  try {
    const payload = {
      token: params.token,
      newPassword: encryptData(params.newPassword),
    };
    const response = await apiClient.post("/pass/reset-password", payload);
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const sendLink = (payload) => async (dispatch) => {
  try {
    const response = await apiClient.post(
      "/pass/send-reset-password-link",
      payload
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};

// Captcha API
export const fetchCaptcha = async () => {
  try {
    const response = await apiClient.post(
      "/generate-captcha",
      { generate: "captcha" },
      {
        headers: {
          skipAuth: true,
        },
      }
    );
    return response.data;
  } catch (error) {
    return handleApiError(error);
  }
};
export const userLogout = () => async (dispatch, getState) => {
  try {
    const { accessToken } = getState().userDetailsSlice.details || {};
    const token = accessToken;

    try {
      await apiClient.post(
        "/user/logout",
        {},
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true, // send refreshToken cookie as well
        }
      );
    } catch (error) {}

    // ✅ Local cleanup
    dispatch(removeUserDetails());
    window.location.href = "/login";

    return { success: true, message: "Logout successful" };
  } catch (err) {
    dispatch(removeUserDetails());
    window.location.href = "/login";
    return { success: false, message: "Logout completed with fallback" };
  }
};
