/* =========================================
   RECEITAS DA VOVÓ
   Receitas brasileiras + feed personalizado
========================================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const culinaryScreen = $("#culinaryScreen");
const supportScreen = $("#supportScreen");
const termsDialog = $("#termsDialog");
const accountDialog = $("#accountDialog");

/* NAVEGAÇÃO ENTRE RECEITAS E ESPAÇO DE APOIO */

function showSupportScreen() {
  culinaryScreen.classList.add("hidden");
  supportScreen.classList.remove("hidden");
  window.scrollTo(0, 0);

  if (location.hash !== "#apoio") {
    history.pushState({ screen: "support" }, "", "#apoio");
  }
}

function showCulinaryScreen(updateHistory = true) {
  supportScreen.classList.add("hidden");
  culinaryScreen.classList.remove("hidden");
  window.scrollTo(0, 0);

  if (updateHistory && location.hash === "#apoio") {
    history.pushState({ screen: "culinary" }, "", location.pathname);
  }
}

$("#openSupport").addEventListener("click", showSupportScreen);
$("#backToCulinary").addEventListener("click", () => showCulinaryScreen());
$("#footerBackButton").addEventListener("click", () => showCulinaryScreen());

window.addEventListener("popstate", () => {
  location.hash === "#apoio"
    ? showSupportScreen()
    : showCulinaryScreen(false);
});

$("#quickExit").addEventListener("click", () => {
  window.location.replace("https://www.google.com/");
});

if (location.hash === "#apoio") {
  showSupportScreen();
}

/* BANCO DE RECEITAS BRASILEIRAS */

const recipes = [
  {
    id: 1,
    name: "Macarrão com salsicha",
    category: "Massas",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=85",
    time: "25 min",
    rating: "★★★★★",
    description: "Uma opção econômica, prática e muito conhecida nas refeições do dia a dia.",
    ingredients: ["250 g de macarrão", "4 salsichas em rodelas", "1/2 cebola picada", "2 xícaras de molho de tomate", "Alho, sal e cheiro-verde a gosto"],
    preparation: ["Cozinhe o macarrão em água conforme as instruções da embalagem.", "Refogue a cebola e o alho em uma panela.", "Acrescente as salsichas e o molho de tomate.", "Deixe aquecer por alguns minutos, misture ao macarrão e finalize com cheiro-verde."]
  },
  {
    id: 2,
    name: "Feijão tropeiro",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    time: "45 min",
    rating: "★★★★★",
    description: "Prato tradicional brasileiro preparado com feijão, farinha e acompanhamentos.",
    ingredients: ["3 xícaras de feijão cozido e escorrido", "150 g de bacon", "150 g de linguiça", "2 ovos", "1 cebola", "1 xícara de farinha de mandioca", "Couve, alho e cheiro-verde"],
    preparation: ["Frite o bacon e a linguiça em uma panela.", "Acrescente a cebola e o alho e refogue.", "Junte os ovos e mexa até cozinhar.", "Adicione o feijão e misture com cuidado.", "Acrescente a farinha aos poucos e finalize com couve e cheiro-verde."]
  },
  {
    id: 3,
    name: "Carne assada de panela",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
    time: "1h 20 min",
    rating: "★★★★★",
    description: "Carne macia, bem temperada e acompanhada de um molho caseiro.",
    ingredients: ["800 g de carne para panela", "1 cebola", "3 dentes de alho", "2 tomates", "2 colheres de óleo", "Sal e temperos a gosto"],
    preparation: ["Tempere a carne com alho, sal e os temperos escolhidos.", "Aqueça o óleo e doure a carne de todos os lados.", "Acrescente a cebola e os tomates.", "Adicione água, tampe e cozinhe até a carne ficar macia.", "Acerte o sal e sirva com o molho."]
  },
  {
    id: 4,
    name: "Churrasco brasileiro",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
    time: "1h",
    rating: "★★★★★",
    description: "Carnes grelhadas para compartilhar em um almoço com família e amigos.",
    ingredients: ["1 kg de cortes variados para churrasco", "Sal grosso", "Alho (opcional)", "Limão para acompanhar", "Farofa e vinagrete para servir"],
    preparation: ["Prepare a churrasqueira em local apropriado e bem ventilado.", "Tempere os cortes com sal grosso pouco antes de assar.", "Grelhe, virando os cortes para dourar por igual e respeitando o ponto desejado.", "Sirva com farofa e vinagrete."]
  },
  {
    id: 5,
    name: "Feijoada",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    time: "2h",
    rating: "★★★★★",
    description: "Um dos pratos mais conhecidos da culinária brasileira, servido com acompanhamentos.",
    ingredients: ["500 g de feijão-preto", "300 g de carne-seca dessalgada", "300 g de linguiça", "150 g de bacon", "1 cebola", "Alho e folhas de louro"],
    preparation: ["Deixe o feijão de molho e prepare as carnes conforme a necessidade de dessalga.", "Cozinhe o feijão até começar a amaciar.", "Doure o bacon, a linguiça, a cebola e o alho em outra panela.", "Junte as carnes ao feijão e cozinhe até tudo ficar macio.", "Sirva com arroz, couve e farofa."]
  },
  {
    id: 6,
    name: "Escondidinho de carne-seca",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    time: "1h",
    rating: "★★★★★",
    description: "Purê cremoso de mandioca com recheio saboroso de carne-seca.",
    ingredients: ["700 g de mandioca", "400 g de carne-seca dessalgada e desfiada", "1 cebola", "1/2 xícara de leite", "2 colheres de manteiga", "Queijo ralado a gosto"],
    preparation: ["Cozinhe a mandioca até ficar macia e amasse.", "Misture a manteiga e o leite até formar um purê.", "Refogue a cebola e acrescente a carne-seca desfiada.", "Monte uma camada de purê, o recheio e cubra com o restante do purê.", "Finalize com queijo e leve ao forno para gratinar."]
  },
  {
    id: 7,
    name: "Galinhada",
    category: "Aves",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    time: "55 min",
    rating: "★★★★★",
    description: "Arroz cozido junto com frango e temperos, muito presente na cozinha regional.",
    ingredients: ["500 g de frango em pedaços", "2 xícaras de arroz", "1 cebola", "2 dentes de alho", "1 tomate", "Açafrão ou colorau, sal e cheiro-verde"],
    preparation: ["Tempere o frango com sal, alho e os temperos.", "Doure os pedaços de frango em uma panela.", "Acrescente cebola e tomate e refogue.", "Junte o arroz e misture.", "Adicione água quente e cozinhe até o arroz ficar macio. Finalize com cheiro-verde."]
  },
  {
    id: 8,
    name: "Baião de dois",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    time: "50 min",
    rating: "★★★★★",
    description: "Combinação tradicional de arroz, feijão, queijo coalho e temperos.",
    ingredients: ["2 xícaras de arroz cozido", "2 xícaras de feijão-fradinho ou verde cozido", "150 g de queijo coalho", "100 g de linguiça", "1 cebola", "Coentro ou cheiro-verde"],
    preparation: ["Doure a linguiça em uma panela.", "Acrescente a cebola e refogue.", "Junte o feijão e o arroz e misture.", "Adicione o queijo coalho em cubos.", "Aqueça até o queijo começar a amolecer e finalize com cheiro-verde."]
  },
  {
    id: 9,
    name: "Moqueca de peixe",
    category: "Peixes e frutos do mar",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=85",
    time: "45 min",
    rating: "★★★★★",
    description: "Peixe cozido lentamente com tomate, pimentão, cebola e leite de coco.",
    ingredients: ["600 g de peixe em postas", "1 tomate", "1 cebola", "1 pimentão", "200 ml de leite de coco", "Coentro, limão e sal"],
    preparation: ["Tempere o peixe com limão e sal.", "Faça uma camada de cebola, tomate e pimentão em uma panela.", "Disponha o peixe e cubra com o restante dos vegetais.", "Acrescente o leite de coco e cozinhe em fogo baixo até o peixe ficar macio.", "Finalize com coentro."]
  },
  {
    id: 10,
    name: "Strogonoff de frango",
    category: "Aves",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=85",
    time: "35 min",
    rating: "★★★★★",
    description: "Frango em cubos com molho cremoso, acompanhado de arroz e batata palha.",
    ingredients: ["500 g de peito de frango em cubos", "1/2 cebola", "2 colheres de ketchup", "1 colher de mostarda", "1 caixa de creme de leite", "Sal e óleo"],
    preparation: ["Doure a cebola em um fio de óleo.", "Acrescente o frango e cozinhe até ficar bem cozido.", "Misture ketchup e mostarda.", "Desligue ou abaixe o fogo e acrescente o creme de leite.", "Aqueça sem deixar ferver e sirva com arroz e batata palha."]
  },
  {
    id: 11,
    name: "Arroz carreteiro",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    time: "40 min",
    rating: "★★★★★",
    description: "Arroz preparado com carne e temperos em uma só panela.",
    ingredients: ["2 xícaras de arroz", "300 g de carne-seca ou sobras de carne assada", "1 cebola", "2 dentes de alho", "Tomate e cheiro-verde"],
    preparation: ["Se usar carne-seca, dessalgue e cozinhe antes de desfiar ou picar.", "Refogue a cebola e o alho.", "Acrescente a carne e o tomate.", "Junte o arroz e água quente na quantidade adequada.", "Cozinhe até o arroz ficar macio e finalize com cheiro-verde."]
  },
  {
    id: 12,
    name: "Farofa de bacon e ovos",
    category: "Acompanhamentos",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    time: "20 min",
    rating: "★★★★☆",
    description: "Acompanhamento simples e crocante para refeições brasileiras.",
    ingredients: ["150 g de bacon", "2 ovos", "1/2 cebola", "2 xícaras de farinha de mandioca", "Manteiga e cheiro-verde"],
    preparation: ["Frite o bacon até dourar.", "Acrescente a cebola e refogue.", "Junte os ovos e mexa até cozinhar.", "Adicione a manteiga e a farinha aos poucos, mexendo.", "Finalize com cheiro-verde."]
  },
  {
    id: 13,
    name: "Frango ensopado",
    category: "Aves",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=85",
    time: "50 min",
    rating: "★★★★★",
    description: "Frango cozido com molho caseiro, tomate e temperos.",
    ingredients: ["700 g de frango em pedaços", "1 cebola", "2 tomates", "2 dentes de alho", "Colorau, sal e cheiro-verde"],
    preparation: ["Tempere o frango com alho, sal e colorau.", "Doure os pedaços em uma panela.", "Acrescente a cebola e os tomates.", "Adicione um pouco de água, tampe e cozinhe até ficar bem cozido.", "Finalize com cheiro-verde."]
  },
  {
    id: 14,
    name: "Virado à paulista",
    category: "Carnes",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
    time: "1h",
    rating: "★★★★★",
    description: "Prato tradicional paulista com tutu de feijão e acompanhamentos.",
    ingredients: ["2 xícaras de feijão cozido", "1 xícara de farinha de milho ou mandioca", "150 g de linguiça", "2 ovos", "Couve refogada", "Arroz e bisteca para acompanhar"],
    preparation: ["Aqueça o feijão e amasse parte dos grãos.", "Acrescente a farinha aos poucos até obter uma mistura cremosa.", "Doure a linguiça e prepare os ovos.", "Sirva o virado com arroz, couve e os acompanhamentos."]
  },
  {
    id: 15,
    name: "Pão de queijo",
    category: "Lanches",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85",
    time: "35 min",
    rating: "★★★★★",
    description: "Quitute mineiro feito com polvilho e queijo, ótimo para o café.",
    ingredients: ["500 g de polvilho azedo", "250 ml de leite", "100 ml de óleo", "2 ovos", "200 g de queijo meia-cura ralado", "Sal"],
    preparation: ["Aqueça o leite com o óleo e o sal.", "Despeje sobre o polvilho e misture com cuidado.", "Depois de amornar, acrescente os ovos e o queijo.", "Modele bolinhas e coloque em uma assadeira.", "Asse em forno preaquecido até crescer e dourar."]
  },
  {
    id: 16,
    name: "Coxinha de frango",
    category: "Lanches",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    time: "1h 20 min",
    rating: "★★★★★",
    description: "Salgado popular com massa macia e recheio de frango desfiado.",
    ingredients: ["2 xícaras de caldo de frango", "2 xícaras de farinha de trigo", "1 colher de manteiga", "2 xícaras de frango cozido e desfiado", "Cebola e temperos", "Farinha de rosca e ovo para empanar"],
    preparation: ["Prepare o recheio refogando o frango com cebola e temperos.", "Aqueça o caldo com a manteiga e acrescente a farinha, mexendo até formar uma massa.", "Espere amornar e modele porções com o recheio.", "Passe no ovo e na farinha de rosca.", "Frite em óleo quente com cuidado até dourar."]
  },
  {
    id: 17,
    name: "Pastel de feira",
    category: "Lanches",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    time: "40 min",
    rating: "★★★★☆",
    description: "Pastel crocante com recheio simples de queijo ou carne.",
    ingredients: ["1 pacote de massa para pastel", "250 g de queijo ou carne moída refogada", "Óleo para fritar", "Tomate e temperos para o recheio de carne"],
    preparation: ["Separe a massa e distribua pequenas porções do recheio.", "Umedeça as bordas com água e feche pressionando com um garfo.", "Aqueça o óleo em uma panela funda.", "Frite poucos pastéis por vez até dourar e escorra em papel absorvente."]
  },
  {
    id: 18,
    name: "Tapioca de queijo",
    category: "Lanches",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85",
    time: "10 min",
    rating: "★★★★☆",
    description: "Lanche rápido feito com goma de tapioca e queijo derretido.",
    ingredients: ["4 colheres de goma de tapioca hidratada", "2 fatias de queijo", "Orégano opcional"],
    preparation: ["Aqueça uma frigideira antiaderente.", "Espalhe a goma formando uma camada uniforme.", "Quando os grãos se unirem, vire ou mantenha no fogo baixo.", "Acrescente o queijo, dobre e espere derreter."]
  },
  {
    id: 19,
    name: "Cuscuz nordestino",
    category: "Acompanhamentos",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=85",
    time: "20 min",
    rating: "★★★★★",
    description: "Cuscuz de milho fofinho, que pode ser servido com manteiga ou queijo.",
    ingredients: ["2 xícaras de flocão de milho", "1/2 xícara de água", "1 pitada de sal", "Manteiga ou queijo para servir"],
    preparation: ["Misture o flocão com o sal.", "Acrescente a água aos poucos e deixe hidratar por cerca de 10 minutos.", "Coloque na cuscuzeira com água na parte inferior.", "Cozinhe no vapor até ficar macio e sirva com manteiga ou queijo."]
  },
  {
    id: 20,
    name: "Arroz-doce cremoso",
    category: "Doces e sobremesas",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=700&q=85",
    time: "40 min",
    rating: "★★★★★",
    description: "Sobremesa caseira com arroz, leite e um toque de canela.",
    ingredients: ["1 xícara de arroz", "1 litro de leite", "1/2 xícara de açúcar", "1 pedaço de canela em pau", "Canela em pó"],
    preparation: ["Cozinhe o arroz em água até começar a amaciar.", "Acrescente o leite e a canela em pau.", "Cozinhe em fogo baixo, mexendo de vez em quando.", "Adicione o açúcar e continue até ficar cremoso.", "Sirva morno ou gelado com canela em pó."]
  },
  {
    id: 21,
    name: "Canjica",
    category: "Doces e sobremesas",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=85",
    time: "1h 30 min",
    rating: "★★★★★",
    description: "Doce tradicional feito com milho branco, leite e canela.",
    ingredients: ["500 g de milho para canjica", "1 litro de leite", "1 lata de leite condensado", "200 ml de leite de coco", "Canela e cravo a gosto"],
    preparation: ["Deixe o milho de molho conforme as instruções da embalagem.", "Cozinhe na panela de pressão até ficar macio, seguindo o tempo indicado pelo fabricante.", "Acrescente o leite, o leite condensado e o leite de coco.", "Adicione canela e cravo e cozinhe até engrossar."]
  },
  {
    id: 22,
    name: "Brigadeiro tradicional",
    category: "Doces e sobremesas",
    image: "https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&w=700&q=85",
    time: "25 min",
    rating: "★★★★★",
    description: "Doce brasileiro clássico, presente em festas e comemorações.",
    ingredients: ["1 lata de leite condensado", "2 colheres de chocolate em pó", "1 colher de manteiga", "Granulado para finalizar"],
    preparation: ["Misture o leite condensado, o chocolate e a manteiga em uma panela.", "Cozinhe em fogo baixo, mexendo sempre.", "Quando a mistura desgrudar do fundo da panela, desligue.", "Espere esfriar e enrole ou sirva de colher."]
  },
  {
    id: 23,
    name: "Pudim de leite condensado",
    category: "Doces e sobremesas",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=85",
    time: "1h 20 min",
    rating: "★★★★★",
    description: "Sobremesa clássica de família com calda de caramelo.",
    ingredients: ["1 lata de leite condensado", "2 medidas de leite", "3 ovos", "1 xícara de açúcar para a calda"],
    preparation: ["Derreta o açúcar até formar uma calda dourada e espalhe na forma.", "Bata o leite condensado, o leite e os ovos.", "Despeje na forma caramelizada.", "Asse em banho-maria até firmar e leve à geladeira antes de desenformar."]
  },
  {
    id: 24,
    name: "Bolo de fubá",
    category: "Bolos e tortas",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=700&q=85",
    time: "50 min",
    rating: "★★★★★",
    description: "Bolo simples e fofinho, perfeito para acompanhar um café.",
    ingredients: ["2 xícaras de fubá", "1 xícara de farinha de trigo", "2 xícaras de açúcar", "3 ovos", "1 xícara de leite", "1/2 xícara de óleo", "1 colher de fermento"],
    preparation: ["Misture os ovos, o leite, o óleo e o açúcar.", "Acrescente o fubá e a farinha e mexa até ficar homogêneo.", "Adicione o fermento delicadamente.", "Despeje em forma untada e asse em forno preaquecido até dourar."]
  },
  {
    id: 25,
    name: "Mandioca cozida com manteiga",
    category: "Acompanhamentos",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85",
    time: "35 min",
    rating: "★★★★☆",
    description: "Acompanhamento brasileiro simples, macio e fácil de preparar.",
    ingredients: ["700 g de mandioca descascada", "Água para cozinhar", "Sal a gosto", "2 colheres de manteiga", "Cheiro-verde opcional"],
    preparation: ["Corte a mandioca em pedaços e retire a fibra central se necessário.", "Cozinhe em água até ficar macia.", "Escorra com cuidado e tempere com sal.", "Finalize com manteiga e cheiro-verde."]
  }
];

/* IMAGENS E CARTÕES */

const fallbackImage = "https://placehold.co/700x450/f3e5d8/8b5e43?text=Receita+da+Vovo";

function setImageFallbacks() {
  $$("img[data-fallback]").forEach((image) => {
    image.addEventListener("error", () => {
      image.src = image.dataset.fallback;
    }, { once: true });
  });
}

let activeCategory = "Todas as receitas";
let activeSearch = "";
let userProfile = null;

function createRecipeCard(recipe) {
  return `
    <article class="recipe-card" data-id="${recipe.id}" tabindex="0" role="button" aria-label="Ver receita ${recipe.name}">
      <img src="${recipe.image}" data-fallback="${fallbackImage}" alt="${recipe.name}" loading="lazy">
      <div class="recipe-card-content">
        <span class="recipe-category">${recipe.category}</span>
        <h3>${recipe.name}</h3>
        <div class="recipe-meta">
          <span>${recipe.time}</span>
          <span class="rating">${recipe.rating}</span>
        </div>
      </div>
    </article>
  `;
}

function getFeedRecipes() {
  let list = [...recipes];

  if (userProfile?.skill === "iniciante") {
    const easyNames = [
      "Macarrão com salsicha",
      "Strogonoff de frango",
      "Farofa de bacon e ovos",
      "Pão de queijo",
      "Cuscuz nordestino",
      "Arroz-doce cremoso",
      "Brigadeiro tradicional",
      "Mandioca cozida com manteiga"
    ];

    list.sort((a, b) =>
      (easyNames.includes(b.name) ? 1 : 0) -
      (easyNames.includes(a.name) ? 1 : 0)
    );
  }

  return list;
}

function renderRecipes() {
  const filtered = getFeedRecipes().filter((recipe) => {
    const categoryOK =
      activeCategory === "Todas as receitas" ||
      recipe.category === activeCategory;

    const term = activeSearch.toLocaleLowerCase("pt-BR");

    const searchOK =
      recipe.name.toLocaleLowerCase("pt-BR").includes(term) ||
      recipe.category.toLocaleLowerCase("pt-BR").includes(term) ||
      recipe.ingredients.join(" ").toLocaleLowerCase("pt-BR").includes(term);

    return categoryOK && searchOK;
  });

  $("#recipeGrid").innerHTML = filtered.map(createRecipeCard).join("");
  $("#recipeCount").textContent = `${filtered.length} receita(s) encontrada(s)`;
  $("#emptyState").classList.toggle("hidden", filtered.length > 0);

  setImageFallbacks();
}

function renderPopularRecipes() {
  const popular = [recipes[4], recipes[6], recipes[8], recipes[9]];

  $("#popularGrid").innerHTML = popular.map((recipe) => `
    <article class="popular-card">
      <img src="${recipe.image}" data-fallback="${fallbackImage}" alt="${recipe.name}" loading="lazy">
      <div>
        <h3>${recipe.name}</h3>
        <p><span class="rating">${recipe.rating}</span> · ${recipe.time}</p>
      </div>
    </article>
  `).join("");

  setImageFallbacks();
}

function updateFilterButtons() {
  $$(".filter-chip").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === activeCategory);
  });
}

function selectCategory(category) {
  activeCategory = category;
  activeSearch = "";
  $("#recipeSearch").value = "";

  updateFilterButtons();
  renderRecipes();
  $("#receitas").scrollIntoView({ behavior: "smooth" });
}

function openRecipe(recipeId) {
  const recipe = recipes.find((item) => item.id === Number(recipeId));
  if (!recipe) return;

  $("#recipeDetails").innerHTML = `
    <div class="recipe-detail-content">
      <span class="recipe-category">${recipe.category}</span>
      <h2>${recipe.name}</h2>
      <img class="recipe-detail-image" src="${recipe.image}" alt="${recipe.name}" onerror="this.src='${fallbackImage}'">
      <p>${recipe.description}</p>
      <p><strong>Tempo de preparo:</strong> ${recipe.time}</p>
      <h3>Ingredientes</h3>
      <ul>${recipe.ingredients.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h3>Modo de preparo</h3>
      <ol>${recipe.preparation.map((item) => `<li>${item}</li>`).join("")}</ol>
    </div>
  `;

  $("#recipeDialog").showModal();
}

$("#recipeGrid").addEventListener("click", (event) => {
  const card = event.target.closest(".recipe-card");
  if (card) openRecipe(card.dataset.id);
});

$("#recipeGrid").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest(".recipe-card");
  if (!card) return;

  event.preventDefault();
  openRecipe(card.dataset.id);
});

$("#closeRecipeDialog").addEventListener("click", () => {
  $("#recipeDialog").close();
});

$("#recipeSearchForm").addEventListener("submit", (event) => {
  event.preventDefault();

  activeSearch = $("#recipeSearch").value.trim();
  activeCategory = "Todas as receitas";

  updateFilterButtons();
  renderRecipes();
  $("#receitas").scrollIntoView({ behavior: "smooth" });
});

$("#recipeSearch").addEventListener("input", () => {
  activeSearch = $("#recipeSearch").value.trim();
  renderRecipes();
});

$("#categoryFilters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (button) selectCategory(button.dataset.filter);
});

$("#categoryGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) selectCategory(button.dataset.category);
});

$("#showAllRecipes").addEventListener("click", () => {
  selectCategory("Todas as receitas");
});

renderRecipes();
renderPopularRecipes();

/* TERMOS: ACEITE OBRIGATÓRIO NO PRIMEIRO ACESSO */

const TERMS_KEY = "receitasDaVovo_terms_v1";

function openTerms() {
  $("#termsMessage").textContent =
    "O aceite é necessário para continuar usando o protótipo.";

  $("#acceptTerms").checked = false;

  if (!termsDialog.open) {
    termsDialog.showModal();
  }
}

$("#openTerms").addEventListener("click", openTerms);

termsDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
});

$("#rejectTerms").addEventListener("click", () => {
  $("#termsMessage").textContent =
    "Você não aceitou os termos. As funcionalidades do site permanecerão bloqueadas nesta visita.";
});

$("#acceptTermsButton").addEventListener("click", () => {
  if (!$("#acceptTerms").checked) {
    $("#termsMessage").textContent =
      "Marque a caixa de aceite para continuar.";
    return;
  }

  localStorage.setItem(TERMS_KEY, "accepted");
  termsDialog.close();

  if (!localStorage.getItem("receitasDaVovoProfile")) {
    accountDialog.showModal();
  }
});

/* PERFIL E FEED PERSONALIZADO */

function applyProfile(profile) {
  userProfile = profile;

  const welcome = $(".welcome-text");

  if (welcome) {
    welcome.textContent =
      `Olá, ${profile.name}! Preparamos um feed especialmente para ajudar você a alcançar seus objetivos na cozinha.`;
  }

  renderRecipes();
}

$("#openAccount").addEventListener("click", () => {
  const saved = localStorage.getItem("receitasDaVovoProfile");

  if (saved) {
    const p = JSON.parse(saved);

    $("#profileName").value = p.name;
    $("#profileSkill").value = p.skill;
    $("#profilePlace").value = p.place;
    $("#profileAudience").value = p.audience;
    $("#accountTitle").textContent = "Atualize suas preferências";
  }

  accountDialog.showModal();
});

$("#closeAccountDialog").addEventListener("click", () => {
  accountDialog.close();
});

$("#accountForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = {
    name: $("#profileName").value.trim(),
    skill: $("#profileSkill").value,
    place: $("#profilePlace").value,
    audience: $("#profileAudience").value
  };

  if (!profile.name) {
    $("#accountMessage").textContent =
      "Digite um nome ou apelido para continuar.";
    return;
  }

  localStorage.setItem("receitasDaVovoProfile", JSON.stringify(profile));
  applyProfile(profile);

  $("#accountMessage").textContent =
    "Perfeito! Preparamos um feed especialmente para ajudar você a alcançar seus objetivos na cozinha.";

  window.setTimeout(() => accountDialog.close(), 900);
});

/* ORIENTAÇÕES GERAIS DO ESPAÇO DE APOIO */

const guidanceContent = {
  conversa: {
    title: "Você merece ser ouvido",
    text: "Se estiver passando por uma situação difícil, procure conversar com um adulto de confiança, familiar, professor ou profissional preparado para ajudar. Não é necessário compartilhar detalhes pessoais neste protótipo."
  },
  seguranca: {
    title: "Sua segurança é importante",
    text: "Se estiver em risco, procure um local seguro e peça ajuda presencial a um adulto de confiança. Em perigo imediato, acione o serviço de emergência adequado."
  },
  ajuda: {
    title: "Onde buscar ajuda",
    text: "Você pode procurar serviços públicos, unidades de saúde, assistência social, Conselho Tutelar ou canais oficiais. O espaço deste site não recebe nem encaminha denúncias."
  }
};

$("#guidanceOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-guidance]");
  if (!button) return;

  const content = guidanceContent[button.dataset.guidance];

  $("#guidanceTitle").textContent = content.title;
  $("#guidanceText").textContent = content.text;
});

function addChatMessage(message, type) {
  const el = document.createElement("div");

  el.className = `chat-message ${type}-message`;
  el.textContent = message;

  $("#chatMessages").appendChild(el);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
}

function getDemoReply(message) {
  const text = message.toLocaleLowerCase("pt-BR");

  if (text.includes("canal") || text.includes("ajuda")) {
    return "No Brasil, o 190 atende emergências policiais; o 192 é o SAMU; o 180 é a Central de Atendimento à Mulher; e o 100 recebe denúncias de violações de direitos humanos. Este site não encaminha contatos nem denúncias.";
  }

  if (text.includes("segurança") || text.includes("perigo")) {
    return "Sua segurança vem primeiro. Procure um local seguro e ajuda presencial de um adulto de confiança. Se houver perigo imediato, acione o serviço de emergência adequado.";
  }

  if (text.includes("conversar") || text.includes("triste")) {
    return "Você merece ser ouvido. Procure um adulto de confiança ou profissional que possa acolher você. Evite enviar dados pessoais neste chat demonstrativo.";
  }

  return "Este é um chat automático de demonstração e não é acompanhado por profissionais. Não envie informações pessoais. Para receber apoio, procure um adulto de confiança ou um serviço oficial.";
}

$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const input = $("#chatInput");
  const message = input.value.trim();

  if (!message) return;

  addChatMessage(
    "Mensagem enviada no protótipo (não armazenada nem encaminhada).",
    "user"
  );

  input.value = "";

  window.setTimeout(() => {
    addChatMessage(getDemoReply(message), "assistant");
  }, 250);
});

$("#chatQuickOptions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-message]");
  if (!button) return;

  const message = button.dataset.message;

  addChatMessage(message, "user");

  window.setTimeout(() => {
    addChatMessage(getDemoReply(message), "assistant");
  }, 250);
});

/* NAVEGAÇÃO DA ÁREA DE ORIENTAÇÃO / DENÚNCIAS */

function showReportScreen() {
  const reportSection = $("#reportSection");

  $(".report-entry-panel")?.classList.add("hidden");
  $(".support-intro")?.classList.add("hidden");
  $(".support-layout")?.classList.add("hidden");
  $(".emergency-panel")?.classList.add("hidden");

  if (reportSection) {
    reportSection.classList.remove("hidden");
    reportSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSupportMainScreen() {
  $("#reportSection")?.classList.add("hidden");

  $(".report-entry-panel")?.classList.remove("hidden");
  $(".support-intro")?.classList.remove("hidden");
  $(".support-layout")?.classList.remove("hidden");
  $(".emergency-panel")?.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Delegação de clique para garantir que o botão seja reconhecido */
document.addEventListener("click", (event) => {
  const openButton = event.target.closest("#openReport");
  const backButton = event.target.closest("#backToSupport");

  if (openButton) {
    event.preventDefault();
    showReportScreen();
  }

  if (backButton) {
    event.preventDefault();
    showSupportMainScreen();
  }
});

/* FORMULÁRIO DEMONSTRATIVO: NÃO REGISTRA NEM ENVIA DENÚNCIAS */

const reportForm = $("#reportForm");

if (reportForm) {
  reportForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const category = $("#reportCategory").value;
    const message = $("#reportMessage");

    if (!category) {
      message.textContent = "Selecione um assunto para continuar.";
      return;
    }

    message.textContent =
      "Demonstração concluída. Nenhuma denúncia foi registrada, armazenada ou enviada. Para buscar ajuda real, procure um adulto de confiança ou um canal oficial.";

    reportForm.reset();
  });
}

/* INICIALIZAÇÃO */

const year = new Date().getFullYear();

$("#currentYear").textContent = year;
$("#supportYear").textContent = year;

const savedProfile = localStorage.getItem("receitasDaVovoProfile");

if (savedProfile) {
  try {
    applyProfile(JSON.parse(savedProfile));
  } catch {
    localStorage.removeItem("receitasDaVovoProfile");
  }
}

if (localStorage.getItem(TERMS_KEY) !== "accepted") {
  openTerms();
} else if (!savedProfile) {
  accountDialog.showModal();
}