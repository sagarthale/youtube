import axios from "axios";

const publicInstance = axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
});

export default publicInstance;