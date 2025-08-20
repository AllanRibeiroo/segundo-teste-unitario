const funcoes = require ('./funcoes')

test('verificar a nota do aluno', function() {
    const alunoAprovado = funcoes.alunoAprovado(8);

    expect(alunoAprovado).toBe(true);
    expect(alunoAprovado).toBeTruthy();
})

test('verificar a nota do aluno', function() {
    const alunoReprovado = funcoes.alunoAprovado(5);

    expect(alunoReprovado).toBe(false);
    expect(alunoReprovado).toBeFalsy();
})

test('Verificar se a lista de professores contém o nome Joana', function(){
    const listaProfessores = funcoes.listaProfessores()
    
    expect(listaProfessores).toContain('Joana');
})

test('Validar o email', function(){

    const emailCorreto = funcoes.validarEmail('teste@email.com');
    const emailIncorreto = funcoes.validarEmail('teste.com');

    expect(emailCorreto).toBe(true);
    expect(emailIncorreto).toBe(false);
})


test('Verificar o usuario', function(){
    const usuarioValido = funcoes.verificarUsuarioLogado('admin');
    const usuarioInvalido = funcoes.verificarUsuarioLogado('Kaique');

    expect(usuarioValido).toBe(true);
    expect(usuarioInvalido).toBe(false);
})

test('Calcular as faltas', function(){
    const calcularFaltas = funcoes.calcularFaltas(20, 5)

    expect(calcularFaltas).toBe('25.00')
})
