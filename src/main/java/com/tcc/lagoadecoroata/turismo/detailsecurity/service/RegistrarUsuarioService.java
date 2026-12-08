package com.tcc.lagoadecoroata.turismo.detailsecurity.service;

import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.CadastroDeTuristaDto;
import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.repository.UsuarioRepository;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.dto.FuncionarioRequestDto;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.entity.Funcionario;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.repository.FuncionarioRepository;
import com.tcc.lagoadecoroata.turismo.infostructturista.entity.Visitante;
import com.tcc.lagoadecoroata.turismo.infostructturista.reppository.VisitanteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class RegistrarUsuarioService {
    private final PasswordEncoder passwordEncoder;
    private final VisitanteRepository visitanteRepository;
    private final UsuarioRepository usuarioRepository;
    private final FuncionarioRepository funcionarioRepository;

    public RegistrarUsuarioService(PasswordEncoder passwordEncoder, VisitanteRepository visitanteRepository, UsuarioRepository usuarioRepository, FuncionarioRepository funcionarioRepository) {
        this.passwordEncoder = passwordEncoder;
        this.visitanteRepository = visitanteRepository;
        this.usuarioRepository = usuarioRepository;
        this.funcionarioRepository = funcionarioRepository;
    }

    @Transactional
    public Visitante registrarCliente(CadastroDeTuristaDto dto) {
        if (usuarioRepository.existsByLogin(dto.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado.");
        }

        if (visitanteRepository.existsByEmail(dto.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado.");
        }

        if (visitanteRepository.existsByTelefone(dto.telefone())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Telefone já cadastrado.");
        }

        Usuario usuario = new Usuario();
        usuario.setLogin(dto.email());
        usuario.setSenha(passwordEncoder.encode(dto.senha()));
        usuario.setRole("ROLE_TURISTA");
        Usuario usuarioSalvo = usuarioRepository.save(usuario);

        Visitante visitante = new Visitante();
        visitante.setNome(dto.nome());
        visitante.setEmail(dto.email());
        visitante.setTelefone(dto.telefone());
        visitante.setUsuario(usuarioSalvo);

        return visitanteRepository.save(visitante);
    }

    @Transactional
    public Funcionario registrarFuncionario(FuncionarioRequestDto funcionarioDto) {
        if (funcionarioRepository.existsByEmail(funcionarioDto.email()) ||
                usuarioRepository.existsByLogin((funcionarioDto.email()))){
            throw new ResponseStatusException(HttpStatus.CONFLICT,"E-mail já cadastrado.");
        }

        Usuario usuario = new Usuario();
        usuario.setLogin(funcionarioDto.email());
        usuario.setSenha(passwordEncoder.encode(funcionarioDto.senha()));
        usuario.setRole("ROLE_COLABORADOR");
      Usuario usuarioSalvo =usuarioRepository.save(usuario);

        Funcionario funcionario = new Funcionario();
        funcionario.setNome(funcionarioDto.nome());
        funcionario.setEmail(funcionarioDto.email());
        funcionario.setUsuario(usuarioSalvo);
        funcionario.setAtivo(true);
        return funcionarioRepository.save(funcionario);
    }
}
