package com.tcc.lagoadecoroata.turismo.detailinstitucional.service;

import com.tcc.lagoadecoroata.turismo.detailinstitucional.dtos.*;
import org.springframework.stereotype.Service;

@Service
public class InstitucionalService {
    public SobreLagoaResponseDto sobreLagoa() {
        return new SobreLagoaResponseDto(
                "Sobre a Lagoa do Coroatá",
                "A Lagoa do Coroatá fica em Cachoeira Grande, no Maranhão. É uma lagoa de águas claras " +
                        "e esverdeadas, cercada por mata e palmeiras, que recebe visitantes interessados em " +
                        "nadar, descansar e passar o dia em contato com a natureza.\n\n" +
                        "O lugar nem sempre esteve como está hoje. A lagoa passou por um período de degradação " +
                        "que ameaçou suas condições naturais, e isso levou a ações de recuperação e preservação. " +
                        "Foi esse trabalho que permitiu que ela voltasse a ser um local de visitação.\n\n" +
                        "Com o aumento do número de visitantes, principalmente nos períodos de maior movimento, " +
                        "ficou claro que era preciso organizar a visitação para que o ambiente não fosse " +
                        "prejudicado. O espaço é cuidado por moradores da própria comunidade, e a conservação " +
                        "depende também de quem visita. Este site foi criado para isso: organizar as visitas " +
                        "por agendamento e manter o número de pessoas dentro do limite de 50 por dia."
        );
    }

    public OrientacoesVisitantesResponseDto orientacoes() {
        return new OrientacoesVisitantesResponseDto(
                "Orientações aos visitantes",
                "Quem cuida da lagoa são moradores da própria comunidade, e as orientações que a equipe " +
                        "passar na entrada valem durante toda a visita.\n\n" +
                        "Não deixe lixo na água, nas margens nem na mata, e evite danificar a vegetação " +
                        "ao redor da lagoa. O que a gente deixa ali fica ali, e a conservação do lugar " +
                        "depende de cada visitante."
        );
    }

    public AvisosResponseDto avisos() {
        return new AvisosResponseDto(
                "Aviso aos visitantes",
                "A lagoa recebe até 50 pessoas por data com reserva. Quando as vagas de um dia acabam, " +
                        "não é possível reservar essa data pelo site, então vale conferir a disponibilidade " +
                        "antes de combinar a viagem.\n\n" +
                        "Quem não reservou pode chegar e fazer o registro na entrada com a equipe, desde que " +
                        "haja vagas naquele momento."
        );
    }

    public InformacoesResponseDto informacoes() {
        return new InformacoesResponseDto(
                "Informações para visitação",
                "O caminho mais seguro para visitar é reservar pelo site: escolha a data, informe quantas " +
                        "pessoas vão e guarde o código e o QR code que chegam por e-mail.\n\n" +
                        "No dia da visita, apresente o código à equipe na entrada. O pagamento é feito no local. " +
                        "Horário e valor estão nas perguntas frequentes da página inicial. Se não puder ir, " +
                        "cancele a reserva na sua área até a véspera, para que a vaga fique livre para outra pessoa."
        );
    }

    public InstitucionalResponseDto consultarInstitucional() {
        return new InstitucionalResponseDto(
                sobreLagoa(),
                orientacoes(),
                avisos(),
                informacoes()
        );
    }
}