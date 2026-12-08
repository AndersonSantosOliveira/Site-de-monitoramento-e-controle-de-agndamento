-- Adiciona as referências para as entidades de domínio.
ALTER TABLE usuarios
    ADD COLUMN visitante_id BIGINT,
    ADD COLUMN funcionario_id BIGINT;

-- Um visitante só pode estar associado a uma conta.
ALTER TABLE usuarios
    ADD CONSTRAINT uk_usuarios_visitante
    UNIQUE (visitante_id);

-- Um funcionário só pode estar associado a uma conta.
ALTER TABLE usuarios
    ADD CONSTRAINT uk_usuarios_funcionario
    UNIQUE (funcionario_id);

-- Relacionamento com visitante.
ALTER TABLE usuarios
    ADD CONSTRAINT fk_usuarios_visitante
    FOREIGN KEY (visitante_id)
    REFERENCES tbl_visitante(id)
    ON DELETE RESTRICT;

-- Relacionamento com funcionário.
ALTER TABLE usuarios
    ADD CONSTRAINT fk_usuarios_funcionario
    FOREIGN KEY (funcionario_id)
    REFERENCES tbl_funcionario(id)
    ON DELETE RESTRICT;

-- Uma conta não pode representar visitante e funcionário ao mesmo tempo.
ALTER TABLE usuarios
    ADD CONSTRAINT chk_usuario_apenas_um_vinculo
    CHECK (
        visitante_id IS NULL
        OR funcionario_id IS NULL
    );