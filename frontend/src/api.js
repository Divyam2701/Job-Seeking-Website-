import axios from "axios";

export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export const api = axios.create({
  baseURL: `${API_BASE}/api/v2`,
  withCredentials: true,
});

export const endpoints = {
  jobs: "/jobs",
  job: (id) => `/jobs/${id}`,
  myJobs: "/jobs/mine",
  applications: "/applications",
  application: (id) => `/applications/${id}`,
  receivedApplications: "/applications/received",
  sentApplications: "/applications/sent",
  me: "/users/me",
};

export default api;
