package com.tcc.lagoadecoroata.turismo.infostructagendamento.controller;

import com.tcc.lagoadecoroata.turismo.detailsecurity.service.AcessoService;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.dtos.AgendamentoCriacaoRequestDto;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.dtos.AgendamentoRequestDto;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.dtos.AgendamentoResponseDto;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.dtos.CapacidadeResponseDto;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.entity.Agendamento;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.service.AgendamentoService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/agendamento")
public class AgendamentoController {

    private final AgendamentoService agendamentoService;
    private final AcessoService acessoService;

    public AgendamentoController(AgendamentoService agendamentoService, AcessoService acessoService) {
        this.agendamentoService = agendamentoService;
        this.acessoService = acessoService;
    }

    @PostMapping
    public ResponseEntity<AgendamentoResponseDto> cadastrarAgendamento(
            @RequestBody @Valid AgendamentoCriacaoRequestDto dto,
            Authentication authentication,
            UriComponentsBuilder uriBuilder) {

        Long visitanteId = acessoService.idDoVisitanteLogado(authentication.getName());
        var dtoInterno = new AgendamentoRequestDto(visitanteId, dto.data(), dto.quantidadePessoas());

        Agendamento agendamento = agendamentoService.criarAgendamento(dtoInterno);

        var uri = uriBuilder.path("/agendamento/{id}")
                .buildAndExpand(agendamento.getId())
                .toUri();
        return ResponseEntity.created(uri)
                .body(new AgendamentoResponseDto(agendamento));
    }

    @PreAuthorize("hasAnyRole('ADMINISTRADOR','COLABORADOR') or @acessoService.donoDoAgendamento(#id)")
    @PutMapping("/{id}/cancelar")
    public ResponseEntity<AgendamentoResponseDto> cancelarAgendamento(@PathVariable Long id) {
        var agendamento = agendamentoService.cancelarAgendamento(id);
        return ResponseEntity.ok(agendamento);
    }

    @PreAuthorize("hasRole('TURISTA')")
    @GetMapping("/meus")
    public ResponseEntity<Page<AgendamentoResponseDto>> listarMeusAgendamentos(
            Authentication authentication,
            @PageableDefault(size = 10, sort = "id") Pageable pageable) {

        Long visitanteId = acessoService.idDoVisitanteLogado(authentication.getName());

        return ResponseEntity.ok(
                agendamentoService.listarMeusAgendamentos(visitanteId, pageable));
    }

    @GetMapping
    public ResponseEntity<Page<AgendamentoResponseDto>> listarAgendamentos(
            @PageableDefault(size = 10, sort = "id") Pageable pageable) {
        var page = agendamentoService.listarAgendamentos(pageable);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/data/{data}")
    public ResponseEntity<List<AgendamentoResponseDto>> listarPorData(@PathVariable LocalDate data) {
        var lista = agendamentoService.listarAgendamentosPorData(data);
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/capacidade")
    public ResponseEntity<CapacidadeResponseDto> verificarCapacidade(
            @RequestParam LocalDate data,
            @RequestParam Integer quantidadePessoas) {
        var capacidade = agendamentoService.verificarCapacidade(data, quantidadePessoas);
        return ResponseEntity.ok(capacidade);
    }
}