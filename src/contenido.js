// Todo lo personal está aquí. Edita este archivo y la página se actualiza sola.
export const contenido = {
  ella: 'mi amor', // su nombre o como le dices
  firma: 'Nacho',
  inicio: [2022, 7, 22], // año, mes, día

  apertura: {
    titulo: 'Pude haberte escrito solo una carta',
    texto: 'Pero quiero decirle al mundo entero que tengo a la mejor novia del mundo.',
  },

  declaracion: {
    titulo: 'Te amo mucho',
    textos: [
      'Te amo en los días grandes y en los días cualquiera. Te amo cuando hacemos planes y también cuando no hacemos nada.',
      'Por eso este regalo no viene en una caja. Es un lugar para guardar lo que hemos vivido, lo que siento por ti y todo lo que quiero que nos pase.',
    ],
  },

  cancion: {
    titulo: '2022',
    banda: 'Fother Muckers',
    archivo: './musica/2022.mp3', // deja el MP3 en public/musica con este nombre
    texto:
      'Esta canción ya existía antes de que empezáramos, y llevaba nuestro año en el título. Cada vez que suena, me acuerdo de ti. Ponla ahora y sigue bajando.',
    links: [
      ['Escuchar en Spotify', 'https://open.spotify.com/search/Fother%20Muckers%202022'],
      ['Buscar en YouTube', 'https://www.youtube.com/results?search_query=Fother+Muckers+2022'],
    ],
  },

  razones: [
    'Porque contigo un día cualquiera se vuelve mi día favorito.',
    'Porque tu risa me arregla el día.',
    'Porque eres la primera persona a la que quiero contarle todo.',
    'Porque me abrazas y se me pasa el apuro.',
    'Porque sueñas en grande y me invitas a soñar contigo.',
    'Porque después de cuatro años me sigues gustando igual o más.',
    'Porque contigo puedo ser yo, sin adornos.',
    'Porque me haces querer ser mejor.',
    'Porque hasta el silencio es cómodo si estás al lado.',
    'Porque cuando pienso en el futuro, siempre sales tú.',
    'Porque eres mi casa, estemos donde estemos.',
    'Porque eres tú. Con eso me basta.',
  ],

  origen: { codigo: 'SCL', ciudad: 'Santiago' },
  destinos: [
    { codigo: 'GIG', ciudad: 'Río de Janeiro', plan: 'Subir juntos al Pan de Azúcar y darte un beso cuando se ponga el sol.' },
    { codigo: 'FLN', ciudad: 'Florianópolis', plan: 'Una playa distinta cada día, de la mano y sin apuro.' },
    { codigo: 'SSA', ciudad: 'Salvador de Bahía', plan: 'Perdernos por las calles de colores del Pelourinho y bailar aunque no sepamos.' },
    { codigo: 'IGU', ciudad: 'Foz do Iguaçu', plan: 'Abrazarnos empapados frente a las cataratas.' },
  ],

  // Los viajes que siguen. "dibujo" elige la ilustración de src/Lugares.jsx
  mundo: [
    {
      dibujo: 'paris', lugar: 'París', teAmo: 'Je t’aime', idioma: 'en francés',
      texto: 'Quiero besarte frente a la Torre Eiffel, de noche, justo cuando se pone a brillar.',
      planes: ['Buscar el «te amo» en español en el muro de Montmartre', 'Caminar abrazados por la orilla del Sena', 'Desayunar croissants sin mirar la hora'],
      destinos: [
        { codigo: 'CDG', ciudad: 'París', plan: 'Subir a Montmartre de la mano y quedarnos a mirar la ciudad encendida.' },
        { codigo: 'NCE', ciudad: 'Niza', plan: 'Caminar junto al mar y dormir siesta en la playa.' },
        { codigo: 'SXB', ciudad: 'Estrasburgo', plan: 'Pasear por sus canales y volver un diciembre a ver los mercados de Navidad.' },
      ],
    },
    {
      dibujo: 'roma', lugar: 'Roma', teAmo: 'Ti amo', idioma: 'en italiano',
      texto: 'Quiero lanzar una moneda contigo en la Fontana di Trevi. Dicen que quien la lanza vuelve, y yo quiero volver contigo.',
      planes: ['Compartir una pasta en una mesa chiquitita', 'Ver el Coliseo al atardecer', 'Tomar helado hasta aburrirnos'],
      destinos: [
        { codigo: 'FCO', ciudad: 'Roma', plan: 'Caminar sin mapa hasta encontrar nuestra plaza favorita.' },
        { codigo: 'VCE', ciudad: 'Venecia', plan: 'Pasear en góndola y darte un beso debajo de cada puente.' },
        { codigo: 'FLR', ciudad: 'Florencia', plan: 'Ver el atardecer desde el Piazzale Michelangelo, abrazados.' },
        { codigo: 'NAP', ciudad: 'Nápoles', plan: 'Comer la mejor pizza de la vida y seguir a la costa de Amalfi.' },
      ],
    },
    {
      dibujo: 'grecia', lugar: 'Grecia', teAmo: 'Σ’ αγαπώ', idioma: 'en griego',
      texto: 'Quiero mirar el atardecer en Santorini con tu cabeza en mi hombro, y que no haya nada más que hacer.',
      planes: ['Bañarnos en el mar Egeo', 'Perdernos entre casas blancas y cúpulas azules', 'Cenar bajo las estrellas'],
      destinos: [
        { codigo: 'JTR', ciudad: 'Santorini', plan: 'Esperar el atardecer en Oia, los dos en silencio.' },
        { codigo: 'ATH', ciudad: 'Atenas', plan: 'Subir a la Acrópolis y cenar mirándola iluminada.' },
        { codigo: 'JMK', ciudad: 'Mykonos', plan: 'Perdernos por sus callecitas blancas y terminar en el mar.' },
        { codigo: 'HER', ciudad: 'Creta', plan: 'Arrendar un auto y parar en cada playa que nos guste.' },
      ],
    },
  ],

  planes: [
    ['22 de julio de 2022', 'Empezamos', 'El día que me cambió la vida.'],
    ['Navidad de 2026', 'Este regalo', 'Nuestra quinta Navidad juntos.'],
    ['Nuestro primer destino', 'Brasil', 'El primero de todos los viajes.'],
    ['Después', 'París, Roma y Grecia', 'En el orden que tú quieras.'],
    ['La fecha la ponemos los dos', 'Casarnos', 'Y elegirte de nuevo, delante de todos.'],
    ['Lo que queda de vida', 'Tú y yo', 'La parte que más me gusta.'],
  ],

  vales: [
    ['Un desayuno en la cama', 'Con lo que más te guste.'],
    ['Una noche de películas', 'Eliges tú, y yo no reclamo.'],
    ['Una cena a la luz de las velas', 'Cocino yo, o al menos lo intento.'],
    ['Una escapada de fin de semana', 'Para entrenar antes de Brasil.'],
    ['Un abrazo de emergencia', 'Este no vence nunca.'],
  ],

  // Para agregar fotos: déjalas en public/fotos y escribe por ejemplo
  // { src: './fotos/playa.jpg', texto: 'Nuestro primer verano', tam: 'grande' }
  // tam: grande (3 por fila), mediana (4 por fila) o ancha (2 por fila, horizontal)
  fotos: [
    { src: './fotos/beso-playa.jpg', texto: 'Mi lugar favorito es al lado tuyo.', tam: 'grande' },
    { src: './fotos/luces.jpg', texto: 'Las luces estaban lindas. Tú, más.', tam: 'grande' },
    { src: './fotos/mar.jpg', texto: 'Tú, yo y el mar.', tam: 'grande' },
    { src: './fotos/hombro.jpg', texto: 'Tu cabeza en mi hombro y no necesito nada más.', tam: 'mediana' },
    { src: './fotos/espejo.jpg', texto: 'Besos que quedan hasta en el espejo.', tam: 'mediana' },
    { src: './fotos/sol.jpg', texto: 'Hasta el sol te busca a ti.', tam: 'mediana' },
    { src: './fotos/mesa.jpg', texto: 'La mejor vista del restorán.', tam: 'mediana' },
    { src: './fotos/infancia-1.jpg', texto: '', tam: 'ancha' },
    { src: './fotos/infancia-2.jpg', texto: '', tam: 'ancha' },
  ],

  carta: [
    'Hacer páginas es lo mío, así que te hice una. Pero lo importante no es la página, es lo que quiero decirte.',
    'Te amo. Te amo mucho, y a veces siento que no te lo digo todo lo que debería. Desde ese 22 de julio de 2022 mi vida es más linda, y es por ti.',
    'En estos cuatro años aprendí que el amor también está en las cosas chicas: en preguntarnos cómo estuvo el día, en reírnos de lo mismo, en saber que el otro está. Contigo tengo eso, y lo cuido como lo más valioso que tengo.',
    'Quiero que conozcamos el mundo juntos. Que partamos por Brasil, que te robe un beso en París, que pidamos un deseo en Roma y que veamos caer el sol en Grecia. Pero la verdad es que el lugar me da lo mismo. Lo que quiero es mirar al lado y que estés tú.',
    'Y quiero que nos casemos. Quiero construir una casa, una rutina y una vida contigo. Quiero que un día miremos esta página y nos riamos de todo lo que ya cumplimos.',
    'Gracias por elegirme, por tu paciencia y por tu cariño. Gracias por estos cuatro años. Vamos por todos los que vienen.',
    'Feliz Navidad, mi amor. Te amo hoy y te voy a seguir amando mañana.',
  ],

  final: {
    titulo: 'Te elijo a ti, siempre',
    texto: 'Esta Navidad llega con luna llena. Si la ves, acuérdate de que te amo.',
  },
}
