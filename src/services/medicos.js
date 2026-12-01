import { api } from "./api";

function converterMedico(medico) {
  return {
    id: medico.id,
    nome: medico.nome,
    especialidade: medico.especialidade,
    crm: medico.crm ? [medico.crm, medico.uf_crm].filter(Boolean).join("-") : "",
    foto: medico.foto ? api.getUri({ url: medico.foto }) : null,
    disponivel: medico.proximo_horario !== null,
    proximoHorario: medico.proximo_horario ? medico.proximo_horario.slice(11, 16) : null,
    diasAteConsulta: medico.dias_ate_consulta,
  };
}

export async function listarMedicosPorEspecialidade(id, { signal } = {}) {
  const { data } = await api.get(`/medicos/especialidade/${id}`, { signal });

  if (!Array.isArray(data)) throw new Error("Resposta inválida de médicos.");

  return data.map(converterMedico);
}
