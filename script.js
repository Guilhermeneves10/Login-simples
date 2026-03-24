const usuarioCorreto = "admin"
const senhaCorreta = "1234"

const botao = document.getElementById("btnLogin")

botao.addEventListener("click", function () {
  const usuarioDigitado = document.getElementById("usuario").value
  const senhaDigitada = document.getElementById("senha").value
  const mensagem = document.getElementById("mensagem")

  if (usuarioDigitado === usuarioCorreto && senhaDigitada === senhaCorreta) {
    alert("Login realizado com sucesso")
    mensagem.innerText = "Login realizado com sucesso"
    mensagem.style.color = "green"
  } else {
    alert("Usuário ou senha inválidos")
    mensagem.innerText = "Usuário ou senha inválidos"
    mensagem.style.color = "red"
  }
})