// ============================================
//   CATÁLOGO DE PRODUTOS — script.js
//   Funcionalidades: renderização dinâmica,
//   busca por texto e filtro por categoria
// ============================================

// ============================================
//   ARRAY DE PRODUTOS
//   Cada produto: { id, nome, descricao,
//                  preco, imagem, categoria }
// ============================================
const produtos = [
  {
    id: 1,
    nome: "Tênis Urbano Runner",
    descricao: "Conforto e estilo para o dia a dia nas ruas da cidade.",
    preco: "R$ 299,90",
    imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    categoria: "Calçados"
  },
  {
    id: 2,
    nome: "Mochila Minimalista",
    descricao: "Organização e design clean para trabalho e aventura.",
    preco: "R$ 189,90",
    imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    categoria: "Acessórios"
  },
  {
    id: 3,
    nome: "Fone Bluetooth Pro",
    descricao: "Som imersivo com cancelamento de ruído e bateria de longa duração.",
    preco: "R$ 349,90",
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    categoria: "Eletrônicos"
  },
  {
    id: 4,
    nome: "Relógio Minimalista",
    descricao: "Design elegante com pulseira de couro legítimo.",
    preco: "R$ 479,90",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    categoria: "Acessórios"
  },
  {
    id: 5,
    nome: "Câmera Instantânea",
    descricao: "Registre momentos e imprima na hora com estilo retrô.",
    preco: "R$ 529,90",
    imagem: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80",
    categoria: "Eletrônicos"
  },
  {
    id: 6,
    nome: "Caderno Kraft A5",
    descricao: "Capa dura, 200 páginas, ideal para anotações criativas.",
    preco: "R$ 49,90",
    imagem: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80",
    categoria: "Papelaria"
  },
  {
    id: 7,
    nome: "Luminária de Mesa LED",
    descricao: "Iluminação ajustável com carregador USB integrado.",
    preco: "R$ 139,90",
    imagem: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
    categoria: "Eletrônicos"
  },
  {
    id: 8,
    nome: "Tênis Casual Slip-on",
    descricao: "Leve, respirável e perfeito para looks despojados.",
    preco: "R$ 219,90",
    imagem: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80",
    categoria: "Calçados"
  },
  {
    id: 9,
    nome: "Caneta Gel Premium",
    descricao: "Escrita suave e precisa, tinta pigmentada de alta qualidade.",
    preco: "R$ 24,90",
    imagem: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80",
    categoria: "Papelaria"
  }
];

// ============================================
//   ESTADO DA APLICAÇÃO
// ============================================
let categoriaSelecionada = 'Todos';
let termoBusca = '';

// ============================================
//   ELEMENTOS DO DOM
// ============================================
const gridProdutos = document.getElementById('grid-produtos');
const semResultado  = document.getElementById('sem-resultado');
const contagem      = document.getElementById('contagem');
const inputBusca    = document.getElementById('input-busca');
const filtrosDiv    = document.getElementById('filtros');

// ============================================
//   EXTRAIR categorias únicas do array
// ============================================
function obterCategorias() {
  const cats = produtos.map(p => p.categoria);
  // Set remove duplicatas, depois convertemos para array
  return ['Todos', ...new Set(cats)];
}

// ============================================
//   CRIAR botões de filtro de categoria
// ============================================
function criarFiltros() {
  const categorias = obterCategorias();

  categorias.forEach(cat => {
    const btn = document.createElement('button');
    btn.classList.add('filtro-btn');
    if (cat === 'Todos') btn.classList.add('ativo');
    btn.textContent = cat;
    btn.setAttribute('aria-pressed', cat === 'Todos');

    btn.addEventListener('click', () => {
      // Remove 'ativo' de todos os botões
      document.querySelectorAll('.filtro-btn').forEach(b => {
        b.classList.remove('ativo');
        b.setAttribute('aria-pressed', 'false');
      });
      // Ativa o clicado
      btn.classList.add('ativo');
      btn.setAttribute('aria-pressed', 'true');

      categoriaSelecionada = cat;
      renderizarProdutos();
    });

    filtrosDiv.appendChild(btn);
  });
}

// ============================================
//   FILTRAR produtos conforme estado atual
// ============================================
function filtrarProdutos() {
  return produtos.filter(produto => {
    // Filtro por categoria
    const passaCategoria =
      categoriaSelecionada === 'Todos' ||
      produto.categoria === categoriaSelecionada;

    // Filtro por busca de texto (nome ou descrição)
    const termo = termoBusca.toLowerCase();
    const passaBusca =
      produto.nome.toLowerCase().includes(termo) ||
      produto.descricao.toLowerCase().includes(termo);

    return passaCategoria && passaBusca;
  });
}

// ============================================
//   CRIAR card HTML de um produto
// ============================================
function criarCardProduto(produto) {
  const article = document.createElement('article');
  article.classList.add('product-card');

  article.innerHTML = `
    <div class="product-card__img-wrap">
      <img
        class="product-card__img"
        src="${produto.imagem}"
        alt="${produto.nome}"
        loading="lazy"
      />
      <span class="product-card__badge">${produto.categoria}</span>
    </div>
    <div class="product-card__body">
      <h2 class="product-card__nome">${produto.nome}</h2>
      <p class="product-card__desc">${produto.descricao}</p>
      <div class="product-card__footer">
        <span class="product-card__preco">${produto.preco}</span>
        <button class="product-card__btn" aria-label="Adicionar ${produto.nome} ao carrinho">
          + Carrinho
        </button>
      </div>
    </div>
  `;

  return article;
}

// ============================================
//   RENDERIZAR grid de produtos
// ============================================
function renderizarProdutos() {
  const resultado = filtrarProdutos();

  // Limpa o grid
  gridProdutos.innerHTML = '';

  if (resultado.length === 0) {
    semResultado.classList.remove('hidden');
    contagem.textContent = 'Nenhum produto encontrado.';
  } else {
    semResultado.classList.add('hidden');
    contagem.textContent = `${resultado.length} ${resultado.length === 1 ? 'produto' : 'produtos'} encontrado${resultado.length !== 1 ? 's' : ''}`;

    resultado.forEach(produto => {
      const card = criarCardProduto(produto);
      gridProdutos.appendChild(card);
    });
  }
}

// ============================================
//   EVENTO DE BUSCA
// ============================================
inputBusca.addEventListener('input', () => {
  termoBusca = inputBusca.value.trim();
  renderizarProdutos();
});

// ============================================
//   ANO NO FOOTER
// ============================================
document.getElementById('footer-year').textContent = new Date().getFullYear();

// ============================================
//   INICIALIZAÇÃO
// ============================================
criarFiltros();
renderizarProdutos();
