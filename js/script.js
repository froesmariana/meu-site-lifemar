// TROQUE pelo número da empresa: país + DDD + número, só dígitos
const WHATSAPP = "5521981080471";
const DURACAO_ROLAGEM = 1200; // milissegundos

const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu");
let animacao;

botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
});

/* ---------- Idiomas ---------- */
const TEXTOS = {
  en: {
    title: "Boat Tours in Rio de Janeiro and Niterói | Lifemar Náutica",
    desc: "Boat tours in Rio de Janeiro and Niterói for families, couples and groups. Book directly on WhatsApp.",
    ola: "Hello! I found you on your website.",
    menu: "Menu", n1: "Home", n2: "Tours", n3: "About Us", n4: "Contact",
    h1: "The best part of the day begins when the boat leaves the dock",
    sub: "Tours for families, couples and groups, with an experienced crew.",
    cta: "See tours", nota: "★ 5.0 on Airbnb, with over 900 reviews",
    h2p: "Boat tours in Rio de Janeiro and Niterói",
    t1: "Ilha do Veado", c1: "One of the destinations on our Niterói route. Surrounded by forest and rocky shores, the island reveals green and turquoise waters, a perfect setting to admire nature from on board and experience the sea in peace.", t2: "Night Tour", t3: "Cagarras Islands", t4: "Sunset at Sea",
    c2: "As night falls, we sail across Guanabara Bay, passing Ilha Fiscal on the way to the Museu do Amanhã. With the lit-up city in view and the gentle rocking of the boat, it is a unique way to see Rio.",
    c3: "A pleasant sail takes us to the Cagarras Islands archipelago, off Ipanema. Along the way, the open sea and the view of the city make the trip part of the experience, until we reach one of the most beautiful sights in Rio.",
    c4: "On board, you watch the sun say goodbye and, in the end, the sky turns into a gradient from orange to deep blue, a beautiful show that stays in your memory. The sunset can be seen on any tour at that time.",
    especial: "Special tour: private, with the time arranged with you.",
    lduracao: "Duration:", dur1: "3 or 4 hours", dur2: "3 hours", dur3: "5 hours minimum", d5h: "5 hours minimum", dur4: "3 hours",
    hinfo: "How it works", i1t: "Departures", i1d: "Tours depart from Urca, in Rio de Janeiro, or from Niterói.",
    i2t: "Duration", i2d: "The duration of each route appears on its card, usually 3 or 4 hours. If you want to enjoy more, we can arrange a longer tour.",
    i3t: "Bad weather", i3d: "Safety comes first. If the weather or the sea is not good, the tour may be rescheduled or cancelled.",
    hgal: "Gallery",
    reservar: "Book this tour",
    sobre1: "Lifemar Náutica is a nautical tourism company operating in Rio de Janeiro and Niterói. It was created by Alex, a sailor who, at 21, was among the first Brazilians to win the Cape to Rio race.",
    sobre2: "Having taken part in major races in Brazil and abroad, including Spain, and with experience as a sailing instructor, Alex now shares his knowledge of the sea to offer unforgettable tours to everyone on board.",
    d1t: "Experienced crew", d1d: "The people leading your tour know the sea and take care of every detail, from departure to return.",
    d2t: "Safety on board", d2d: "Before sailing, we check the weather and sea conditions and brief everyone on board.",
    d3t: "Comfort on the tour", d3d: "A welcoming setting to relax, enjoy the scenery and share the day with the people you love.",
    h2c: "Book on WhatsApp", introc: "Fill in the fields. The chat opens with your message ready, just send it.",
    prova: "★ 5.0 with over 900 reviews.", provalink: "See reviews on Airbnb",
    lnome: "Name", lpasseio: "Tour of interest", lmsg: "Message", sel: "Select a tour", enviar: "Send",
    lmod: "Type of tour", mod1: "Shared tour", mod2: "Private tour", ldur: "Duration", d3h: "3 hours", d4h: "4 hours",
    ldata: "Preferred date", lhor: "Time", sel2: "Select a time", acombinar: "To be arranged", lpes: "Number of people",
    hr1: "8am to 11am", hr2: "12pm to 3pm", hr3: "4pm to 7pm", hr4: "8pm to 11pm",
  },
  es: {
    title: "Paseos en barco en Río de Janeiro y Niterói | Lifemar Náutica",
    desc: "Paseos en barco en Río de Janeiro y Niterói para familias, parejas y grupos. Reserve directamente por WhatsApp.",
    ola: "¡Hola! Vine desde el sitio web.",
    menu: "Menú", n1: "Inicio", n2: "Paseos", n3: "Sobre Nosotros", n4: "Contacto",
    h1: "Lo mejor del día empieza cuando el barco sale del muelle",
    sub: "Paseos para familias, parejas y grupos, con tripulación experimentada.",
    cta: "Ver paseos", nota: "★ 5,0 en Airbnb, con más de 900 reseñas",
    h2p: "Paseos en barco en Río de Janeiro y Niterói",
    t1: "Ilha do Veado", c1: "Uno de los destinos de nuestro recorrido por Niterói. Rodeada de vegetación y costones de piedra, la isla revela aguas de tonos verdes y turquesa, un escenario perfecto para admirar la naturaleza a bordo y vivir el mar con tranquilidad.", t2: "Paseo Nocturno", t3: "Islas Cagarras", t4: "Atardecer en el Mar",
    c2: "Al caer la noche, navegamos por la Bahía de Guanabara, pasando por la Ilha Fiscal rumbo al Museo del Mañana. Con la ciudad iluminada a la vista y el suave vaivén del barco, es una forma única de ver Río.",
    c3: "Una agradable travesía a vela nos lleva hasta el archipiélago de las Islas Cagarras, frente a Ipanema. En el camino, el mar abierto y la vista de la ciudad hacen del trayecto parte de la experiencia, hasta llegar a uno de los escenarios más lindos de Río.",
    c4: "A bordo, ves cómo el sol se despide y, al final, el cielo se tiñe de un degradado entre el naranja y el azul oscuro, un espectáculo hermoso que queda guardado en la memoria. El atardecer puede verse en cualquier paseo hecho en ese horario.",
    especial: "Paseo especial: privado, con horario acordado contigo.",
    lduracao: "Duración:", dur1: "3 o 4 horas", dur2: "3 horas", dur3: "5 horas como mínimo", d5h: "5 horas como mínimo", dur4: "3 horas",
    hinfo: "Cómo funciona", i1t: "Salidas", i1d: "Los paseos salen de Urca, en Río de Janeiro, o de Niterói.",
    i2t: "Duración", i2d: "La duración de cada recorrido aparece en su tarjeta, generalmente de 3 o 4 horas. Si quieres disfrutar más, se puede acordar una extensión del tiempo.",
    i3t: "Mal tiempo", i3d: "La seguridad es lo primero. Si el tiempo o el mar no están buenos, el paseo podrá reprogramarse o cancelarse.",
    hgal: "Galería",
    reservar: "Reservar este paseo",
    sobre1: "Lifemar Náutica es una empresa de turismo náutico que opera en Río de Janeiro y Niterói. Fue creada por Alex, un navegante que, a los 21 años, estuvo entre los primeros brasileños en ganar la regata Cape to Rio.",
    sobre2: "Con participación en importantes regatas en Brasil y en el exterior, incluida España, y experiencia como profesor de vela, Alex comparte hoy su conocimiento del mar para ofrecer paseos inolvidables a todos los que embarcan.",
    d1t: "Tripulación experimentada", d1d: "Quien conduce el paseo conoce el mar y cuida cada detalle, desde la salida hasta el regreso.",
    d2t: "Seguridad a bordo", d2d: "Antes de navegar, observamos las condiciones del tiempo y del mar e informamos a todos a bordo.",
    d3t: "Comodidad en el paseo", d3d: "Un ambiente acogedor para relajarse, disfrutar del paisaje y compartir el día con quien más quieres.",
    h2c: "Reserve por WhatsApp", introc: "Complete los campos. La conversación se abre con el mensaje listo, solo hay que enviarlo.",
    prova: "★ 5,0 con más de 900 reseñas.", provalink: "Ver reseñas en Airbnb",
    lnome: "Nombre", lpasseio: "Paseo de interés", lmsg: "Mensaje", sel: "Seleccione un paseo", enviar: "Enviar",
    lmod: "Modalidad", mod1: "Paseo compartido", mod2: "Paseo privado", ldur: "Duración", d3h: "3 horas", d4h: "4 horas",
    ldata: "Fecha deseada", lhor: "Horario", sel2: "Seleccione un horario", acombinar: "A convenir", lpes: "Número de personas",
    hr1: "8h a 11h", hr2: "12h a 15h", hr3: "16h a 19h", hr4: "20h a 23h",
  },
};
const HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
const descMeta = document.querySelector('meta[name="description"]');

// O português é lido do próprio HTML
TEXTOS.pt = { title: document.title, desc: descMeta.content, ola: "Olá! Vim pelo site." };
document.querySelectorAll("[data-i18n]").forEach((el) => {
  TEXTOS.pt[el.dataset.i18n] = el.textContent;
});

let idioma = "pt";
const seletor = document.querySelector(".idioma");
const botaoIdioma = seletor.querySelector(".idioma-botao");

function aplicarIdioma(lang) {
  idioma = lang;
  const t = TEXTOS[lang];
  document.documentElement.lang = HTML_LANG[lang];
  document.title = t.title;
  descMeta.content = t.desc;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t[el.dataset.i18n];
  });
  botaoIdioma.textContent = lang.toUpperCase() + " ▾";
  seletor.querySelectorAll("[data-lang]").forEach((b) => {
    if (b.dataset.lang === lang) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  atualizarFormulario();
  try { localStorage.setItem("idioma", lang); } catch (e) {}
}

function fecharIdiomas() {
  seletor.classList.remove("aberto");
  botaoIdioma.setAttribute("aria-expanded", "false");
}

botaoIdioma.addEventListener("click", () => {
  const aberto = seletor.classList.toggle("aberto");
  botaoIdioma.setAttribute("aria-expanded", String(aberto));
});
seletor.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => {
    aplicarIdioma(b.dataset.lang);
    fecharIdiomas();
  })
);
document.addEventListener("click", (e) => { if (!seletor.contains(e.target)) fecharIdiomas(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharIdiomas(); });

// Idioma inicial: o último escolhido ou, na primeira visita, o do navegador
let inicial = "pt";
try { inicial = localStorage.getItem("idioma") || ""; } catch (e) {}
if (!TEXTOS[inicial]) {
  const nav = (navigator.language || "pt").slice(0, 2);
  inicial = TEXTOS[nav] ? nav : "pt";
}

/* ---------- Rolagem suave ---------- */
function rolarAte(alvo) {
  cancelAnimationFrame(animacao);
  const topo = document.querySelector(".topo").offsetHeight;
  const inicio = window.scrollY;
  const posicao = alvo.id === "inicio" ? 0 : alvo.getBoundingClientRect().top + inicio - topo;
  const destino = Math.min(posicao, document.documentElement.scrollHeight - window.innerHeight);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, destino);
    return;
  }

  let comeco;
  function passo(agora) {
    comeco ??= agora;
    const t = Math.min((agora - comeco) / DURACAO_ROLAGEM, 1);
    const suave = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    window.scrollTo(0, inicio + (destino - inicio) * suave);
    if (t < 1) animacao = requestAnimationFrame(passo);
  }
  animacao = requestAnimationFrame(passo);
}

["wheel", "touchstart"].forEach((evento) =>
  window.addEventListener(evento, () => cancelAnimationFrame(animacao), { passive: true })
);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const alvo = document.querySelector(link.getAttribute("href"));
    if (!alvo) return;
    e.preventDefault();
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    if (link.dataset.passeio) {
      document.querySelector("#passeio").value = link.dataset.passeio;
      atualizarFormulario();
    }
    rolarAte(alvo);
  });
});

/* ---------- Formulário para WhatsApp ---------- */
const selPasseio = document.querySelector("#passeio");
const selMod = document.querySelector("#modalidade");
const selDur = document.querySelector("#duracao");
const selHor = document.querySelector("#horario");
const campoDur = document.querySelector("#campo-dur");
const inputData = document.querySelector("#data");
const HORARIOS = { "1": ["hr1", "hr2", "hr3", "hr4"], "2": ["hr4"], "3": ["acombinar"], "4": ["hr3"] };

function atualizarFormulario() {
  const t = TEXTOS[idioma];
  const p = selPasseio.value;

  // Ilhas Cagarras: sempre privativo
  if (p === "3") selMod.value = "privativo";
  selMod.disabled = p === "3";

  // Duração: Veado (3 ou 4 horas) e Cagarras (5 horas, no mínimo, fixo)
  campoDur.hidden = p !== "1" && p !== "3";
  const duracoes = p === "3" ? [["5", "d5h"]] : [["3", "d3h"], ["4", "d4h"]];
  const durAtual = selDur.value;
  selDur.innerHTML = "";
  duracoes.forEach(([v, k]) => selDur.add(new Option(t[k], v)));
  if (duracoes.some(([v]) => v === durAtual)) selDur.value = durAtual;
  selDur.disabled = p === "3";

  // Horários disponíveis para o passeio escolhido
  const chaves = HORARIOS[p] || ["hr1", "hr2", "hr3", "hr4"];
  const atual = selHor.value;
  selHor.innerHTML = "";
  [["", t.sel2]].concat(chaves.map((k) => [k, t[k]])).forEach(([valor, texto]) => {
    selHor.add(new Option(texto, valor));
  });
  selHor.value = chaves.length === 1 ? chaves[0] : chaves.includes(atual) ? atual : "";
}

selPasseio.addEventListener("change", atualizarFormulario);
inputData.min = new Date().toISOString().slice(0, 10);

document.querySelector("#form-contato").addEventListener("submit", (e) => {
  e.preventDefault();
  const t = TEXTOS[idioma];
  const texto = (sel) => sel.selectedOptions[0].textContent;
  const [a, m, d] = inputData.value.split("-");
  const linhas = [
    t.ola,
    "",
    `*${t.lnome}:* ${document.querySelector("#nome").value.trim()}`,
    `*${t.lpasseio}:* ${texto(selPasseio)}`,
    `*${t.lmod}:* ${texto(selMod)}`,
  ];
  if (!campoDur.hidden) linhas.push(`*${t.ldur}:* ${texto(selDur)}`);
  linhas.push(
    `*${t.ldata}:* ${d}/${m}/${a}`,
    `*${t.lhor}:* ${texto(selHor)}`,
    `*${t.lpes}:* ${document.querySelector("#pessoas").value}`
  );
  const msg = document.querySelector("#mensagem").value.trim();
  if (msg) linhas.push(`*${t.lmsg}:* ${msg}`);

  window.location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`;
});

/* ---------- Vídeos: tocam só quando aparecem na tela ---------- */
const videos = document.querySelectorAll("video[data-auto]");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  videos.forEach((v) => { v.loop = false; v.controls = true; });
} else {
  const observador = new IntersectionObserver(
    (itens) => itens.forEach((i) => (i.isIntersecting ? i.target.play().catch(() => {}) : i.target.pause())),
    { threshold: 0.35 }
  );
  videos.forEach((v) => observador.observe(v));
}

/* ---------- Galeria (carrossel) ---------- */
document.querySelectorAll(".carrossel").forEach((c) => {
  const faixa = c.querySelector(".faixa");
  c.querySelectorAll(".seta").forEach((b) =>
    b.addEventListener("click", () => faixa.scrollBy({ left: b.dataset.dir * faixa.clientWidth * 0.9, behavior: "smooth" }))
  );
});
window.addEventListener("load", () => {
  const galeria = document.querySelector("#galeria");
  if (!galeria.querySelector("img")) galeria.hidden = true;
});

if (inicial !== "pt") aplicarIdioma(inicial);
atualizarFormulario();
document.querySelector("#ano").textContent = new Date().getFullYear();
