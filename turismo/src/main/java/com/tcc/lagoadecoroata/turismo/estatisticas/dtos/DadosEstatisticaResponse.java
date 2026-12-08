package com.tcc.lagoadecoroata.turismo.estatisticas.dtos;

import java.time.LocalDate;

public record DadosEstatisticaResponse(LocalDate data,
                                       Integer quantidadePessoas,
                                       Integer vagasRestantes,
                                       Double percentualOcupacao) {

}
