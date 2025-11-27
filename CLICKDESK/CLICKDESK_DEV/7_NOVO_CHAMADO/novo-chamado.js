document.addEventListener("DOMContentLoaded", () => {

  const apiBase = window.API_BASE_URL || ""; // checar se está definido
  const form = document.getElementById("ticketForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const categoria = document.getElementById("categoria").value.trim().toUpperCase();
    const localizacao = document.getElementById("localizacao").value.trim();
    const token = localStorage.getItem("jwt_token");
    const solicitanteId = Number(localStorage.getItem("user_id"));

    // checks rápidos
    if (!token) {
      alert("Usuário não autenticado (token ausente). Faça login.");
      return;
    }
    if (!solicitanteId || isNaN(solicitanteId)) {
      alert("Solicitante não encontrado. user_id ausente no localStorage.");
      return;
    }

    const payload = {
      titulo,
      description: descricao,
      category: categoria,
      solicitanteId
      // se quiser mandar localização: localizacao
    };

    console.log("Enviar payload:", payload);

    try {
      const resp = await fetch(`${apiBase}/api/chamados`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      console.log("STATUS:", resp.status);
      const text = await resp.text();
      console.log("RAW RESPONSE TEXT:", text);

      // tenta parsear JSON, mas aceita body vazio
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch (err) {
        console.warn("Response não é JSON:", err);
      }

      if (!resp.ok) {
        // tenta extrair mensagem útil do body JSON se existir
        const msg = data?.message || text || `HTTP ${resp.status}`;
        alert("Erro ao criar chamado: " + msg);
        return;
      }

      alert("Chamado criado com sucesso!");
      location.href = "../9_MEUS_CHAMADOS/meus-chamado.html";

    } catch (err) {
      console.error("FETCH ERROR:", err);
      alert("Falha ao enviar chamado: " + err.message);
    }
  });

});
