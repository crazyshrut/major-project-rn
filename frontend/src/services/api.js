import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace 'localhost' with your machine's IP if running on physical device
// For Android Emulator, use '10.0.2.2'
const API_URL = 'http://10.0.2.2:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = (email, password) => api.post('/auth/login', { email, password });
export const register = (name, email, password, role) => api.post('/auth/register', { name, email, password, role });
export const getIssues = () => api.get('/issues');
export const createIssue = (issueData) => api.post('/issues', issueData);
export const updateIssueStatus = (id, status, remarks) => api.put(`/issues/${id}`, { status, remarks });

export default api;
