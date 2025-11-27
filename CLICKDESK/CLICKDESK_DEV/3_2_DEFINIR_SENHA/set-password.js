// ================================
//  PARTE DE INTEGRAÇÃO COM BACKEND
// ================================

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("set-password-form");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm-password");

  // 1️⃣ PEGAR O TOKEN DA URL
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  if (!token) {
    alert("Token de redefinição ausente. Abra o link enviado por e-mail.");
    return;
  }

  // 2️⃣ ENVIAR FORMULÁRIO PARA O BACKEND
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (password.value !== confirmPassword.value) {
      alert("As senhas não coincidem!");
      return;
    }

    const payload = {
      token: token,
      newPassword: password.value
    };

    try {
      const response = await fetch("http://localhost:8080/auth/set-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        alert("Erro: " + errorText);
        return;
      }

      alert("Senha definida com sucesso! Faça login para continuar.");
      window.location.href = "../1_TELA_DE_LOGIN/login.html";

    } catch (error) {
      console.error(error);
      alert("Erro ao conectar ao servidor.");
    }
  });

});
