ALTER TABLE usuarios
    DROP CONSTRAINT IF EXISTS fk_usuarios_visitante,
    DROP CONSTRAINT IF EXISTS fk_usuarios_funcionario,
    DROP CONSTRAINT IF EXISTS uk_usuarios_visitante,
    DROP CONSTRAINT IF EXISTS uk_usuarios_funcionario,
    DROP CONSTRAINT IF EXISTS chk_usuario_apenas_um_vinculo;

ALTER TABLE usuarios
    DROP COLUMN IF EXISTS visitante_id,
    DROP COLUMN IF EXISTS funcionario_id;