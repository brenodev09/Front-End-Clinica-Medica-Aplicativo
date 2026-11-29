import { api } from "./api";

export const ROTULOS_TIPO_SOLICITACAO = {
  reagendamento: "Reagendamento",
  cancelamento: "Cancelamento",
};

export async function buscarSolicitacoesAgendamento(signal) {
  const { data } = await api.get("/solicitacoes-agendamento", { signal });
  if (!Array.isArray(data)) throw new Error("Resposta inesperada do servidor.");
  return data;
}

export async function aprovarSolicitacaoAgendamento(id, signal) {
  const { data } = await api.patch(`/solicitacoes-agendamento/${id}/aprovar`, undefined, { signal });
  return data;
}

export async function recusarSolicitacaoAgendamento(id, motivoRecusa, signal) {
  const { data } = await api.patch(
    `/solicitacoes-agendamento/${id}/recusar`,
    { motivo_recusa: motivoRecusa },
    { signal }
  );
  return data;
}
