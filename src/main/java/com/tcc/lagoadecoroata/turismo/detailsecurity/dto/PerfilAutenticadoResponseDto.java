package com.tcc.lagoadecoroata.turismo.detailsecurity.dto;

public record PerfilAutenticadoResponseDto(
        Long idUsuario,
        Long idPerfil,
        String nome,
        String email,
        String telefone,
        String perfil,
        Boolean ativo
) {
}