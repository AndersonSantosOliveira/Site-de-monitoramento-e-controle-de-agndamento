package com.tcc.lagoadecoroata.turismo.infostructturista.service;

import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.CadastroDeTuristaDto;
import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.repository.UsuarioRepository;
import com.tcc.lagoadecoroata.turismo.detailsecurity.service.RegistrarUsuarioService;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.repository.AgendamentoRepository;
import com.tcc.lagoadecoroata.turismo.infostructturista.dto.VisitanteAtulizacaoRequesteDto;
import com.tcc.lagoadecoroata.turismo.infostructturista.entity.Visitante;
import com.tcc.lagoadecoroata.turismo.infostructturista.reppository.VisitanteRepository;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class VisitanteService {
    private final VisitanteRepository visitanteRepository;
    private final RegistrarUsuarioService registrarUsuarioService;
    private final UsuarioRepository usuarioRepository;
    private final AgendamentoRepository agendamentoRepository;


    public VisitanteService(VisitanteRepository visitanteRepository, RegistrarUsuarioService registrarUsuarioService, UsuarioRepository usuarioRepository, AgendamentoRepository agendamentoRepository) {
        this.visitanteRepository = visitanteRepository;
        this.registrarUsuarioService = registrarUsuarioService;
        this.usuarioRepository = usuarioRepository;
        this.agendamentoRepository = agendamentoRepository;
    }
    public Visitante salvarVisitante(CadastroDeTuristaDto cadastroDeTuristaDto){
        return registrarUsuarioService.registrarCliente(cadastroDeTuristaDto);
    }

    //Metodo de atualização de informações do visitante
    @Transactional
    public Visitante dadosAtualizacaoVIsitante(Long id, VisitanteAtulizacaoRequesteDto visitanteRequeste) {

        Visitante visitante = visitanteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Visitante não encontrado."));

        if (visitanteRequeste.nome() != null) {
            visitante.setNome(visitanteRequeste.nome());
        }
        return visitanteRepository.save(visitante);
    }

    //Metodo de listagem de visitantes
    public Page<Visitante> listarVisitante(Pageable pageable) {
        return visitanteRepository.findAll(pageable);
    }

    public Visitante vericarVisitanteId(Long id) {
        return visitanteRepository.findById(id).
                orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Visitante não encontrado"));
    }

    //Metodo de exclusao de cadastro de visitante
    @Transactional
    public void deletarCadastosVisitantante(Long id) {
        Visitante visitante = visitanteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Visitante não encontrado."));

        if (agendamentoRepository.existsByVisitanteId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Não é possível excluir um visitante que possui agendamentos vinculados."
            );
        }

        Usuario usuario = visitante.getUsuario();

        visitanteRepository.delete(visitante);
        usuarioRepository.delete(usuario);
    }

}
