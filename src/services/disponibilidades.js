import { api } from "./api";

export async function listarProximasDisponibilidades({ periodo, especialidadeId, limite }, { signal } = {}) {
  const params = { periodo, limite, pagina: 1 };
  if (especialidadeId != null) params.especialidade_id = especialidadeId;

  const { data } = await api.get("/medicos/proximas-disponibilidades", { params, signal });
  if (!Array.isArray(data?.grupos)) throw new Error("Resposta inválida de disponibilidades.");

  return data.grupos.map((grupo) => ({
    medico: {
      id: grupo.medico_id,
      nome: grupo.nome_medico,
      foto: grupo.foto ? api.getUri({ url: grupo.foto }) : null,
      especialidade: grupo.especialidade,
    },
    especialidade: { id: grupo.especialidade_id, nome: grupo.especialidade },
    data: grupo.data,
    horarios: grupo.horarios_disponiveis,
  }));
}
