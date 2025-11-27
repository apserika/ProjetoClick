
document.addEventListener('DOMContentLoaded', async () => {
  const statusTitle = document.getElementById('status-title');
  const statusMessage = document.getElementById('status-message');
  const loadingSpinner = document.getElementById('loading-spinner');
  const errorMessage = document.getElementById('error-message');
  const actionsSection = document.getElementById('actions-section');

  const showError = (message) => {
    statusTitle.textContent = '❌ Erro na Verificação';
    statusMessage.textContent = 'Não foi possível validar seu e-mail.';
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    loadingSpinner.style.display = 'none';
    actionsSection.style.display = 'block';
  };

  // 1. Pega o token da URL (ex: .../verify-email.html?token=ABC123XYZ)
  const params = new URLSearchParams(window.location.search);
  const verificationToken = params.get('token');

  if (!verificationToken) {
    showError('Token de verificação não encontrado. O link pode ser inválido.');
    return;
  }

  try {
    // 2. Envia o token para a API (POST /auth/verify-email)
    const response = await fetch('http://localhost:8080/auth/verify-email?token=' + verificationToken, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // O token está na URL, o corpo pode ser vazio
    });

    if (!response.ok) {
      throw new Error('Token inválido ou expirado. Tente se registrar novamente.');
    }

    // 3. Pega o NOVO token (setPasswordToken) retornado pela API
    const data = await response.json();
    const setPasswordToken = data.setPasswordToken;
    const username = data.username;

    if (!setPasswordToken) {
      throw new Error('Falha ao obter o token para definir a senha.');
    }

    // 4. Redireciona IMEDIATAMENTE para a tela de definir senha
    statusTitle.textContent = '✅ E-mail Verificado!';
    statusMessage.textContent = 'Redirecionando para a criação de senha...';
    loadingSpinner.style.display = 'none';

   window.location.href = encodeURI(
  `../3_2_DEFINIR_SENHA/set-password.html?token=${setPasswordToken}&username=${username}`
);



  } catch (error) {
    showError(error.message);
  }
});