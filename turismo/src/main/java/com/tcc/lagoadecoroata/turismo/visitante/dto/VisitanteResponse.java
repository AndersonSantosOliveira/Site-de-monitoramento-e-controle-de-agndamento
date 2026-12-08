package com.tcc.lagoadecoroata.turismo.visitante.dto;

import com.tcc.lagoadecoroata.turismo.visitante.entity.Visitante;

public record VisitanteResponse(Long id, String nome, String email) {
    public VisitanteResponse(Visitante visitante){
        this(visitante.getId(), visitante.getNome(), visitante.getEmail());
    }
}
