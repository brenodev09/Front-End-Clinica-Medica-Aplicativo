// Salve este arquivo em: src/utils/formularios.js
// Funções simples compartilhadas pelas telas de Cadastro, Editar Perfil e Perfil.

// Os valores precisam ser iguais aos do ENUM da tabela (minúsculos)
export const OPCOES_SEXO = [
    { valor: 'feminino', rotulo: 'Feminino' },
    { valor: 'masculino', rotulo: 'Masculino' },
    { valor: 'outro', rotulo: 'Outro' },
];

export const apenasDigitos = (valor) => String(valor ?? '').replace(/\D/g, '');

/* ---------- Máscaras (usadas enquanto a pessoa digita e na exibição) ---------- */
export const mascaraTelefone = (valor) => {
    const d = apenasDigitos(valor).slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : '';
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

export const mascaraCpf = (valor) => {
    const d = apenasDigitos(valor).slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
    if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
};

export const mascaraData = (valor) => {
    const d = apenasDigitos(valor).slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
};

/* ---------- Data: na tela é dd/mm/aaaa, no banco é aaaa-mm-dd ---------- */
export const isoParaBr = (iso) => {
    if (!iso) return '';
    const [ano, mes, dia] = String(iso).slice(0, 10).split('-');
    return ano && mes && dia ? `${dia}/${mes}/${ano}` : '';
};

export const brParaIso = (br) => {
    if (!br || br.length !== 10) return '';
    const [dia, mes, ano] = br.split('/');
    return `${ano}-${mes}-${dia}`;
};

export const dataValida = (texto) => {
    if (!texto || texto.length !== 10) return false;
    const [dia, mes, ano] = texto.split('/').map(Number);
    if (!dia || !mes || !ano || ano < 1900) return false;
    const data = new Date(ano, mes - 1, dia);
    return (
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia &&
        data <= new Date()
    );
};