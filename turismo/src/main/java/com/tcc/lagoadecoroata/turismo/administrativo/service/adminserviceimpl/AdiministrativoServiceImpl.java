package com.tcc.lagoadecoroata.turismo.administrativo.service.adminserviceimpl;

import com.tcc.lagoadecoroata.turismo.administrativo.dtos.RegistroLocalRequestDto;
import com.tcc.lagoadecoroata.turismo.administrativo.entity.RegistroLocal;
import com.tcc.lagoadecoroata.turismo.agendamento.dtos.AgendamentoResponseDto;

public interface AdiministrativoServiceImpl {
    void realizarCheckIn(String codigoReserva);

    void realizarCheckOut(String codigoReserva);

    RegistroLocal registrarEntradaLocal(RegistroLocalRequestDto dto);

    void realizarSaidaLocal(String codigo);

    AgendamentoResponseDto buscarPorCodigoReserva(String codigoReserva);

}
