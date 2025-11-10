const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

// Listar todos os professores
router.get('/', professorController.listarProfessores);

// Listar professores por departamento (ANTES de /:id para evitar conflito)
router.get('/departamento/:departamento', professorController.listarPorDepartamento);

// Buscar professor por ID
router.get('/:id', professorController.buscarProfessorPorId);

// Listar turmas de um professor
router.get('/:id/turmas', professorController.listarTurmasProfessor);

// Atualizar professor
router.put('/:id', professorController.atualizarProfessor);

// Adicionar turma para um professor
router.post('/:id/turmas', professorController.adicionarTurma);

// Remover professor
router.delete('/:id', professorController.removerProfessor);

module.exports = router;