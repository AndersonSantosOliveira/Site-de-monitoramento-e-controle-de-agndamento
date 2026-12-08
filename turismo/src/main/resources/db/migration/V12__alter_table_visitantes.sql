TRUNCATE TABLE tbl_visitante CASCADE;

ALTER TABLE tbl_visitante
    ADD COLUMN usuario_id BIGINT NOT NULL UNIQUE,
    ADD CONSTRAINT fk_visitante_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id);