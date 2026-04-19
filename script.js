function crearCorazonesFondo() {
    const f = document.getElementById('fondo-animado');
    for(let i=0; i<15; i++) {
        let c = document.createElement('div');
        c.innerHTML = "❤️"; c.classList.add('corazon-fondo');
        c.style.left = Math.random()*100+"vw";
        c.style.animationDuration = (Math.random()*5+5)+"s";
        f.appendChild(c);
    }
}
crearCorazonesFondo();

let nivel = 0;
let vaciado = null;
const pjIzq = document.getElementById('pj-izquierda');
const pjDer = document.getElementById('pj-derecha');
const relleno = document.getElementById('fill');
const modal = document.getElementById('modal');

function actualizar() {
    let n = Math.max(0, Math.min(nivel, 100));
    relleno.setAttribute('y', 30 - (n * 0.3));

    // VELOCIDAD PERFECTA Y SEGURO (Mantenida)
    let avance = n * 1.1; 
    pjIzq.style.transform = `translateX(${-150 + avance}px)`;
    pjDer.style.transform = `translateX(${150 - avance}px)`;

    if(n >= 100) {
        nivel = 100; clearInterval(vaciado);
        setTimeout(() => { if(nivel >= 100) modal.classList.add('visible'); }, 500);
    }
}

const clic = (e) => {
    if(nivel >= 100) return;
    
    const heartEl = document.getElementById('mainHeart');
    heartEl.classList.add('pulso');
    setTimeout(() => heartEl.classList.remove('pulso'), 200);
    
    nivel += 10;
    actualizar();
    
    const pos = e.touches ? e.touches[0] : e;
    crearEfectos(pos.clientX, pos.clientY);
    
    clearInterval(vaciado);
    vaciado = setInterval(() => {
        if(nivel > 0 && nivel < 100) { nivel -= 0.8; actualizar(); }
        else clearInterval(vaciado);
    }, 50);
};

// ESTA ES LA FUNCIÓN QUE CAMBIAMOS PARA QUE VUELVAN LOS EMOJIS
function crearEfectos(x, y) {
    // 1. EL SIGNO MÁS (Este se queda)
    const mas = document.createElement('div');
    mas.classList.add('signo-mas');
    mas.innerHTML = "+";
    mas.style.left = x + 'px';
    mas.style.top = y + 'px';
    document.body.appendChild(mas);
    setTimeout(() => mas.remove(), 800);

    // 2. EXPLOSIÓN DE EMOJIS (VUELVE EL EFECTO BONITO)
    const simbolos = ['❤️', '💖', '✨', '🌸', '💘', '🤍']; // Variedad de cositas
    for(let i=0; i<10; i++) { // Cantidad justa para que se vea bien y no se trabe
        const p = document.createElement('div');
        p.classList.add('particula');
        p.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)];
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        
        // Direcciones locas y rotación para el estallido
        p.style.setProperty('--dx', (Math.random()-0.5)*250+'px');
        p.style.setProperty('--dy', (Math.random()-0.5)*250+'px');
        p.style.setProperty('--dr', Math.random()*360+'deg'); // Girito

        document.body.appendChild(p);
        setTimeout(() => p.remove(), 800); // Tardan un poquito más en irse
    }
}

document.getElementById('mainHeart').addEventListener('mousedown', clic);
document.getElementById('mainHeart').addEventListener('touchstart', (e) => { e.preventDefault(); clic(e); });

// REPRODUCTOR
const audio = document.getElementById('musica');
const btnPlay = document.getElementById('btnPlay');
const barra = document.getElementById('barraProgreso');
const pLleno = document.getElementById('progresoLleno');

btnPlay.addEventListener('click', () => {
    if(audio.paused) {
        audio.play();
        btnPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M14,19H18V5H14M6,19H10V5H6V19Z" /></svg>';
    } else {
        audio.pause();
        btnPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8,5.14V19.14L19,12.14L8,5.14Z" /></svg>';
    }
});

barra.addEventListener('click', (e) => {
    const rect = barra.getBoundingClientRect();
    const x = e.clientX - rect.left;
    audio.currentTime = (x / rect.width) * audio.duration;
});

audio.addEventListener('timeupdate', () => {
    pLleno.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    document.getElementById('tiempoActual').textContent = formatear(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
    document.getElementById('tiempoTotal').textContent = formatear(audio.duration);
});

function formatear(s) {
    if(isNaN(s)) return "0:00";
    const m = Math.floor(s/60); const seg = Math.floor(s%60);
    return `${m}:${seg < 10 ? '0' : ''}${seg}`;
}

function cerrarModal() { 
    modal.classList.remove('visible'); audio.pause(); nivel = 0; actualizar(); 
    btnPlay.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8,5.14V19.14L19,12.14L8,5.14Z" /></svg>';
}