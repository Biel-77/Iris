let etapa = 0;

let comprimento = 0;

let score = 0;

function continuarPergunta(){

    const valor =
    document.getElementById("valor").value;

    if(valor === ""){

        alert("Digite um valor.");

        return;
    }

    if(etapa === 0){

        comprimento = parseFloat(valor);

        document.getElementById("pergunta").innerHTML =
        "Digite a largura da pétala";

        document.getElementById("valor").value = "";

        document.getElementById("valor").placeholder =
        "Ex: 0.2";

        etapa = 1;

    }else{

        const largura = parseFloat(valor);

        let especie = "";

        // REGRAS DA ÁRVORE

        if(comprimento <= 2.45){

            especie = "🌸 Iris Setosa";

        }

        else if(largura <= 1.75){

            especie = "🌺 Iris Versicolor";

        }

        else{

            especie = "🌼 Iris Virginica";
        }

        document.getElementById("resultado").style.display =
        "block";

        document.getElementById("especie").innerHTML =
        especie;

        score += 10;

        document.getElementById("pontuacao").innerHTML =
        "Pontos: " + score;

        document.getElementById("pergunta").innerHTML =
        "Digite o comprimento da pétala";

        document.getElementById("valor").value = "";

        document.getElementById("valor").placeholder =
        "Ex: 1.4";

        etapa = 0;
    }
}
