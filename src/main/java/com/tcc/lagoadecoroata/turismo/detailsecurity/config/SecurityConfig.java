package com.tcc.lagoadecoroata.turismo.detailsecurity.config;

import com.tcc.lagoadecoroata.turismo.detailsecurity.filter.SecurityFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private static final String ADMINISTRADOR = "ADMINISTRADOR";
    private static final String COLABORADOR = "COLABORADOR";
    private static final String TURISTA = "TURISTA";

    private final SecurityFilter securityFilter;
    private final RestSecurityErrorHandle errorHandler;

    public SecurityConfig(SecurityFilter securityFilter, RestSecurityErrorHandle errorHandler) {
        this.securityFilter = securityFilter;
        this.errorHandler = errorHandler;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())
                .cors(Customizer.withDefaults())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(errorHandler)
                        .accessDeniedHandler(errorHandler))
                .authorizeHttpRequests(auth -> auth

                        // Documentação e página de erro
                        .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**").permitAll()
                        .requestMatchers("/error").permitAll()

                        // Login e cadastro público de turistas
                        .requestMatchers(HttpMethod.POST, "/auth/login").permitAll()
                        .requestMatchers(HttpMethod.GET, "/auth/me").authenticated()
                        .requestMatchers(HttpMethod.POST, "/visitantes").permitAll()
                        .requestMatchers(HttpMethod.GET, "/agendamento/meus").hasRole(TURISTA)

                        // Consultas públicas
                        .requestMatchers(HttpMethod.GET, "/consultar/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/controle/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/estatisticas/**").permitAll()
                        .requestMatchers(HttpMethod.GET, "/agendamento/capacidade").permitAll()

                        // Funcionários: só o administrador cadastra, altera e remove
                        .requestMatchers(HttpMethod.POST, "/funcionarios").hasRole(ADMINISTRADOR)
                        .requestMatchers(HttpMethod.PUT, "/funcionarios/**").hasRole(ADMINISTRADOR)
                        .requestMatchers(HttpMethod.DELETE, "/funcionarios/**").hasRole(ADMINISTRADOR)
                        .requestMatchers("/funcionarios/**").hasAnyRole(ADMINISTRADOR, COLABORADOR)

                        // Operações administrativas da lagoa
                        .requestMatchers("/admin/**").hasAnyRole(ADMINISTRADOR, COLABORADOR)

                        // Turista: dados e reservas do próprio usuário
                        .requestMatchers(HttpMethod.POST, "/agendamento").hasRole(TURISTA)

                        // Listagens completas (dados pessoais): só a equipe
                        .requestMatchers(HttpMethod.GET, "/visitantes").hasAnyRole(ADMINISTRADOR, COLABORADOR)
                        .requestMatchers(HttpMethod.GET, "/agendamento").hasAnyRole(ADMINISTRADOR, COLABORADOR)
                        .requestMatchers(HttpMethod.GET, "/agendamento/data/**").hasAnyRole(ADMINISTRADOR, COLABORADOR)

                        // /visitantes/{id} e /agendamento/{id}/cancelar: login + @PreAuthorize nos controllers
                        .anyRequest().authenticated()
                )
                .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }
}