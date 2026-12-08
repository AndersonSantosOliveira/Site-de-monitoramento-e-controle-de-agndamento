package com.tcc.lagoadecoroata.turismo.seguranca.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record DadosAuthenticacao(
        @NotBlank @Email String login,
        @NotBlank String senha
) {
}
