function maioridadeAluno(idade) {
    if(idade >= 18) {
        return true;
    } else{
        return false;
    }
}

function listaAlunos() {
    return [
        'Allan',
        'Isaque',
        'Wel',
        'Victor',
        'Alek',
        'Miguel'
    ]
}

function verificarSenhaAdmin(senha) {
    if(senha === 'admin'){
        return 'A senha está correta!'
    } else{
        return 'A senha está incorreta!'
    }
}

function validarNome(nome) {
    
    const regex = !/\d/.test(nome)

    return regex;
}

module.exports = {
    maioridadeAluno,
    listaAlunos,
    verificarSenhaAdmin,
    validarNome
}