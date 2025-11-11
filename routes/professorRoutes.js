const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

router.get('/', professorController.getAllProfessores);

router.get('/departamento/:departamento', professorController.getProfessoresByDepartamento);

router.get('/:id', professorController.getProfessorById);

router.get('/:id/turmas', professorController.getTurmasByProfessorId);

router.post('/:id/turmas', professorController.addTurmaToProfessor);

router.put('/:id', professorController.updateProfessor);

router.delete('/:id', professorController.deleteProfessor);


module.exports = router;