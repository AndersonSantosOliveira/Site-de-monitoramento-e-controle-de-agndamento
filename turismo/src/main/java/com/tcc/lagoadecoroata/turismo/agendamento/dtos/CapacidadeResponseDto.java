package com.tcc.lagoadecoroata.turismo.agendamento.dtos;


public record CapacidadeResponseDto(
        boolean disponivel,
        int vagasRestantes,
        int vagasAposReserva
) {

}
