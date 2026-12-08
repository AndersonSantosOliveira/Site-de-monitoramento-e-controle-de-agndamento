package com.tcc.lagoadecoroata.turismo.detailsecurity.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record DadosAuthenticacao(
        @NotBlank @Email String login,
        @NotBlank String senha
) {
}
