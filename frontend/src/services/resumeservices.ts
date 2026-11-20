import axios from "axios";

const API_URL = "http://localhost:5000";

export const getLatestAnalysis = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/api/resume/latest`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const uploadResume = async (
  file: File
) => {
  const token = localStorage.getItem("token");

  const formData = new FormData();

  formData.append(
    "resume",
    file
  );

  const response = await axios.post(
    `${API_URL}/api/resume/upload`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return response.data;
};