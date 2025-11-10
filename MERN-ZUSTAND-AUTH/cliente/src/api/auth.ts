import axios from "../libs/axios";

const loginRequest = async (email: string, password: string) => {
    return axios.post('/login', { email, password });
};


const profileRequest = async (token: string) => {
    return await axios.get('/profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

export { loginRequest, profileRequest };