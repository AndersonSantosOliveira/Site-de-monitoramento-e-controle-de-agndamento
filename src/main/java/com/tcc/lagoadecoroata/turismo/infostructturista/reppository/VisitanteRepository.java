package com.tcc.lagoadecoroata.turismo.infostructturista.reppository;

import com.tcc.lagoadecoroata.turismo.infostructturista.entity.Visitante;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VisitanteRepository extends JpaRepository<Visitante, Long> {
    boolean existsByEmail(String email);

    boolean existsByTelefone(String telefone);

    Optional<Visitante> findByUsuarioLogin(String login);
}
