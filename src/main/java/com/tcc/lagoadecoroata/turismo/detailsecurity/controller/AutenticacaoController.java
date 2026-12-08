package com.tcc.lagoadecoroata.turismo.detailsecurity.controller;

import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.DadosAuthenticacao;
import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.DadosTokenJWT;
import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.PerfilAutenticadoResponseDto;
import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.service.PerfilAutenticadoService;
import com.tcc.lagoadecoroata.turismo.detailsecurity.service.TokenService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;

@RestController
@RequestMapping("/auth")
public class AutenticacaoController {
    private final PerfilAutenticadoService perfilAutenticadoService;
    private final AuthenticationManager manager;
    private final TokenService tokenService;

    public AutenticacaoController(PerfilAutenticadoService perfilAutenticadoService, AuthenticationManager manager, TokenService tokenService) {
        this.perfilAutenticadoService = perfilAutenticadoService;
        this.manager = manager;
        this.tokenService = tokenService;
    }

    @PostMapping("/login")
    public ResponseEntity<DadosTokenJWT> fazerLogin(@Valid @RequestBody DadosAuthenticacao dadosAutenticacao) {
        var authenticationToken = new UsernamePasswordAuthenticationToken(
                dadosAutenticacao.login(), dadosAutenticacao.senha());
        var authentication = manager.authenticate(authenticationToken);
        var tokenJWT = tokenService.gerarToken(
                (Usuario) Objects.requireNonNull(authentication.getPrincipal()));
        return ResponseEntity.ok(new DadosTokenJWT(tokenJWT));
    }

    @GetMapping("/me")
    public ResponseEntity<PerfilAutenticadoResponseDto> buscarPerfilAutenticado(
            Authentication authentication) {
        return ResponseEntity.ok(perfilAutenticadoService.buscarPerfil(authentication.getName()));
    }
}
