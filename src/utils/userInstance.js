import axios from "axios";
import { store } from "../store";

const userInstance = axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
});

userInstance.interceptors.request.use((config) => {
  const accessToken = store.getState().token.accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export default userInstance;     