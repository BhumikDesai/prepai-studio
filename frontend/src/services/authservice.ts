import axios from "axios";

const API_URL = "http://localhost:5000";

export const loginUser = async (
  email: string,
  password: string
) => {
  const response = await axios.post(
    `${API_URL}/api/auth/login`,
    {
      email,
      password,
    }
  );

  return response.data;
};

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const response = await axios.post(
    `${API_URL}/api/auth/register`,
    {
      name,
      email,
      password,
    }
  );

  return response.data;
};