let professores = require('../data/professores');

// Listar todos os professores
const listarProfessores = (req, res) => {
  res.json(professores);
};

// Buscar professor por ID
const buscarProfessorPorId = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ message: "Id não existente" });
  }
  
  res.json(professor);
};

// Listar todas as turmas de um professor
const listarTurmasProfessor = (req, res) => {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ message: "Id não existente" });
  }
  
  res.json(professor.turmas);
};

// Atualizar dados de um professor
const atualizarProfessor = (req, res) => {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;
  
  const professorIndex = professores.findIndex(p => p.id === id);
  
  if (professorIndex === -1) {
    return res.status(404).json({ message: "Id não existente" });
  }
  
  // Atualiza apenas os campos enviados
  if (nome) professores[professorIndex].nome = nome;
  if (idade) professores[professorIndex].idade = idade;
  if (departamento) professores[professorIndex].departamento = departamento;
  
  res.json(professores[professorIndex]);
};

// Adicionar uma turma para um professor
const adicionarTurma = (req, res) => {
  const { id } = req.params;
  const { codigo, disciplina, alunos } = req.body;
  
  const professor = professores.find(p => p.id === id);
  
  if (!professor) {
    return res.status(404).json({ message: "Id não existente" });
  }
  
  const novaTurma = {
    codigo,
    disciplina,
    alunos: alunos || []
  };
  
  professor.turmas.push(novaTurma);
  
  res.status(201).json({ message: "Turma adicionada com sucesso", turma: novaTurma });
};

// Listar professores por departamento
const listarPorDepartamento = (req, res) => {
  const { departamento } = req.params;
  
  const professoresFiltrados = professores.filter(
    p => p.departamento.toLowerCase() === departamento.toLowerCase()
  );
  
  res.json(professoresFiltrados);
};

// Remover um professor
const removerProfessor = (req, res) => {
  const { id } = req.params;
  
  const professorIndex = professores.findIndex(p => p.id === id);
  
  if (professorIndex === -1) {
    return res.status(404).json({ message: "Id não existente" });
  }
  
  const professorRemovido = professores.splice(professorIndex, 1);
  
  res.json({ message: "Professor removido com sucesso", professor: professorRemovido[0] });
};

module.exports = {
  listarProfessores,
  buscarProfessorPorId,
  listarTurmasProfessor,
  atualizarProfessor,
  adicionarTurma,
  listarPorDepartamento,
  removerProfessor
};