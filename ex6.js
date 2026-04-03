function ifElse (){
    let nota = 10;
    if (nota < 4) {
        return "aluno reprovado. ";
    } else if (nota < 6) {
        return "aluno em recuperação";
    } else {
        return " aluno aprovado! ";
    }
}

ifElse()
export {ifElse}