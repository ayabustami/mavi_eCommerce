import axios from "axios";
import { useLanguageStore } from "../store/languageStore";

const AxiosInsnatce = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
});

AxiosInsnatce.interceptors.request.use(
  (config) => {
    config.headers["Accept-Language"] = useLanguageStore.getState().language;
    return config;
  })

export default AxiosInsnatce;