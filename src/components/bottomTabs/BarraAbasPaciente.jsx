import { CommonActions } from "@react-navigation/native";

import BarraFlutuante from "./BarraFlutuante";

/* Adapta as rotas do navegador de abas do paciente para a barra flutuante. */
export default function BarraAbasPaciente({ state, descriptors, navigation, visuais }) {
  const itens = state.routes.map((route) => ({
    chave: route.key,
    route,
    rotulo: descriptors[route.key].options.title ?? route.name,
    Icone: visuais[route.name].Icone,
  }));

  function selecionar({ route }, i) {
    const ativo = i === state.index;
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!ativo && !event.defaultPrevented) {
      navigation.dispatch({
        ...CommonActions.navigate(route.name, route.params),
        target: state.key,
      });
    }
  }

  return (
    <BarraFlutuante
      itens={itens}
      indiceAtivo={state.index}
      onSelecionar={selecionar}
      onLongPress={({ route }) => navigation.emit({ type: "tabLongPress", target: route.key })}
    />
  );
}
