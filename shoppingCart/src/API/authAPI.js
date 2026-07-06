import axios from "axios";
const API_BASE_URL =
  import.meta.env.VITE_Auth_API_BASE_URL || "http://localhost:3001/api/auth";

const authApi = axios.create({
  baseURL: API_BASE_URL,
});

authApi.interceptors.request.use(
  (config) => {
    const accessToken = sessionStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      originalRequest.url !== "/accessToken"
    ) {
      originalRequest._retry = true;

      const refreshToken = sessionStorage.getItem("refreshToken");
      if (!refreshToken) {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.get(`${API_BASE_URL}/accessToken`, {
          headers: { Authorization: `Bearer ${refreshToken}` },
        });

        sessionStorage.setItem("accessToken", data.accessToken);
        return authApi.request(originalRequest);
      } catch (refreshError) {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const loginRequest = async ({ emailId, password }) => {
  const result = await authApi.post("/login", {
    emailId,
    password,
  });
  return result.data;
};

export const registerRequest = async ({ firstName, lastName, emailId, password }) => {
  const result = await authApi.post("/create", {
    firstName,
    lastName,
    emailId,
    password,
  });
  return result.data;
};

export const getLoginedUser = async () => {
  const result = await authApi.get("/me");
  return result.data;
};

export const getAccessToken = async () => {
  const refreshToken = sessionStorage.getItem("refreshToken");
  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  const result = await axios.get(`${API_BASE_URL}/accessToken`, {
    headers: { Authorization: `Bearer ${refreshToken}` },
  });

  sessionStorage.setItem("accessToken", result.data.accessToken);
  return result.data;
};

export { authApi };
export default authApi;
