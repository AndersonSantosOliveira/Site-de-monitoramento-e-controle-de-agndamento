package com.tcc.lagoadecoroata.turismo.infostructfuncionario.dto;

import com.tcc.lagoadecoroata.turismo.infostructfuncionario.entity.Funcionario;

public record FuncionarioResponseDto(
        Long id,
        String nome,
        String email) {
    public FuncionarioResponseDto(Funcionario usuario) {
        this(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail());
    }

}
