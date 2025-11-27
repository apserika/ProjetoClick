// ============================================
// CONFIGURAÇÃO GLOBAL DA API
// ============================================

window.API_BASE_URL = "http://localhost:8080";


// ============================================
// FUNÇÃO PARA PARSE SEGURO DE RESPONSE
// ============================================
async function parseResponse(response) {
    let raw = await response.text();

    // Tenta converter para JSON
    try {
        const json = raw ? JSON.parse(raw) : null;
        return { raw, data: json };
    } catch (e) {
        // Se não for JSON, retorna texto puro
        return { raw, data: raw };
    }
}

// ============================================
// GET GLOBAL
// ============================================
window.apiGet = async function(endpoint) {
    const response = await fetch(`${window.API_BASE_URL}${endpoint}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": localStorage.getItem("jwt_token")
                ? `Bearer ${localStorage.getItem("jwt_token")}`
                : ""
        }
    });

    const { raw, data } = await parseResponse(response);
    return { response, raw, data };
};

// ============================================
// POST GLOBAL
// ============================================
window.apiPost = async function(endpoint, body) {
    const response = await fetch(`${window.API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": localStorage.getItem("jwt_token")
                ? `Bearer ${localStorage.getItem("jwt_token")}`
                : ""
        },
        body: JSON.stringify(body)
    });

    const { raw, data } = await parseResponse(response);
    return { response, raw, data };
};
