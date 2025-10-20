import express from 'express'
import tarefaRoutes from './routes/tarefa.routes.js'
import { criarTabela } from './models/tarefa.model.js'

const app = express()

app.use(express.json())
app.use('/tarefas', tarefaRoutes)

criarTabela()

export default app