import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/auth";
export const signUp = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, formData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const login = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, formData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const verifyEmail = async (email, otp) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/verifyEmail`, {
      email,
      otp,
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const forgotPassword = async (formData) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/forgotPassword`,
      formData
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const verifyResetOTP = async (formData) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/verifyResetOTP`,
      formData
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const resetPassword = async ( email, newPassword ) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/resetPassword`,
      { email, newPassword }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const resendVerificationOTP = async (email) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/resendVerificationOTP`, {
      email,
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
export const logout = async (token) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Network Error");
  }
};
