import axios from "axios";

const isProd = import.meta.env.PROD;
const BASE_URL = isProd ? "/api" : import.meta.env.VITE_BASE_URL;

export const axiosWithCreds = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const axiosWithoutCreds = axios.create({
  baseURL: BASE_URL,
});
