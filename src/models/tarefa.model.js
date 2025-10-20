import { connect } from '../config/db.js'

export async function criarTabela() {
    const db = await connect()
    await db.exec(`CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT,
        concluida INTEGER DEFAULT 0
    )`)
}

export async function listarTarefas() {
    const db = await connect()
    const tarefas = await db.all('SELECT * FROM tarefas')
    return tarefas
}

export async function criarTarefa(titulo, descricao, completed) {
    const db = await connect()
    return db.run('INSERT INTO TAREFAS (titulo) VALUES (?)', [titulo])
}

export async function atualizarStatus(id, concluida) {
    const db = await connect()
    return db.run('UPDATE tarefas SET concluida = ? WHERE id = ?', [concluida, id])
}

export async function deletarTarefa(id) {
    const db = await connect()
    return db.run('DELETE FROM tarefas WHERE id = ?', [id])
}