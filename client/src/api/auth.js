import API from './axios';

export const logoutUser = () => API.post('/auth/logout');