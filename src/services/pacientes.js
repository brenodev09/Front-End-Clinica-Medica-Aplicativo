import { api } from "./api";

export async function listarPacientes({ busca, status, pagina, signal }) {
  const { data } = await api.get("/usuarios/pacientes", {
    params: { busca, status, pagina },
    signal,
  });

  return {
    ...data,
    pacientes: data.pacientes.map(({ foto_perfil: fotoPerfil, ...paciente }) => ({
      ...paciente,
      foto: fotoPerfil ? api.getUri({ url: fotoPerfil }) : null,
    })),
  };
}

export async function consultarPerfilPaciente(id, { signal } = {}) {
  const { data } = await api.get(`/usuarios/pacientes/${id}`, { signal });
  return data;
}

export async function desativarPaciente(id) {
  await api.delete(`/usuarios/pacientes/${id}`);
}
