package com.tcc.lagoadecoroata.turismo.controlelagoa.service.controleimpl;

public interface ControleLagoaServiceImpl {
    void registrarCheckIn(Integer quantidadePessoas);

    void registrarCheckOut(Integer quantidadePessoas);

    Integer consultarOcupacaoAtual();

    Integer consultarVagasRestantes();

    Double consultarPercentualOcupacao();


}
