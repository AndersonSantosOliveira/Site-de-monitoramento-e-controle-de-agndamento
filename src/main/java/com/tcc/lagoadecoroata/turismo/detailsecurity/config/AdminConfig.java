package com.tcc.lagoadecoroata.turismo.detailsecurity.config;

import com.tcc.lagoadecoroata.turismo.detailsecurity.model.Usuario;
import com.tcc.lagoadecoroata.turismo.detailsecurity.repository.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminConfig {

    private static final Logger log = LoggerFactory.getLogger(AdminConfig.class);

    @Bean
    CommandLineRunner criarAdministradorSeNaoExistir(
            UsuarioRepository repository,
            PasswordEncoder encoder,
            @Value("${api.security.admin.email:}") String email,
            @Value("${api.security.admin.senha:}") String senha) {

        return args -> {
            if (email.isBlank() || senha.isBlank()) {
                log.warn("ADMIN_EMAIL/ADMIN_SENHA não definidos: nenhum administrador será criado.");
                return;
            }
            if (repository.existsByLogin(email)) {
                return;
            }

            Usuario admin = new Usuario();
            admin.setLogin(email);
            admin.setSenha(encoder.encode(senha));
            admin.setRole("ROLE_ADMINISTRADOR");
            repository.save(admin);

            log.info("Administrador inicial criado: {}", email);
        };
    }
}