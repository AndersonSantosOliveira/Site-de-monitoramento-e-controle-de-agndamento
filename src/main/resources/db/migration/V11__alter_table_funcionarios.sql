ALTER TABLE tbl_funcionario
    ADD COLUMN usuario_id BIGINT NOT NULL UNIQUE,
    ADD CONSTRAINT fk_funcionario_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id);