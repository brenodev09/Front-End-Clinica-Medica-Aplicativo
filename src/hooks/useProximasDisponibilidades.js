import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { listarProximasDisponibilidades } from "../services/disponibilidades";

const CARREGANDO = { grupos: [], carregando: true, erro: false };

export function useProximasDisponibilidades({ periodo, especialidadeId, limite }) {
  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState(null);
  const chave = `${periodo}:${especialidadeId ?? ""}:${limite}:${tentativa}`;

  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();
      const { signal } = controller;
      setResultado(null);

      async function carregar() {
        try {
          const grupos = await listarProximasDisponibilidades({ periodo, especialidadeId, limite }, { signal });
          if (!signal.aborted) setResultado({ chave, grupos, carregando: false, erro: false });
        } catch {
          if (!signal.aborted) setResultado({ chave, grupos: [], carregando: false, erro: true });
        }
      }

      carregar();
      return () => controller.abort();
    }, [chave, periodo, especialidadeId, limite])
  );

  return {
    ...(resultado?.chave === chave ? resultado : CARREGANDO),
    tentarNovamente: () => setTentativa((valor) => valor + 1),
  };
}
