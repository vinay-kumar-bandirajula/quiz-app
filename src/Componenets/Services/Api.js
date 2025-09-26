import axios from "axios";

export const ENDPOINT = process.env.REACT_APP_API_BASE_URL || "";

export const getAuthToken = () => {
  const token = localStorage.getItem("token");
  return token ? `Bearer ${token}` : null;
};

// Create an axios instance with baseURL
export const api = axios.create({
  baseURL: ENDPOINT,
});

// Attach Authorization header to every request (if token available)
api.interceptors.request.use(
  (config) => {
    const auth = getAuthToken();
    if (auth) config.headers.Authorization = auth;
    return config;
  },
  (error) => Promise.reject(error)
);

export const createPost = async (requestBody) => {
  try {
    const response = await api.post("testtypes", requestBody);
    return response;
  } catch (error) {
    return error;
  }
};

export const createModule = async (requestBody) => {
  try {
    const response = await api.post("testmodule", requestBody);
    return response;
  } catch (error) {
    return error;
  }
};

export const createQuestions = async (requestBody) => {
  try {
    const response = await api.post("levelquestions", requestBody);
    return response;
  } catch (error) {
    return error;
  }
};
export const getLevel = async (module_id) => {
  try {
    const response = await api.get(`modulelevel/${module_id}`);
    return response;
  } catch (error) {
    return error;
  }
};

export const getQuestionsData = async (levelData) => {
  try {
    const response = await api.get(
      `levelquestions/${levelData.id}?level_no=${levelData.level_no}`
    );
    return response;
  } catch (error) {
    return error;
  }
};
