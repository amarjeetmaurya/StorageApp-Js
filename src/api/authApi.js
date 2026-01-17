import { axiosWithCreds, axiosWithoutCreds } from "./axiosInstances";

export const sendOtp = async (email) => {
  const { data } = await axiosWithoutCreds.post("/auth/send-otp", { email });
  return data;
};

export const loginWithGoogle = async (idToken) => {
  const { data } = await axiosWithCreds.post("/auth/google", { idToken });
  return data;
};

export const isAuthenticated = async () => {
  try {
    const response = await axiosWithCreds.get("auth/user");
    return { success: true, ...response.data };
  } catch (error) {
    return error?.response?.data;
  }
};


export const logout = async () => {
  try {
    const response = await axiosWithCreds.post("auth/user/logout");
    return { success: true, ...response.data };
  } catch (error) {
    return error?.response?.data;
  }
};


export const logoutAll = async () => {
  try {
    const response = await axiosWithCreds.post("auth/user/logout-all");
    return { success: true, ...response.data };
  } catch (error) {
    return error?.response?.data;
  }
};