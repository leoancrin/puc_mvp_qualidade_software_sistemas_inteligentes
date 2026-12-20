const API_URL = "http://127.0.0.1:5000/modelo";

const CAMPOS_NUMERICOS = ["Age", "Height", "Weight", "FCVC", "NCP", "CH2O", "FAF", "TUE"];
const CAMPOS_CATEGORICOS = [
  "Gender",
  "family_history_with_overweight",
  "FAVC",
  "CAEC",
  "SMOKE",
  "SCC",
  "CALC",
  "MTRANS",
];

const TRADUCAO_PREDICAO = {
  Insufficient_Weight: "Abaixo do peso",
  Normal_Weight: "Peso normal",
  Overweight_Level_I: "Sobrepeso Nível I",
  Overweight_Level_II: "Sobrepeso Nível II",
  Obesity_Type_I: "Obesidade Tipo I",
  Obesity_Type_II: "Obesidade Tipo II",
  Obesity_Type_III: "Obesidade Tipo III",
};

const form = document.getElementById("form-obesidade");
const btnSubmit = document.getElementById("btn-submit");
const resultadoDiv = document.getElementById("resultado");

const modalOverlay = document.getElementById("modal-predicao");
const modalValorPredicao = document.getElementById("modal-valor-predicao");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnOkModal = document.getElementById("btn-ok-modal");

function traduzirPredicao(valor) {
  if (valor === null || valor === undefined) return "";
  const texto = String(valor).trim();
  const chaveNormalizada = texto.replace(/\s+/g, "_");
  return TRADUCAO_PREDICAO[chaveNormalizada] || TRADUCAO_PREDICAO[texto] || texto;
}

function montarPayload() {
  const payload = {};

  for (const campo of CAMPOS_NUMERICOS) {
    const elemento = document.getElementById(campo);
    if (!elemento) {
      throw new Error(`Elemento não encontrado para o campo ${campo}`);
    }

    const valorBruto = elemento.value.trim();
    const valorNumerico = Number(valorBruto);

    if (valorBruto === "" || Number.isNaN(valorNumerico)) {
      throw new Error(`Valor numérico inválido para o campo ${campo}`);
    }

    payload[campo] = valorNumerico;
  }

  for (const campo of CAMPOS_CATEGORICOS) {
    const elemento = document.getElementById(campo);
    if (!elemento) {
      throw new Error(`Elemento não encontrado para o campo ${campo}`);
    }

    payload[campo] = String(elemento.value);
  }

  return payload;
}

function mostrarMensagem(tipo, html) {
  resultadoDiv.className = tipo ? `visivel ${tipo}` : "visivel";
  resultadoDiv.innerHTML = html;
}

function abrirModalPredicao(predicaoTraduzida) {
  modalValorPredicao.textContent = predicaoTraduzida;
  modalOverlay.hidden = false;
  btnOkModal.focus();
}

function fecharModalPredicao() {
  modalOverlay.hidden = true;
  btnSubmit.focus();
}

btnFecharModal.addEventListener("click", fecharModalPredicao);
btnOkModal.addEventListener("click", fecharModalPredicao);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    fecharModalPredicao();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalOverlay.hidden) {
    fecharModalPredicao();
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  btnSubmit.disabled = true;
  mostrarMensagem("", "Enviando dados para o modelo...");

  try {
    const payload = montarPayload();

    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const dadosResposta = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dadosResposta.erro || `Erro HTTP ${resposta.status}`);
    }

    const predicaoTraduzida = traduzirPredicao(dadosResposta.predicao);

    mostrarMensagem("sucesso", `<strong>Predição:</strong> ${predicaoTraduzida}`);
    abrirModalPredicao(predicaoTraduzida);
  } catch (erro) {
    mostrarMensagem("erro", `<strong>Falha na requisição:</strong> ${erro.message}`);
  } finally {
    btnSubmit.disabled = false;
  }
});
