// =======================================================
// LOGIN CLICKDESK – Integração com API Java (Spring Boot)
// =======================================================

const apiBase = window.API_BASE_URL;

document.addEventListener("DOMContentLoaded", () => {
  // =======================================================
  // ELEMENTOS DA TELA
  // =======================================================
  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const loginBtn = document.getElementById("login-btn");
  const errorDiv = document.getElementById("login-error");

  const forgotLink = document.querySelector(".forgot-link");
  const registerLink = document.querySelector(".btn-outline");

  const FORGOT_URL = "../3_ESQUECI_SENHA/esqueci-senha.html";
  const REGISTER_URL = "../2_TELA_DE_REGISTRO/registro.html";

  // =======================================================
  // ÍCONES
  // =======================================================
  const ICON_EYE =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 12c2.5-4 6.5-7 10-7s7.5 3 10 7c-2.5 4-6.5 7-10 7S4.5 16 2 12z"/>' +
    '<circle cx="12" cy="12" r="3"/>' +
    '</svg>';

  const ICON_EYE_OFF =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M2 12c2.5-4 6.5-7 10-7 2.1 0 4 .6 5.7 1.6"/>' +
    '<path d="M22 12c-2.5 4-6.5 7-10 7-2.1 0-4-.6-5.7-1.6"/>' +
    '<path d="M9.5 9.5a3 3 0 1 0 4.95 4.95"/>' +
    '<line x1="3" y1="3" x2="21" y2="21"/>' +
    '</svg>';

  // =======================================================
  // UI HELPERS
  // =======================================================
  function setIcon(shown) {
    togglePasswordBtn.innerHTML = shown ? ICON_EYE_OFF : ICON_EYE;
  }

  function validarCampos() {
    const usuario = usernameInput.value.trim();
    const senha = passwordInput.value.trim();
    loginBtn.disabled = !(usuario && senha);
  }

  function limparErro() {
    errorDiv.textContent = "";
    errorDiv.style.display = "none";
  }

  function mostrarErro(msg, campos = []) {
    errorDiv.textContent = msg;
    errorDiv.className = "auth-alert error";
    errorDiv.style.display = "block";

    campos.forEach((el) => {
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", "login-error");
    });
  }

  // =======================================================
  // CHAMADA REAL PARA API – LOGIN
  // =======================================================
  async function fazerLogin(username, password) {
    try {
      const { response, data } = await apiPost("/auth/login", {
        username,
        password,
      });

      if (!response.ok) {
        mostrarErro(data?.error || "Usuário ou senha inválidos.");
        return;
      }

      // =======================================================
      // SALVAR DADOS DO USUÁRIO (ESSENCIAL!)
      // =======================================================
      localStorage.setItem("jwt_token", data.token);
      localStorage.setItem("user_id", data.id);
      localStorage.setItem("user_email", data.email);
      localStorage.setItem("user_username", data.username);


      // =======================================================
      // FEEDBACK E REDIRECT
      // =======================================================
      errorDiv.className = "auth-alert success";
      mostrarErro("Login realizado com sucesso!");

      setTimeout(() => {
        window.location.href = "../6_DASHBOARD/dashboard.html";
      }, 600);

    } catch (error) {
      console.error("Erro ao conectar com API:", error);
      mostrarErro("Falha ao conectar ao servidor. Verifique se o backend está rodando.");
    }
  }

  // =======================================================
  // EVENTOS
  // =======================================================
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    limparErro();

    const usuario = usernameInput.value.trim();
    const senha = passwordInput.value.trim();

    if (!usuario || !senha) {
      mostrarErro("Preencha todos os campos.", [usernameInput, passwordInput]);
      return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = "Entrando...";

    await fazerLogin(usuario, senha);

    loginBtn.disabled = false;
    loginBtn.textContent = "ENTRAR";
  });

  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    setIcon(isPassword);
  });

  if (forgotLink) {
    forgotLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = FORGOT_URL;
    });
  }

  if (registerLink) {
    registerLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = REGISTER_URL;
    });
  }

  // =======================================================
  // ESTADO INICIAL
  // =======================================================
  setIcon(false);
  validarCampos();

  usernameInput.addEventListener("input", () => {
    validarCampos();
    limparErro();
  });

  passwordInput.addEventListener("input", () => {
    validarCampos();
    limparErro();
  });
});
