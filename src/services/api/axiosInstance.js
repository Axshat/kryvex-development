import axios from "axios";
import { BASE_URL } from "../../baseurl.js";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// ✅ Ye request admin panel ki hai ya user site ki?
// Priority: 1) config flags  2) request URL  3) current page ka path
const isAdminRequest = (config) => {
  if (config.useUserToken) return false;
  if (config.useAdminToken) return true;

  const url = config.url || "";
  if (url.includes("/auth/signoutadmin") || url.includes("/auth/adminsignin")) {
    return true;
  }
  if (url.startsWith("/admin") || url.includes("/admin/")) return true;

  // Admin panel ke pages (/admin-login, /admin/dashboard, ...)
  return window.location.pathname.startsWith("/admin");
};

// ✅ Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = isAdminRequest(config)
      ? localStorage.getItem("adminToken")
      : localStorage.getItem("userToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response interceptor: sirf 401 par us panel ka token hatao
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const config = error.config || {};
      const wasAdmin = isAdminRequest(config);
      const tokenKey = wasAdmin ? "adminToken" : "userToken";

      // Us panel ka token tha hi nahi = public user, redirect mat karo
      if (!localStorage.getItem(tokenKey)) {
        return Promise.reject(error);
      }

      console.warn("Token expired, logging out:", tokenKey);
      localStorage.removeItem(tokenKey); // clear() nahi, dusra session safe rahe

      // Login page par ho to dobara redirect na karo
      const target = wasAdmin ? "/admin-login" : "/login";
      if (window.location.pathname !== target) {
        window.location.href = target;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;