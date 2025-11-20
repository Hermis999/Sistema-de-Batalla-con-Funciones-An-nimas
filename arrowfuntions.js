let vidaPikachu = 100;
let vidaOnix = 140;

const registro = [];

// Barra de vida con arrow function
const barraVida = (vida, max) => {
    const total = 10;
    const porcentaje = vida / max;
    const relleno = Math.round(total * porcentaje);
    return "❤️".repeat(relleno) + "🖤".repeat(total - relleno);
};

// Ataques con arrow functions
const ataques = [
    () => vidaOnix -= 20,
    () => vidaPikachu -= 35,
    () => vidaOnix -= 10,
    () => vidaPikachu -= 35,
    () => vidaOnix -= 10,
    () => vidaPikachu -= 30,
];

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
    }, (i + 1) * 2000);
}
