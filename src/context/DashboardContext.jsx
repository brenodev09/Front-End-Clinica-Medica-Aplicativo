import {
    createContext,
    useCallback,
    useContext,
    useRef,
    useState
} from "react";

import { api } from "../services/api";

const DashboardContext = createContext(null);

const INDICADORES_INICIAIS = {
    consultasHoje: 0,
    consultasPendentes: 0,
    medicosAtivos: 0,
    pacientesCadastrados: 0
};

export function DashboardProvider({ children }) {
    const [indicadores, setIndicadores] = useState(INDICADORES_INICIAIS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const requisicaoAtual = useRef(null);

    const buscarIndicadores = useCallback(() => {
        if (requisicaoAtual.current) {
            return requisicaoAtual.current;
        }

        setLoading(true);
        setError(null);

        requisicaoAtual.current = Promise.resolve().then(async () => {
            try {
                const { data } = await api.get("/dashboard/resumo");
                setIndicadores(data);
                return data;
            } catch (erro) {
                const mensagem = erro.response
                    ? erro.response.data?.erro ||
                      erro.response.data?.mensagem ||
                      "Não foi possível carregar os indicadores do dashboard."
                    : "Não foi possível conectar ao servidor. Tente novamente.";

                setError(mensagem);
                return null;
            } finally {
                requisicaoAtual.current = null;
                setLoading(false);
            }
        });

        return requisicaoAtual.current;
    }, []);

    return (
        <DashboardContext.Provider
            value={{
                indicadores,
                temIndicadores: indicadores !== INDICADORES_INICIAIS,
                loading,
                error,
                buscarIndicadores,
                atualizarDashboard: buscarIndicadores
            }}
        >
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const contexto = useContext(DashboardContext);

    if (!contexto) {
        throw new Error("useDashboard precisa ser usado dentro de DashboardProvider");
    }

    return contexto;
}
