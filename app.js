/* ==========================================
   THE PINK SECRET
   Calendario de Anahí Sofía
   ========================================== */

const botonEntrar = document.getElementById("entrar");
const pantallaInicio = document.getElementById("inicio");
const pantallaBoutique = document.getElementById("boutique");
const calendario = document.getElementById("calendario");

// Año y mes del calendario
const ANIO = 2026;
const MES = 11; // Diciembre (enero = 0)

// Los 31 secretos de Anahí Sofía
const sorpresas = [
  {
    nombre: "La llave de los secretos",
    tipo: "Mensaje especial",
    icono: "🗝️",
    mensaje: "Todo gran secreto comienza con una pequeña llave. Hoy comienza una aventura preparada especialmente para ti."
  },
  {
    nombre: "Un lazo inesperado",
    tipo: "Accesorio",
    icono: "🎀",
    mensaje: "Hay pequeños detalles capaces de convertir cualquier día en uno maravilloso. ¡Esta sorpresa es para ti!"
  },
  {
    nombre: "El rincón de los sueños",
    tipo: "Actividad especial",
    icono: "🌷",
    mensaje: "Hoy tienes una misión: dedicar un ratito a hacer algo que te haga muy feliz."
  },
  {
    nombre: "La primera tentación",
    tipo: "Dulce sorpresa",
    icono: "🍓",
    mensaje: "¡Llegó el momento de consentir tu lado más dulce!"
  },
  {
    nombre: "El cajón de los deseos",
    tipo: "Mensaje especial",
    icono: "💌",
    mensaje: "Nunca dejes de imaginar cosas bonitas. Los pequeños sueños también merecen celebrarse."
  },
  {
    nombre: "Dulce misterio",
    tipo: "Chocolates",
    icono: "🍫",
    mensaje: "Una pequeña dosis de dulzura para hacer especial tu día."
  },
  {
    nombre: "Brillo de medianoche",
    tipo: "Belleza",
    icono: "✨",
    mensaje: "Hoy toca un poquito de brillo. ¡Que nunca falte tu luz!"
  },
  {
    nombre: "El secreto del espejo",
    tipo: "Mensaje especial",
    icono: "🪞",
    mensaje: "Frente al espejo siempre encontrarás a alguien que merece cosas bonitas: tú."
  },
  {
    nombre: "Una pequeña fantasía",
    tipo: "Regalo sorpresa",
    icono: "🧸",
    mensaje: "Los regalos más especiales son aquellos que llegan para sacarte una sonrisa."
  },
  {
    nombre: "El tesoro escondido",
    tipo: "Accesorio",
    icono: "💎",
    mensaje: "Un pequeño tesoro para alguien que merece detalles extraordinarios."
  },
  {
    nombre: "Susurros de terciopelo",
    tipo: "Belleza",
    icono: "💄",
    mensaje: "Un detalle bonito para añadir un poquito de magia a tu rutina."
  },
  {
    nombre: "Una travesura rosada",
    tipo: "Actividad divertida",
    icono: "💕",
    mensaje: "¡Hoy toca hacer algo espontáneo y divertido!"
  },
  {
    nombre: "El sobre encantado",
    tipo: "Carta especial",
    icono: "✉️",
    mensaje: "Dentro de este sobre hay palabras elegidas especialmente para ti."
  },
  {
    nombre: "Un capricho de azúcar",
    tipo: "Dulces",
    icono: "🍬",
    mensaje: "Porque los días bonitos también necesitan un poquito de azúcar."
  },
  {
    nombre: "La magia de los detalles",
    tipo: "Flores",
    icono: "🌹",
    mensaje: "Las cosas pequeñas también pueden guardar una magia inmensa."
  },
  {
    nombre: "El joyero de los sueños",
    tipo: "Joyería",
    icono: "📿",
    mensaje: "Un detalle delicado para guardar como un pequeño tesoro."
  },
  {
    nombre: "Una tarde maravillosa",
    tipo: "Actividad especial",
    icono: "☕",
    mensaje: "Hoy es perfecto para disfrutar de algo que te encante."
  },
  {
    nombre: "El secreto de la vitrina",
    tipo: "Regalo sorpresa",
    icono: "🎁",
    mensaje: "Hay algo especial esperando por ti detrás de esta vitrina."
  },
  {
    nombre: "Una escena de película",
    tipo: "Película",
    icono: "🎬",
    mensaje: "Prepara algo rico, ponte cómoda y disfruta de una película que te encante."
  },
  {
    nombre: "El misterio del corazón",
    tipo: "Mensaje especial",
    icono: "💗",
    mensaje: "Que nunca te falten motivos para sonreír y personas que te quieran bonito."
  },
  {
    nombre: "La habitación de los deseos",
    tipo: "Actividad especial",
    icono: "⭐",
    mensaje: "Escribe tres deseos que te gustaría cumplir. ¡Guárdalos con cariño!"
  },
  {
    nombre: "Un regalo inesperado",
    tipo: "Regalo sorpresa",
    icono: "🎀",
    mensaje: "¡Sorpresa! Hoy hay un pequeño detalle preparado para ti."
  },
  {
    nombre: "El jardín de los lazos",
    tipo: "Flores",
    icono: "🌸",
    mensaje: "Un jardín lleno de flores para recordarte lo especial que eres."
  },
  {
    nombre: "La noche más brillante",
    tipo: "Actividad especial",
    icono: "🌙",
    mensaje: "Hoy disfruta de una noche tranquila, bonita y llena de pequeños momentos felices."
  },
  {
    nombre: "Un secreto bajo el árbol",
    tipo: "Sorpresa navideña",
    icono: "🎄",
    mensaje: "La magia de estas fechas está en compartir, sorprender y disfrutar."
  },
  {
    nombre: "La melodía rosada",
    tipo: "Música",
    icono: "🎶",
    mensaje: "Hoy te toca escuchar una canción que te haga cantar, bailar o sonreír."
  },
  {
    nombre: "El rincón de las maravillas",
    tipo: "Regalo especial",
    icono: "🦋",
    mensaje: "Cada día puede esconder una pequeña maravilla. ¡Esta es la de hoy!"
  },
  {
    nombre: "Una última travesura",
    tipo: "Dulce sorpresa",
    icono: "🍭",
    mensaje: "¡Una pequeña travesura dulce antes de llegar al gran final!"
  },
  {
    nombre: "El secreto mejor guardado",
    tipo: "Mensaje especial",
    icono: "🔐",
    mensaje: "Hay detalles que se preparan con mucho cariño y este es uno de ellos."
  },
  {
    nombre: "La puerta número treinta",
    tipo: "Cuenta regresiva",
    icono: "🚪",
    mensaje: "¡Solo falta un día para descubrir el secreto más grande de la boutique!"
  },
  {
    nombre: "El gran secreto de Anahí",
    tipo: "Gran sorpresa final",
    icono: "👑",
    mensaje: "¡Llegaste al final de THE PINK SECRET! Gracias por descubrir cada uno de estos 31 pequeños momentos. Esta última sorpresa es la más especial de todas. ¡Feliz Navidad, Anahí Sofía!"
  }
];

/* ==========================================
   ENTRADA A LA BOUTIQUE
   ========================================== */

botonEntrar.addEventListener("click", () => {
  pantallaInicio.classList.add("oculto");
  pantallaBoutique.classList.remove("oculto");

  crearCalendario();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* ==========================================
   CONTROL DE FECHAS
   ========================================== */

function obtenerDiaDesbloqueado() {
  const ahora = new Date();

  const fechaActual = new Date(
    ahora.getFullYear(),
    ahora.getMonth(),
    ahora.getDate()
  );

  const inicio = new Date(ANIO, MES, 1);
  const final = new Date(ANIO, MES, 31);

  if (fechaActual < inicio) {
    return 0;
  }

  if (fechaActual > final) {
    return 31;
  }

  if (
    ahora.getFullYear() === ANIO &&
    ahora.getMonth() === MES
  ) {
    return ahora.getDate();
  }

  return 0;
}

/* ==========================================
   CREAR LOS 31 DÍAS
   ========================================== */

function crearCalendario() {
  calendario.innerHTML = "";

  const diaActual = obtenerDiaDesbloqueado();

  sorpresas.forEach((sorpresa, indice) => {
    const numeroDia = indice + 1;
    const bloqueado = numeroDia > diaActual;

    const tarjeta = document.createElement("button");

    tarjeta.className = "dia";

    tarjeta.type = "button";

    tarjeta.innerHTML = `
      <span class="icono">
        ${bloqueado ? "🔒" : sorpresa.icono}
      </span>

      <span class="numero">
        ${numeroDia}
      </span>

      <span class="nombre-dia">
        ${bloqueado ? "Secreto" : "Descubierto"}
      </span>
    `;

    if (bloqueado) {
      tarjeta.classList.add("bloqueado");
      tarjeta.disabled = true;
      tarjeta.title = "Esta sorpresa todavía no está disponible";
    } else {
      tarjeta.classList.add("abierto");

      tarjeta.addEventListener("click", () => {
        abrirSorpresa(numeroDia);
      });
    }

    calendario.appendChild(tarjeta);
  });
}

/* ==========================================
   ABRIR UNA SORPRESA
   ========================================== */

function abrirSorpresa(numero) {
  const sorpresa = sorpresas[numero - 1];

  if (!sorpresa) return;

  const ventana = document.createElement("div");

  ventana.className = "modal-sorpresa";

  ventana.innerHTML = `
    <div class="contenido-sorpresa">

      <button class="cerrar-sorpresa" aria-label="Cerrar">
        ×
      </button>

      <div class="caja-regalo">
        <div class="tapa-caja">🎀</div>
        <div class="caja-emoji">🎁</div>
      </div>

      <p class="numero-sorpresa">
        DÍA ${numero}
      </p>

      <h2>${sorpresa.nombre}</h2>

      <div class="separador">♡ ✧ ♡</div>

      <div class="icono-sorpresa">
        ${sorpresa.icono}
      </div>

      <p class="tipo-sorpresa">
        ${sorpresa.tipo}
      </p>

      <p class="mensaje-sorpresa">
        ${sorpresa.mensaje}
      </p>

      <button class="boton-cerrar">
        VOLVER A LA BOUTIQUE ♡
      </button>

    </div>
  `;

  document.body.appendChild(ventana);

  requestAnimationFrame(() => {
    ventana.classList.add("visible");
  });

  const cerrar = () => {
    ventana.classList.remove("visible");

    setTimeout(() => {
      ventana.remove();
    }, 300);
  };

  ventana.querySelector(".cerrar-sorpresa")
    .addEventListener("click", cerrar);

  ventana.querySelector(".boton-cerrar")
    .addEventListener("click", cerrar);

  ventana.addEventListener("click", (evento) => {
    if (evento.target === ventana) {
      cerrar();
    }
  });
}

/* ==========================================
   INICIALIZACIÓN
   ========================================== */

console.log("🎀 THE PINK SECRET está preparado.");
console.log("31 sorpresas cargadas para Anahí Sofía.");