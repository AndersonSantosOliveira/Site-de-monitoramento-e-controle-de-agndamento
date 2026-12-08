package com.tcc.lagoadecoroata.turismo.institucional.dtos;

public record InstitucionalResponseDto(
        SobreLagoaResponseDto sobreLagoaResponseDto,
        OrientacoesVisitantesResponseDto orientacoesVisitantes,
        AvisosResponseDto avisosResponseDto,
        InformacoesResponseDto informacoesResponseDto
) {
}
