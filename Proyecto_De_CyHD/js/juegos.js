// Minijuegos de cada tarjeta.
// Tipos: "preguntas" (cada reactivo tiene opciones) y "ordenar" (pasos en orden).

const juegos = {
  'tema-1': {
    tipo: 'preguntas',
    instruccion: 'Lee las oraciones de este párrafo y clasifica cada una.',
    categorias: ['Idea principal', 'Idea secundaria'],
    items: [
      { texto: 'La lectura crítica nos ayuda a no creer todo lo que vemos en internet.', respuesta: 0, explicacion: 'Es el mensaje más importante; las demás oraciones lo apoyan.' },
      { texto: 'Por ejemplo, permite detectar noticias falsas antes de compartirlas.', respuesta: 1, explicacion: 'Da un ejemplo de la idea principal.' },
      { texto: 'También ayuda a identificar quién escribió un texto y con qué intención.', respuesta: 1, explicacion: 'Amplía la idea principal con otro beneficio.' },
      { texto: 'Además, sirve para comparar varias fuentes antes de formarse una opinión.', respuesta: 1, explicacion: 'Explica otra forma en que se cumple la idea principal.' }
    ]
  },

  'tema-2': {
    tipo: 'preguntas',
    instruccion: '¿Es una fuente primaria o secundaria?',
    categorias: ['Primaria', 'Secundaria'],
    items: [
      { texto: 'El diario personal de alguien que vivió la Revolución Mexicana.', respuesta: 0, explicacion: 'Es un testimonio de primera mano.' },
      { texto: 'Un libro de texto que explica las causas de la Independencia.', respuesta: 1, explicacion: 'Se escribió después de los hechos y los analiza.' },
      { texto: 'Una entrevista a un testigo de un sismo.', respuesta: 0, explicacion: 'Recoge la experiencia directa de quien lo vivió.' },
      { texto: 'Una fotografía tomada durante una manifestación.', respuesta: 0, explicacion: 'Es un registro original del momento.' },
      { texto: 'Un artículo que analiza los resultados de varias investigaciones.', respuesta: 1, explicacion: 'Revisa y analiza información que otros ya produjeron.' }
    ]
  },

  'tema-3': {
    tipo: 'preguntas',
    instruccion: 'Elige la respuesta correcta.',
    items: [
      {
        texto: 'Tienes dos textos sobre el cambio climático. ¿Cuál de estas acciones es sintetizar?',
        opciones: [
          'Copiar los dos textos completos en tu cuaderno',
          'Reunir las ideas más importantes de ambos y organizarlas en un esquema',
          'Subrayar todas las oraciones de los dos textos'
        ],
        respuesta: 1,
        explicacion: 'Sintetizar es reunir y organizar lo esencial de uno o varios textos.'
      },
      {
        texto: '¿Cuáles son dos técnicas de síntesis?',
        opciones: [
          'El dictado y la copia',
          'El resumen y el esquema',
          'La lectura en voz alta y la memorización'
        ],
        respuesta: 1,
        explicacion: 'El resumen y el esquema se apoyan en la lectura comprensiva y el subrayado de las ideas clave.'
      }
    ]
  },

  'tema-4': {
    tipo: 'preguntas',
    instruccion: '¿Verdadero o falso?',
    categorias: ['Verdadero', 'Falso'],
    items: [
      { texto: 'Un resumen siempre es más corto que el texto original.', respuesta: 0, explicacion: 'Reducir el texto es justo lo que hace un resumen.' },
      { texto: 'En un resumen conviene copiar oraciones completas del texto.', respuesta: 1, explicacion: 'Un resumen se redacta con palabras propias.' },
      { texto: 'Un buen resumen conserva las ideas principales y respeta su jerarquía.', respuesta: 0, explicacion: 'Lo prioritario va por encima de lo secundario.' },
      { texto: 'Un resumen debe incluir todos los ejemplos y detalles del texto.', respuesta: 1, explicacion: 'Se elimina la información poco importante.' }
    ]
  },

  'tema-5': {
    tipo: 'preguntas',
    instruccion: 'Elige la respuesta correcta.',
    items: [
      {
        texto: 'Texto original de un autor imaginario: «Las redes sociales cambiaron la forma en que los jóvenes se informan» (López, 2022). ¿Cuál es una paráfrasis correcta?',
        opciones: [
          'Las redes sociales cambiaron la forma en que los jóvenes se informan (López, 2022).',
          'Los jóvenes ahora se enteran de las noticias de otra manera gracias a las redes sociales.',
          'Los jóvenes ahora se enteran de las noticias de otra manera gracias a las redes sociales (López, 2022).'
        ],
        respuesta: 2,
        explicacion: 'La paráfrasis cambia las palabras, conserva el significado y siempre lleva la cita del autor.'
      },
      {
        texto: '¿En qué se diferencia la paráfrasis del resumen?',
        opciones: [
          'La paráfrasis no necesita cita y el resumen sí',
          'La paráfrasis reformula sin acortar mucho el texto; el resumen siempre es más corto',
          'No hay diferencia, son lo mismo'
        ],
        respuesta: 1,
        explicacion: 'Ambos necesitan cita, pero solo el resumen reduce el texto de forma notable.'
      }
    ]
  },

  'tema-6': {
    tipo: 'preguntas',
    instruccion: '¿Cuáles de estas oraciones son una tesis?',
    categorias: ['Es tesis', 'No es tesis'],
    items: [
      { texto: 'El uso excesivo de redes sociales afecta el rendimiento escolar de los adolescentes.', respuesta: 0, explicacion: 'Es una oración completa y afirmativa que se puede defender.' },
      { texto: 'Las redes sociales.', respuesta: 1, explicacion: 'Es solo un tema, no una afirmación.' },
      { texto: '¿Las redes sociales afectan a los jóvenes?', respuesta: 1, explicacion: 'Una pregunta no es una tesis.' },
      { texto: 'Las escuelas deberían enseñar a verificar noticias en internet.', respuesta: 0, explicacion: 'Afirma una postura que se puede sustentar con razones y evidencia.' }
    ]
  },

  'tema-7': {
    tipo: 'preguntas',
    instruccion: 'Elige la respuesta correcta.',
    items: [
      {
        texto: 'Parafraseaste una idea del libro de Ana Ruiz, publicado en 2019. ¿Qué cita en el texto sigue el formato APA?',
        opciones: [
          '(Ana Ruiz, libro de 2019)',
          '(Ruiz, 2019)',
          'Ninguna, porque lo escribí con mis palabras'
        ],
        respuesta: 1,
        explicacion: 'En APA se escribe el apellido y el año. La paráfrasis también necesita cita.'
      },
      {
        texto: '¿Cuándo se usan comillas?',
        opciones: [
          'En una cita directa (textual)',
          'En una paráfrasis',
          'En un resumen'
        ],
        respuesta: 0,
        explicacion: 'Solo la cita directa lleva comillas; en la paráfrasis y el resumen no se usan, pero sí se cita al autor.'
      }
    ]
  },

  'tema-8': {
    tipo: 'preguntas',
    instruccion: '¿Es plagio o no?',
    categorias: ['Es plagio', 'No es plagio'],
    items: [
      { texto: 'Copiar un párrafo de una página web y entregarlo como tuyo.', respuesta: 0, explicacion: 'Presentas como propio el trabajo de otra persona.' },
      { texto: 'Parafrasear una idea y poner la cita del autor.', respuesta: 1, explicacion: 'Das crédito a la fuente.' },
      { texto: 'Cambiar algunas palabras de un texto sin mencionar al autor.', respuesta: 0, explicacion: 'La idea sigue siendo ajena y no se cita.' },
      { texto: 'Usar una cita textual entre comillas con su referencia.', respuesta: 1, explicacion: 'Es la forma correcta de usar palabras exactas de otro autor.' },
      { texto: 'Traducir un texto de otro idioma y presentarlo como tuyo sin citar.', respuesta: 0, explicacion: 'Traducir no te convierte en autor; hay que citar la fuente.' }
    ]
  },

  'tema-9': {
    tipo: 'ordenar',
    instruccion: 'Toca los pasos en el orden correcto para redactar un trabajo original.',
    pasos: [
      'Leer y analizar las fuentes',
      'Definir tu tesis',
      'Redactar con tus palabras, integrando citas y paráfrasis',
      'Agregar la lista de referencias'
    ],
    mostrar: [2, 0, 3, 1]
  }
};

function crear(etiqueta, clase, texto) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function crearBoton(clase, texto) {
  const boton = crear('button', clase, texto);
  boton.type = 'button';
  return boton;
}

function mensajeFinal(aciertos, total) {
  if (aciertos === total) return `¡Perfecto! ${aciertos} de ${total}. Dominas este tema.`;
  if (aciertos >= total / 2) return `Obtuviste ${aciertos} de ${total}. ¡Vas bien!`;
  return `Obtuviste ${aciertos} de ${total}. Repasa la información y vuelve a intentarlo.`;
}

function jugarPreguntas(datos, zona, terminar) {
  let respondidas = 0;
  let aciertos = 0;

  datos.items.forEach(function (item) {
    const opciones = item.opciones || datos.categorias;
    const fila = crear('div', 'juego-item');
    const botones = crear('div', item.opciones ? 'juego-opciones apiladas' : 'juego-opciones');
    const retro = crear('p', 'juego-retro');

    opciones.forEach(function (texto, indice) {
      const boton = crearBoton('opcion', texto);
      boton.addEventListener('click', function () {
        const bien = indice === item.respuesta;
        botones.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        boton.classList.add(bien ? 'correcta' : 'incorrecta');
        if (!bien) botones.children[item.respuesta].classList.add('correcta');
        retro.textContent = (bien ? '¡Correcto! ' : 'Incorrecto. ') + item.explicacion;
        retro.classList.add(bien ? 'bien' : 'mal');

        respondidas++;
        if (bien) aciertos++;
        if (respondidas === datos.items.length) terminar(mensajeFinal(aciertos, datos.items.length));
      });
      botones.append(boton);
    });

    fila.append(crear('p', 'juego-texto', item.texto), botones, retro);
    zona.append(fila);
  });
}

function jugarOrdenar(datos, zona, terminar) {
  let siguiente = 0;
  let errores = 0;
  const lista = crear('div', 'juego-opciones apiladas');
  const retro = crear('p', 'juego-retro');

  datos.mostrar.forEach(function (indice) {
    const boton = crearBoton('opcion paso', datos.pasos[indice]);
    boton.addEventListener('click', function () {
      if (indice === siguiente) {
        siguiente++;
        boton.disabled = true;
        boton.classList.add('correcta');
        boton.dataset.numero = siguiente;
        retro.textContent = '';
        if (siguiente === datos.pasos.length) {
          terminar(errores === 0
            ? '¡Perfecto! Ordenaste todos los pasos sin errores.'
            : `¡Lo lograste! Tuviste ${errores} ${errores === 1 ? 'error' : 'errores'}.`);
        }
      } else {
        errores++;
        boton.classList.remove('sacudir');
        void boton.offsetWidth;
        boton.classList.add('sacudir');
        retro.textContent = 'Ese paso todavía no va. Piensa qué se hace antes.';
        retro.className = 'juego-retro mal';
      }
    });
    lista.append(boton);
  });

  zona.append(lista, retro);
}

function montarJuego(tarjeta, datos) {
  const seccion = crear('section', 'juego');
  const zona = crear('div', 'juego-zona');
  const resultado = crear('p', 'juego-resultado');
  const reintentar = crearBoton('reintentar', 'Volver a jugar');
  resultado.setAttribute('aria-live', 'polite');
  reintentar.hidden = true;

  function iniciar() {
    zona.replaceChildren();
    resultado.textContent = '';
    reintentar.hidden = true;
    const terminar = function (mensaje) {
      resultado.textContent = mensaje;
      reintentar.hidden = false;
    };
    if (datos.tipo === 'ordenar') jugarOrdenar(datos, zona, terminar);
    else jugarPreguntas(datos, zona, terminar);
  }

  reintentar.addEventListener('click', iniciar);
  seccion.append(
    crear('h3', 'juego-titulo', 'Ponte a prueba'),
    crear('p', 'juego-instruccion', datos.instruccion),
    zona, resultado, reintentar
  );

  const referencias = tarjeta.querySelector('h3');
  tarjeta.insertBefore(seccion, referencias);
  iniciar();
}

document.querySelectorAll('.tarjeta').forEach(function (tarjeta) {
  const datos = juegos[tarjeta.id];
  if (datos) montarJuego(tarjeta, datos);
});
