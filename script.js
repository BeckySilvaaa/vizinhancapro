const profissionais = [
  {
    id: 1,
    nome: "Carlos Mendes",
    funcao: "Eletricista residencial",
    foto: "img/carlos-mendes.png",
    alt: "Carlos Mendes trabalhando em um painel elétrico residencial",
    categoria: "manutencao",
    categoriaLabel: "Manutenção",
    bairro: "Vila Nova",
    descricao: "Instalações, troca de tomadas e reparos elétricos residenciais.",
    atendimento: "Vila Nova e arredores",
    pagamento: "Pix e dinheiro"
  },
  {
    id: 2,
    nome: "Juliana Santos",
    funcao: "Bolos e doces artesanais",
    foto: "img/juliana-santos.png",
    alt: "Juliana Santos confeitando um bolo artesanal na cozinha",
    categoria: "alimentacao",
    categoriaLabel: "Alimentação",
    bairro: "Jardim das Flores",
    descricao: "Bolos caseiros, sobremesas sob encomenda e kits para festas.",
    atendimento: "Jardim das Flores e região",
    pagamento: "Pix, cartão e dinheiro"
  },
  {
    id: 3,
    nome: "Rafael Lima",
    funcao: "Técnico de informática",
    foto: "img/rafael-lima.png",
    alt: "Rafael Lima realizando manutenção em um notebook",
    categoria: "tecnologia",
    categoriaLabel: "Tecnologia",
    bairro: "Centro",
    descricao: "Manutenção preventiva, limpeza, formatação e configuração de redes.",
    atendimento: "Centro e bairros vizinhos",
    pagamento: "Pix e transferência"
  },
  {
    id: 4,
    nome: "Mariana Costa",
    funcao: "Cabeleireira",
    foto: "img/mariana-costa.png",
    alt: "Mariana Costa finalizando o penteado de uma cliente",
    categoria: "beleza",
    categoriaLabel: "Beleza",
    bairro: "Vila Nova",
    descricao: "Cortes, escovas, hidratação capilar e penteados com hora marcada.",
    atendimento: "Vila Nova (atendimento a domicílio)",
    pagamento: "Pix e dinheiro"
  },
  {
    id: 5,
    nome: "Ana Ribeiro",
    funcao: "Costureira",
    foto: "img/ana-ribeiro.png",
    alt: "Ana Ribeiro costurando tecido em máquina de costura",
    categoria: "manutencao",
    categoriaLabel: "Manutenção",
    bairro: "Centro",
    descricao: "Ajustes de roupas, troca de zíperes, bainhas e pequenos consertos.",
    atendimento: "Centro",
    pagamento: "Pix e dinheiro"
  },
  {
    id: 6,
    nome: "Paulo Oliveira",
    funcao: "Marceneiro",
    foto: "img/paulo-oliveira.png",
    alt: "Paulo Oliveira trabalhando peça de madeira em marcenaria",
    categoria: "manutencao",
    categoriaLabel: "Manutenção",
    bairro: "Jardim das Flores",
    descricao: "Montagem de móveis, instalação de prateleiras e reparos em madeira.",
    atendimento: "Jardim das Flores e arredores",
    pagamento: "Pix, boleto e dinheiro"
  }
];

const gradeEl = document.getElementById("grade-profissionais");
const contadorEl = document.getElementById("contador-profissionais");
const semResultadosEl = document.getElementById("sem-resultados");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const inputBusca = document.getElementById("busca-servico");

const modalBackdrop = document.getElementById("modal-backdrop");
const fecharModalBtn = document.getElementById("fechar-modal");
const modalFoto = document.getElementById("modal-foto");
const formOrcamento = document.getElementById("form-orcamento");
const inputTelefone = document.getElementById("input-telefone");
const inputDescricao = document.getElementById("input-descricao");
const selectUrgencia = document.getElementById("select-urgencia");
const feedbackOrcamento = document.getElementById("feedback-orcamento");
const btnAjuda = document.getElementById("btn-ajuda");

let categoriaAtual = "todos";
let termoBusca = "";
let ultimoBotaoAtivo = null;
let profissionalSelecionado = null;

function renderizarProfissionais() {
  const filtrados = profissionais.filter((prof) => {
    const bateCategoria = categoriaAtual === "todos" || prof.categoria === categoriaAtual;
    const textoBusca = termoBusca.trim().toLowerCase();
    const bateTexto =
      !textoBusca ||
      prof.nome.toLowerCase().includes(textoBusca) ||
      prof.funcao.toLowerCase().includes(textoBusca) ||
      prof.bairro.toLowerCase().includes(textoBusca) ||
      prof.categoriaLabel.toLowerCase().includes(textoBusca);

    return bateCategoria && bateTexto;
  });

  gradeEl.innerHTML = "";

  filtrados.forEach((prof) => {
    const card = document.createElement("article");
    card.className = "card-profissional";
    card.innerHTML = `
      <div class="card-topo">
        <img src="${prof.foto}" alt="${prof.alt}">
      </div>
      <div class="card-corpo">
        <span class="tag-categoria">${prof.categoriaLabel}</span>
        <h3 class="card-nome">${prof.nome}</h3>
        <p class="card-funcao">${prof.funcao}</p>
        <p class="card-bairro">✦ ${prof.bairro}</p>
        <button type="button" class="btn-perfil" data-id="${prof.id}">
          Ver perfil e pedir orçamento →
        </button>
      </div>
    `;

    card.querySelector(".btn-perfil").addEventListener("click", (e) => {
      abrirModal(prof, e.currentTarget);
    });

    gradeEl.appendChild(card);
  });

  const total = filtrados.length;
  contadorEl.textContent = `${total} ${total === 1 ? "profissional encontrado" : "profissionais encontrados"}`;
  semResultadosEl.hidden = total > 0;
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    categoriaAtual = botao.dataset.categoria;
    renderizarProfissionais();
  });
});

inputBusca.addEventListener("input", (e) => {
  termoBusca = e.target.value;
  renderizarProfissionais();
});

function abrirModal(prof, gatilhoEl) {
  profissionalSelecionado = prof;
  ultimoBotaoAtivo = gatilhoEl;

  modalFoto.src = prof.foto;
  modalFoto.alt = prof.alt;
  document.getElementById("modal-categoria").textContent = prof.categoriaLabel;
  document.getElementById("modal-nome").textContent = prof.nome;
  document.getElementById("modal-descricao").textContent = prof.descricao;
  document.getElementById("modal-atendimento").textContent = prof.atendimento;
  document.getElementById("modal-pagamento").textContent = prof.pagamento;

  limparFormulario();
  modalBackdrop.hidden = false;
  inputTelefone.focus();
}

function fecharModal() {
  modalBackdrop.hidden = true;
  if (ultimoBotaoAtivo) {
    ultimoBotaoAtivo.focus();
  }
}

function limparFormulario() {
  formOrcamento.reset();
  feedbackOrcamento.hidden = true;
  feedbackOrcamento.textContent = "";
  setErro(inputTelefone, "erro-telefone", "");
  setErro(inputDescricao, "erro-descricao", "");
}

function setErro(campo, erroId, mensagem) {
  const erroEl = document.getElementById(erroId);
  erroEl.textContent = mensagem;
  if (mensagem) {
    campo.classList.add("invalido");
  } else {
    campo.classList.remove("invalido");
  }
}

inputTelefone.addEventListener("input", (e) => {
  const digitos = e.target.value.replace(/\D/g, "").slice(0, 11);
  if (digitos.length > 6) {
    e.target.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  } else if (digitos.length > 2) {
    e.target.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  } else if (digitos.length > 0) {
    e.target.value = `(${digitos}`;
  }
});

formOrcamento.addEventListener("submit", (e) => {
  e.preventDefault();
  feedbackOrcamento.hidden = true;

  let valido = true;
  const digitosTelefone = inputTelefone.value.replace(/\D/g, "");
  const textoDescricao = inputDescricao.value.trim();

  if (digitosTelefone.length < 10) {
    setErro(inputTelefone, "erro-telefone", "Informe um telefone ou WhatsApp válido com DDD.");
    valido = false;
  } else {
    setErro(inputTelefone, "erro-telefone", "");
  }

  if (textoDescricao.length < 20) {
    setErro(inputDescricao, "erro-descricao", "Escreva pelo menos 20 caracteres detalhando o serviço.");
    valido = false;
  } else {
    setErro(inputDescricao, "erro-descricao", "");
  }

  if (valido) {
    feedbackOrcamento.textContent = `Pedido simulado para ${profissionalSelecionado.nome} (${selectUrgencia.value}) validado com sucesso!`;
    feedbackOrcamento.hidden = false;
  }
});

fecharModalBtn.addEventListener("click", fecharModal);

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    fecharModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) {
    fecharModal();
  }
});

btnAjuda.addEventListener("click", () => {
  alert("VizinhançaPro — Projeto Integrador Web Standards (ODS 9): catálogo de serviços locais com filtro, busca e validação de orçamento no front-end.");
});

renderizarProfissionais();