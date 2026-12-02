const destinosInfo = {
  rosa: {
    titulo: "Praia do Rosa",
    cidade: "Imbituba - SC",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    historia: "Descoberta por surfistas na década de 1970, a Praia do Rosa cresceu mantendo rigorosa preservação ambiental e hoje integra o clube das Baías Mais Belas do Mundo.",
    epoca: "Dezembro a Março (praia/surfe) e Julho a Novembro (baleias-francas)",
    atracoes: "Canto Sul, Trilha do Ouvidor, Lagoa do Meio e Observação de Baleias",
    valor: "Acesso gratuito (estacionamentos a partir de R$ 30,00)"
  },
  beto: {
    titulo: "Beto Carrero World",
    cidade: "Penha - SC",
    img: "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=85",
    historia: "Inaugurado em 1991 pelo artista João Batista Sérgio Murad (Beto Carrero), tornou-se o maior parque temático da América Latina com mais de 14 milhões de m².",
    epoca: "Ano inteiro (março a junho e agosto a novembro têm filas menores)",
    atracoes: "FireWhip, Big Tower, Hot Wheels Epic Show e Área Nerf",
    valor: "A partir de R$ 139,90 (passaporte diário antecipado)"
  },
  serra: {
    titulo: "Serra do Rio do Rastro",
    cidade: "Lauro Müller / Bom Jardim da Serra - SC",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    historia: "Antiga rota de tropeiros que levavam mercadorias entre o planalto e o litoral, a rodovia SC-390 possui 284 curvas e iluminação noturna cênica.",
    epoca: "Abril a Agosto (céu limpo para avistar o mar e frio intenso)",
    atracoes: "Mirante da Serra, Cânion da Ronda e Parque Eólico",
    valor: "Gratuito (Mirante com área gratuita e estrutura privada opcional)"
  },
  bc: {
    titulo: "Parque Unipraias & Orla Central",
    cidade: "Balneário Camboriú - SC",
    img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    historia: "Conhecida como a 'Dubai Brasileira', Balneário Camboriú destaca-se pela infraestrutura turística moderna, alargamento da faixa de areia e teleférico único no mundo ligando duas praias.",
    epoca: "Novembro a Abril",
    atracoes: "Bondinhos Aéreos, Youhooo!, Praia de Laranjeiras e FG Big Wheel",
    valor: "R$ 70,00 (ingresso inteiro dos bondinhos)"
  },
  campeche: {
    titulo: "Ilha do Campeche",
    cidade: "Florianópolis - SC",
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85",
    historia: "Tombada pelo IPHAN no ano 2000, abriga o maior acervo de oficinas líticas e gravuras rupestres do litoral brasileiro, preservadas por trilhas monitoradas.",
    epoca: "Novembro a Abril",
    atracoes: "Praia da Enseada, Trilhas Arqueológicas e Mergulho de Superfície",
    valor: "Gratuito na ilha (travessia de barco entre R$ 150,00 e R$ 220,00)"
  },
  urubici: {
    titulo: "Morro da Igreja & Pedra Furada",
    cidade: "Urubici - SC",
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
    historia: "Situado a 1.822 metros de altitude dentro do Parque Nacional de São Joaquim, registrou em 1996 a menor temperatura não oficial do Brasil (-17,8 °C).",
    epoca: "Maio a Agosto (frio, geada e chance de neve)",
    atracoes: "Mirante da Pedra Furada, Cascata Véu de Noiva e Serra do Corvo Branco",
    valor: "Gratuito (mediante agendamento prévio no ICMBio)"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const modalSaibaMais = new bootstrap.Modal(document.getElementById("modalSaibaMais"));

  document.querySelectorAll(".btn-saiba-mais").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-destino");
      const info = destinosInfo[key];
      if (!info) return;

      document.getElementById("modalSaibaMaisLabel").textContent = info.titulo;
      document.getElementById("modalDestinoImg").src = info.img;
      document.getElementById("modalDestinoCidade").textContent = info.cidade;
      document.getElementById("modalDestinoTitulo").textContent = info.titulo;
      document.getElementById("modalDestinoHistoria").textContent = info.historia;
      document.getElementById("modalDestinoEpoca").textContent = info.epoca;
      document.getElementById("modalDestinoAtracoes").textContent = info.atracoes;
      document.getElementById("modalDestinoValor").textContent = info.valor;

      modalSaibaMais.show();
    });
  });

  const formContato = document.getElementById("formContato");
  const alerta = document.getElementById("contatoAlerta");

  formContato.addEventListener("submit", (e) => {
    e.preventDefault();
    alerta.classList.remove("d-none");
    setTimeout(() => {
      formContato.reset();
      alerta.classList.add("d-none");
      bootstrap.Modal.getInstance(document.getElementById("modalContato")).hide();
    }, 1800);
  });
});
