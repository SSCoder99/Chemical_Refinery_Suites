import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8001",
});

export const LoginService = async (email: string, password: string) => {
  try {
    const response = await api.post("api/login", { email, password });
    return response.data;
  } catch (error: any) {
    throw error.response;
  }
};

export default LoginService;
