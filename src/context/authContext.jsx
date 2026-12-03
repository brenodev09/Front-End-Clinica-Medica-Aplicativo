import { Platform } from "react-native";
import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../services/api";

const AuthContext = createContext(null);

const MENSAGEM_SEM_CONEXAO =
    "Não foi possível conectar ao servidor. Tente novamente.";

export function AuthProvider({ children }) {

    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);
    const [carregando, setCarregando] = useState(true);

    // Tela de carregamento exibida na troca entre áreas (login, cadastro -> início, sair)
    const [transicao, setTransicao] = useState(null);
    const temporizadorTransicao = useRef(null);

    function iniciarTransicao(mensagem = "Carregando...", duracao = 1800) {
        clearTimeout(temporizadorTransicao.current);
        setTransicao({ mensagem });
        temporizadorTransicao.current = setTimeout(() => setTransicao(null), duracao);
    }

    useEffect(() => () => clearTimeout(temporizadorTransicao.current), []);

    useEffect(() => {
        carregarDados();
    }, []);

    async function carregarDados() {
        try {

            const usuarioSalvo =
                await AsyncStorage.getItem("usuario");

            const tokenSalvo =
                await AsyncStorage.getItem("token");

            if (usuarioSalvo && tokenSalvo) {

                const usuarioParseado =
                    JSON.parse(usuarioSalvo);

                setUsuario(usuarioParseado);
                setToken(tokenSalvo);

                api.defaults.headers.common[
                    "Authorization"
                ] = `Bearer ${tokenSalvo}`;
            }

        } catch (error) {
            console.error(error);
        } finally {
            setCarregando(false);
        }
    }

    async function guardarUsuario(dadosNovos) {

        const usuarioAtualizado = {
            ...usuario,
            ...dadosNovos
        };

        setUsuario(usuarioAtualizado);

        await AsyncStorage.setItem(
            "usuario",
            JSON.stringify(usuarioAtualizado)
        );

        return usuarioAtualizado;
    }

    async function cadastrar({
        nome,
        email,
        senha,
        telefone,
        cpf,
        data_nascimento,
        sexo
    }) {

        try {

            const resposta = await api.post(
                "/usuarios",
                {
                    nome,
                    email,
                    senha,
                    telefone,
                    cpf,
                    data_nascimento,
                    sexo
                }
            );

            return {
                sucesso: true,
                usuario: resposta.data
            };

        } catch (error) {

            // Sem resposta = servidor offline, URL errada, CORS ou sem internet
            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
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

    async function login(email, senha) {

        try {

            const resposta = await api.post(
                "/usuarios/login",
                { email, senha }
            );

            const {
                usuario: usuarioLogado,
                token: tokenRecebido
            } = resposta.data;

            await AsyncStorage.setItem(
                "usuario",
                JSON.stringify(usuarioLogado)
            );

            await AsyncStorage.setItem(
                "token",
                tokenRecebido
            );

            api.defaults.headers.common[
                "Authorization"
            ] = `Bearer ${tokenRecebido}`;

            iniciarTransicao("Entrando...", 1800);
            setUsuario(usuarioLogado);
            setToken(tokenRecebido);

            return {
                sucesso: true,
                usuario: usuarioLogado
            };

        } catch (error) {

            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
                };
            }

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Não foi possível entrar. Tente novamente."
            };
        }
    }

    async function logout() {

        await AsyncStorage.removeItem("usuario");
        await AsyncStorage.removeItem("token");

        delete api.defaults.headers.common[
            "Authorization"
        ];

        iniciarTransicao("Saindo...", 1200);
        setUsuario(null);
        setToken(null);
    }

    const estaLogado = usuario !== null;


    // Busca no servidor os dados completos do perfil
    async function buscarPerfil() {

        try {

            const resposta = await api.get(
                `/usuarios/${usuario.id}`
            );

            return {
                sucesso: true,
                perfil: resposta.data
            };

        } catch (error) {

            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
                };
            }

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Erro ao carregar perfil"
            };
        }
    }


    async function editarPerfil({
        nome,
        email,
        senha,
        telefone,
        data_nascimento,
        sexo
    }) {

        try {

            // Campos undefined são omitidos pelo JSON e não alteram nada no banco
            const resposta = await api.put(
                `/usuarios/${usuario.id}`,
                {
                    nome,
                    email,
                    senha,
                    telefone,
                    data_nascimento,
                    sexo
                }
            );

            const usuarioAtualizado = await guardarUsuario(resposta.data);

            return {
                sucesso: true,
                usuario: usuarioAtualizado
            };

        } catch (error) {

            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
                };
            }

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Erro ao atualizar perfil"
            };
        }
    }


    async function atualizarFoto(foto) {
        try {
            const formData = new FormData();
            if (Platform.OS === "web") {
                formData.append("foto", foto.arquivo, foto.nome);
            } else {
                formData.append("foto", foto.arquivo);
            }

            const resposta = await api.put(
                "/usuarios/" + usuario.id + "/foto",
                formData
            );

            const usuarioAtualizado = await guardarUsuario(resposta.data);

            return {
                sucesso: true,
                usuario: usuarioAtualizado
            };

        } catch (error) {

            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
                };
            }

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Erro ao atualizar a foto"
            };
        }
    }


    // "Excluir conta": o servidor apenas desativa a conta e o app faz logout
    async function desativarConta() {

        try {

            await api.delete(
                `/usuarios/${usuario.id}`
            );

            await logout();

            return {
                sucesso: true
            };

        } catch (error) {

            if (!error.response) {
                return {
                    sucesso: false,
                    mensagem: MENSAGEM_SEM_CONEXAO
                };
            }

            return {
                sucesso: false,
                mensagem:
                    error.response?.data?.erro ||
                    error.response?.data?.mensagem ||
                    "Erro ao excluir a conta"
            };
        }
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                token,
                carregando,
                transicao,
                iniciarTransicao,
                estaLogado,
                cadastrar,
                login,
                logout,
                buscarPerfil,
                editarPerfil,
                atualizarFoto,
                desativarConta,
                setUsuario
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error(
            "useAuth precisa ser usado dentro de AuthProvider"
        );
    }

    return contexto;
}