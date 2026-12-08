package com.tcc.lagoadecoroata.turismo.infostructturista.controller;

import com.tcc.lagoadecoroata.turismo.detailsecurity.dto.CadastroDeTuristaDto;
import com.tcc.lagoadecoroata.turismo.infostructturista.dto.VisitanteAtulizacaoRequesteDto;
import com.tcc.lagoadecoroata.turismo.infostructturista.dto.VisitanteResponse;
import com.tcc.lagoadecoroata.turismo.infostructturista.entity.Visitante;
import com.tcc.lagoadecoroata.turismo.infostructturista.service.VisitanteService;
import org.springframework.security.access.prepost.PreAuthorize;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

@RestController
@RequestMapping(path = "/visitantes")
public class VisitanteController {

    private  final VisitanteService visitanteService;


    public VisitanteController(VisitanteService visitanteService) {
        this.visitanteService = visitanteService;

    }
    @PostMapping
    public ResponseEntity<VisitanteResponse> criarVizitante(@RequestBody @Valid CadastroDeTuristaDto dto,
            UriComponentsBuilder uriBuilder) {

        Visitante visitante = visitanteService.salvarVisitante(dto);
        var uri = uriBuilder.path("/visitantes/{id}")
                .buildAndExpand(visitante.getId()).toUri();
        return ResponseEntity.created(uri).body(new VisitanteResponse(visitante));
    }

    //Metodo de atualizacao de visitantes
    @PreAuthorize("hasAnyRole('ADMINISTRADOR','COLABORADOR') or @acessoService.donoDoVisitante(#id)")
    @PutMapping("/{id}")
    public ResponseEntity<VisitanteResponse> atulizarVizitante(
            @PathVariable Long id,
            @RequestBody @Valid VisitanteAtulizacaoRequesteDto visitanteRequeste) {

        Visitante visitante = visitanteService.dadosAtualizacaoVIsitante(id, visitanteRequeste);
        var informacoes = new VisitanteResponse(visitante);

        return ResponseEntity.ok(informacoes);
    }

    //Metodo que tras a listagem de todos os campos
    @GetMapping
    public ResponseEntity<Page<VisitanteResponse>> listarVizitante(
            @PageableDefault(size = 10, sort = "id") Pageable pageable) {

        var page = visitanteService.listarVisitante(pageable)
                .map(VisitanteResponse::new);

        return ResponseEntity.ok(page);
    }

    //Metodo de requisição para buscar dados de um visitante específico
    @PreAuthorize("hasAnyRole('ADMINISTRADOR','COLABORADOR') or @acessoService.donoDoVisitante(#id)")
    @GetMapping("/{id}")
    public ResponseEntity<VisitanteResponse> buscarInformacoesId(@PathVariable Long id) {

        Visitante visitante = visitanteService.vericarVisitanteId(id);
        var informacoesVisitante = new VisitanteResponse(visitante);

        return ResponseEntity.ok(informacoesVisitante);
    }

    //Metodo de requisição para excluir um visitante
    @PreAuthorize("hasAnyRole('ADMINISTRADOR','COLABORADOR') or @acessoService.donoDoVisitante(#id)")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> exclusaoVisitante(@PathVariable Long id) {

        visitanteService.deletarCadastosVisitantante(id);

        return ResponseEntity.noContent().build();
    }
}