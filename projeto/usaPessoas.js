const Pessoa = require("./Pessoa");
const Aluno = require("./Aluno");
const Professor = require("./Professor");

// Teste 1
let p = new Pessoa();

p.setNome("João Silva");
p.setEmail("joao@email.com");

console.log("Pessoa");
console.log("Nome: " + p.getNome());
console.log("Email: " + p.getEmail());

console.log("----------------");

// Teste 2
let p2 = new Pessoa();

if (!p2.setNome("")) {
    console.log("Nome inválido");
}

if (!p2.setEmail("")) {
    console.log("Email inválido");
}

console.log("----------------");

// Teste 3
let a = new Aluno();

a.setNome("Maria");
a.setEmail("maria@email.com");
a.setMatricula("2025001");

console.log("Aluno");
console.log("Nome: " + a.getNome());
console.log("Email: " + a.getEmail());
console.log("Matrícula: " + a.getMatricula());

console.log("----------------");

// Teste 4
let a2 = new Aluno();

a2.setNome("Pedro");

if (!a2.setEmail("")) {
    console.log("Email inválido");
}

if (!a2.setMatricula("")) {
    console.log("Matrícula inválida");
}

console.log("----------------");

// Teste 5
let prof = new Professor();

prof.setNome("Carlos");
prof.setEmail("carlos@email.com");
prof.setDisciplina("Programação Web");

console.log("Professor");
console.log("Nome: " + prof.getNome());
console.log("Email: " + prof.getEmail());
console.log("Disciplina: " + prof.getDisciplina());

console.log("----------------");

// Teste 6
let prof2 = new Professor();

prof2.setNome("Ana");
prof2.setEmail("ana@email.com");

if (!prof2.setDisciplina("")) {
    console.log("Erro no cadastro da disciplina");
}