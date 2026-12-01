import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../services/api";

export const especialidadeEstaAtiva = ({ ativo }) => ativo === 1 || ativo === true;

export function useEspecialidadesAtivas() {
  const [catalogo, setCatalogo] = useState([]);
  const especialidades = useMemo(() => catalogo.filter(especialidadeEstaAtiva), [catalogo]);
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

          if (!Array.isArray(data)) throw new Error("Resposta inválida de especialidades.");
          setCatalogo(data);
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

  return { especialidades, catalogo, carregando, erro };
}
