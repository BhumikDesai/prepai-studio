import axios from "axios";

const API_URL =
  "http://localhost:5000";

export const getProfile =
  async () => {

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const response =
      await axios.get(
        `${API_URL}/api/user/profile`,
        {
          headers: {
            Authorization:
              `Bearer ${user.token}`
          }
        }
      );

    return response.data;
};

export const updateProfile =
  async (profileData: any) => {

    const user = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    const response =
      await axios.put(
        `${API_URL}/api/user/profile`,
        profileData,
        {
          headers: {
            Authorization:
              `Bearer ${user.token}`
          }
        }
      );

    return response.data;
};