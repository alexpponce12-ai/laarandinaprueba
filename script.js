window.addEventListener("scroll", function () {
  const bar = document.getElementById("top-bar");

  if (window.scrollY > 200) {
    bar.classList.add("active");
  } else {
    bar.classList.remove("active");
  }
});

const track = document.getElementById('slider-track');
const area = document.getElementById('slider-area');
const cards = document.querySelectorAll('.drink-card');
let isDown = false, startX, scrollLeft = 0, currentTranslate = 0;

area.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - currentTranslate;
    track.style.transition = 'none';
});

window.addEventListener('mouseup', () => {
    isDown = false;
    currentTranslate = scrollLeft;
    track.style.transition = 'transform 0.5s cubic-bezier(0.2, 1, 0.3, 1)';
});

window.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    let walk = e.pageX - startX;
    const minScroll = -(track.scrollWidth - window.innerWidth / 2);
    if (walk > 0) walk = 0; if (walk < minScroll) walk = minScroll;
    
    scrollLeft = walk;
    track.style.transform = `translateX(${scrollLeft}px)`;

    const centerX = window.innerWidth / 2;
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (Math.abs(centerX - (rect.left + rect.width / 2)) < 180) card.classList.add('active');
        else card.classList.remove('active');
    });
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('active'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.addEventListener('mousemove', e => {
    const cursor = document.getElementById('cursor');
    if(cursor) { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; }
});
window.addEventListener('scroll', () => {
    const section = document.querySelector('.parallax-interaction');
    const imgIzq = document.getElementById('img-izq');
    const imgDer = document.getElementById('img-der');
    
    const sectionPos = section.getBoundingClientRect();
    const screenHeight = window.innerHeight;

    // Solo se ejecuta si la sección está visible
    if (sectionPos.top < screenHeight && sectionPos.bottom > 0) {
        
        // Calculamos el progreso del scroll dentro de la sección (0 a 1)
        // Ajustamos los valores para que el "choque" ocurra a mitad de la sección
        let progress = (screenHeight - sectionPos.top) / (screenHeight * 1.2);
        
        // Inicia en 100 (fuera) y baja hasta 0 (choque)
        // El multiplicador 150 controla la velocidad de entrada
        let moveValue = Math.max(10, 100 - (progress * 100));

        // Aplicamos el movimiento
        imgIzq.style.transform = `translateX(-${moveValue}vw)`;
        imgDer.style.transform = `translateX(${moveValue}vw)`;
        
        // Opcional: Añadir un pequeño rebote o escala al chocar
        if (moveValue <= 0) {
            imgIzq.style.filter = "drop-shadow(0 0 15px rgba(255,255,255,0.3))";
            imgDer.style.filter = "drop-shadow(0 0 15px rgba(255,255,255,0.3))";
        }
    }
});
function cambiarMenu(url, botonPresionado) {
    // 1. Buscamos el iframe
    const iframe = document.getElementById('pdf-viewer');
    
    if (iframe) {
        // Cambiamos la URL
        iframe.src = url;

        // 2. Gestionamos los botones
        const botones = document.querySelectorAll('.btn-menu');
        botones.forEach(btn => btn.classList.remove('active'));

        // 3. Marcamos el actual como activo
        botonPresionado.classList.add('active');
        
        console.log("Menú actualizado correctamente");
    } else {
        console.error("Error: No se encontró el elemento #pdf-viewer");
    }
}
// Lógica para revelar botellas en móvil al hacer scroll horizontal
const revelarBotellas = () => {
    const cards = document.querySelectorAll('.drink-card');
    const viewportWidth = window.innerWidth;

    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const centroCard = rect.left + rect.width / 2;
        const centroPantalla = viewportWidth / 2;

        // Si la botella está cerca del centro (margen de 100px)
        if (Math.abs(centroCard - centroPantalla) < 100) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
};

const indicador = document.querySelector('.indicador');

function mover(elemento) {
    // Ajusta la posición y el ancho de la cápsula dorada
    indicador.style.width = elemento.offsetWidth + "px";
    indicador.style.left = elemento.offsetLeft + "px";
}

// Iniciar la posición en el botón que tenga la clase 'active' al cargar
window.onload = () => {
    const itemActivo = document.querySelector('.nav-item.active');
    mover(itemActivo);
};


// Escuchar el scroll en el contenedor de las botellas
document.querySelector('.slider-viewport').addEventListener('scroll', revelarBotellas);
/* ACTIVADOR DE CHOQUE PARALLAX */
window.addEventListener('scroll', () => {
    const parallaxSection = document.querySelector('.parallax-interaction');
    if (parallaxSection) {
        const rect = parallaxSection.getBoundingClientRect();
        // Se activa cuando la sección está en el centro de la pantalla
        if (rect.top < window.innerHeight * 0.7 && rect.bottom > 0) {
            parallaxSection.classList.add('active-bg');
        } else {
            // Opcional: quitar la clase si quieres que se separen al salir
            parallaxSection.classList.remove('active-bg');
        }
    }
});
const burbuja = document.getElementById('burbuja-activa');

function moverBurbuja(elemento) {
    // Mover solo si estamos en PC
    if (window.innerWidth > 768) {
        burbuja.style.width = elemento.offsetWidth + "px";
        burbuja.style.left = elemento.offsetLeft + "px";
    }
    
    // Cambiar estado activo
    document.querySelectorAll('.item-arandina').forEach(i => i.classList.remove('activa'));
    elemento.classList.add('activa');

    // Cerrar menú si es celular
    if (window.innerWidth <= 768) {
        document.getElementById('menuListaArandina').classList.remove('abierta');
    }
}

function toggleArandinaMenu() {
    document.getElementById('menuListaArandina').classList.toggle('abierta');
}

// Posicionar la burbuja al inicio
window.onload = () => {
    const inicio = document.querySelector('.item-arandina.activa');
    if (inicio) moverBurbuja(inicio);
};
/* JS FEED INSTAGRAM */
(function() {
    const TOKEN = "TU_TOKEN_AQUI"; // <--- Tu llave mágica
    
    async function cargarFeedAesthetic() {
        const grid = document.getElementById('insta-feed-aesthetic');
        if (!grid) return;

        const url = `https://graph.instagram.com/me/media?fields=id,media_url,permalink,media_type&access_token=${TOKEN}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            grid.innerHTML = '';
            const posts = data.data.filter(p => p.media_type !== 'VIDEO').slice(0, 9);

            posts.forEach(post => {
                const item = document.createElement('div');
                item.className = 'insta-item-container';
                
                item.innerHTML = `
                    <img src="${post.media_url}" class="insta-img" alt="Post">
                    <div class="insta-overlay">
                        <a href="${post.permalink}" target="_blank" class="insta-view-btn">Ver post</a>
                    </div>
                `;
                grid.appendChild(item);
            });
        } catch (e) {
            grid.innerHTML = "<p>Incapaz de cargar la galería.</p>";
        }
    }

    document.addEventListener('DOMContentLoaded', cargarFeedAesthetic);
})();

document.addEventListener("DOMContentLoaded", function () {

  const track = document.querySelector(".slider-track");
  const cards = document.querySelectorAll(".drink-card");

  const next = document.querySelector(".arrow.right");
  const prev = document.querySelector(".arrow.left");

  if (!track || !cards.length) return;

  const style = window.getComputedStyle(track);
  const gap = parseInt(style.gap) || 0;

  const cardWidth = cards[0].offsetWidth + gap;

  let index = 0;

  function update() {
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    cards.forEach((card, i) => {
      card.classList.remove("active");
      if (i === index) {
        card.classList.add("active");
      }
    });
  }

  next.addEventListener("click", () => {
    if (index < cards.length - 1) {
      index++;
      update();
    }
  });

  prev.addEventListener("click", () => {
    if (index > 0) {
      index--;
      update();
    }
  });

  update(); // inicial

});
window.addEventListener("scroll", function() {
    const header = document.querySelector(".header");

    if (!header) return; // evita error si no existe

    if (window.scrollY > 300) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
