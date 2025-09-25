import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadPitch = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const generateAnswer = async (pitchId, question) => {
  const response = await api.post('/generate', {
    pitch_id: pitchId,
    question: question,
  });
  return response.data;
};

export const getPitchHistory = async (pitchId) => {
  const response = await api.get(`/history/${pitchId}`);
  return response.data;
};

export const listPitches = async () => {
  const response = await api.get('/pitches');
  return response.data;
};

export default api;
