# Acolhe — cuidado que abraça

Front-end (React Native + Expo) do aplicativo da clínica, com as áreas de **paciente** e **administrador**.

## Como executar

```bash
npm install
npm start        # Expo Go / emulador
npm run web      # navegador em http://localhost:19006
```

## Design

- `src/theme/index.js` — paleta de cores do Acolhe (verde `#2B5443`, verde médio `#3E8465`, creme `#FBE3B8`, dourado `#D4A56A`). Para ajustar o tom do app inteiro, comece por aqui.
- `src/components/Logo.jsx` — logo oficial (`assets/logo.png`), com opção de nome ao lado.
- `src/components/TelaCarregamento.jsx` — tela de carregamento de tela cheia (abertura do app).
- `src/components/CarregandoBloco.jsx` — carregamento de uma área da tela (logo pulsando).
- `src/components/bottomTabs/BarraFlutuante.jsx` — barra de navegação inferior (paciente e admin).
- `src/components/IconesNavegacao.jsx` — ícones preenchidos do menu.

## Estrutura

```text
src/
  components/  # Componentes reutilizáveis
  navigation/  # Pilhas e abas (paciente, admin, médico)
  screens/     # Telas (user, Admin, Login, Cadastro)
  styles/      # Estilos de cada tela
  theme/       # Paleta de cores do design
  services/    # Chamadas à API
App.js         # Ponto de entrada
```
