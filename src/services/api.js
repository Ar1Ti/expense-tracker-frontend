
import axios from "axios";

const api = axios.create({
    baseURL: "https://expense-tracker-backend-1-pjje.onrender.com/api"
});

export default api;
