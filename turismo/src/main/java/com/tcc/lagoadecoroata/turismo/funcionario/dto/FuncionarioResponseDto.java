package com.tcc.lagoadecoroata.turismo.funcionario.dto;

import com.tcc.lagoadecoroata.turismo.funcionario.entity.Funcionario;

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
