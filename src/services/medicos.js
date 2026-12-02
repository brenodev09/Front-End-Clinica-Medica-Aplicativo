import { Platform } from "react-native";
import { api } from "./api";

const LIMITE_FOTO = 5 * 1024 * 1024;
const extensoesPorMime = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const mimePorExtensao = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function urlFotoMedico(caminho) {
  return caminho ? api.getUri({ url: caminho }) : null;
}

export async function prepararFotoMedico(asset) {
  if (!asset?.uri) throw new Error("Foto: Não foi possível ler a imagem escolhida.");

  const nomeOriginal = asset.fileName || asset.uri.split(/[?#]/)[0];
  const extensaoOriginal = nomeOriginal.match(/\.([a-z0-9]+)$/i)?.[1]?.toLowerCase();
  const mime = (asset.file?.type || asset.mimeType || "").toLowerCase();
  const tipo = mime && mime !== "application/octet-stream" ? mime : mimePorExtensao[extensaoOriginal];
  const extensao = extensoesPorMime[tipo];
  if (!extensao) throw new Error("Foto: Selecione uma imagem JPG, JPEG, PNG ou WEBP.");

  const web = Platform.OS === "web";
  let arquivo = asset.file;
  let tamanho = arquivo?.size ?? asset.fileSize;
  if ((web && !arquivo) || tamanho == null) {
    const resposta = await fetch(asset.uri);
    if (!resposta.ok) throw new Error("Foto: Não foi possível ler a imagem escolhida.");
    arquivo = await resposta.blob();
    tamanho = arquivo.size;
  }

  if (tamanho > LIMITE_FOTO) throw new Error("Foto: A imagem deve ter no máximo 5 MB.");
  if (!tamanho || !asset.width || !asset.height) {
    throw new Error("Foto: Não foi possível ler a imagem escolhida.");
  }

  const nome = `foto-perfil.${extensao}`;
  return {
    uri: asset.uri,
    nome,
    arquivo: web ? arquivo.slice(0, tamanho, tipo) : { uri: asset.uri, name: nome, type: tipo },
  };
}

export function montarDadosMedico(dados, foto) {
  if (!foto) return dados;

  const formulario = new FormData();
  Object.entries(dados).forEach(([campo, valor]) => formulario.append(campo, String(valor)));

  if (Platform.OS === "web") {
    formulario.append("foto_perfil", foto.arquivo, foto.nome);
  } else {
    formulario.append("foto_perfil", foto.arquivo);
  }

  return formulario;
}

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
