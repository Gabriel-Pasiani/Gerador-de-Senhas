const rand = (min, max) => Math.floor(Math.random() * (max - min) + min)

const geraMaiuscula = () => String.fromCharCode(rand(65, 91))
const geraMinuscula = () => String.fromCharCode(rand(97, 123))
const geraNumero = () => String.fromCharCode(rand(48, 58))
const simbol = ".,;:<>_~^{}[]-=+!@#$%&*"
const geraSimbolo = () => simbol[rand(0, simbol.length)]

export default function geraSenha (qtd, upper, lower, nums, simbols) {
const senhaArray = [];
qtd = Number(qtd)

for(let i = 0; i < qtd; i++) {
    upper && senhaArray.push(geraMaiuscula())
    lower && senhaArray.push(geraMinuscula())
    nums && senhaArray.push(geraNumero())
    simbols && senhaArray.push(geraSimbolo())
}

return senhaArray.join('').slice(0, qtd)
}