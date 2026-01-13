import geraSenha from "./geradores";

const senhaGerada = document.querySelector(".senha-gerada");
const qtdChars = document.querySelector(".qtd-chars");
const chkUpper = document.querySelector(".chk-upperCase");
const chkLower = document.querySelector(".chk-lowerCase");
const chkNums = document.querySelector(".chk-num");
const chkSimbols = document.querySelector(".chk-simbol");
const btnSenha = document.querySelector(".gerar-senha");

export default () => {
  btnSenha.addEventListener("click", () => {
    senhaGerada.innerHTML = gera();
  });
};
function gera() {
  if (qtdChars.value > 20) {
    qtdChars.value = 5;
    return (senhaGerada.innerHTML = "Maximo de 20 caracteres");
  }

  const senha = geraSenha(
    qtdChars.value,
    chkUpper.checked,
    chkLower.checked,
    chkNums.checked,
    chkSimbols.checked
  );
  return senha || "Nada selecionado";
}
