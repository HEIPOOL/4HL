// ---------- CONFIGURAÇÃO DE DATAS ----------
const HOJE = new Date(2026, 2, 1); // 01/03/2026 (mês 2 = Março)
const DATA_4MESES = new Date(2026, 2, 2); // 02/03/2026
const DATA_REENCONTRO = new Date(2026, 3, 6); // 06/04/2026 (mês 3 = Abril)

// ---------- CONTADORES ----------
function calcularDias(dataAlvo) {
    const diff = dataAlvo - HOJE;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function atualizarContadores() {
    const diasReencontro = calcularDias(DATA_REENCONTRO);
    const dias4Meses = calcularDias(DATA_4MESES);

    document.getElementById('diasReencontro').innerText = diasReencontro > 0 ? diasReencontro : 'Hoje!';
    document.getElementById('diasAte06Abril').innerText = diasReencontro > 0 ? diasReencontro : 'Hoje!';
    document.getElementById('diasAte02Marco').innerText = dias4Meses > 0 ? dias4Meses : 'Hoje!';
}

// ---------- CALENDÁRIO INTERATIVO ----------
let mesAtual = 2; // Março (0-index)
let anoAtual = 2026;

const datasEspeciais = [
    { data: '2026-03-02', descricao: '🎉 4 meses de namoro AMANHÃ!' },
    { data: '2026-04-02', descricao: '🎈 5 meses' },
    { data: '2026-04-06', descricao: '💞 Reencontro na aula' },
    { data: '2026-05-02', descricao: '🌟 6 meses' },
    { data: '2026-06-02', descricao: '☀️ 7 meses' },
    { data: '2026-07-02', descricao: '🌻 8 meses' },
    { data: '2026-08-02', descricao: '🍂 9 meses' },
    { data: '2026-09-02', descricao: '🌧️ 10 meses' },
    { data: '2026-10-02', descricao: '🎃 11 meses' },
    { data: '2026-11-02', descricao: '❤️ 1 ano juntos!' }
];

function gerarCalendario(mes, ano) {
    const primeiroDia = new Date(ano, mes, 1).getDay(); // 0 = domingo
    const ultimoDia = new Date(ano, mes + 1, 0).getDate();

    let html = '';

    // Preencher dias vazios do início
    for (let i = 0; i < primeiroDia; i++) {
        html += '<div class="dia empty"></div>';
    }

    for (let d = 1; d <= ultimoDia; d++) {
        const dataStr = `${ano}-${String(mes+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        const especial = datasEspeciais.find(item => item.data === dataStr);
        
        let classe = 'dia';
        let tooltip = '';
        
        if (especial) {
            classe += ' especial';
            tooltip = `data-tooltip="${especial.descricao}"`;
        }
        
        // Destacar o dia de hoje (01/03/2026)
        if (ano === 2026 && mes === 2 && d === 1) {
            classe += ' hoje';
            tooltip = 'data-tooltip="Hoje é dia 01/03"';
        }
        
        html += `<div class="${classe}" data-dia="${d}" data-mes="${mes}" data-ano="${ano}" ${tooltip}>${d}</div>`;
    }

    // Completar com vazios para manter 6 linhas (opcional)
    const totalCelulas = Math.ceil((primeiroDia + ultimoDia) / 7) * 7;
    for (let i = primeiroDia + ultimoDia; i < totalCelulas; i++) {
        html += '<div class="dia empty"></div>';
    }

    document.getElementById('calendarioGrid').innerHTML = html;

    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    document.getElementById('mesAtual').innerText = `${meses[mes]} ${ano}`;
}

document.getElementById('mesAnterior').addEventListener('click', () => {
    if (mesAtual === 0) {
        mesAtual = 11;
        anoAtual--;
    } else {
        mesAtual--;
    }
    gerarCalendario(mesAtual, anoAtual);
});

document.getElementById('mesProximo').addEventListener('click', () => {
    if (mesAtual === 11) {
        mesAtual = 0;
        anoAtual++;
    } else {
        mesAtual++;
    }
    gerarCalendario(mesAtual, anoAtual);
});

// Ao clicar em um dia especial, mostrar popup
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('dia') && (e.target.classList.contains('especial') || e.target.classList.contains('hoje'))) {
        const tooltip = e.target.getAttribute('data-tooltip');
        if (tooltip) {
            alert(tooltip);
        }
    }
});

// ---------- LINHA DO TEMPO DOS SITES ----------
const sites = [
    { titulo: '🌅 Nosso Pôr do Sol', descricao: 'Primeiro site • atualização diária', link: 'https://heicia21.github.io/Nosso-Por-do-Sol-HL/', preview: '🌅' },
    { titulo: '💖 Minha Lívia', descricao: 'Segundo site', link: 'https://heicia21.github.io/Minha-Livia/', preview: '💖' },
    { titulo: '📅 1 Mês', descricao: 'Mesmo link do primeiro', link: 'https://heicia21.github.io/Nosso-Por-do-Sol-HL/', preview: '📅' },
    { titulo: '✉️ 2 Meses', descricao: 'Envelope especial', link: 'https://heipool.github.io/2Meses-Envelope/', preview: '✉️' },
    { titulo: '🎈 3 Meses', descricao: 'Terceiro mês', link: 'https://3meses-hl.vercel.app/', preview: '🎈' }
];

function carregarSites() {
    const grid = document.getElementById('sitesGrid');
    grid.innerHTML = '';
    sites.forEach((site, index) => {
        const card = document.createElement('div');
        card.className = 'site-card';
        card.dataset.index = index;
        card.innerHTML = `
            <div class="site-preview">${site.preview}</div>
            <div class="site-info">
                <h3>${site.titulo}</h3>
                <p>${site.descricao}</p>
            </div>
        `;
        card.addEventListener('click', () => abrirModalSite(index));
        grid.appendChild(card);
    });
}

// Modal dos sites
const siteModal = document.getElementById('siteModal');
const modalTitulo = document.getElementById('modalTitulo');
const modalDescricao = document.getElementById('modalDescricao');
const modalLink = document.getElementById('modalLink');
const modalPreview = document.getElementById('modalPreview');
const closeModal = document.querySelectorAll('.modal-close');

function abrirModalSite(index) {
    const site = sites[index];
    modalTitulo.innerText = site.titulo;
    modalDescricao.innerText = site.descricao;
    modalLink.href = site.link;
    modalPreview.innerHTML = site.preview;
    siteModal.style.display = 'flex';
}

closeModal.forEach(btn => {
    btn.addEventListener('click', () => {
        siteModal.style.display = 'none';
        fotoModal.style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target === siteModal) siteModal.style.display = 'none';
    if (e.target === fotoModal) fotoModal.style.display = 'none';
});

// ---------- GALERIA DE FOTOS ----------
const fotos = [
    'https://i.ibb.co/bj3QDSK5/20260223-135009.jpg',
    'https://i.ibb.co/Cp2f2MYm/20260223-135035.jpg',
    'https://i.ibb.co/SD5x2vtQ/20260224-114908.jpg',
    'https://i.ibb.co/GfmFkCMz/IMG-20260223-WA0087.jpg',
    'https://i.ibb.co/TDVdwrgY/Screenshot-20260215-170810-Whats-App.jpg',
    'https://i.ibb.co/N6vSmy27/Screenshot-20260215-170824-Whats-App.jpg',
    'https://i.ibb.co/n8sdbSM7/Screenshot-20260215-170831-Whats-App.jpg',
    'https://i.ibb.co/7NvmNgKB/Screenshot-20260215-171658-Whats-App.jpg',
    'https://i.ibb.co/x85341kr/Screenshot-20260215-171812-Whats-App.jpg',
    'https://i.ibb.co/Xkv5s6Yx/20260223-134409.jpg',
    'https://i.ibb.co/B2FmckTz/20260223-134414.jpg',
    'https://i.ibb.co/wrrMwF5f/20260223-134419.jpg',
    'https://i.ibb.co/P7M9gxC/20260223-134429.jpg',
    'https://i.ibb.co/RTNvWpZ6/20260223-134441.jpg',
    'https://i.ibb.co/bRyf644q/20260223-134451.jpg',
    'https://i.ibb.co/Pzmx3PC8/20260223-134501.jpg',
    'https://i.ibb.co/fJ72KGC/20260223-134531.jpg',
    'https://i.ibb.co/Tx9Cw7wm/20260223-134739.jpg',
    'https://i.ibb.co/3m4D1HmF/20260223-134744.jpg',
    'https://i.ibb.co/QvRTFc07/20260223-134826.jpg',
    'https://i.ibb.co/nNFTxYNX/20260223-134832.jpg'
];

function carregarFotos() {
    const grid = document.getElementById('gridFotos');
    grid.innerHTML = '';
    fotos.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Momento especial';
        img.className = 'foto-item';
        img.loading = 'lazy';
        img.dataset.index = index;
        img.addEventListener('click', () => abrirFoto(index));
        grid.appendChild(img);
    });
}

// Modal de foto expandida
const fotoModal = document.getElementById('fotoModal');
const fotoExpandida = document.getElementById('fotoExpandida');
const fotoAnterior = document.getElementById('fotoAnterior');
const fotoProximo = document.getElementById('fotoProximo');
let fotoAtualIndex = 0;

function abrirFoto(index) {
    fotoAtualIndex = index;
    fotoExpandida.src = fotos[fotoAtualIndex];
    fotoModal.style.display = 'flex';
}

fotoAnterior.addEventListener('click', () => {
    fotoAtualIndex = (fotoAtualIndex - 1 + fotos.length) % fotos.length;
    fotoExpandida.src = fotos[fotoAtualIndex];
});

fotoProximo.addEventListener('click', () => {
    fotoAtualIndex = (fotoAtualIndex + 1) % fotos.length;
    fotoExpandida.src = fotos[fotoAtualIndex];
});

// ---------- EFEITO COMPLETO AO ABRIR MENSAGEM ----------
function criarCoracao() {
    const coracao = document.createElement('div');
    coracao.innerHTML = '❤️';
    coracao.style.position = 'fixed';
    coracao.style.left = Math.random() * 100 + 'vw';
    coracao.style.top = '-10vh';
    coracao.style.fontSize = (Math.random() * 20 + 10) + 'px';
    coracao.style.opacity = Math.random() * 0.5 + 0.3;
    coracao.style.animation = 'cair 3s linear forwards';
    coracao.style.zIndex = '9999';
    coracao.style.pointerEvents = 'none';
    document.body.appendChild(coracao);
    
    setTimeout(() => {
        coracao.remove();
    }, 3000);
}

function mostrarMensagemFlutuante() {
    const frases = [
        '💕 Te amo, Lívia! 💕',
        '🌅 4 meses com você',
        '🐇 Coelhinha do meu coração',
        '✨ Você é meu pôr do sol',
        '🐭 Ratinha mais linda'
    ];
    
    const frase = frases[Math.floor(Math.random() * frases.length)];
    
    const msg = document.createElement('div');
    msg.innerHTML = frase;
    msg.style.position = 'fixed';
    msg.style.top = '30%';
    msg.style.left = '50%';
    msg.style.transform = 'translate(-50%, -50%) scale(0)';
    msg.style.background = 'linear-gradient(145deg, #ff7e5f, #feb47b)';
    msg.style.color = 'white';
    msg.style.padding = '15px 25px';
    msg.style.borderRadius = '50px';
    msg.style.fontSize = '20px';
    msg.style.fontWeight = 'bold';
    msg.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    msg.style.zIndex = '10000';
    msg.style.transition = 'transform 0.5s ease';
    msg.style.textAlign = 'center';
    msg.style.border = '2px solid white';
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
    
    setTimeout(() => {
        msg.style.transform = 'translate(-50%, -50%) scale(0)';
        setTimeout(() => msg.remove(), 500);
    }, 2500);
}

// Adicionar animação CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes cair {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Evento do envelope atualizado
envelope.addEventListener('click', () => {
    envelope.classList.toggle('aberto');
    
    if (envelope.classList.contains('aberto')) {
        // Chuva de corações
        for (let i = 0; i < 15; i++) {
            setTimeout(criarCoracao, i * 80);
        }
        
        // Mensagem flutuante após 0.5s
        setTimeout(mostrarMensagemFlutuante, 500);
        
        // Pequena vibração no celular (se suportado)
        if (window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate([50, 50, 50]);
        }
    }
});



// ---------- INICIALIZAÇÃO ----------
atualizarContadores();
gerarCalendario(mesAtual, anoAtual);
carregarSites();
carregarFotos();

