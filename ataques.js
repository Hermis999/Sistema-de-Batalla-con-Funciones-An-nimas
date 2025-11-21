let vidaPikachu = 100;
let vidaOnix = 140;

const registro = [];

function barraVida(vida, max) {
    const total = 10;
    const porcentaje = vida / max;
    const relleno = Math.round(total * porcentaje);
    return "❤️".repeat(relleno) + "🖤".repeat(total - relleno);
}

const ataques = [
    function () { vidaOnix -= 20 },
    function () { vidaPikachu -= 35 },
    function () { vidaOnix -= 10 },
    function () { vidaPikachu -= 35 },
    function () { vidaOnix -= 10 },
    function () { vidaPikachu -= 30 },
];

// 👉 Mostrar vida inicial inmediatamente
console.log("\n".repeat(15));
console.log("Pikachu:", barraVida(vidaPikachu, 100), "      Onix:", barraVida(vidaOnix, 140));

for (let i = 0; i < ataques.length; i++) {

    setTimeout(() => {
        ataques[i]();

        console.log("\n".repeat(15));
        console.log("Pikachu:", barraVida(vidaPikachu, 100), "      Onix:", barraVida(vidaOnix, 140));

        registro.push({
            ataque: i + 1,
            vidaPikachuActual: vidaPikachu,
            vidaOnixActual: vidaOnix
        });

        if (i === ataques.length - 1) {
            console.log("Registro final:");
            console.log(registro);
        }
    }, (i + 1) * 2000);
}


/* 👉 Esto fue lo que nuestro grupo dijo sobre los tipos de funciones, cual nos parece mejor entre las 2:
        nos gustan las funciones tipo arrow ya que estas cuentan con una 
        sintaxis mas sencilla de entender y es mucho mas clara a la hora 
        de leer el código, además de que su estructura contiene menos caracteres 
        lo que la puede hacer mas rápida de hacer */