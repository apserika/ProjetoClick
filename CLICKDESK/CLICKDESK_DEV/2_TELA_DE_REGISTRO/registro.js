

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  const errorBox = document.getElementById("register-error");
  const mensagemEnvio = document.getElementById("mensagem-envio");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorBox.style.display = "none";
    errorBox.textContent = "";
    mensagemEnvio.classList.add("hidden"); // sempre esconde antes de começar

    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const terms = document.getElementById("terms").checked;

    if (!terms) {
      errorBox.textContent = "Você precisa aceitar os Termos de Uso.";
      errorBox.style.display = "block";
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Erro ao registrar usuário.");
      }

      // ✅ EXIBIR A MENSAGEM SOMENTE QUANDO O E-MAIL FOR ENVIADO
      mensagemEnvio.classList.remove("hidden");

      // Aguarda 3 segundos antes de redirecionar
      setTimeout(() => {
        window.location.href = "../1_TELA_DE_LOGIN/login.html";
      }, 5000);

    } catch (error) {
      errorBox.textContent = error.message;
      errorBox.style.display = "block";
    }
  });
});
