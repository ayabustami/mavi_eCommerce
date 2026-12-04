import axios from "axios";
import { UseAuthStore } from "../store/UseAuthStore";
import { useLanguageStore } from "../store/languageStore";

const AuthAxiosInsnatce =axios.create({
    baseURL : import.meta.env.VITE_BASEURL,
    headers:{
                    "Accept-Language":"en"
                }

});
AuthAxiosInsnatce.interceptors.request.use((config)=>{
    const token = UseAuthStore.getState().Token;
    if(token){
        config.headers.Authorization=`Bearer ${token}`;
    }
    config.headers["Accept-Language"] = useLanguageStore.getState().language;
    return config; 
}
)

export default AuthAxiosInsnatce; 