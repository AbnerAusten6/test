import axios from 'axios';

import showLoading from './loading';

export const request = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 5000,
  timeoutErrorMessage: "Request Timeout",
  withCredentials: true,
});

request.interceptors.request.use(
  (Config) => {
    console.log(111);
    showLoading();
    const token = localStorage.getItem("token");
    if (token) {
      Config.headers.Authorization = `Bearer ${token}`;
    }
    return {
      ...Config,
    };
  },
  (error: AxiosError) => {
    return Promise.reject("Request Error");
  }
);

request.interceptors.response.use((response) => {
  const { data } = response;
  if (data.code === 5000001) {
    localStorage.removeItem("token");
    location.href = "/login";
  }
  return data;
});

export default {
  get<T>(url: string, params: object): Promise<T> {
    return request.get(url, { params });
  },
  post<T>(url: string, data: object): Promise<T> {
    return request.post(url, data);
  },
};
