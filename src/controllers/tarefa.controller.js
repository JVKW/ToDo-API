import * as Tarefa from '../models/tarefa.model.js'

export async function getTarefas(req, res) {
    const tarefas = await Tarefa.listarTarefas()
    console.log(tarefas)
    res.json(tarefas)
}

export async function postTarefas(req, res) {
    const title = req.body.title
    await Tarefa.criarTarefa(title)
    res.json({ message: "Tarefa Criada com sucesso!" })
}

// export async function putTarefa(req, res) {
//     const
// }