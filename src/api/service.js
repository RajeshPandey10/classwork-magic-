import { api } from "./api";

export const getAllPost = () => api.get(`/posts`);
export const getPost = id => api.get(`/posts/${id}`);

