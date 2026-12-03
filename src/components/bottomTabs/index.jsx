import React from "react";

import BarraFlutuante from "./BarraFlutuante";

/* Barra de abas do admin: mesmo visual da barra do paciente. */
export default function BottomTabs({ state, navigation, tabs }) {
  const rotaAtiva = state.routes[state.index].name;

  const itens = tabs.map((tab) => ({
    chave: tab.route,
    rotulo: tab.label,
    Icone: tab.Icon,
    route: tab.route,
  }));

  return (
    <BarraFlutuante
      itens={itens}
      indiceAtivo={itens.findIndex((item) => item.route === rotaAtiva)}
      onSelecionar={(item) => navigation.navigate(item.route)}
    />
  );
}
