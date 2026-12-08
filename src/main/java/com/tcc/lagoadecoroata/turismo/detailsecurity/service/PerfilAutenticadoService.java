package com.tcc.lagoadecoroata.turismo.detailsecurity.service;

import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.PerfilAutenticadoResponseDto;
import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.repository.UsuarioRepository;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.repository.FuncionarioRepository;
import com.tcc.lagoadecoroata.turismo.infostructturista.reppository.VisitanteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PerfilAutenticadoService {

    private final UsuarioRepository usuarioRepository;
    private final VisitanteRepository visitanteRepository;
    private final FuncionarioRepository funcionarioRepository;

    public PerfilAutenticadoService(UsuarioRepository usuarioRepository,
                                    VisitanteRepository visitanteRepository,
                                    FuncionarioRepository funcionarioRepository) {
        this.usuarioRepository = usuarioRepository;
        this.visitanteRepository = visitanteRepository;
        this.funcionarioRepository = funcionarioRepository;
    }

    @Transactional(readOnly = true)
    public PerfilAutenticadoResponseDto buscarPerfil(String login) {
        Usuario usuario = usuarioRepository.findByLogin(login);

        if (usuario == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Usuário não encontrado.");
        }

        String role = usuario.getRole().startsWith("ROLE_")
                ? usuario.getRole()
                : "ROLE_" + usuario.getRole();

        return switch (role) {
            case "ROLE_TURISTA" -> visitanteRepository.findByUsuarioLogin(login)
                    .map(visitante -> new PerfilAutenticadoResponseDto(
                            usuario.getId(), visitante.getId(), visitante.getNome(),
                            visitante.getEmail(), visitante.getTelefone(), "TURISTA", null))
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Perfil de turista não encontrado."));

            case "ROLE_COLABORADOR" -> funcionarioRepository.findByUsuarioLogin(login)
                    .map(funcionario -> new PerfilAutenticadoResponseDto(
                            usuario.getId(), funcionario.getId(), funcionario.getNome(),
                            funcionario.getEmail(), null, "COLABORADOR", funcionario.getAtivo()))
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND, "Perfil de colaborador não encontrado."));

            case "ROLE_ADMINISTRADOR" -> new PerfilAutenticadoResponseDto(
                    usuario.getId(), null, null, usuario.getLogin(),
                    null, "ADMINISTRADOR", null);

            default -> throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Perfil de usuário não reconhecido.");
        };
    }
}