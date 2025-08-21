const express = require("express");
const app = express();
app.use(express.json());
const porta = 3000;
function validacao({ cpf, cep, uf }, alunos) {

    if (!cpf || cpf.length != 11) {
        return {status : false , msg :"CPF inválido. Tente novamente!"};
    }
    if (!cep || cep.length != 8) {
        return {status : false , msg :"Cep inválido. Tente novamente!"};
    }
    if (!uf || uf.length != 2) {
        return {status : false , msg : "UF inválido. Tente novamente!"};
    }
    const CPFexistente = alunos.find(aluno => aluno.cpf === cpf);
    console.log(CPFexistente)
    if (CPFexistente) {
        return {status: false , msg: "CPF já cadastrado"};
    }
    return {status: true , msg: "CPF Ok"}
}

const alunos = [
    {
        id: 1,
        nome: "Maria Silva",
        cpf: "12345678901",
        cep: "01234567",
        uf: "SP",
        rua: "Av. Central",
        numero: 123,
        complemento: "Apto 12"
    }
]

app.get("/", (req, res) => {
    res.send("Sejam Bem-Vindos(as) ao cadastro de alunos ;)")
})

app.get("/alunos", (req, res) => {
    res.json(alunos)
})
app.get("/alunos/:id",(req,res) => {
    const id = parseInt(req.params.id);
    const aluno = alunos.find((aluno => aluno.id === id));
   res.json(aluno);
   if (aluno) {
        res.json(aluno)
    } else {
        res.status(404).json({erro:"aluno não encontrado"})
    }
})

app.post("/alunos", (req, res) => {
    const {nome, cpf, cep, uf, rua, numero, complemento} = req.body;

    if (!nome|!cpf|!cep|!uf|!rua|!numero){
        return res.status(400).json({
            erro: "Preencha todos os campos obrigatórios"
        })
    }

    const erro = validacao({ cpf, cep, uf }, alunos);
    if (!erro.status) {
        if (erro.msg === "CPF já cadastrado") {
            return res.status(409).json({ erro: erro.msg });
        }
        return res.status(400).json({ erro: erro.msg });
    }

    const id = alunos.length > 0 ? alunos[alunos.length - 1].id + 1 : 1;
    const novoAluno = { id, nome, cpf, cep, uf, rua, numero, complemento };
    console.log(novoAluno);

    alunos.push(novoAluno);

    res.status(201).json({
        message: "Aluno Cadastrado com Sucesso!",
        aluno: novoAluno
    });
});

app.put("/alunos/:id", (req, res) => {
    const id = parseInt(req.params.id);
     const aluno = alunos.find((aluno => aluno.id === id));
    const { nome, cpf, cep, uf, rua, numero, complemento, CPFexistente } = req.body;

    if (!nome || !cpf || !cep || !uf || !rua || !numero) {
        return res.status(400).json({
            erro: "Preencha todos os campos obrigatórios"
        });
    }

    const erro = validacao({ cpf, cep, uf }, alunos);
    if (!erro.status) {
        if (erro.msg === "CPF já cadastrado") {
            return res.status(409).json({ erro: erro.msg });
        }
        return res.status(400).json({ erro: erro.msg });
    }


    if (!aluno) {
        return res.status(404).json({ erro: "aluno não encontrado" });
    }

    aluno.nome = nome;
    aluno.cpf = cpf;
    aluno.cep = cep;
    aluno.uf = uf;
    aluno.rua = rua;
    aluno.numero = numero;
    aluno.complemento = complemento;

    res.status(200).json({
        message: "Aluno Atualizado com Sucesso!",
        aluno
    });
});

app.delete("/alunos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const indice = alunos.findIndex(a => a.id === id)

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Aluno não encontrado"
        })
    }
    console.log(indice)

    alunos.splice(indice, 1);

    res.status(200).json({
        mensagem: "Aluno deletado com sucesso!"
    })

})


app.listen(porta, () => console.log(`Servidor rodando http://localhost:${porta}/`));
    
