package com.tcc.lagoadecoroata.turismo.infra;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class BloqueioPorData {

    /** Criação de agendamentos de uma data. */
    public static final int AGENDAMENTO = 1;

    /** Check-in, check-out e registro local (ocupação do dia). */
    public static final int OCUPACAO = 2;

    @PersistenceContext
    private EntityManager entityManager;

    @Transactional(Transactional.TxType.MANDATORY)
    public void bloquear(int area, LocalDate data) {
        entityManager
                .createNativeQuery("SELECT 1 FROM (SELECT pg_advisory_xact_lock(:area, :dia)) AS t")
                .setParameter("area", area)
                .setParameter("dia", (int) data.toEpochDay())
                .getSingleResult();
    }
}
