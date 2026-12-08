package com.tcc.lagoadecoroata.turismo.infostructfuncionario.service;
import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.repository.UsuarioRepository;
import com.tcc.lagoadecoroata.turismo.detailsecurity.service.RegistrarUsuarioService;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.dto.FuncionarioAtualizarRequestDto;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.dto.FuncionarioRequestDto;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.entity.Funcionario;
import com.tcc.lagoadecoroata.turismo.infostructfuncionario.repository.FuncionarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class FuncionarioService {
    private final FuncionarioRepository funcionarioRepository;
    private final RegistrarUsuarioService registrarUsuarioService;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;


    public FuncionarioService(FuncionarioRepository repository, RegistrarUsuarioService registrarUsuarioService, UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.funcionarioRepository = repository;
        this.registrarUsuarioService = registrarUsuarioService;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    //criando metodo de salvar funcionario
    @Transactional
    public Funcionario salvarCadastroFuncionario(FuncionarioRequestDto funcionarioRequestDto) {
        return registrarUsuarioService.registrarFuncionario(funcionarioRequestDto);
    }

    //criando o metodo de atualização
    @Transactional
    public Funcionario atualizarInformacoesFucionario(
            FuncionarioAtualizarRequestDto dto, Long id) {

        Funcionario funcionario = funcionarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Funcionário não encontrado."));

        if (dto.nome() != null) {
            funcionario.setNome(dto.nome());
        }

        if (dto.email() != null
                && !dto.email().equals(funcionario.getEmail())) {

            if (funcionarioRepository.existsByEmail(dto.email())
                    || usuarioRepository.existsByLogin(dto.email())) {

                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "E-mail já cadastrado.");
            }

            funcionario.setEmail(dto.email());
            funcionario.getUsuario().setLogin(dto.email());
        }
        if (dto.senha() != null && !dto.senha().isBlank()) {
            funcionario.getUsuario().setSenha(passwordEncoder.encode(dto.senha()));
        }

        return funcionarioRepository.save(funcionario);
    }

    //listagem de funcionarios
    public Page<Funcionario> listarFuncionario(Pageable pageable) {
        return funcionarioRepository.findAll(pageable);
    }

    //buscar funcionario especifico via id
    public Funcionario buscarFunciarioPorId(Long id) {
        return funcionarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Funcionário não encontrado"));
    }

    //exclusão de funcionario via id
    @Transactional
    public void deletarFuncionario(Long id) {
        Funcionario funcionario = funcionarioRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Funcionário não encontrado."));
        Usuario usuario = funcionario.getUsuario();

        funcionarioRepository.delete(funcionario);
        usuarioRepository.delete(usuario);
    }


}
