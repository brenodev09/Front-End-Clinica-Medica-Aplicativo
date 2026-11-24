import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import {
    CalendarDays, Clock3, ClipboardCheck, ClipboardPen, CheckCircle2,
    ShieldCheck, Stethoscope, Pencil, Info, UserRound,
} from "lucide-react-native";
import styles from "../../styles/user/agendamentoConsulta.js";

function formatarData(data) {
    return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(data);
}

function LinhaDetalhe({ Icone, rotulo, valor }) {
  return (
    <View style={styles.confirmacaoLinha}>
      <View style={styles.confirmacaoLinhaIcone}>
        <Icone size={19} color="#2563EB" />
      </View>

      <View style={styles.confirmacaoLinhaTexto}>
        <Text style={styles.confirmacaoRotulo}>
          {rotulo}
        </Text>

        <Text style={styles.confirmacaoValor}>
          {valor || "--"}
        </Text>
      </View>
    </View>
  );
}


export default function ConfirmarAgendamentoStep({
    medico, data, horario, motivoConsulta, onEditar, avisoConfirmacao, bloqueado = false,
}) {
    const [erroFoto, setErroFoto] = useState(false);
    return (
        <View style={styles.confirmacaoConteudo}>
            <View style={styles.confirmacaoDestaque}>
                <View style={styles.confirmacaoDestaqueCirculo} />
                <View style={styles.confirmacaoDestaqueIcone}>
                    <ClipboardCheck size={26} color="#2563EB" />
                </View>
                <Text style={styles.confirmacaoDestaqueTitulo}>Tudo certo com sua solicitação?</Text>
                <Text style={styles.confirmacaoDestaqueDescricao}>
                    Confira os detalhes abaixo antes de solicitar o agendamento.
                </Text>
            </View>

            <View style={styles.confirmacaoSecaoTitulo}>
                <Text style={styles.confirmacaoSecaoTexto}>Detalhes da consulta</Text>
                <TouchableOpacity style={styles.confirmacaoEditarBotao} onPress={onEditar} disabled={bloqueado} activeOpacity={0.8}>
                    <Pencil size={14} color="#2563EB" />
                    <Text style={styles.confirmacaoEditarTexto}>Editar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.confirmacaoCartao}>
                <View style={styles.confirmacaoMedico}>
                    <View style={styles.confirmacaoFotoBox}>
                        {medico.foto && !erroFoto ? (
                            <Image source={{ uri: medico.foto }} style={styles.confirmacaoFoto} onError={() => setErroFoto(true)} />
                        ) : (
                            <UserRound size={26} color="#2563EB" />
                        )}
                    </View>
                    <View style={styles.confirmacaoMedicoTextos}>
                        <Text style={styles.confirmacaoMedicoNome}>{medico.nome}</Text>
                        <View style={styles.confirmacaoEspecialidadeRow}>
                            <Stethoscope size={13} color="#2563EB" />
                            <Text style={styles.confirmacaoMedicoEspecialidade}>{medico.especialidade}</Text>
                        </View>
                        {!!medico.crm && <Text style={styles.confirmacaoMedicoCrm}>CRM {medico.crm}</Text>}
                    </View>
                    <View style={styles.confirmacaoCheck}>
                        <CheckCircle2 size={22} color="#2563EB" />
                    </View>
                </View>
                <View style={styles.confirmacaoDivisor} />
                <LinhaDetalhe Icone={CalendarDays} rotulo="Data da consulta" valor={formatarData(data)} />
                <LinhaDetalhe Icone={Clock3} rotulo="Horário" valor={`${horario} h`} />
            </View>

            <View style={styles.confirmacaoSecaoTitulo}>
                <Text style={styles.confirmacaoSecaoTexto}>Informações adicionais</Text>
            </View>
            <View style={styles.confirmacaoObservacoes}>
                <View style={styles.confirmacaoObservacoesTopo}>
                    <View style={styles.confirmacaoObservacoesIcone}>
                        <ClipboardPen size={17} color="#2563EB" />
                    </View>
                    <Text style={styles.confirmacaoObservacoesTitulo}>Motivo da consulta</Text>
                </View>
                <Text style={motivoConsulta?.trim() ? styles.confirmacaoObservacoesTexto : styles.confirmacaoObservacoesVazio}>
                    {motivoConsulta?.trim() || "Nenhum motivo informado (opcional)."}
                </Text>
            </View>

            <View style={styles.confirmacaoAviso}>
                <ShieldCheck size={20} color="#2563EB" />
                <Text style={styles.confirmacaoAvisoTexto}>
                    Seus dados são utilizados para organizar seu atendimento. Após o envio, a solicitação ficará pendente até a confirmação da clínica.
                </Text>
            </View>
            {!!avisoConfirmacao && (
                <View style={styles.confirmacaoMensagem}><Info size={18} color="#2563EB" /><Text style={styles.confirmacaoMensagemTexto}>{avisoConfirmacao}</Text></View>
            )}
            <View style={styles.confirmacaoLembrete}>
                <Info size={16} color="#8795AC" />
                <Text style={styles.confirmacaoLembreteTexto}>Você pode voltar e alterar a data ou o horário antes de enviar.</Text>
            </View>
        </View>
    );
}
