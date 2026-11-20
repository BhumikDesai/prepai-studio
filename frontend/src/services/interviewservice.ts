import axios from "axios";

const API_URL =
  "http://localhost:5000";

export const generateQuestions =
  async (role: string) => {

    const response =
      await axios.post(
        `${API_URL}/api/interview/generate`,
        { role }
      );

    return response.data;
};