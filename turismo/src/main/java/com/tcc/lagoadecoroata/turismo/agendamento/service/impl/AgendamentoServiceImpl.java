package com.tcc.lagoadecoroata.turismo.agendamento.service.impl;

import com.google.zxing.WriterException;
import com.tcc.lagoadecoroata.turismo.agendamento.dtos.AgendamentoRequestDto;
import com.tcc.lagoadecoroata.turismo.agendamento.dtos.AgendamentoResponseDto;
import com.tcc.lagoadecoroata.turismo.agendamento.dtos.CapacidadeResponseDto;
import com.tcc.lagoadecoroata.turismo.agendamento.entity.Agendamento;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface AgendamentoServiceImpl {
    Agendamento criarAgendamento(AgendamentoRequestDto dto) throws IOException, WriterException;

    AgendamentoResponseDto cancelarAgendamento(Long id);

    Page<AgendamentoResponseDto> listarAgendamentos(Pageable pageable);

    List<AgendamentoResponseDto> listarAgendamentosPorData(LocalDate data);

    CapacidadeResponseDto verificarCapacidade(LocalDate data, Integer quantidadePessoas);

    String gerarCodigoReserva();

    Page<AgendamentoResponseDto> listarMeusAgendamentos(
            Long visitanteId, Pageable pageable);

}
