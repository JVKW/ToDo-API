import express from 'express';
import * as controller from '../controllers/tarefa.controller.js'

const router = express.Router()

router.get('/', controller.getTarefas)
router.post('/', controller.postTarefas)
// router.put('/:id', controller)


export default router