import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../services/api";

export function useEspecialidadesAtivas() {
  const [especialidades, setEspecialidades] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();
      const { signal } = controller;

      async function carregar() {
        try {
          const { data } = await api.get("/especialidades", { signal });
          if (signal.aborted) return;

          setEspecialidades(data.filter(({ ativo }) => ativo === 1 || ativo === true));
          setErro(false);
        } catch (error) {
          if (signal.aborted) return;

          console.error(error);
          setErro(true);
        } finally {
          if (!signal.aborted) setCarregando(false);
        }
      }

      carregar();
      return () => controller.abort();
    }, [])
  );

  return { especialidades, carregando, erro };
}
