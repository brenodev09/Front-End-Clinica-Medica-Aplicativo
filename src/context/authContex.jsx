import {
    createContext,
    useContext,
    useState
} from "react";

import { api } from "../services/api";

const AuthContext = createContext({});

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);

    async function cadastrar(nome, email, senha) {

        try {

            const resposta = await api.post("/usuarios", {
                nome,
                email,
                senha
            });

            return {
                sucesso: true,
                usuario: resposta.data
            };

        } catch (error) {

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Erro ao cadastrar usuário"
            };
        }
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                setUsuario,
                cadastrar
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}