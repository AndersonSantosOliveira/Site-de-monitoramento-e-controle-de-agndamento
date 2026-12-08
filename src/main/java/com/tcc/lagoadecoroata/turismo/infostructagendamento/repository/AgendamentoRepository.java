package com.tcc.lagoadecoroata.turismo.infostructagendamento.repository;

import com.tcc.lagoadecoroata.turismo.infostructagendamento.entity.Agendamento;
import com.tcc.lagoadecoroata.turismo.infostructagendamento.entity.StatusAgendamento;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;

import java.util.List;
import java.util.Optional;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Long> {

    @Query("""
            SELECT a
            FROM Agendamento a
            JOIN FETCH a.visitante
            WHERE a.id = :id
            """)
    Optional<Agendamento> findByIdComVisitante(@Param("id") Long id);

    boolean existsByVisitanteIdAndData(Long visitanteId, LocalDate data);

    boolean existsByCodigoReserva(String codigoReserva);

    boolean existsByVisitanteId(Long visitanteId);

    boolean existsByVisitanteIdAndDataAndStatusNot(
            Long visitanteId, LocalDate data, StatusAgendamento status);

    @Query("""
                SELECT COALESCE(SUM(a.quantidadePessoas), 0)
                FROM Agendamento a
                WHERE a.data = :data
                  AND a.status = 'CONFIRMADO'
            """)
    Integer obterTotalPessoasAgendadas(@Param("data") LocalDate data);

    @Query("""
            SELECT a
            FROM Agendamento a
            JOIN FETCH a.visitante
            WHERE a.data = :data
            """)
    List<Agendamento> findByData(LocalDate data);

    @Query(
            value = """
                SELECT a
                FROM Agendamento a
                JOIN FETCH a.visitante v
                WHERE v.id = :visitanteId
                """,
            countQuery = """
                SELECT COUNT(a)
                FROM Agendamento a
                WHERE a.visitante.id = :visitanteId
                """
    )
    Page<Agendamento> findAllPorVisitanteId(
            @Param("visitanteId") Long visitanteId, Pageable pageable);


    @Query("SELECT COALESCE(SUM(a.quantidadePessoas), 0) FROM Agendamento a " +
            "WHERE a.data = :data AND a.status <> 'CANCELADO'")
    Integer somarPessoasNaData(@Param("data") LocalDate data);


    @Query(
            value = """
                    SELECT a
                    FROM Agendamento a
                    JOIN FETCH a.visitante
                    """,
            countQuery = """
                    SELECT COUNT(a)
                    FROM Agendamento a
                    """
    )
    Page<Agendamento> findAllComVisitante(Pageable pageable);

    @Query("""
                SELECT a
                FROM Agendamento a
                JOIN FETCH a.visitante
                WHERE a.codigoReserva = :codigo
            """)
    Optional<Agendamento> findByCodigoReserva(@Param("codigo") String codigo);


}
