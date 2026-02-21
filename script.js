const events = [
    // --- 0 a 6 meses ---
    {
        age: "0 meses",
        title: "Chegou ao Mundo! 🌍",
        desc: "No dia mais esperado, nasceu com 3,2 kg e 49 cm. O primeiro choro emocionou toda a família.",
        emoji: "👶",
        fase: 0
    },
    {
        age: "1 mês",
        title: "Primeiro Sorriso",
        desc: "Esboçou o primeiro sorriso ao ver o rosto da mamãe. Um momento que derreteu todos ao redor.",
        emoji: "😊",
        fase: 0
    },
    {
        age: "2 meses",
        title: "Olhos Atentos",
        desc: "Começou a acompanhar objetos coloridos com o olhar e a reconhecer as vozes dos pais.",
        emoji: "👀",
        fase: 0
    },
    {
        age: "3 meses",
        title: "Primeiros Sons",
        desc: "Começou a balbuciar e emitir sons amorosos, como se quisesse contar alguma história.",
        emoji: "🗣️",
        fase: 0
    },
    {
        age: "4 meses",
        title: "Gargalhada pela Primeira Vez",
        desc: "Deu uma gargalhada alta quando o papai fez uma careta engraçada. A casa inteira vibrou!",
        emoji: "😂",
        fase: 0
    },
    {
        age: "5 meses",
        title: "Conseguiu Rolar",
        desc: "Finalmente conseguiu virar do lado para barriga e vice-versa. Um marco enorme!",
        emoji: "🔄",
        fase: 0
    },

    // --- 6 a 12 meses ---
    {
        age: "6 meses",
        title: "Primeira Água",
        desc: "Tomou alguns goles d'água pela primeira vez. Fez uma carinha de surpresa com o sabor diferente.",
        emoji: "💧",
        fase: 1
    },
    {
        age: "6 meses",
        title: "Primeira Papinha",
        desc: "Experimentou purê de abóbora com batata-doce. Abriu bem a boca e pediu mais!",
        emoji: "🥣",
        fase: 1
    },
    {
        age: "7 meses",
        title: "Sentou Sozinho",
        desc: "Sem apoio de ninguém, ficou sentado equilibrado por quase um minuto. Que orgulho!",
        emoji: "🧘",
        fase: 1
    },
    {
        age: "8 meses",
        title: "Primeiro Dente",
        desc: "O primeiro dentinho apareceu na gengiva inferior. Muita saliva e mordida em tudo!",
        emoji: "🦷",
        fase: 1
    },
    {
        age: "9 meses",
        title: "Engatinhou!",
        desc: "Começou a se mover engatinhando pela sala com velocidade surpreendente. Nada mais estava seguro!",
        emoji: "🏃",
        fase: 1
    },
    {
        age: "10 meses",
        title: "Disse 'Mamã'",
        desc: "A primeira palavra reconhecível foi 'mamã'. A mãe ficou em lágrimas de emoção.",
        emoji: "💬",
        fase: 1
    },
    {
        age: "11 meses",
        title: "Ficou em Pé",
        desc: "Se apoiou no sofá e ficou de pé pela primeira vez. O rosto todo iluminado de orgulho!",
        emoji: "🙆",
        fase: 1
    },

    // --- 1 ano ---
    {
        age: "1 ano 🎂",
        title: "Primeiro Aniversário!",
        desc: "Grande festa com família e amigos. Afundou as mãos no bolo e ficou todo sujo de chocolate.",
        emoji: "🎉",
        fase: 2
    },
    {
        age: "1 ano",
        title: "Primeiros Passos",
        desc: "Soltou a mão do papai e deu 5 passinhos sozinho até a mamãe. A sala vibrou de emoção!",
        emoji: "👣",
        fase: 2
    },
    {
        age: "1 ano e 2 meses",
        title: "Primeira Palavra Nova: 'Não!'",
        desc: "Descobriu a palavra favorita de toda criança. Usou com grande convicção para tudo.",
        emoji: "🚫",
        fase: 2
    },
    {
        age: "1 ano e 4 meses",
        title: "Primeiro Rabisco",
        desc: "Com um giz de cera na mão, fez os primeiros traços coloridos no papel — e na parede também.",
        emoji: "🖍️",
        fase: 2
    },
    {
        age: "1 ano e 6 meses",
        title: "Correu pela Primeira Vez",
        desc: "Tentou correr atrás do cachorro e caiu três vezes, mas estava rindo toda hora.",
        emoji: "💨",
        fase: 2
    },
    {
        age: "1 ano e 8 meses",
        title: "Amigo Imaginário",
        desc: "Apresentou o 'Totó', um amigo invisível que participava das refeições e brincadeiras.",
        emoji: "🌟",
        fase: 2
    },
    {
        age: "1 ano e 10 meses",
        title: "Primeira Frase",
        desc: "Combinou duas palavras: 'Mamãe, água!'. A comunicação estava evoluindo rapidamente.",
        emoji: "💡",
        fase: 2
    },

    // --- 2 anos ---
    {
        age: "2 anos 🎂",
        title: "Segundo Aniversário!",
        desc: "Festinha com tema de dinossauros. Soprou as velinhas sozinho pela primeira vez.",
        emoji: "🦕",
        fase: 3
    },
    {
        age: "2 anos e 2 meses",
        title: "Primeira Birra Épica",
        desc: "Ficou 20 minutos no chão do mercado porque não ganhou o biscoito favorito. Um clássico!",
        emoji: "😤",
        fase: 3
    },
    {
        age: "2 anos e 4 meses",
        title: "Tirou a Fralda!",
        desc: "Começou a usar o penico e em poucas semanas já era expert. Grande vitória para toda a família!",
        emoji: "🚽",
        fase: 3
    },
    {
        age: "2 anos e 6 meses",
        title: "Primeira Música Cantada",
        desc: "Cantou 'Parabéns pra você' de ponta a ponta, com coreografia própria e tudo.",
        emoji: "🎵",
        fase: 3
    },
    {
        age: "2 anos e 8 meses",
        title: "Melhor Amigo",
        desc: "Fez o primeiro amigo verdadeiro na pracinha. Os dois brincavam de heróis todos os dias.",
        emoji: "🤝",
        fase: 3
    },
    {
        age: "2 anos e 10 meses",
        title: "Primeiro Livro 'Lido'",
        desc: "Folheou o livro favorito e 'contou' a história toda de memória, inventando partes novas.",
        emoji: "📚",
        fase: 3
    },
    {
        age: "3 anos 🎂",
        title: "Três Aninhos!",
        desc: "Com 3 anos, já fala frases completas, corre, pula, ama, sonha e enche a casa de alegria todos os dias!",
        emoji: "🌈",
        fase: 3
    }
];

const timeline = document.getElementById('timeline');

events.forEach((event, index) => {
    // Marcadores de ano
    if (event.age === "1 ano 🎂") {
        const marker = document.createElement('div');
        marker.className = 'year-marker';
        marker.innerHTML = '<span>🎂 Primeiro Ano</span>';
        timeline.appendChild(marker);
    } else if (event.age === "2 anos 🎂") {
        const marker = document.createElement('div');
        marker.className = 'year-marker';
        marker.innerHTML = '<span>🎂 Segundo Ano</span>';
        timeline.appendChild(marker);
    } else if (event.age === "3 anos 🎂") {
        const marker = document.createElement('div');
        marker.className = 'year-marker';
        marker.innerHTML = '<span>🎂 Terceiro Ano</span>';
        timeline.appendChild(marker);
    }

    const side = index % 2 === 0 ? '' : 'right';

    const div = document.createElement('div');
    div.className = `event fase-${event.fase} ${side}`;
    div.innerHTML = `
        <div class="dot"></div>
        <div class="event-card">
            <span class="event-emoji">${event.emoji}</span>
            <div class="event-age">${event.age}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-desc">${event.desc}</div>
        </div>
    `;
    timeline.appendChild(div);
});

// Animação ao rolar
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.event').forEach(el => observer.observe(el));
