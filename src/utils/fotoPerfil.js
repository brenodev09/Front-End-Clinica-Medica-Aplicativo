import { Platform } from "react-native";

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

export async function prepararFotoPerfil(asset) {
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
