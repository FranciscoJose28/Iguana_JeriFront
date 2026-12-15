import axios from "axios";

export const API = axios.create({
    // baseURL: "http://localhost:8000"
    baseURL: "https://api.iguanajeri.com.br"
})

API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && typeof window !== "undefined") {
            sessionStorage.clear();
            document.cookie = "token=; Max-Age=0; path=/";
            delete API.defaults.headers.common.Authorization;
            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);

