package com.tcc.lagoadecoroata.turismo.detailsecurity.service;

import com.tcc.lagoadecoroata.turismo.infostructagendamento.repository.AgendamentoRepository;
import com.tcc.lagoadecoroata.turismo.infostructturista.entity.Visitante;
import com.tcc.lagoadecoroata.turismo.infostructturista.reppository.VisitanteRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AcessoService {

    private final VisitanteRepository visitanteRepository;
    private final AgendamentoRepository agendamentoRepository;

    public AcessoService(VisitanteRepository visitanteRepository,
                         AgendamentoRepository agendamentoRepository) {
        this.visitanteRepository = visitanteRepository;
        this.agendamentoRepository = agendamentoRepository;
    }

    @Transactional(readOnly = true)
    public boolean donoDoVisitante(Long visitanteId) {
        String login = loginAutenticado();
        if (login == null || visitanteId == null) {
            return false;
        }
        return visitanteRepository.findById(visitanteId)
                .map(v -> login.equals(v.getUsuario().getLogin()))
                .orElse(false);
    }

    @Transactional(readOnly = true)
    public boolean donoDoAgendamento(Long agendamentoId) {
        String login = loginAutenticado();
        if (login == null || agendamentoId == null) {
            return false;
        }
        return agendamentoRepository.findByIdComVisitante(agendamentoId)
                .map(a -> login.equals(a.getVisitante().getUsuario().getLogin()))
                .orElse(false);
    }

    @Transactional(readOnly = true)
    public Long idDoVisitanteLogado(String login) {
        return visitanteRepository.findByUsuarioLogin(login)
                .map(Visitante::getId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Visitante não encontrado para o usuário autenticado."));
    }

    private String loginAutenticado() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            return null;
        }
        return authentication.getName();
    }
}