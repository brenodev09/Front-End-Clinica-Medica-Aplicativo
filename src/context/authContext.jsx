import {
    createContext,
    useContext,
    useState
} from "react";

import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);

    async function cadastrar(nome, email, senha) {

        try {

            const resposta = await api.post("/usuarios", {
                nome,
                email,
                senha
            });

            setUsuario(resposta.data);

            return {
                sucesso: true,
                usuario: resposta.data
            };

        } catch (error) {

            // Sem resposta = servidor offline, URL errada, CORS ou sem internet
            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: "Não foi possível conectar ao servidor. Tente novamente."
                };
            }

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
    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error("useAuth precisa ser usado dentro de <AuthProvider>. Envolva o app no App.js.");
    }

    return contexto;
}