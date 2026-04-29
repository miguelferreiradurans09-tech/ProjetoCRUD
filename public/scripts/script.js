const API = 'http://localhost:3000';
const URL_IMAGENS = `${API}/uploads/`;

function mostrarToast(msg) {
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toastEl || !toastMsg) return;
  toastMsg.innerText = msg;
  new bootstrap.Toast(toastEl).show();
}

async function fetchJSON(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
  return res.json();
}

// ================= Produtos =================
async function carregarProdutos() {
  try {
    const produtos = await fetchJSON(`${API}/produto`);
    const tabela = document.getElementById("tabelaProdutos");
    if (!tabela) return;
    tabela.innerHTML = "";

    produtos.forEach(p => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.id}</td>
        <td><img src="${URL_IMAGENS}${p.imagem || ''}" width="60"></td>
        <td>${p.nome}</td>
        <td>R$ ${Number(p.preco).toFixed(2)}</td>
        <td>${p.descricao}</td>
        <td>
          <button class="btn btn-warning btn-sm btn-editar"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-danger btn-sm btn-deletar"><i class="bi bi-trash"></i></button>
          <button class="btn btn-success btn-sm btn-carrinho"><i class="bi bi-cart"></i></button>
        </td>
      `;

      tr.querySelector(".btn-editar").onclick = () => editar(p);
      tr.querySelector(".btn-deletar").onclick = () => deletar(p.id);
      tr.querySelector(".btn-carrinho").onclick = () => addCarrinho(p.id);

      tabela.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    mostrarToast("Erro ao carregar produtos!");
  }
}

function configurarFormulario() {
  const form = document.getElementById("formProduto");
  if (!form) return;

  form.addEventListener("submit", async e => {
    e.preventDefault();

    const id = document.getElementById("id")?.value;
    const nome = document.getElementById("nome")?.value;
    const preco = document.getElementById("preco")?.value;
    const descricao = document.getElementById("descricao")?.value;
    const imagem = document.getElementById("imagem");

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("preco", preco);
    formData.append("descricao", descricao);
    if (imagem?.files?.length) formData.append("imagem", imagem.files[0]);

    const url = id ? `${API}/produto/${id}` : `${API}/produto`;
    const method = id ? "PUT" : "POST";

    try {
      await fetch(url, { method, body: formData });
      mostrarToast(id ? "Produto atualizado!" : "Produto cadastrado!");
      limparForm();
      carregarProdutos();
    } catch (err) {
      console.error(err);
      mostrarToast("Erro ao salvar produto!");
    }
  });
}

function editar(p) {
  document.getElementById("id").value = p.id;
  document.getElementById("nome").value = p.nome;
  document.getElementById("preco").value = p.preco;
  document.getElementById("descricao").value = p.descricao;
  mostrarToast("Editando produto...");
}

async function deletar(id) {
  if (!confirm("Deseja excluir este produto?")) return;
  try {
    await fetch(`${API}/produto/${id}`, { method: "DELETE" });
    mostrarToast("Produto removido!");
    carregarProdutos();
  } catch (err) {
    console.error(err);
    mostrarToast("Erro ao deletar!");
  }
}

function limparForm() {
  const form = document.getElementById("formProduto");
  form?.reset();
  document.getElementById("id").value = "";
}

// ================= Carrinho =================
async function addCarrinho(id) {
  try {
    const produto = await fetchJSON(`${API}/produto/${id}`);
    await fetch(`${API}/carrinho`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    });
    mostrarToast("Adicionado ao carrinho!");
    carregarCarrinho();
  } catch (err) {
    console.error(err);
    mostrarToast("Erro ao adicionar ao carrinho!");
  }
}

async function carregarCarrinho() {
  try {
    const itens = await fetchJSON(`${API}/carrinho`);
    const lista = document.getElementById("listaCarrinho");
    if (!lista) return;
    lista.innerHTML = "";

    let total = 0;
    itens.forEach(p => {
      total += Number(p.preco);
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<div><img src="${URL_IMAGENS}${p.imagem || ''}" width="40" class="me-2">${p.nome}</div><span>R$ ${Number(p.preco).toFixed(2)}</span>`;
      lista.appendChild(li);
    });

    document.getElementById("total").innerText = total.toFixed(2);
  } catch (err) {
    console.error(err);
    mostrarToast("Erro ao carregar carrinho!");
  }
}

async function limparCarrinho() {
  try {
    await fetch(`${API}/carrinho`, { method: "DELETE" });
    document.getElementById("listaCarrinho").innerHTML = "";
    document.getElementById("total").innerText = "0.00";
    mostrarToast("Carrinho limpo!");
  } catch (err) {
    console.error(err);
    mostrarToast("Erro ao limpar carrinho!");
  }
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  configurarFormulario();
  carregarProdutos();
  carregarCarrinho();
});