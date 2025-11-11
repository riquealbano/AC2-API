let professores = require('../data/professores');

const getAllProfessores = (req, res) => {
  res.json(professores);
};

const getProfessorById = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);

  if (!professor) {
    return res.status(404).send('Professor não encontrado.');
  }
  res.json(professor);
};

const getTurmasByProfessorId = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);

  if (!professor) {
    return res.status(404).send('Professor não encontrado.');
  }
  res.json(professor.turmas);
};

const updateProfessor = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;

  const index = professores.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).send('Id não existente');
  }

  const professor = professores[index];


  professor.nome = nome !== undefined ? nome : professor.nome;
  professor.idade = idade !== undefined ? idade : professor.idade;
  professor.departamento = departamento !== undefined ? departamento : professor.departamento;

  professores[index] = professor;

  res.json(professor);
};

const addTurmaToProfessor = (req, res) => {
  const { id } = req.params;
  const novaTurma = req.body; 

  const index = professores.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).send('Professor não encontrado.');
  }

  professores[index].turmas.push(novaTurma);

  res.status(201).json(professores[index]);
};

const getProfessoresByDepartamento = (req, res) => {
  const { departamento } = req.params;
  const profs = professores.filter(p => p.departamento.toLowerCase() === departamento.toLowerCase());
  
  res.json(profs);
};

const deleteProfessor = (req, res) => {
  const { id } = req.params;
  const index = professores.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).send('Id não existente');
  }

  professores.splice(index, 1);

  res.status(200).send('Professor removido com sucesso.');
};

module.exports = {
  getAllProfessores,
  getProfessorById,
  getTurmasByProfessorId,
  updateProfessor,
  addTurmaToProfessor,
  getProfessoresByDepartamento,
  deleteProfessor
};