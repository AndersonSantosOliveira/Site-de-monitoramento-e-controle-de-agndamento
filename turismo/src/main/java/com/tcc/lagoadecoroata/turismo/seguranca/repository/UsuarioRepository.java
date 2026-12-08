package com.tcc.lagoadecoroata.turismo.seguranca.repository;

import com.tcc.lagoadecoroata.turismo.seguranca.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Usuario findByLogin(String login);
    boolean existsByLogin(String login);

}

