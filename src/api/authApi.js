import axiosInstance from "./axiosInstance";

export const loginApi = async (payload) => {
  const response = await axiosInstance.post(
    "/login",
    payload
  );

  return response.data;
};

export const registerApi = async (payload) => {
  const response = await axiosInstance.post(
    "/register",
    payload
  );

  return response.data;
};