import axios from "axios";
import { Platform } from "react-native";

const IP_PC = "10.0.0.155";

export const api = axios.create({
    baseURL:
        Platform.OS === "web"
            ? "http://localhost:3000"
            : `http://${IP_PC}:3000`
});