function CarteiraDeHabilitação () {
    let idade = 18;
    let temCarteira = true ;
    let podeDirigir = (idade >= 18 && temCarteira);
    return "pode dirigir?", podeDirigir;
}

CarteiraDeHabilitação()
export {CarteiraDeHabilitação}