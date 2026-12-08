package com.tcc.lagoadecoroata.turismo.funcionario.repository;


import com.tcc.lagoadecoroata.turismo.funcionario.entity.Funcionario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FuncionarioRepository extends JpaRepository<Funcionario, Long> {
    boolean existsByEmail(String email);

    Optional<Funcionario> findByUsuarioLogin(String login);
}
