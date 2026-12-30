import { updateGuides } from './afterparty.js'
import { level011, level421 } from './es-new-levels.js'
const [afterparty, winter, furniture] = updateGuides('es')

export default [
  {
    id: 1,
    title: 'Escape the Backrooms: Nivel 0',
    pageTitle: 'Guía Escape the Backrooms Nivel 0: El lobby (tutorial y secretos)',
    addressBar: 'level-0-the-lobby-Walkthrough',
    description:
      'Bienvenido a la guía definitiva para el nivel 0: El vestíbulo. Ya seas principiante o speedrunner, esta página cubre todo, desde las ubicaciones de las piezas de la escalera hasta la forma más segura de cruzar la sala de trampas.',
    imageUrl: '/images/levels/level-01.webp',
    imageAlt: 'Nivel 0 El vestíbulo',
    category: 'Niveles principales',
    isHome: true,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 0 - El vestíbulo',
      difficulty: 'Fácil',
      objectives:
        'Recoge 4 fragmentos de escalera, repara la escalera y encuentra la llave de escape.',
    },
    featured: [
      {
        title: 'Nivel 1',
        description: 'La Zona Habitable - El primer nivel con diversos ambientes.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 1',
        addressBar: 'level-1-the-habitable-zone',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 0 Mapa Guía completa',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía definitiva para el nivel 0: El vestíbulo. Ya seas principiante o speedrunner, esta página cubre.',
      keywords:
        'Nivel 0, Escape the Backrooms, El vestíbulo, Piezas de escalera, Bacterias, Mapa, Salida de ventilación, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía definitiva para el Nivel 0: El vestíbulo. Ya seas principiante o speedrunner, esta página cubre todo, desde las ubicaciones de las piezas de la escalera hasta la forma más segura de cruzar la sala de trampas.</p>\n  \n        <h2>Escape the Backrooms Video tutorial del nivel 0</h2>\n        <iframe src="https://www.youtube.com/embed/iC5-aFb7-ag" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Experiencia profesional:</strong> Tutorial realizado por un veterano con más de 5000 horas de juego.</li>\n          <li><strong>Última versión:</strong> Actualizado para la versión completa, que cubre todas las correcciones de errores actuales.</li>\n          <li><strong>Éxito garantizado:</strong> Demuestra la "regla de la mano derecha" para encontrar la salida en menos de 3 minutos.</li>\n        </ul>\n  \n        <h2>Escape the Backrooms Tutorial de texto de nivel 0</h2>\n        <p>Basado en la última versión del juego, aquí está la guía de texto detallada para escapar del lobby.</p>\n  \n        <h3>1. Estrategia: la regla de la mano derecha</h3>\n        <p>El nivel 0 es un laberinto interminable de papel tapiz amarillo. Para evitar perderse, utilice la regla de la mano derecha: </p>\n        <ul>\n          <li>Desde el punto de aparición, quédate en la pared derecha.</li>\n          <li>Sigue moviéndote hacia la derecha y rodeando el área inmediata.</li>\n          <li>Este es el método más consistente para encontrar todos los objetivos sin un mapa.</li>\n        </ul>\n        \n        <img src="/images/levels/level-01-01.webp" alt="Escape the Backrooms: Level 0 - The Right-Hand Rule" />\n  \n        <h3>2. Encontrar las piezas de la escalera</h3>\n        <p>Tu principal objetivo es reparar una escalera rota para llegar al conducto de ventilación. Debes recolectar 4 fragmentos de escalera esparcidos por el piso cerca de la intersección de aparición.</p>\n        <ul>\n          <li><strong>Pieza 1:</strong> Ubicado en la intersección principal delante de donde apareces.</li>\n          <li><strong>Pieza 2:</strong> Directamente delante de la primera pieza.</li>\n          <li><strong>Piezas 3 y 4:</strong> Continúe siguiendo la pared derecha cerca de la intersección; normalmente están detrás de las paredes divisorias.</li>\n        </ul>\n  \n        <img src="/images/levels/level-01-02.webp" alt="Escape the Backrooms: Level 0 - Finding the Ladder Pieces" />\n  \n        <h3>3. Recuperar la llave y desbloquear la salida</h3>\n        <p>Una vez que tengas las 4 piezas:</p>\n        <ol>\n          <li>Regresa a la escalera rota.</li>\n          <li>Interactúa para repararlo y subir.</li>\n          <li>Coge la llave de escape que se encuentra en el respiradero.</li>\n          <li>Déjate caer y continúa pegado a la pared derecha.</li>\n          <li>Ubique la puerta de madera y use la llave para desbloquearla.</li>\n        </ol>\n  \n        <img src="/images/levels/level-01-03.webp" alt="Escape the Backrooms: Level 0 - Retrieving the Key & Unlocking the Exit" />\n  \n        <h3>4. Cómo cruzar la sala de trampas (El Pozo)</h3>\n        <p>La siguiente habitación cuenta con un pozo profundo con una rejilla de vigas. No corras.</p>\n        <ul>\n          <li><strong>Para principiantes:</strong> Apóyate contra la pared izquierda (Mantén presionado Q). Espera a que tu personaje deje de balancearse y luego camina mientras te abrazas a la pared.</li>\n          <li><strong>Rescate multijugador:</strong> Si un compañero de equipo se cae, párate en la cima, apunta hacia abajo y presiona D + clic izquierdo para soltar una cuerda. Pueden presionar F para subir.</li>\n          <li><strong>Rescate en solitario:</strong> Si te caes solo, da la espalda a la pared de la que te caíste. Busque una flecha en el pilar y sígala hasta una puerta secreta que conduce al inicio.</li>\n        </ul>\n  \n        <img src="/images/levels/level-01-04.webp" alt="Escape the Backrooms: Level 0 - How to Cross the Trap Room (The Pit)" />\n  \n        <img src="/images/levels/level-01-05.webp" alt="Escape the Backrooms: Level 0 - Transition to Nivel 1" />\n  \n        <h3>5. Transición al nivel 1</h3>\n        <p>Después del foso, entrarás a un pasillo oscuro que conduce a una escalera.</p>\n        <ul>\n          <li><strong>Importante:</strong> Busque una linterna en el suelo cerca de las escaleras. Lo necesitarás para el siguiente nivel.</li>\n          <li>Ingrese al respiradero en la parte superior de las escaleras para pasar al Nivel 1: La Zona Habitable.</li>\n        </ul>\n  \n        <h2>Consejos y trucos para Escape the Backrooms Nivel 0</h2>\n        <ul>\n          <li><strong>Ajuste la configuración de Gamma:</strong> Antes de ingresar a las áreas oscuras (después del lobby), vaya a la configuración y aumente Gamma hasta 60% o más. Esto le permite ver sin el uso constante de la linterna.</li>\n          <li><strong>Resistencia infinita:</strong> En el nivel 0, tienes resistencia ilimitada. Incluso si la entidad Bacteria aparece (lo que ocurre en la marca de 3 minutos), no puede dejarte atrás. Sigue moviéndote.</li>\n          <li><strong> Corrección de errores: </strong> El antiguo error "Q-spam" para atravesar paredes y el error "volar sobre el pozo" se han corregido en la versión completa. Debes jugar el nivel legítimamente ahora.</li>\n          <li><strong>Perdón por errores:</strong> Si accidentalmente ingresas a un nivel que no era tu intención, la nueva actualización te permite darte la vuelta, abrir la puerta y regresar al nivel anterior.</li>\n        </ul>\n      ',
  },
  {
    id: 2,
    title: 'Escape the Backrooms: Nivel 1',
    pageTitle: 'Guía Escape the Backrooms Nivel 1: La zona habitable (tutorial y secretos)',
    addressBar: 'level-1-the-habitable-zone-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 1: La Zona Habitable. Este nivel introduce nuevas mecánicas como gestión de la cordura, entidades hostiles (Ladrones de piel) y un sótano oscuro donde un truco de configuración de gráficos puede salvarte la vida.',
    imageUrl: '/images/levels/level-02.webp',
    imageAlt: 'Escape the Backrooms: Nivel 1 - La zona habitable',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 1 - La zona habitable',
      difficulty: 'Media',
      objectives:
        'Encuentra 4 llaves, desbloquea la puerta central, navega por el sótano, busca salida',
    },
    featured: [
      {
        title: 'Nivel 0',
        description: 'El vestíbulo: el primer nivel con un laberinto de papel tapiz amarillo.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 0',
        addressBar: 'level-0-the-lobby',
      },
      {
        title: 'Nivel 2',
        description:
          'Pipe Dreams: un largo túnel lineal con peligros de vapor y persecución de Smiler.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 2',
        addressBar: 'level-2-pipe-dreams',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 1 Zona Habitable Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 1: La Zona Habitable. Este nivel introduce nuevas mecánicas como gestión de la.',
      keywords:
        'Nivel 1, Escape the Backrooms, La zona habitable, Ladrón de pieles, Código de ascensor, Agua de almendras, Visión de rayos X, Desbloqueo del centro, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 1: La Zona Habitable. Este nivel introduce nuevas mecánicas como gestión de la cordura, entidades hostiles (Ladrones de piel) y un sótano oscuro donde un truco de configuración de gráficos puede salvarte la vida.</p>\n  \n        <h2>Video tutorial del nivel 1</h2>\n        <iframe src="https://www.youtube.com/embed/e9sJpWs4iYc" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>truco del ascensor:</strong> Cómo engañar al ascensor para obtener agua de almendras gratis.</li>\n          <li><strong>Truco de visión de rayos:</strong> Una configuración profesional para ver en la oscuridad y encontrar la salida al instante.</li>\n          <li><strong>Desbloqueo de The Hub:</strong> Solución paso a paso para el rompecabezas de contraseñas de la computadora.</li>\n          <li><strong>Estrategia de entidad:</strong> Cómo atrapar fácilmente al ladrón de pieles.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>El nivel 1 tiene lugar en una enorme y oscura estructura de estacionamiento. Siga estos pasos para escapar de forma segura.</p>\n  \n        <h3>1. El código del ascensor y el truco del agua de almendras</h3>\n        <p>Para ingresar al Nivel 1, necesita un código de color de 4 dígitos.</p>\n        <ul>\n          <li><strong>El código:</strong> El código es aleatorio (por ejemplo, rojo, rojo, rojo, azul). Mire la nota adhesiva dentro del ascensor o pruebe combinaciones comunes.</li>\n          <li><strong>Truco secreto:</strong> Mientras las puertas del ascensor se cierran, corre de regreso al garaje. El ascensor "se irá" sin ti, pero el juego genera una botella de agua de almendras en la mesa dentro de la sala del ascensor. Cógelo: lo necesitarás para cordura.</li>\n        </ul>\n  \n        <img src="/images/levels/level-02-01.webp" alt="Escape the Backrooms: Nivel 1 - The Elevator Code & Almond Water Trick" />\n  \n        <img src="/images/levels/level-02-02.webp" alt="Escape the Backrooms: Nivel 1 - The Secret Trick" />\n  \n        <h3>2. Recogida de llaves (aparcamiento)</h3>\n        <p>El mapa tiene la forma de un cuadrado dentro de un cuadrado (carácter chino "回"). Tu objetivo es encontrar 4 llaves para desbloquear la puerta central.</p>\n        <ul>\n          <li><strong>Ubicaciones:</strong> Las llaves se generan aleatoriamente en los casilleros o en las mesas de las habitaciones laterales.</li>\n          <li><strong>El ladrón de pieles:</strong> Esta entidad deambula por el garaje. Tiene pasos pesados ​​y puede disfrazarse de compañero de equipo.</li>\n          <li><strong>Estrategia de combate:</strong> No te escondas. El ladrón de pieles no puede abrir puertas. Atráelo a una habitación, sal corriendo y cierra la puerta para atraparlo para siempre. Tienes una resistencia infinita, por lo que siempre puedes dejarla atrás.</li>\n        </ul>\n  \n        <img src="/images/levels/level-02-03.webp" alt="Escape the Backrooms: Nivel 1 - Collecting the Keys (Parking Garage)" />\n  \n        <h3>3. La sala médica y la cordura</h3>\n        <p> Vigila el ícono del cerebro en tu inventario. Si baja, tu visión se vuelve borrosa. Bebe agua de almendras o encuentra medicamentos en los casilleros para restaurarla. Una vez que tengas las 4 llaves, ve a la puerta central y gira la cerradura rápidamente (todos los jugadores deben interactuar si juegan en modo cooperativo).</p>\n  \n        <h3>4. El sótano (el truco de los "rayos X")</h3>\n        <p>Después del garaje, ingresas a un laberinto de sótano completamente oscuro.</p>\n        <ul>\n          <li><strong> Consejo profesional: </strong> Vaya a Configuración -> Gráficos y configure todo en "Mínimo". Esto elimina la oscuridad (proporcionándole visión nocturna) y le permite ver puertas a través de las paredes (visión de rayos X).</li>\n          <li><strong>Encontrar la salida:</strong> Busque la puerta de un ascensor. Suele estar en el segundo piso (lado derecho) o en el tercer piso (lado izquierdo). Con la configuración de gráficos "Mínimo", puede ver el contorno de la puerta a través de las paredes para confirmar el camino correcto sin revisar cada piso.</li>\n        </ul>\n  \n        <h3>5. Desbloqueo del concentrador (opcional pero recomendado)</h3>\n        <p>Antes de salir, puedes desbloquear un acceso directo a "The Hub".</p>\n        <ul>\n          <li><strong>El rompecabezas de contraseñas:</strong> Encuentra la puerta con el teclado. La pantalla de la computadora muestra 4 columnas de texto. Debe hacer clic en el texto de las primeras 3 columnas para que coincida exactamente con el texto de la 4ª columna.</li>\n          <li><strong>Encendido:</strong> Vaya a la trastienda y active los interruptores hasta que todas las luces se pongan verdes (normalmente funciona hacer clic como spam en el último interruptor).</li>\n          <li><strong>Ejecutar el programa: </strong> Vuelva a la PC y ejecute DOOR.EXE. Esto desbloquea la puerta de acceso directo permanente.</li>\n        </ul>\n  \n        <img src="/images/levels/level-02-05.webp" alt="Escape the Backrooms: Nivel 1 - Unlocking The Hub (Optional but Recommended)" />\n  \n        <h3>6. El túnel final</h3>\n        <p>El área final es un largo túnel de concreto con agujeros en los lados.</p>\n        <ul>\n          <li><strong>La salida:</strong> Pasa la entidad (tira de ella para fallar si es necesario). La salida es el tercer hoyo a la izquierda. Busque la luz blanca que emite.</li>\n        </ul>\n  \n        <h2>Consejos y trucos para la zona habitable</h2>\n        <ul>\n          <li><strong>Los gráficos bajos son muy potentes:</strong> En serio, cambiar los gráficos a "Bajo" en la sección oscura es el mayor cambio de juego. Convierte un laberinto aterrador en un paseo fácil.</li>\n          <li><strong>Los ladrones de pieles son tontos:</strong> Son rápidos pero no pueden interactuar con la mecánica. Usa puertas como armas para neutralizarlas temprano.</li>\n          <li><strong>La Sanidad Importa:</strong> Este es el primer nivel donde la Sanidad drena. Saquea todos los casilleros para obtener agua de almendras, incluso si aún no la necesitas.</li>\n          <li><strong>Puerta cooperativa:</strong> La puerta de 4 llaves requiere coordinación. Si juegas con amigos, cuenta atrás "3, 2, 1" y presiona E juntos.</li>\n        </ul>\n      ',
  },
  {
    id: 3,
    title: 'Escape the Backrooms: Nivel 2',
    pageTitle: 'Guía Escape the Backrooms Nivel 2: Pipe Dreams (tutorial y secretos)',
    addressBar: 'level-2-pipe-dreams-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 2: Pipe Dreams (también conocida como Área Pública Abandonada). Este nivel es un túnel largo y lineal que presenta ráfagas de vapor mortales y una aterradora secuencia de persecución con un "Smiler".',
    imageUrl: '/images/levels/level-03.webp',
    imageAlt: 'Escape the Backrooms: Nivel 2 - Sueños imposibles (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 2 - Sueños imposibles',
      difficulty: 'Difícil',
      objectives:
        'Navega por los peligros de vapor, sobrevive a persecución del Smiler, encuentra la salida',
    },
    featured: [
      {
        title: 'Nivel 1',
        description:
          'La zona habitable: estacionamiento con ladrones de piel y mecánicos de cordura.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 1',
        addressBar: 'level-1-the-habitable-zone',
      },
      {
        title: 'Nivel 3',
        description:
          'La Estación Eléctrica: Laberinto industrial oscuro con disyuntores y entidad Sabueso.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 3',
        addressBar: 'level-3-the-electrical-station',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 2 Pipe Dreams Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 2: Pipe Dreams (también conocida como Área Pública Abandonada). Este nivel es un túnel.',
      keywords:
        'Nivel 2, Escape the Backrooms, Pipe Dreams, Smiler, Peligro de vapor, Truco de resistencia, Correr y saltar, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 2: Pipe Dreams (también conocida como el Área Pública Abandonada). Este nivel es un túnel largo y lineal que presenta ráfagas de vapor mortales y una aterradora secuencia de persecución con un "Smiler".</p>\n  \n        <h2>Video tutorial del nivel 2</h2>\n        <iframe src="https://www.youtube.com/embed/6Ypd5PZsXBs" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Truco de resistencia:</strong> Cómo usar "Correr-Saltar" para ahorrar resistencia (antes de la persecución).</li>\n          <li><strong>Peligro de vapor:</strong> Advertencias críticas sobre las letales tuberías de vapor.</li>\n          <li><strong>persecución del Smiler:</strong> Una guía paso a paso para sobrevivir a la secuencia de persecución final.</li>\n          <li><strong>Linterna oculta:</strong> Ubicación de una linterna libre al comienzo del nivel.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>El nivel 2 es mucho más lineal que los niveles anteriores, pero requiere reflejos rápidos.</p>\n  \n        <h3>1. El inicio y la linterna oculta</h3>\n        <p> Apareces en un largo túnel de concreto con tuberías que recubren las paredes.</p>\n        <ul>\n          <li><strong>Dirección:</strong> Sólo hay un camino a seguir (siga las flechas de "ESTACIÓN"). El camino detrás de ti es un callejón sin salida.</li>\n          <li><strong>Linterna gratuita:</strong> Cuando empieces a correr, busca una pequeña rejilla o estante en el lado derecho al principio del túnel. A menudo hay una linterna allí. ¡Recógelo!</li>\n        </ul>\n  \n        <img src="/images/levels/level-03-01.webp" alt="Escape the Backrooms: Nivel 2 - The Start & Hidden Flashlight" />\n  \n        <h3>2. El largo plazo (gestión de la resistencia)</h3>\n        <p>Durante la primera mitad del nivel, nada te persigue. Sin embargo, debes controlar tu resistencia si estás corriendo.</p>\n        <ul>\n          <li><strong> Consejo profesional (correr-saltar): </strong> Mientras corres (Shift), presiona la barra espaciadora para saltar repetidamente. Esta técnica de "bunny hop" conserva la resistencia y te permite moverte más rápido durante más tiempo.</li>\n        </ul>\n  \n        <h3>3. El peligro del vapor</h3>\n        <p>A medida que avances, encontrarás una sección muy oscura con tuberías silbando ruidosamente.</p>\n        <ul>\n          <li><strong>Advertencia:</strong> Las ráfagas de vapor te matan instantáneamente.</li>\n          <li><strong>Estrategia:</strong> Usa tu linterna. Esté atento a los chorros de vapor que salen de las tuberías. Puedes agacharte debajo de ellos o pasar corriendo entre ráfagas. No toques las nubes de vapor blanco.</li>\n        </ul>\n  \n        <img src="/images/levels/level-03-02.webp" alt="Escape the Backrooms: Nivel 2 - The Steam Hazard" />\n  \n        <h3>4. La persecución del sonriente (resistencia infinita)</h3>\n        <p>Una vez que pase el área de vapor oscuro, escuchará un chirrido. Una entidad Smiler gigante aparecerá detrás de ti y comenzará a perseguirte.</p>\n        <ul>\n          <li><strong>Nueva mecánica:</strong> Durante esta persecución, el juego te brinda resistencia infinita. No se preocupe por descansar, simplemente mantenga presionada la tecla Mayús y RUN.</li>\n          <li><strong>No es necesario correr ni saltar:</strong> Dado que ahora tienes una resistencia infinita, simplemente correr normalmente es más seguro y fácil de controlar.</li>\n        </ul>\n  \n        <img src="/images/levels/level-03-03.webp" alt="Escape the Backrooms: Nivel 2 - The persecución del Smiler (Infinite Stamina)" />\n  \n        <h3>5. Encontrar la salida</h3>\n        <p>La persecución es intensa pero sencilla. Sigue corriendo recto por el túnel.</p>\n        <ul>\n          <li><strong>El Escape:</strong> Busque una puerta/agujero en la pared IZQUIERDA.</li>\n          <li><strong>Acción:</strong> Tan pronto como veas la abertura a la izquierda con una puerta, gira y corre. La puerta se cerrará de golpe detrás de ti, dejando afuera al Smiler.</li>\n        </ul>\n  \n        <h3>6. La confusión del "centro" (nota histórica)</h3>\n        <p>Es posible que veas señales de "Nivel 4" o "Nivel 5" en el lado derecho durante tu carrera.</p>\n        <ul>\n          <li><strong>Ignóralos:</strong> En la versión actual del juego, estos caminos están bloqueados o conducen a la muerte. El único camino válido es avanzar al Nivel 3 (La Estación Eléctrica).</li>\n        </ul>\n  \n        <h2>Consejos y trucos para soñar con quimeras</h2>\n        <ul>\n          <li><strong>El brillo ayuda:</strong> Si la sección de vapor está demasiado oscura, recuerda el truco del Nivel 1: aumenta la configuración de Gamma. Hace que sea mucho más fácil detectar los chorros de vapor.</li>\n          <li><strong>No mires atrás:</strong> Durante la persecución de Smiler, mirar hacia atrás te ralentiza y puede provocar que te estrelles contra las paredes. Confía en que está detrás de ti y concéntrate en el camino que tienes por delante.</li>\n          <li><strong>Escuche el audio:</strong> El silbido del vapor es su mejor indicador de advertencia incluso antes de verlo.</li>\n        </ul>\n      ',
  },
  {
    id: 4,
    title: 'Escape the Backrooms: Nivel 3',
    pageTitle: 'Guía Escape the Backrooms Nivel 3: La estación eléctrica (tutorial y secretos)',
    addressBar: 'level-3-the-electrical-station-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 3: La Estación Eléctrica. Este nivel es un laberinto industrial oscuro lleno de disyuntores, puertas cerradas y la peligrosa entidad Sabueso.',
    imageUrl: '/images/levels/level-04.webp',
    imageAlt: 'Escape the Backrooms: Nivel 3 - La estación eléctrica (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: true,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 3 - La estación eléctrica',
      difficulty: 'Difícil',
      objectives:
        'Encuentra 9 disyuntores, resuelve rompecabezas de cables, evita al perro, abre la puerta de salida',
    },
    featured: [
      {
        title: 'Nivel 2',
        description:
          'Pipe Dreams: túnel lineal largo con peligros de vapor y persecución de Smiler.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 2',
        addressBar: 'level-2-pipe-dreams',
      },
      {
        title: 'Nivel 4',
        description:
          'La oficina abandonada: complejo de oficinas tranquilo con peligros ambientales y acertijos para la memoria.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 4',
        addressBar: 'level-4-the-abandoned-office',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 3 Estación Eléctrica Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 3: La Estación Eléctrica. Este nivel es un laberinto industrial oscuro lleno de.',
      keywords:
        'Nivel 3, Escape the Backrooms, La estación eléctrica, Disyuntor, Sabueso, Fase de pared, Rompecabezas de cables, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 3: La Estación Eléctrica. Este nivel es un laberinto industrial oscuro lleno de disyuntores, puertas cerradas y la peligrosa entidad Sabueso.</p>\n  \n        <h2>Video tutorial del nivel 3</h2>\n        <iframe src="https://www.youtube.com/embed/JlcjsuhqqH8" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Ubicaciones de los disyuntores:</strong> Cómo encontrar los 9 disyuntores para abrir la salida.</li>\n          <li><strong>Fallo avanzado:</strong> Cómo atravesar paredes para accionar interruptores sin entrar en habitaciones peligrosas.</li>\n          <li><strong>Estrategia contra el Sabueso:</strong> Mecánicas actualizadas para el Sabueso (¡Advertencia de dificultad de Pesadilla!).</li>\n          <li><strong>Atajo de navegación:</strong> Un camino secreto para retroceder de forma segura entre áreas.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>Tu objetivo en el nivel 3 es encontrar y activar 9 disyuntores para encender la puerta de salida. El mapa está dividido en 3 fases/áreas.</p>\n  \n        <h3>1. El panel del disyuntor</h3>\n        <p>Al principio, verás un panel con 9 luces rojas.</p>\n        <ul>\n          <li><strong>Objetivo:</strong> Cada vez que accionas un interruptor en el laberinto, una luz se vuelve verde.</li>\n          <li><strong>Progreso:</strong> Una vez que las 9 luces están en verde, se abre la última puerta.</li>\n        </ul>\n  \n        <img src="/images/levels/level-04-01.webp" alt="Escape the Backrooms: Nivel 3 - The Circuit Breaker Panel" />\n  \n        <h3>2. Fase 1: Los primeros 3 rompedores</h3>\n        <p> Dirígete a la primera área. Revisa cada habitación cuidadosamente.</p>\n        <ul>\n          <li><strong>Truco de fase de pared:</strong> Algunas cajas de interruptores están ubicadas en paredes compartidas con el pasillo. ¡No siempre es necesario abrir la puerta! Intenta caminar hacia la pared y presionar E a ciegas; a menudo puedes accionar el interruptor a través de la pared de ladrillos, ahorrando tiempo y evitando entidades.</li>\n          <li><strong>El Sabueso (perro):</strong> Te encontrarás con una entidad parecida a un perro.</li>\n          <li><strong> Dificultad normal: </strong> Ilumina con tu linterna para cegarlo. Gimoteará y huirá. Puedes hacer esto varias veces.</li>\n          <li><strong>Dificultad Pesadilla:</strong> ADVERTENCIA: Solo puedes cegar al Sabueso UNA VEZ. Después de eso, se vuelve inmune a la luz. ¡No desperdicies tu flash!</li>\n        </ul>\n  \n        <img src="/images/levels/level-04-05.webp" alt="Escape the Backrooms: Nivel 3 - Phase 1" />\n  \n        <h3>3. Fase 2: El rompecabezas del artículo y la tarjeta de acceso</h3>\n        <p>Después de encender las primeras 3 lámparas, se abre una puerta a la siguiente área.</p>\n        <ul>\n          <li><strong>Saqueo:</strong> Revisa los estantes en busca de agua de almendras y baterías de linterna. La cordura se agota rápidamente aquí.</li>\n          <li><strong>Gestión de inventario:</strong> Presione 1, 2 o 3 para asignar elementos a su barra de acceso rápido. Debes colocar elementos en las ranuras para usarlos.</li>\n          <li><strong>El rompecabezas del interruptor:</strong> Encontrarás una caja de interruptores con cables de colores (rojo, azul, amarillo, etc.). Debes cortar/conectar cables según una pista cercana o simplemente prueba y error hasta que la luz se vuelva verde.</li>\n        </ul>\n  \n        <img src="/images/levels/level-04-02.webp" alt="Escape the Backrooms: Nivel 3 - Phase 2: The Item & Keycard Puzzle" />\n  \n        <img src="/images/levels/level-04-03.webp" alt="Escape the Backrooms: Nivel 3 - Phase 2: The Item & Keycard Puzzle" />\n  \n        <img src="/images/levels/level-04-04.webp" alt="Escape the Backrooms: Nivel 3 - Phase 2: The Item & Keycard Puzzle" />\n  \n        <h3>4. Fase 3: La persecución del perro y el atajo</h3>\n        <p>La última zona es la más peligrosa.</p>\n        <ul>\n          <li><strong>El Sabueso "Invisible":</strong> En la nueva actualización, el Sabueso no desaparece. Deambula por los pasillos.</li>\n          <li><strong>Señales de audio:</strong> Escuche gruñidos o pasos. Si lo escuchas, apaga tu linterna y agáchate, o prepárate para cegarlo (si no has usado tu única carga).</li>\n          <li><strong>El atajo:</strong> Una vez que hayas despejado las habitaciones traseras, busca una puerta lateral que regrese al área de la Fase 2. Esta es una ruta más segura que caminar todo el camino de regreso por el pasillo principal infestado de perros.</li>\n        </ul>\n  \n        <h3>5. La salida</h3>\n        <p>Regrese al panel principal donde comenzó.</p>\n        <ul>\n          <li><strong>Compruebe las luces:</strong> Confirme que las 9 luces estén verdes.</li>\n          <li><strong>Escape:</strong> La gran puerta metálica al lado del panel ahora estará abierta. Corre por el túnel para llegar al nivel 4: La oficina abandonada.</li>\n        </ul>\n  \n        <h2>Consejos y trucos para el nivel 3</h2>\n        <ul>\n          <li><strong>Gamma es tu amiga:</strong> Este nivel es extremadamente oscuro. Sube el brillo/gamma para detectar perros temprano.</li>\n          <li><strong>Ahorre batería:</strong> Las baterías de las linternas son escasas. Apaga la luz cuando estés en una habitación segura o corriendo de regreso al inicio.</li>\n          <li><strong>No luches contra el Sabueso innecesariamente:</strong> Si ves al Sabueso a lo lejos, simplemente retrocede. Solo haz brillar tu luz si carga hacia ti.</li>\n          <li><strong>Estrategia cooperativa:</strong> Sepárense para encontrar enemigos más rápido, pero permanezcan en parejas para cuidarse mutuamente contra el Sabueso.</li>\n        </ul>\n      ',
  },
  {
    id: 5,
    title: 'Escape the Backrooms: Nivel 4',
    pageTitle: 'Guía Escape the Backrooms Nivel 4: La oficina abandonada (tutorial y secretos)',
    addressBar: 'level-4-the-abandoned-office-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 4: La Oficina Abandonada. Este nivel es un complejo de oficinas tranquilo y misterioso. Si bien carece de monstruos agresivos que te persigan, presenta peligros ambientales mortales y acertijos de memoria.',
    imageUrl: '/images/levels/level-05.webp',
    imageAlt: 'Escape the Backrooms: Nivel 4 - La oficina abandonada (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: true,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 4 - La oficina abandonada',
      difficulty: 'Media',
      objectives:
        'Resuelva acertijos de máquinas expendedoras, evite entidades de ventana, evite cámaras de seguridad, encuentre salidas',
    },
    featured: [
      {
        title: 'Nivel 3',
        description:
          'La Estación Eléctrica: Laberinto industrial oscuro con disyuntores y entidad Sabueso.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 3',
        addressBar: 'level-3-the-electrical-station',
      },
      {
        title: 'Nivel 5',
        description:
          'Terror Hotel: hotel vintage surrealista con rompecabezas de la edad, cultivo de gelatina de polilla y error de reinicio.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 5',
        addressBar: 'level-5-terror-hotel',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 4 Oficina Abandonada Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 4: La Oficina Abandonada. Este nivel es un complejo de oficinas tranquilo y.',
      keywords:
        'Nivel 4, Escape the Backrooms, La Oficina Abandonada, Rompecabezas de Máquinas Expendedoras, Entidad de Ventana, Cámara de Seguridad, Palanca, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 4: La Oficina Abandonada. Este nivel es un complejo de oficinas tranquilo y misterioso. Si bien carece de monstruos agresivos que te persigan, presenta peligros ambientales mortales y acertijos de memoria.</p>\n  \n        <h2>Video tutorial del nivel 4</h2>\n        <iframe src="https://www.youtube.com/embed/5IO2o0TgH5k" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Rompecabezas de máquina expendedora:</strong> Cómo resolver el código sin adivinar.</li>\n          <li><strong>Entidades de ventana:</strong> Por qué nunca deberías acercarte a las ventanas.</li>\n          <li><strong>Trampa de The Hub:</strong> Advertencia sobre la salida falsa y cómo regresar si te pierdes.</li>\n          <li><strong>Sigilo ante cámaras:</strong> Cómo omitir el sistema de seguridad y restablecer la alarma.</li>\n          <li><strong>Secreto de la palanca:</strong> Ubicación de un respiradero oculto/huevo de Pascua al final.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>El nivel 4 requiere observación. Debes contar objetos para desbloquear puertas y usar el sigilo para evitar alarmas de seguridad.</p>\n  \n        <h3>1. Windows (advertencia de trampa) </h3>\n        <p>A Al ingresar a los pasillos de la oficina, verá ventanas con lluvia/oscuridad afuera.</p>\n        <ul>\n          <li><strong>PELIGRO:</strong> No acercarse a las ventanas. Hay Entidades de Ventana escondidas detrás del cristal. Si te acercas demasiado, te agarrarán y te matarán instantáneamente. Quédate en el medio del pasillo.</li>\n        </ul>\n  \n        <img src="/images/levels/level-05-01.webp" alt="Escape the Backrooms: Nivel 4 - The Windows (Trap Warning)" />\n  \n        <h3>2. El rompecabezas de la máquina expendedora</h3>\n        <p>Para progresar, encontrará puertas cerradas controladas por máquinas expendedoras con teclados.</p>\n        <ul>\n          <li><strong>El mecánico:</strong> Mire alrededor de la habitación inmediata. Necesitas contar objetos específicos: Sillas (Taburetes), Mesas o Dispensadores de Agua.</li>\n          <li><strong>Resolviendo el código:</strong></li>\n          <li>Compruebe el ícono en la máquina expendedora (por ejemplo, una imagen de una mesa).</li>\n          <li>Cuenta cuántos de ese artículo hay en la habitación.</li>\n          <li>Presione el número correspondiente en el teclado.</li>\n          <li><strong> Consejo profesional: </strong> A veces los objetos se esconden detrás de pilares. Si no puedes encontrar el número exacto, ¡simplemente aplica fuerza bruta! Pruebe con los números más probables (normalmente entre 3 y 8) hasta que se abra la puerta.</li>\n        </ul>\n  \n        <img src="/images/levels/level-05-02.webp" alt="Escape the Backrooms: Nivel 4 - The Vending Machine Puzzle" />\n  \n        <h3>3. Navegación: la regla de la mano derecha</h3>\n        <p>El laberinto de la oficina es repetitivo.</p>\n        <ul>\n          <li><strong>Estrategia:</strong> Al igual que en los niveles anteriores, seguir la regla de la mano derecha (abrazarse a la pared derecha) es la forma más efectiva de navegar por las habitaciones aleatorias sin desorientarse.</li>\n        </ul>\n  \n        <img src="/images/levels/level-05-03.webp" alt="Escape the Backrooms: Nivel 4 - The Right-Hand Rule" />\n  \n        <h3>4. La "trampa" del cubo </h3>\n        <p>Puede encontrar una puerta con la etiqueta "The Hub".</p>\n        <ul>\n          <li><strong>Advertencia:</strong> NO ingrese a The Hub a menos que desee retroceder. Aún no es la salida para este nivel.</li>\n          <li><strong>Cómo escapar:</strong> Si ingresas accidentalmente a The Hub, busca una puerta marcada con el número "4". Esto lo llevará de regreso al inicio del Nivel 4 para que pueda intentarlo nuevamente.</li>\n        </ul>\n  \n        <h3>5. Las cámaras de seguridad</h3>\n        <p>La sección final involucra un largo pasillo monitoreado por cámaras de seguridad.</p>\n        <ul>\n          <li><strong>La amenaza:</strong> Si una cámara te detecta, se pone roja, suena una alarma y la puerta de salida se bloquea.</li>\n          <li><strong>Sigilo:</strong> Muévete con cuidado. Péguese a las paredes (puntos ciegos).</li>\n          <li><strong>Botón de reinicio:</strong> Si activa la alarma, no entre en pánico. Corre hasta el final del pasillo o busca una habitación con el botón "Restablecer cámara". Presiónelo para apagar la alarma y desbloquear la puerta nuevamente.</li>\n        </ul>\n        \n        <img src="/images/levels/level-05-04.webp" alt="Escape the Backrooms: Nivel 4 - The Security Cameras" />\n  \n        <img src="/images/levels/level-05-05.webp" alt="Escape the Backrooms: Nivel 4 - The Security Cameras" />\n  \n        <h3>6. El secreto de la salida y la palanca</h3>\n        <p>Después de pasar las cámaras, encontrará una habitación con una puerta de salida y un respiradero en la pared.</p>\n        <ul>\n          <li><strong>La salida:</strong> Pasa por la puerta para pasar al siguiente nivel (The Terror Hotel).</li>\n          <li><strong>Easter Egg:</strong> Si todavía tienes la palanca (que se encuentra en niveles o casilleros anteriores), puedes abrir el respiradero cerca del piso para obtener un atajo secreto/huevo de Pascua que te lleve de regreso al inicio (opcional).</li>\n        </ul>\n  \n        <h2>Consejos y trucos para el nivel 4</h2>\n        <ul>\n          <li><strong>Agua de almendras:</strong> ¡Saquea las máquinas expendedoras! Después de ingresar el código, la máquina suele dispensar agua de almendras. Abastecete aquí, ya que necesitarás cordura para el nivel 5.</li>\n          <li><strong>Escuche:</strong> El ruido ambiental es bajo. Escuche el zumbido de las cámaras para saber cuándo se acerca al sector de seguridad.</li>\n          <li><strong>No te apresures:</strong> A diferencia del nivel Pipe Dreams, aquí tienes tiempo. Cuente con cuidado y revise las esquinas en busca de botín.</li>\n        </ul>\n      ',
  },
  {
    id: 6,
    title: 'Escape the Backrooms: Hotel Terror Nivel 5',
    pageTitle: 'Guía Escape the Backrooms Nivel 5: Terror Hotel (Tutorial y secretos)',
    addressBar: 'level-5-terror-hotel-Walkthrough',
    description:
      'Bienvenido a la guía definitiva para el Nivel 5: Terror Hotel. Este nivel es un hotel antiguo y surrealista que pone a prueba tu cordura y paciencia. Está dividido en distintas etapas, comenzando desde un misterioso pasillo de retratos y terminando en una sala de calderas infestada de criaturas.',
    imageUrl: '/images/levels/level-06.webp',
    imageAlt: 'Escape the Backrooms: Nivel 5 - Terror Hotel (Tutorial y secretos)',
    category: 'Niveles principales',
    isHome: true,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 5 - Hotel del terror',
      difficulty: 'Media',
      objectives:
        'Resuelve rompecabezas de edad, gelatina de polilla de granja, cambia por 3 llaves, desbloquea el ascensor de salida',
    },
    featured: [
      {
        title: 'Nivel 4',
        description:
          'La oficina abandonada: complejo de oficinas tranquilo con peligros ambientales y acertijos para la memoria.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 4',
        addressBar: 'level-4-the-abandoned-office',
      },
      {
        title: 'Nivel 5.5',
        description:
          'The Beverly Room: subnivel secreto con rompecabezas de buzón y entidad Sabueso.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 5.5',
        addressBar: 'level-5-5-the-beverly-room',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 5 Terror Hotel Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía definitiva para el Nivel 5: Terror Hotel. Este nivel es un hotel antiguo y surrealista que pone a prueba.',
      keywords:
        'Nivel 5, Escape the Backrooms, Terror Hotel, Age Puzzle, Moth Jelly, Restart Glitch, Polilla de la muerte, Secret Wall, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía definitiva para el Nivel 5: Terror Hotel. Este nivel es un hotel antiguo y surrealista que pone a prueba tu cordura y paciencia. Está dividido en distintas etapas, comenzando desde un misterioso pasillo con retratos y terminando en una sala de calderas infestada de criaturas.</p>\n  \n        <h2>Video tutorial del nivel 5</h2>\n        <iframe src="https://www.youtube.com/embed/_ebQrXMMcb8" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>El rompecabezas de la edad:</strong> Cómo navegar por el "Salón de los Retratos" (de jóvenes a mayores).</li>\n          <li><strong>El error de reinicio:</strong> Un truco de nivel divino para saltarse la animación final de desbloqueo de la puerta.</li>\n          <li><strong>Moth Jelly Farming:</strong> Estadísticas detalladas sobre este poderoso elemento y dónde encontrarlo.</li>\n          <li><strong>Muro secreto:</strong> Un muro oculto por el que puedes atravesar para obtener un atajo.</li>\n        </ul>\n  \n        <h2>Etapa 1: El Salón de los Retratos (El rompecabezas de la edad)</h2>\n        <p>Cuando ingresas por primera vez al Nivel 5, te encuentras en un pasillo de hotel limpio y alfombrado, lleno de retratos en las paredes.</p>\n        <ul>\n          <li><strong>The Mechanic:</strong> No puedes simplemente ejecutarlo al azar. El diseño del hotel se repite si vas por el camino equivocado.</li>\n          <li><strong>La solución:</strong> Debes seguir el camino del "Envejecimiento". Mira los cuadros al lado de las puertas o en las paredes. Síguelos en este orden:</li>\n          <li>Niña (Infancia)</li>\n          <li>Adulto joven (hombre/mujer en su mejor momento)</li>\n          <li>De mediana edad (Madurando)</li>\n          <li>Encia avanzada (Vejez)</li>\n          <li><strong>El objetivo:</strong> Una vez que llegue al retrato final de "Ancianos", la puerta cercana se desbloqueará, lo que le permitirá acceder al área principal del hotel (el vestíbulo y la sala de calderas).</li>\n        </ul>\n  \n        <img src="/images/levels/level-06-01.webp" alt="Escape the Backrooms: Nivel 5 - The Hall of Portraits (The Age Puzzle)" />\n  \n        <h2>Etapa 2: La caza de la polilla (objetivo principal)</h2>\n        <p>El área principal es más oscura y está llena de zumbidos. Tu objetivo es recolectar 3 llaves para desbloquear el ascensor final.</p>\n        <ul>\n          <li><strong>La tarea:</strong> No hay llaves por ahí. Debes intercambiar por ellos.</li>\n          <li><strong>El comerciante:</strong> Ubique una ventana de servicio (mostrador de recepción) con un timbre. La entidad interna exige Moth Jelly.</li>\n          <li><strong>Tipo de cambio:</strong> 1 polilla Jelly = 1 clave. Necesitas hacer esto 3 veces.</li>\n        </ul>\n  \n        <img src="/images/levels/level-06-02.webp" alt="Escape the Backrooms: Nivel 5 - The Polilla Hunt (Main Objective)" />\n  \n        <h3>Cómo atrapar polillas mortales</h3>\n        <ul>\n          <li><strong>Encuentre suministros:</strong> Busque latas de insecticida en aerosol en mesas o estantes.</li>\n          <li><strong>Localizar polillas:</strong> Busque en los pasillos y habitaciones polillas de la muerte (polillas macho pequeñas) volando cerca de las luces del techo.</li>\n          <li><strong>Rocíelos:</strong> Utilice el spray sobre una polilla. Soltará un objeto morado llamado Moth Jelly.</li>\n          <li><strong>Lógica de reaparición:</strong> Si no puedes encontrar polillas, no te preocupes. El juego los reaparece aleatoriamente después de que matas a uno. Sigue dando vueltas por el área.</li>\n        </ul>\n  \n        <h2>Etapa 3: El muro secreto y estadísticas de gelatina de polilla</h2>\n        <p>El nivel 5 tiene secretos ocultos que pueden ayudarte a sobrevivir.</p>\n  \n        <h3>El secreto del "quinto ladrillo" (fase de pared)</h3>\n        <p>AComo se muestra en el vídeo (alrededor de 01:37), hay un lugar específico en el pasillo del hotel.</p>\n        <ul>\n          <li><strong>Ubicación:</strong> Cerca del área de la ventana de operaciones.</li>\n          <li><strong>El secreto:</strong> Si cuentas hasta el quinto ladrillo en una sección de pared específica, puedes atravesarlo directamente. Se trata de un "muro fantasma" que actúa como un atajo entre áreas, lo que le ahorra tiempo al tener que recorrer el largo camino.</li>\n        </ul>\n  \n        <h3>Moth Jelly: Estadísticas del artículo</h3>\n        <p>Moth Jelly no es sólo un objeto de misión; es un beneficio consumible.</p>\n        <ul>\n          <li><strong>Restauración de cordura:</strong> Consumirlo restaura aproximadamente un 40% de cordura (miembros superiores). Es casi tan bueno como el agua de almendras (que restaura el 50%).</li>\n          <li><strong>Speed ​​Boost:</strong> Proporciona 11 segundos de resistencia infinita y mayor velocidad de movimiento.</li>\n          <li><strong>Estrategia:</strong> ¡Cultiva jaleas adicionales antes de partir! Son invaluables para escapar de entidades en el Nivel 6.</li>\n        </ul>\n  \n        <img src="/images/levels/level-06-04.webp" alt="Escape the Backrooms: Nivel 5 - The "5th Brick" Secret (Wall Phase)" />\n  \n        <h2>Etapa 4: El escape (fallo versus legítimo)</h2>\n        <p>Ouna vez que hayas recogido las llaves, deberás marcharte.</p>\n  \n        <h3>Opción A: El error "Reiniciar" (Speedrun Strat)</h3>\n        <ul>\n          <li><strong>Condición:</strong> Funciona solo en los modos Fácil/Normal (donde el botón "Reiniciar nivel" está activo).</li>\n          <li><strong>El truco:</strong> Después de cambiar por las 3 llaves, NO corras hacia la puerta final. En su lugar, presione Esc y haga clic en "Nivel de reinicio".</li>\n          <li><strong>El resultado:</strong> El juego falla. Cuando el nivel se vuelva a cargar, la última puerta del ascensor estará abierta de par en par. Puedes simplemente entrar y terminar el nivel instantáneamente sin realizar la secuencia de desbloqueo.</li>\n        </ul>\n  \n        <h3>Opción B: La forma legítima</h3>\n        <ul>\n          <li><strong>Condición:</strong> Modos Difícil/Pesadilla.</li>\n          <li><strong>Acción:</strong> Tome las 3 llaves de las grandes puertas dobles/ascensor al final del pasillo principal.</li>\n          <li><strong>Unlock:</strong> Utilice las llaves para desbloquear la puerta. Las claves se eliminarán de su inventario automáticamente.</li>\n        </ul>\n  \n        <h2>Consejos para sobrevivir al nivel 5</h2>\n        <ul>\n          <li><strong>No negocie en exceso:</strong> El comerciante solo proporciona 3 claves. Si le das una cuarta gelatina, la aceptará pero no te devolverá nada. ¡No desperdicies tu preciosa gelatina!</li>\n          <li><strong>La Bestia:</strong> Hay una historia sobre una "Bestia de Nivel 5" (una entidad grande). Si bien principalmente sirve como fondo de terror en la ventana, mantente siempre alerta.</li>\n          <li><strong>Drenaje de cordura:</strong> El efecto "Hotel Terror" drena la cordura más rápido que el nivel 4. Mantén tu cordura alta comiendo gelatina o bebiendo agua; de lo contrario, las alucinaciones dificultarán la navegación.</li>\n        </ul>\n      ',
  },
  {
    id: 7,
    title: 'Escape the Backrooms: Nivel 5.5',
    pageTitle: 'Guía Escape the Backrooms Nivel 5.5: The Beverly Room (Tutorial y secretos)',
    addressBar: 'level-5-5-the-beverly-room-Walkthrough',
    description:
      'Bienvenido a la guía completa para el Nivel 5.5 (a menudo denominado Nivel 55 o Sala Beverly). Este es un subnivel secreto al que se accede a través del ascensor en el nivel 5. Cuenta con un pasillo circular del hotel, un rompecabezas de buzón y un peligroso perro vigilando los pasillos.',
    imageUrl: '/images/levels/level-07.webp',
    imageAlt: 'Escape the Backrooms: Nivel 5.5 - The Beverly Room (Tutorial y secretos)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 5.5 - La habitación Beverly',
      difficulty: 'Difícil',
      objectives:
        'Resuelva el rompecabezas del buzón, encuentre el código de la habitación, evite el perro, desbloquee la puerta de salida',
    },
    featured: [
      {
        title: 'Nivel 5',
        description:
          'Terror Hotel: hotel vintage surrealista con rompecabezas de la edad, cultivo de gelatina de polilla y error de reinicio.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 5',
        addressBar: 'level-5-terror-hotel',
      },
      {
        title: 'Sala de calderas nivel 5',
        description:
          'La sala de calderas: laberinto de tuberías calientes y maquinaria infestada de letales polillas de la muerte.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Sala de calderas nivel 5',
        addressBar: 'level-5-the-boiler-room',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 5.5 Beverly Room Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa para el Nivel 5.5 (a menudo denominado Nivel 55 o Sala Beverly). Este es un subnivel secreto al.',
      keywords:
        'Nivel 5.5, Nivel 55, Escape the Backrooms, The Beverly Room, Rompecabezas del buzón, Sabueso, Habitación 21, Explotación de contraseñas, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa para el Nivel 5.5 (a menudo denominado Nivel 55 o Sala Beverly). Este es un subnivel secreto al que se accede a través del ascensor en el nivel 5. Cuenta con un pasillo circular del hotel, un rompecabezas de buzón y un peligroso perro vigilando los pasillos.</p>\n  \n        <h2>Video tutorial del nivel 5.5</h2>\n        <iframe src="https://www.youtube.com/embed/7eDAm964Cv4" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>El exploit "3 contraseñas":</strong> Cómo omitir todo el nivel usando 3 códigos fijos.</li>\n          <li><strong>Rompecabezas del buzón de correo:</strong> La forma legítima de encontrar la habitación de destino.</li>\n          <li><strong> Trampa de la habitación 21: </strong> Cómo lidiar con el punto de aparición del Sabueso de forma segura.</li>\n          <li><strong>Mecánica sigilosa:</strong> Cómo moverse sin alertar a entidades.</li>\n        </ul>\n  \n        <h2>El truco "Speedrun" (Salta el rompecabezas)</h2>\n        <p>El secreto más importante del nivel 5.5 es que el código de la puerta NO es aleatorio. Siempre es una de las tres combinaciones preestablecidas. No necesitas correr por el mapa.</p>\n        <ul>\n          <li><strong>Pruebe estos códigos en orden en la puerta cerrada cerca del ascensor:</strong></li>\n          <li>05938 (Más común)</li>\n          <li>17564</li>\n          <li>89472</li>\n          <li><strong>Estrategia:</strong> Tan pronto como salga del ascensor, gire hacia la puerta cerrada (habitación 235 o similar) e ingrese estos códigos. Uno de ellos funcionará instantáneamente, permitiéndote terminar el nivel en menos de 30 segundos.</li>\n        </ul>\n  \n        <img src="/images/levels/level-07-01.webp" alt="Escape the Backrooms: Nivel 5.5 - The "Speedrun" Trick (Skip the Puzzle)" />\n  \n        <h2>El tutorial legítimo (si quieres jugar)</h2>\n        <p>Si quieres experimentar el horror o si los códigos se parchean, aquí tienes la solución prevista.</p>\n  \n        <h3>1. La pista del buzón</h3>\n        <p>Ual salir del ascensor, busque un estante de buzones.</p>\n        <ul>\n          <li><strong>Objetivo:</strong> Encuentra el buzón que está abierto o resaltado.</li>\n          <li><strong>El número:</strong> Anote el número en ese buzón (por ejemplo, Sala 235). Este es tu destino.</li>\n        </ul>\n  \n        <h3>2. Encontrar la habitación y el código</h3>\n        <p>El mapa es un bucle cuadrado. Siga los números de habitación en las puertas.</p>\n        <ul>\n          <li><strong>Navigate:</strong> Camina por los pasillos hasta encontrar la habitación que coincide con el número del buzón.</li>\n          <li><strong>El código:</strong> Ingrese a la habitación y mire hacia el techo. El código de 5 dígitos estará escrito allí con sangre/tinta (por ejemplo, 05938).</li>\n          <li><strong>Regreso:</strong> Vuelve corriendo al área inicial del ascensor, encuentra la puerta cerrada e ingresa el código para salir.</li>\n        </ul>\n  \n        <h3>3. El Sabueso (Advertencia de la habitación 21)</h3>\n        <p>Hay una zona de peligro específica en este nivel: Sala 21.</p>\n        <ul>\n          <li><strong>El engendro:</strong> Un perro (perro) a menudo aparece dentro o cerca de la habitación 21.</li>\n          <li><strong>Estrategia:</strong></li>\n          <li><strong>Golpe preventivo:</strong> Si tienes una linterna, acércate a la habitación 21 con cuidado. Ilumina al Sabueso una vez para que huya o desaparezca temporalmente. Esto despeja el camino para más adelante.</li>\n          <li><strong>No intentes pasar agachado:</strong> el Hound no sigue la regla de sigilo por ruido. Mantén la distancia y reserva la linterna para su carga.</li>\n          <li><strong>Escape:</strong> ilumínale los ojos, entra en una habitación y cierra la puerta. Los Hounds no pueden abrir puertas.</li>\n        </ul>\n  \n        <h2>Consejos y trucos para el nivel 5.5</h2>\n        <ul>\n          <li><strong>No reiniciar para generar:</strong> A diferencia del nivel 5, usar el botón "Reiniciar nivel" aquí no es una ganancia gratuita. El punto de aparición es seguro, pero el código generalmente cambia o simplemente pierdes el tiempo. Siga el método de los 3 códigos fijos.</li>\n          <li><strong>Diseño del mapa:</strong> Las habitaciones están numeradas secuencialmente pero en bucle. Si ve las habitaciones 8-12, continúe hasta encontrar números más altos.</li>\n          <li><strong>Infinite Sprint:</strong> Si consumiste Moth Jelly en el nivel 5, es posible que aún tengas un aumento de velocidad. Úselo para correr a la habitación designada antes de que el Sabueso comience a patrullar.</li>\n        </ul>\n      ',
  },
  {
    id: 8,
    title: 'Escape the Backrooms: Nivel 5 La sala de calderas',
    pageTitle: 'Guía Escape the Backrooms Nivel 5: La sala de calderas (tutorial y secretos)',
    addressBar: 'level-5-the-boiler-room-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 5: La sala de calderas. Este nivel es un laberinto de tuberías calientes y maquinaria, infestado de letales polillas de la muerte. Tu objetivo es recorrer el laberinto sin que te atrapen.',
    imageUrl: '/images/levels/level-08.webp',
    imageAlt: 'Escape the Backrooms: Nivel 5 - La sala de calderas (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 5 - La sala de calderas',
      difficulty: 'Difícil',
      objectives:
        'Recorre el laberinto, evita a las Female Deathmoths, usa las válvulas de Bug Spray y encuentra la salida',
    },
    featured: [
      {
        title: 'Nivel 5.5',
        description:
          'The Beverly Room: subnivel secreto con rompecabezas de buzón y entidad Sabueso.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 5.5',
        addressBar: 'level-5-5-the-beverly-room',
      },
      {
        title: 'Nivel 6',
        description:
          'The Pipe Run: nivel de transición breve con persecución de Smiler que conduce al nivel Fun.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 6',
        addressBar: 'level-6-the-pipe-run',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 5 Boiler Room Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 5: La sala de calderas. Este nivel es un laberinto de tuberías calientes y maquinaria.',
      keywords:
        'Nivel 5, Escape the Backrooms, Boiler Room, Female Deathmoth, Termómetro, Válvula de Bug Spray, Sigilo, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 5: La sala de calderas. Este nivel es un laberinto de tuberías calientes y maquinaria, infestado de letales polillas de la muerte. Tu objetivo es recorrer el laberinto sin que te atrapen.</p>\n  \n        <h2>Video tutorial del nivel 5 (sala de calderas)</h2>\n        <iframe src="https://www.youtube.com/embed/_q_HErkpw3M" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Guía del termómetro:</strong> Cómo usar el termómetro (o señales visuales) para detectar polillas.</li>\n          <li><strong>Estrategia contra las polillas:</strong> cómo pasar agachado y usar las válvulas de Bug Spray como barrera.</li>\n          <li><strong>Puertas Falsas:</strong> Advertencia sobre las trampillas llenas de polillas.</li>\n          <li><strong>La Salida Real:</strong> Ubicación de la única puerta de salida segura.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>La sala de calderas es oscura y peligrosa. Tienes que ser sigiloso y observador.</p>\n  \n        <h3>1. El termómetro (opcional)</h3>\n        <p>Al principio, es posible que encuentres un termómetro sobre una mesa.</p>\n        <ul>\n          <li><strong>Lecturas:</strong> 125 °F / 51,5 °C indica una Female Deathmoth cerca. A 140 °F / 60 °C, la colmena está muy próxima: da la vuelta.</li>\n          <li><strong>Consejo profesional:</strong> No necesitas el termómetro si eres observador. Busque distorsiones de ondas de calor (aire brillante) en su pantalla. Esa es la señal visual de una polilla.</li>\n        </ul>\n  \n        <img src="/images/levels/level-08-01.webp" alt="Escape the Backrooms: Nivel 5 - The Thermometer (Optional)" />\n  \n        <h3>2. Cómo lidiar con las polillas de la muerte</h3>\n        <p>Te encontrarás con grandes polillas de la muerte hembras. A diferencia de los pequeños machos del hotel, estos son mortales.</p>\n        <ul>\n          <li><strong>Sigilo:</strong> Puedes agacharte y caminar debajo de ellos de forma segura siempre y cuando no los toques.</li>\n          <li><strong>Agresividad:</strong> NO ilumine con su linterna las polillas grandes. Odian la luz y te atacarán instantáneamente.</li>\n          <li><strong>Barrera insecticida:</strong> si una polilla bloquea la ruta, activa la válvula roja de Bug Spray. Libera gas insecticida, no vapor.</li>\n        </ul>\n  \n        <img src="/images/levels/level-08-02.webp" alt="Escape the Backrooms: Nivel 5 - Dealing with Polillas de la muerte" />\n  \n        <h3>3. Navegación y puertas falsas</h3>\n        <p>El laberinto es confuso.</p>\n        <ul>\n          <li><strong>La Trampa:</strong> Hay muchas puertas en el laberinto. NO abra puertas al azar. La mayoría de ellas son trampas llenas de enjambres de polillas que te matarán.</li>\n          <li><strong>El camino:</strong> Siga los corredores principales. Si te pierdes, intenta pegarte a una sola pared (por ejemplo, la pared izquierda) o sigue el camino que se muestra en el video.</li>\n        </ul>\n  \n        <h3>4. La salida</h3>\n        <p>La salida es una puerta específica marcada con un letrero verde que dice "SALIDA".</p>\n        <ul>\n          <li><strong>Ubicación:</strong> Generalmente se encuentra al final de un corredor largo y recto después de pasar algunos encuentros con polillas.</li>\n          <li><strong>Acción:</strong> Abra la puerta marcada "SALIDA" para salir de la sala de calderas y continúe con el nivel 6: Luces apagadas.</li>\n        </ul>\n  \n        <img src="/images/levels/level-08-03.webp" alt="Escape the Backrooms: Nivel 5 - The Exit" />\n  \n        <h2>Consejos y trucos para la sala de calderas</h2>\n        <ul>\n          <li><strong>No correr:</strong> Correr hace ruido. Agacharse es más seguro cerca de las polillas.</li>\n          <li><strong>Guardar insecticida:</strong> Si aún te queda insecticida del hotel, guárdalo. Es más efectivo en polillas pequeñas, no en las gigantes (usa la válvula fija de Bug Spray para crear una barrera).</li>\n          <li><strong>Brillo:</strong> Mantén tu gamma alto para ver las olas de calor claramente en la oscuridad.</li>\n        </ul>\n      ',
  },
  {
    id: 9,
    title: 'Escape the Backrooms: El recorrido de la tubería',
    pageTitle:
      'Escape the Backrooms: The Pipe Run (para nivelar la diversión) (tutorial y secretos)',
    addressBar: 'level-6-the-pipe-run-Walkthrough',
    description:
      'Después de escapar de la sala de calderas del nivel 5, te encuentras de regreso en un entorno familiar: los túneles de concreto de Pipe Nightmare. Este es un nivel de transición corto pero intenso que conduce directamente al Nivel Diversión.',
    imageUrl: '/images/levels/level-09.webp',
    imageAlt:
      'Escape the Backrooms: The Pipe Run (para nivelar la diversión) (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: El recorrido de la tubería',
      difficulty: 'Media',
      objectives:
        'Usa la técnica de correr y saltar, sobrevive a persecución del Smiler, encuentra la salida para nivelar la diversión',
    },
    featured: [
      {
        title: 'Nivel 5',
        description:
          'La sala de calderas: laberinto de tuberías calientes y maquinaria infestada de letales polillas de la muerte.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 5',
        addressBar: 'level-5-the-boiler-room',
      },
      {
        title: 'Diversión de nivel',
        description:
          'The Party Rooms: Laberinto engañosamente alegre con asistentes mortales a la fiesta (fallos técnicos + sigilo).',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Diversión de nivel',
        addressBar: 'level-fun-the-party-rooms',
      },
    ],
    seo: {
      title: 'Escape the Backrooms The Pipe Run Guía completa',
      description:
        'Guía de Escape the Backrooms: Después de escapar de la sala de calderas del nivel 5, te encuentras de regreso en un entorno familiar: los túneles de.',
      keywords:
        'The Pipe Run, Escape the Backrooms, Smiler, Correr y saltar, Saltar conejitos, Diversión de nivel, Tutorial',
    },
    detailsHtml:
      '\n        <p>Después de escapar de la sala de calderas del nivel 5, te encuentras de nuevo en un entorno familiar: los túneles de hormigón de Pipe Nightmare. Este es un nivel de transición corto pero intenso que conduce directamente al nivel Fun.</p>\n  \n        <h2>Video tutorial sobre el recorrido de la tubería</h2>\n        <iframe src="https://www.youtube.com/embed/pkGEH8cdQZ4" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Técnica de carrera y salto:</strong> Una habilidad de movimiento crítica para conservar la resistencia antes de que comience la persecución.</li>\n          <li><strong>El Regreso del Sonriente:</strong> Sobreviviendo a la segunda secuencia de persecución con los "Ojos Sonrientes".</li>\n          <li><strong>La Salida:</strong> Ubicando la puerta verde que conduce a los asistentes a la fiesta.</li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>Este nivel es lineal. Apareces en un corredor con flechas que apuntan a "¡DIVERSIÓN!".</p>\n  \n        <h3>1. Orientación</h3>\n        <ul>\n          <li><strong>Detrás de usted:</strong> El camino conduce de regreso al nivel 5 (sala de calderas).</li>\n          <li><strong>Lado izquierdo:</strong> Conduce de regreso al nivel 1.</li>\n          <li><strong>Adelante:</strong> Siga la flecha marcada "¡DIVERSIÓN!". Este es tu destino (Level Fun / Xiao Le City).</li>\n        </ul>\n  \n        <h3>2. Movimiento Avanzado: Correr-Saltar (Bunny Hopping)</h3>\n        <p>Antes de que comience la persecución, debes moverte rápido sin agotar toda tu resistencia. El vídeo presenta una técnica profesional llamada Run-Jumping.</p>\n        <ul>\n          <li><strong>Cómo hacerlo:</strong> Mientras mantiene presionado Sprint (Shift), presione Saltar (Espacio) rítmicamente.</li>\n          <li><strong>La lógica:</strong> Cuando estás en el aire, tu resistencia no se agota (o se regenera ligeramente). Al alternar carreras en el suelo y saltos en el aire, puedes correr distancias mucho más largas que correr normalmente.</li>\n          <li><strong>Práctica:</strong> Prueba esto temprano en el túnel antes de que aparezca el monstruo.</li>\n        </ul>\n  \n        <h3>3. La persecución del sonriente (Parte 2)</h3>\n        <p>A medida que avanzas por el túnel, las luces parpadearán y escucharás el familiar chillido de un Smiler.</p>\n        <ul>\n          <li><strong>El mecánico:</strong> Al igual que en el nivel 2, una vez que comienza la persecución, el juego te otorga resistencia infinita.</li>\n          <li><strong>Estrategia:</strong> Ya no necesitas Correr-Saltar. Simplemente mantén presionada la tecla Mayús y sigue recto.</li>\n          <li><strong>Actualización del mapa:</strong> En la última versión, esta sección de tubería es más corta que antes, por lo que la persecución es rápida. No mires atrás.</li>\n        </ul>\n  \n        <h3>4. La salida al nivel Fun</h3>\n        <p>Sigue corriendo hasta que veas una luz de color distinta en el lado derecho.</p>\n        <ul>\n          <li><strong>La puerta:</strong> Busque una puerta en la pared DERECHA que emita una luz verde/multicolor.</li>\n          <li><strong>La habitación:</strong> Ingrese a la habitación inmediatamente para finalizar la persecución. Verás confeti en el suelo y 3 escaleras.</li>\n          <li><strong>Transition:</strong> Sube cualquiera de las escaleras. No importa cuál elijas; todos conducen al nivel Fun.</li>\n        </ul>\n  \n        <img src="/images/levels/level-09-01.webp" alt="Escape the Backrooms: The Pipe Run - The Exit to Level Fun" />\n  \n        <h2>Consejos y trucos para The Pipe Run</h2>\n        <ul>\n          <li><strong>No entres en pánico:</strong> Esto es mucho más corto que el Nivel 2. Mientras no te quedes atascado en la geometría, podrás dejar atrás al Smiler fácilmente.</li>\n          <li><strong>Señales de audio:</strong> Escuche el sonido "retumban" detrás de usted. Eso señala el inicio de la persecución.</li>\n          <li><strong>Gamma:</strong> Mantenga alto el brillo. La entrada a Level Fun es luminosa, pero el túnel en sí está oscuro.</li>\n        </ul>\n      ',
  },
  {
    id: 10,
    title: 'Escape the Backrooms: Las salas de fiestas',
    pageTitle:
      'Escape the Backrooms: The Party Rooms (camino sigiloso y fallo del globo) (tutorial y secretos)',
    addressBar: 'level-fun-the-party-rooms-Walkthrough',
    description:
      'Bienvenido a la guía completa de Level Fun (también conocida como Party Rooms o Pleasure City). Este nivel es un laberinto engañosamente alegre lleno de globos, confeti y fiesteros mortales. El sigilo es clave, pero los fallos pueden hacer que este nivel sea pan comido.',
    imageUrl: '/images/levels/level-10.webp',
    imageAlt: 'Nivel Diversión Las Salas de Fiestas',
    category: 'Niveles principales',
    isHome: true,
    sideBarInfo: {
      name: 'Escape the Backrooms: Diversión de niveles: las salas de fiestas',
      difficulty: 'Difícil',
      objectives:
        'Utilice fallos o sigilo, evite a los asistentes a la fiesta, encuentre la salida a las salas de billar',
    },
    featured: [
      {
        title: 'Nivel 6',
        description:
          'The Pipe Run: nivel de transición breve con persecución de Smiler que conduce al nivel Fun.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 6',
        addressBar: 'level-6-the-pipe-run',
      },
      {
        title: 'Nivel 37',
        description:
          'Las Poolrooms: piscinas de azulejos icónicas con reaparición de cordura y trampas de agua ocultas.',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Nivel 37',
        addressBar: 'level-37-the-poolrooms',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Level Fun Party Rooms Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa de Level Fun (también conocida como Party Rooms o Pleasure City). Este nivel es un laberinto.',
      keywords:
        'Diversión de nivel, Escape the Backrooms, Salas de fiesta, Asistentes a la fiesta, Fallo del globo, Fallo de la mesa, Sigilo, Salas de billar, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa de Level Fun (también conocida como Party Rooms o Pleasure City). Este nivel es un laberinto engañosamente alegre lleno de globos, confeti y fiesteros mortales. El sigilo es clave, pero los fallos pueden hacer que este nivel sea pan comido.</p>\n  \n        <h2>Video tutorial de nivel divertido</h2>\n        <iframe src="https://www.youtube.com/embed/ckxN2YKqFuQ" allowfullscreen></iframe>\n  \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>The Balloon Glitch:</strong> Un truco innovador para congelar a los asistentes a la fiesta en su lugar.</li>\n          <li><strong>El error de la tabla:</strong> Cómo explotar la búsqueda de rutas de IA ocultándose debajo de las tablas.</li>\n          <li><strong>Guía sigilosa:</strong> La ruta "legítima" para aquellos que quieren un desafío.</li>\n          <li><strong>La Salida:</strong> Encontrando la puerta a las Salas de Billar.</li>\n        </ul>\n  \n        <h2>Los métodos "Glitch" (ganancias fáciles)</h2>\n        <p>Level Fun es notoriamente difícil, pero puedes romper la IA para sobrevivir fácilmente.</p>\n  \n        <h3>1. El fallo del globo (truco de congelación)</h3>\n        <p>Este es el exploit más poderoso del nivel.</p>\n        <ul>\n          <li><strong>Cómo hacerlo:</strong> Cuando veas un grupo de globos rojos flotantes, haz clic en ellos.</li>\n          <li><strong>El efecto:</strong> Al hacer clic en los globos se activa un efecto de sonido/animación que confunde a los asistentes a la fiesta. En muchas versiones, esto hace que los asistentes a la fiesta cercanos se congelen por completo. Dejarán de patrullar y no te atacarán, lo que te permitirá pasar junto a ellos.</li>\n          <li><strong>Limitación:</strong> El rango de sonido es limitado. Solo congela a los asistentes a la fiesta que estén cerca de los globos.</li>\n        </ul>\n  \n        <img src="/images/levels/level-10-01.webp" alt="Escape the Backrooms: The Party Rooms - The Balloon Glitch (Freeze Trick)" />\n  \n        <h3>2. El fallo de la mesa (explotación de IA)</h3>\n        <p>Si un asistente a la fiesta te ve, no entres en pánico.</p>\n        <ul>\n          <li><strong>Acción:</strong> Corre hasta la mesa blanca más cercana y agáchate debajo de ella.</li>\n          <li><strong>El fallo:</strong> La IA del asistente a la fiesta a menudo no puede alcanzar debajo de la mesa. Se quedará allí amenazadoramente pero no podrá "atraparte".</li>\n          <li><strong>Advertencia:</strong> No dejes que te vean hundirse. Si te ven entrar en el escondite, es posible que aún te maten. Primero rompa la línea de visión y luego escóndase.</li>\n        </ul>\n  \n        <img src="/images/levels/level-10-02.webp" alt="Escape the Backrooms: The Party Rooms - The Table Glitch (AI Exploit)" />\n  \n        <h2>El tutorial legítimo (sigilo)</h2>\n        <p>Si estás jugando a una versión parcheada o quieres jugar normalmente, aquí te explicamos cómo sobrevivir.</p>\n  \n        <h3>1. Movimiento: Solo agacharse</h3>\n        <ul>\n          <li><strong>Rule #1:</strong> Siempre agáchate (Ctrl). Caminar erguido hace ruido y te hace visible por encima de las paredes del cubículo.</li>\n          <li><strong>Rule #2:</strong> Péguelo a las paredes. Los asistentes a la fiesta suelen patrullar el centro de los pasillos.</li>\n        </ul>\n  \n        <h3>2. La Stratocaster "Atracción"</h3>\n        <p>Puedes manipular el movimiento de los asistentes a la fiesta.</p>\n        <ul>\n          <li><strong>Atraelos:</strong> Si un asistente a la fiesta está bloqueando tu camino, levántate brevemente o sal para dejar que te vea por una fracción de segundo, luego escóndete rápidamente. Caminará hacia tu última ubicación conocida.</li>\n          <li><strong>Deslizarse por:</strong> Una vez que se salga de su posición, agáchese y camine detrás de él para pasar.</li>\n        </ul>\n  \n        <h3>3. La habitación final</h3>\n        <p>La última sala está llena de asistentes a la fiesta y confeti.</p>\n        <ul>\n          <li><strong>El Camino:</strong> Abraza la pared derecha. Espera a que los asistentes a la fiesta que patrullan te den la espalda.</li>\n          <li><strong>La salida:</strong> Corre (o camina rápido en cuclillas) hasta la pequeña puerta al final de la colorida sala de tablero de ajedrez.</li>\n        </ul>\n  \n        <h3>4. La salida al nivel 37 (salas de billar)</h3>\n        <p>Después de escapar de las salas de fiestas, ingresarás a un túnel estrecho que conduce a un tobogán de agua.</p>\n        <ul>\n          <li><strong>Deslizarse hacia abajo:</strong> Salta a uno de los coloridos toboganes.</li>\n          <li><strong>Destino:</strong> Bajarás al nivel 37: Las salas de billar (Subliminalidad).</li>\n        </ul>\n  \n        <img src="/images/levels/level-10-03.webp" alt="Escape the Backrooms: The Party Rooms - The Exit to Nivel 37 (Poolrooms)" />\n  \n        <h2>Consejos y trucos para niveles divertidos</h2>\n        <ul>\n          <li><strong>Paciencia:</strong> Si juegas de forma legítima, la paciencia lo es todo. Observa sus patrones de patrulla. Son lentos pero matan instantáneamente.</li>\n          <li><strong>Brillo:</strong> Sube tu gamma. Te ayuda a ver a los asistentes a la fiesta en los rincones más oscuros del laberinto.</li>\n          <li><strong>Audio:</strong> Escuche la "canción de cumpleaños" o los pasos fuertes. Si la música sube más fuerte, hay un asistente a la fiesta cerca.</li>\n        </ul>\n      ',
  },
  afterparty,
  {
    id: 11,
    title: 'Escape the Backrooms: Nivel 37',
    pageTitle:
      'Guía Escape the Backrooms nivel 37: salas de billar y trampas de aguas profundas (tutorial y secretos)',
    addressBar: 'level-37-the-poolrooms-Walkthrough',
    description:
      'Bienvenido a la guía completa del Nivel 37: Las Poolrooms (también conocida como Subliminality). Este es uno de los niveles más icónicos y pacíficos de Backrooms. Cuenta con infinitas piscinas de azulejos y toboganes de agua, pero ten cuidado con las trampas ocultas que se esconden debajo de la superficie.',
    imageUrl: '/images/levels/level-11.webp',
    imageAlt:
      'Escape the Backrooms: Nivel 37: Las salas de billar y las trampas de aguas profundas (tutorial y secretos)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Escape the Backrooms: Nivel 37 - Las salas de billar',
      difficulty: 'Fácil',
      objectives: 'Recupera la cordura, evita los charcos de bacterias, navega al rojo "!" Salida',
    },
    featured: [
      {
        title: 'Diversión de nivel',
        description:
          'The Party Rooms: Laberinto engañosamente alegre con asistentes mortales a la fiesta (fallos técnicos + sigilo).',
        imageUrl: '/images/levels/level-01.webp',
        imageAlt: 'Diversión de nivel',
        addressBar: 'level-fun-the-party-rooms',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 37 Poolrooms Guía',
      description:
        'Guía de Escape the Backrooms: Bienvenido a la guía completa del Nivel 37: Las Poolrooms (también conocida como Subliminality). Este es uno de los niveles.',
      keywords:
        'Nivel 37, Escape the Backrooms, Las salas de billar, Subliminalidad, Reaparición de cordura, Bacterias hidrolíticas, Trampa central, Tutorial',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa del Nivel 37: Las Poolrooms (también conocido como Subliminality). Este es uno de los niveles más icónicos y pacíficos de Backrooms. Cuenta con infinitas piscinas de azulejos y toboganes de agua, pero tenga cuidado con las trampas ocultas que se esconden debajo de la superficie.</p>\n  \n        <h2>Video tutorial del nivel 37</h2>\n        <iframe src="https://www.youtube.com/embed/LpiHcFB49Sk" allowfullscreen></iframe>\n  \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Reaparición de Sanidad:</strong> Por qué este nivel es un refugio seguro para recuperar tu salud mental.</li>\n          <li><strong>La Trampa de Agua:</strong> Advertencia sobre las mortales "Bacterias Hidrolíticas" en piscinas específicas.</li>\n          <li><strong>Información del punto de aparición:</strong> Diferencias entre las ubicaciones de aparición en solitario y multijugador.</li>\n          <li><strong> Advertencia del Hub: </strong> Cómo evitar perderse en el Hub y encontrar la ruta correcta. </li>\n        </ul>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>El nivel 37 es en gran medida seguro, pero la navegación puede resultar confusa.</p>\n  \n        <h3>1. Puntos de aparición (solo vs. multijugador)</h3>\n        <ul>\n          <li><strong>Solo/Host:</strong> Normalmente apareces cerca de la salida de un tobogán acuático.</li>\n          <li><strong>Multijugador:</strong> En un juego de 4 jugadores, los compañeros de equipo pueden aparecer en diferentes ubicaciones. Comunicarse y encontrarse primero.</li>\n          <li><strong>Objetivo:</strong> Busque un área "ondulada" específica o una gran sala de piscina abierta con pilares.</li>\n        </ul>\n  \n        <img src="/images/levels/level-11-01.webp" alt="Escape the Backrooms: Nivel 37 - Las Poolrooms & Deep Water Traps" />\n  \n        <h3>2. La trampa del cubo</h3>\n        <p>Es posible que encuentres una puerta o un pasaje que conduzca a The Hub.</p>\n        <ul>\n          <li><strong>Advertencia:</strong> Si ingresa a The Hub por error, debe encontrar la puerta etiquetada "Nivel 37" para regresar. No entres por puertas de otros niveles, o podrías saltar sin estar preparado o quedarte atascado.</li>\n          <li><strong>Navegación:</strong> Desde el principio, permanecer en el lado derecho suele ser una buena estrategia para encontrar el camino principal.</li>\n        </ul>\n  \n        <h3>3. Las piscinas de "bacterias" (trampa mortal)</h3>\n        <p>Si bien el agua parece atractiva, no toda es segura.</p>\n        <ul>\n          <li><strong>HBacterias hidrolíticas:</strong> Algunas piscinas oscuras o profundas contienen bacterias invisibles que te matarán instantáneamente si entras.</li>\n          <li><strong>Indicación visual:</strong> Busque agua más oscura o hoyos profundos. Manténgase en los pasillos embaldosados ​​siempre que sea posible. Si debe cruzar agua, asegúrese de que sea del tipo azul claro y poco profundo.</li>\n        </ul>\n  \n        <h3>4. Reaparición de cordura (zona segura)</h3>\n        <p>Esta es la característica única del nivel 37.</p>\n        <ul>\n          <li><strong>Efecto:</strong> Estar en este nivel regenera automáticamente tu cordura.</li>\n          <li><strong>Estrategia:</strong> Si el ícono de tu cerebro está bajo en el nivel de diversión, AFK aquí por unos minutos. Deja que tu cordura se llene por completo antes de pasar al siguiente nivel peligroso. No necesitas desperdiciar agua de almendras aquí.</li>\n        </ul>\n  \n        <h3>5. Encontrar la salida</h3>\n        <p>La salida no es una puerta estándar.</p>\n        <ul>\n          <li><strong>El letrero:</strong> Busque un "!" rojo brillante (Signo de exclamación) o un pasillo específico iluminado en rojo.</li>\n          <li><strong>El camino:</strong> Navega por el laberinto de azulejos hasta encontrar un pasillo estrecho iluminado con luz roja. Esto conduce al punto de transición para el siguiente nivel (¡Level Run for Your Life!).</li>\n        </ul>\n  \n        <h2>Consejos y trucos para las salas de billar</h2>\n        <ul>\n          <li><strong>Relax:</strong> Este es uno de los pocos niveles sin entidades perseguidoras (a menos que cuentes las bacterias del agua). Tómate tu tiempo para explorar y recuperarte.</li>\n          <li><strong>Visuals:</strong> Disfruta de la estética. Este nivel es uno de los favoritos de los fanáticos por su atmósfera de "espacio liminal".</li>\n          <li><strong>Sin drenaje de cordura:</strong> A diferencia de otros niveles donde quedarte quieto te duele, aquí te ayuda. Utilice esto a su favor.</li>\n        </ul>\n      ',
  },
  {
    id: 12,
    title: 'Escape the Backrooms: ¡Nivel!',
    pageTitle: 'Escape the Backrooms Nivel! Guía: Corre por tu vida (tecnología Slide Jump)',
    addressBar: 'level-run-for-your-life-walkthrough',
    description:
      'El nivel más intenso del juego. Estás en el pasillo rojo de un hospital y debes huir de una horda de entidades para salvar tu vida. Aprenda el disparador de la "Segunda puerta", la técnica de saltar y agacharse y el camino más seguro para sobrevivir.',
    imageUrl: '/images/levels/level-12.webp',
    imageAlt: 'Escape the Backrooms: ¡Nivel! - Persecución en el pasillo rojo',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel ! (Corre por tu vida)',
      difficulty: 'Difícil / Supervivencia',
      objectives:
        'Corre 10 km (Lore) / Sobrevive a la persecución, no te detengas, llega a la puerta de salida',
    },
    featured: [
      {
        title: 'Nivel 37',
        description: 'Las Poolrooms: el nivel tranquilo del que acabas de llegar.',
        imageUrl: '/images/levels/level-11.webp',
        imageAlt: 'Nivel 37 - Las salas de billar',
        addressBar: 'level-37-the-poolrooms-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel ! Run For Your Life Guía',
      description:
        'Guía de Escape the Backrooms: El nivel más intenso del juego. Estás en el pasillo rojo de un hospital y debes huir de una horda de entidades para salvar tu.',
      keywords:
        '¡Nivel!, Corre por tu vida, Escape the Backrooms, Pasillo rojo, Persecución de asistentes a la fiesta, Saltar en cuclillas, Activador multijugador',
    },
    detailsHtml:
      '\n        <h2>Resumen del nivel: La persecución del hospital rojo</h2>\n        <p>\n          <strong>Level !</strong> (pronunciado "Level Run") es un desafío de supervivencia de alto octanaje. El entorno es un pasillo de hospital largo e infinito bañado por luces rojas de emergencia intermitentes y alarmas a todo volumen. Tu único objetivo es correr. Detrás de ti hay una horda de entidades (fiesteros) listas para matarte instantáneamente si reduces la velocidad.\n        </p>\n  \n        <h2>Video tutorial</h2>\n        <div class="video-container">\n          <iframe src="https://www.youtube.com/embed/3FChsY_BfUs" allowfullscreen></iframe>\n        </div>\n  \n        <h2>Mecánicas multijugador críticas</h2>\n        <div class="alert-box danger">\n          <strong> ADVERTENCIA DE LIMPIEZA DEL EQUIPO: </strong> ¡No corras a ciegas en el modo multijugador!\n        </div>\n        <p>\n          Como se explica en el vídeo, el desencadenante de la persecución está programado según el jugador que está al frente.\n        </p>\n        <ul>\n          <li><strong>El punto de activación:</strong> La persecución comienza cuando el primer jugador pasa corriendo por la <strong>Segunda puerta</strong> (poco después del bote de basura inicial).</li>\n          <li><strong>El riesgo:</strong> Si tus compañeros de equipo todavía están cargando o caminando lentamente detrás de la línea del "Papelera" cuando el jugador frontal activa el evento, las entidades generarán <em> entre</em> los jugadores, matando instantáneamente a los que están detrás.</li>\n          <li><strong>Estrategia:</strong> Espere a que TODOS los compañeros de equipo se agrupen cerca del primer bote de basura antes de pasar juntos corriendo por la segunda puerta.</li>\n        </ul>\n  \n        <img src="/images/levels/level-12-01.webp" alt="Escape the Backrooms: Level !" />\n  \n        <h2>Tecnología de movimiento: el "saltar-agacharse"</h2>\n        <p>\n          Para sobrevivir a los obstáculos (camas de hospital, sillas, camillas) sin perder impulso, debes dominar el Jump-Crouch.\n        </p>\n        <ul>\n          <li><strong>El movimiento:</strong> Presiona Saltar, luego inmediatamente presiona Agacharse mientras estás en el aire. Esto levanta las piernas de tu personaje, lo que te permite superar obstáculos más altos, como camas apiladas.</li>\n          <li><strong>Consejo profesional (combinación de teclas):</strong> Como se sugiere en la guía, a muchos jugadores les resulta difícil presionar <code>Ctrl</code> o <code>C</code> mientras saltan. Intente vincular <strong>Crouch al botón derecho del mouse</strong> en la configuración. Esto hace que enviar spam en cuclillas sea mucho más fluido.</li>\n        </ul>\n  \n        <img src="/images/levels/level-12-02.webp" alt="Escape the Backrooms: Level !" />\n  \n        <h2>Estrategia de ruta: izquierda versus derecha</h2>\n        <p>\n          El corredor está lleno de escombros al azar, pero se observa un patrón en el recorrido:\n        </p>\n        <ul>\n          <li><strong>Pegarse a la izquierda:</strong> En la sección con campos de escombros pesados, el <strong>Lado izquierdo</strong> a menudo tiene espacios más claros y menos "puntos atascados" que el derecho.</li>\n          <li><strong>Evita el lado derecho:</strong> El lado derecho tiende a tener obstáculos que pueden atraparte (engancharte en la geometría), lo que lleva a una muerte instantánea.</li>\n        </ul>\n  \n        <h2>La Salida</h2>\n        <p>\n          Sigue corriendo hasta que veas una puerta al final del pasillo que parece una bajada o una puerta de salida distinta. Salta a través de él sin dudarlo para transportarte al siguiente nivel.\n        </p>\n  \n        <img src="/images/levels/level-12-03.webp" alt="Escape the Backrooms: Level !" />\n      ',
  },
  {
    id: 13,
    title: 'Escape the Backrooms: El fin (actualizado)',
    pageTitle:
      'Guía Escape the Backrooms de nivel "The End": errores de biblioteca, puntos seguros y cintas 24/48',
    addressBar: 'level-the-end-library-updated-guide',
    description:
      'Tutorial para la "Biblioteca Din" actualizada (The End). Esta guía cubre las principales actualizaciones gráficas, el error "Blind Entity", el exploit de la zona segura de la mesa y por qué ya no es necesario tocar la computadora primero.',
    imageUrl: '/images/levels/level-13.webp',
    imageAlt: 'Escape the Backrooms: El Fin (Biblioteca Reacondicionada)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'El fin (Biblioteca Din)',
      difficulty: 'Medio (con errores/Fácil)',
      objectives:
        'Recoge cintas (24 en solitario/48 en multi), abusa de los errores de la IA, alcanza la escalera',
    },
    featured: [
      {
        title: 'Nivel !',
        description:
          'Run For Your Life: el intenso nivel de persecución en el hospital rojo antes de The End.',
        imageUrl: '/images/levels/level-12.webp',
        imageAlt: 'Nivel ! - Corre por tu vida',
        addressBar: 'level-run-for-your-life-walkthrough',
      },
      {
        title: 'Nivel 94',
        description: 'Movimiento: el destino después de subir la escalera en La Biblioteca.',
        imageUrl: '/images/levels/level-14.webp',
        imageAlt: 'Nivel 94 - Movimiento',
        addressBar: 'level-94-motion-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms The End Library Guía',
      description:
        'Guía de Escape the Backrooms: Tutorial para la "Biblioteca Din" actualizada (The End). Esta guía cubre las principales actualizaciones gráficas, el error.',
      keywords:
        'The End, Biblioteca Din, Actualización Escape the Backrooms, Error de entidad, Fallo en la mesa, 48 cintas, Alarma contra incendios',
    },
    detailsHtml:
      '\n        <p>Bienvenido a la guía completa de <strong>The End</strong> (también conocida como "Biblioteca Din" o "Biblioteca Reacondicionada"). Este nivel ha recibido una importante actualización gráfica en parches recientes, con modelos más nítidos, nuevas salas y una atmósfera mejorada. Sin embargo, la actualización también introdujo errores explotables que pueden hacer que este nivel sea mucho más fácil de lo previsto.</p>\n  \n        <h2>Escape the Backrooms: Video tutorial final</h2>\n        <iframe src="https://www.youtube.com/embed/xqjOhlKuGiw" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Mecánica actualizada:</strong> Cómo se ha simplificado el sistema de recogida de cintas.</li>\n          <li><strong>Explotación de error de entidad:</strong> El error "Bibliotecario ciego" y la falla de la zona segura de la tabla.</li>\n          <li><strong>Advertencia de apagón:</strong> Información de sincronización crítica sobre el corte de luces.</li>\n          <li><strong>Estrategia de supervivencia:</strong> Cómo recopilar todas las cintas de manera eficiente antes de que oscurezca.</li>\n        </ul>\n  \n        <h2>Resumen del nivel: La biblioteca restaurada</h2>\n        <p>\n          ¡Después de sobrevivir a la intensa persecución en <a href="/levels/level-run-for-your-life-walkthrough">Level! (Run For Your Life)</a>, te encontrarás en The End, una enorme biblioteca llena de estanterías, mesas y una entidad peligrosa conocida como The Librarian. El nivel ha sido revisado visualmente con texturas más nítidas y nuevos detalles ambientales, pero el objetivo principal sigue siendo el mismo: recolectar cintas y escapar.\n        </p>\n  \n        <h2>Guía de texto paso a paso</h2>\n        <p>Sigue esta guía completa para completar con éxito The End y progresar hasta <a href="/levels/level-94-motion-walkthrough">Nivel 94 (Movimiento)</a>.</p>\n  \n        <h3>1. Cambio mecánico: las cintas y la computadora (actualización de calidad de vida)</h3>\n        <p>\n          Se ha realizado una importante mejora en el sistema de recogida de cintas:\n        </p>\n        <ul>\n          <li><strong>Versión antigua:</strong> Tenías que interactuar con el terminal de la computadora <em> antes de que </em> recolectara las cintas para activar el sistema de seguimiento.</li>\n          <li><strong>Nueva versión:</strong> <strong>NO necesita tocar la computadora primero.</strong> Tan pronto como recoja su primera cinta, la pantalla se actualiza automáticamente y muestra su progreso en tiempo real.</li>\n          <li><strong>Objetivo de la colección:</strong>\n            <ul>\n              <li><strong>Modo Solo/Dúo:</strong> Recoge 24 cintas</li>\n              <li><strong> Modo de reproductor 3-4:</strong> Recoge 48 cintas (el doble del requisito)</li>\n            </ul>\n          </li>\n          <li><strong>Estrategia:</strong> Comience a recopilar cintas inmediatamente después de ingresar. No hay necesidad de perder el tiempo en la terminal de la computadora.</li>\n        </ul>\n  \n        <img src="/images/levels/level-13-01.webp" alt="Escape the Backrooms: The End - Tape Collection System" />\n  \n        <h3>2. La entidad "con micrófonos": la hazaña del bibliotecario</h3>\n        <div class="alert-box success">\n          <strong>EXPLOTACIÓN ACTUAL (Se puede parchear):</strong> La entidad Bibliotecaria actualmente está experimentando errores importantes de IA que pueden explotarse para completarlos más fácilmente.\n        </div>\n        <p>\n          El Bibliotecario es la principal amenaza en este nivel, pero debido a actualizaciones recientes, muestra un comportamiento explotable:\n        </p>\n        <ul>\n          <li><strong>Estado ciego y pasivo:</strong> La entidad parece estar en un estado "ciego" en el que no reacciona inmediatamente a la presencia del jugador. Las pruebas muestran que el contacto directo <strong> no provoca la muerte instantánea</strong> en este estado de error, aunque es posible que esto se solucione en futuras actualizaciones.</li>\n          <li><strong>El fallo de la mesa (explotación de la zona segura):</strong> Si te posicionas cerca o debajo de tablas específicas en la biblioteca, la búsqueda de rutas de la IA del Bibliotecario se interrumpe. La entidad no te perseguirá, creando una zona segura permanente. Este es el exploit más confiable para evitar la entidad por completo.</li>\n          <li><strong>Sistema de alarma contra incendios:</strong> Hay dos alarmas contra incendios ubicadas en los lados izquierdo y derecho de la biblioteca. Si bien están destinados a alejar al bibliotecario de su posición, dada la actual IA con errores, son menos críticos. Sin embargo, aún pueden resultar útiles para reposicionar la entidad si es necesario.</li>\n          <li><strong>Advertencia:</strong> Es posible que estos exploits se parcheen en futuras actualizaciones. Esté siempre preparado para jugar legítimamente si se solucionan los errores.</li>\n        </ul>\n  \n        <img src="/images/levels/level-13-02.webp" alt="Escape the Backrooms: The End - The Librarian Entity" />\n  \n        <h3>3. La amenaza medioambiental: el temporizador de apagón</h3>\n        <p>\n          A pesar del comportamiento de la entidad explotable, el entorno en sí plantea una amenaza significativa:\n        </p>\n        <ul>\n          <li><strong>El Apagón:</strong> Exactamente <strong>ona un minuto (60 segundos) después de ingresar al nivel</strong>, todas las luces se apagarán, hundiendo la biblioteca en completa oscuridad.</li>\n          <li><strong>Impacto:</strong> Después del apagón, deberás navegar utilizando únicamente tu linterna, lo que hace que la recogida de cintas sea mucho más difícil y peligrosa.</li>\n          <li><strong>Estrategia:</strong> Priorizar la velocidad. Reúna tantas cintas como sea posible en el primer minuto mientras aún tenga plena visibilidad. Utilice el error de la tabla para evitar la entidad y centrarse en la eficiencia.</li>\n          <li><strong>Consejo multijugador:</strong> Coordine con sus compañeros de equipo para cubrir diferentes áreas de la biblioteca simultáneamente para maximizar la velocidad de recolección antes del apagón.</li>\n        </ul>\n  \n        <img src="/images/levels/level-13-03.webp" alt="Escape the Backrooms: The End - Library Layout" />\n  \n        <h3>4. Estrategia de recogida de cintas</h3>\n        <p>\n          Las cintas están esparcidas por toda la biblioteca en estanterías, mesas y en varias salas. A continuación se ofrecen algunos consejos para una recopilación eficiente:\n        </p>\n        <ul>\n          <li><strong>Enfoque sistemático:</strong> Trabaja metódicamente en la biblioteca, revisando cada estantería y mesa.</li>\n          <li><strong>Usa el fallo de la mesa:</strong> Si te encuentras con el bibliotecario, muévete rápidamente a una mesa y utiliza el exploit de la zona segura para evitarlo.</li>\n          <li><strong>Escuche señales de audio:</strong> El bibliotecario emite sonidos distintos cuando está cerca. Usa audio para rastrear su posición y evitarlo.</li>\n          <li><strong>Ver todas las habitaciones:</strong> La versión actualizada incluye nuevas habitaciones pequeñas. Asegúrese de explorar a fondo para encontrar todas las cintas.</li>\n        </ul>\n  \n        <h3>5. El escape: advertencia crítica</h3>\n        <p>\n          Una vez que hayas reunido todas las cintas necesarias (24 para solo/dúo, 48 para 3 o 4 jugadores), se reproducirá un sonido específico y la escalera caerá o se volverá accesible. Sin embargo, hay un cambio crítico con respecto a las versiones anteriores:\n        </p>\n        <div class="alert-box warning">\n          <strong>ADVERTENCIA DE SUPERVIVENCIA:</strong> A diferencia de las versiones anteriores del juego, <strong>el Bibliotecario NO desaparece ni desaparece</strong> cuando completas el objetivo de la colección de cintas. La entidad permanece activa en la biblioteca y seguirá persiguiéndolo. ¡No bajes la guardia mientras corres hacia la escalera!\n        </div>\n        <ul>\n          <li><strong>Sprint final:</strong> Después de recolectar todas las cintas, ubique inmediatamente la escalera y diríjase hacia ella.</li>\n          <li><strong>Permanezca alerta:</strong> Incluso si utilizó exploits antes, el bibliotecario aún puede ser una amenaza durante su fuga.</li>\n          <li><strong>La escalera:</strong> Sube la escalera para pasar a <a href="/levels/level-94-motion-walkthrough">Nivel 94 (Movimiento)</a>, el siguiente nivel en tu viaje.</li>\n        </ul>\n  \n        <h2>Consejos y trucos para el final</h2>\n        <ul>\n          <li><strong>Explote mientras pueda:</strong> El error de la tabla y el error de la entidad ciega pueden corregirse en futuras actualizaciones. Úsalos mientras estén disponibles, pero prepárate para adaptarlos si se reparan.</li>\n          <li><strong>La velocidad es clave:</strong> El temporizador de apagón de un minuto es tu mayor enemigo. Recoja las cintas lo más rápido posible en el primer minuto.</li>\n          <li><strong>Administración de la linterna:</strong> Después del apagón, conserve la batería de su linterna. Úselo sólo cuando sea necesario para navegar.</li>\n          <li><strong>Coordinación multijugador:</strong> En el modo multijugador, asigna diferentes áreas a cada jugador para maximizar la eficiencia de recolección antes del apagón.</li>\n          <li><strong>No te pongas complaciente:</strong> Incluso con hazañas, siempre ten un plan de escape. El Bibliotecario aún puede ser peligroso si cometes errores.</li>\n          <li><strong>Preparación del nivel anterior:</strong> Si tiene dificultades, asegúrese de haber completado el nivel <a href="/levels/level-run-for-your-life-walkthrough">. (Run For Your Life)</a> con éxito, ya que The End es el siguiente desafío en la progresión.</li>\n        </ul>\n      ',
  },
  {
    id: 14,
    title: 'Escape the Backrooms: Nivel 94 (Movimiento)',
    pageTitle: 'Guía Escape the Backrooms Nivel 94: recorrido por Motion, The Castle y Funhouse',
    addressBar: 'level-94-motion-walkthrough',
    description:
      'Guía completa para el nivel 94 (Movimiento). Aprende cómo sobrevivir al ciclo día/noche, evadir las entidades de "Animación", utilizar la camioneta y sobrevivir al rompecabezas de la montaña rusa del Payaso en el castillo flotante.',
    imageUrl: '/images/levels/level-14.webp',
    imageAlt: 'Escape the Backrooms: Nivel 94 - Movimiento (Colinas onduladas)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 94 (Movimiento)',
      difficulty: 'Difícil',
      objectives: 'Llega al castillo, evita la noche y completa el rompecabezas de Funhouse',
    },
    featured: [
      {
        title: 'El fin',
        description: 'La Biblioteca: el nivel inmediatamente anterior a Motion.',
        imageUrl: '/images/levels/level-13.webp',
        imageAlt: 'El nivel final',
        addressBar: 'level-the-end-library-updated-guide',
      },
      {
        title: 'Nivel 6',
        description: 'Lights Out: el próximo desafío oscuro después de la montaña rusa.',
        imageUrl: '/images/levels/level-15.webp',
        imageAlt: 'Nivel 6 - Luces Apagadas',
        addressBar: 'level-6-lights-out-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 94 Motion Guía',
      description:
        'Guía de Escape the Backrooms: Guía completa para el nivel 94 (Movimiento). Aprende cómo sobrevivir al ciclo día/noche, evadir las entidades de "Animación".',
      keywords:
        'Nivel 94, Movimiento, Escape the Backrooms, Entidad de animación, Rompecabezas de payaso, Montaña rusa, Lugares seguros',
    },
    detailsHtml:
      '\n        <p><strong>Nivel 94</strong>, también conocido como "Motion", es un nivel engañoso que comienza con un paisaje surrealista y cubierto de hierba conocido como Transparent Hills y termina en una aterradora mazmorra Funhouse. Aquí el tiempo es tu enemigo: debes correr contra el atardecer para llegar al castillo flotante antes de que las entidades salgan a cazar.</p>\n  \n        <h2>Escape the Backrooms: Video tutorial del nivel 94</h2>\n        <iframe src="https://www.youtube.com/embed/WdizI7rFMso" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>El truco de reinicio:</strong> Cómo restablecer el temporizador diurno para garantizar que llegue al castillo de forma segura.</li>\n          <li><strong>Zonas seguras:</strong> Utilizando terrenos elevados, cercas y casas para evitar las entidades de "Animación".</li>\n          <li><strong>La Furgoneta:</strong> Utilizando el vehículo y Agua (Jugo) de Almendras para máxima velocidad.</li>\n          <li><strong>The Funhouse:</strong> Resolver el rompecabezas de formas y crear el encuentro con el payaso.</li>\n        </ul>\n  \n        <h2>Parte 1: Las Colinas Transparentes (Carrera hacia el Castillo)</h2>\n        <p>\n          Al desovar, te encontrarás en una carretera que serpentea entre colinas cubiertas de hierba. Tu objetivo es la gran torre de agua y el castillo flotante a lo lejos.\n        </p>\n  \n        <h3>El ciclo día/noche y entidades</h3>\n        <ul>\n          <li><strong>Límite de tiempo:</strong> Tienes exactamente <strong>3 minutos</strong> de luz del día cuando apareces por primera vez. Una vez que cae la noche, las entidades, niños títeres de madera conocidos como <strong> "Animaciones" </strong>, emergerán y te matarán instantáneamente.</li>\n          <li><strong>Ciclos posteriores:</strong> Después de la primera noche, la luz del día solo dura 1 minuto y 45 segundos.</li>\n          <li><strong>La estrategia de reinicio:</strong> Como se menciona en el video, si estás a la mitad y el sol se está poniendo, puedes recargar tu archivo guardado. Esto restablece el temporizador de luz diurna a los 3 minutos completos, garantizándote tiempo suficiente para llegar al castillo.</li>\n        </ul>\n  \n        <h3>Supervivencia y lugares seguros</h3>\n        <p>Si te pillan de noche, debes esconderte inmediatamente:</p>\n        <ul>\n          <li><strong>Dentro de casas:</strong> Escóndelo debajo de las camas, encima de las camas o dentro de los gabinetes. Apaga las luces para evitar que entren animaciones.</li>\n          <li><strong> Terreno elevado: </strong> Las animaciones no pueden generarse ni alcanzar grandes altitudes. Las cimas de colinas empinadas son generalmente seguras.</li>\n          <li><strong>El fallo de la cerca:</strong> Pararse sobre los postes de la cerca a menudo evita que la IA lo detecte o lo alcance.</li>\n        </ul>\n  \n        <h3>La furgoneta y el jugo</h3>\n        <p>\n          A mitad de camino encontrarás un camión de reparto. Ingrese por la parte de atrás para encontrar <strong>Agua de almendras (jugo)</strong>. Beber esto te da un impulso de resistencia. El camión le llevará automáticamente parte del camino cuesta arriba. <em>Nota: Las actualizaciones recientes impiden que los jugadores se paren en el techo del camión.</em>\n        </p>\n  \n        <img src="/images/levels/level-14-01.webp" alt="The delivery truck in Nivel 94" />\n  \n        <h2>Parte 2: El castillo flotante</h2> <p>\n          Una vez que el camión se detenga o llegues a la cima de la colina, busca una cuerda que cuelga del cielo (presiona \'F\' para interactuar o apunta al círculo en el suelo). Esto te teletransporta al interior del Castillo.\n        </p>\n  \n        <h3>El rompecabezas de formas</h3>\n        <p>\n          Dentro de la casa de la diversión, encontrarás bloques con formas (estrella, cuadrado, círculo) y sus correspondientes ranuras en el piso.\n        </p>\n        <div class="alert-box tip">\n          <strong>PRO CONSEJO:</strong> Si los bloques de física se sienten demasiado pesados ​​o difíciles de empujar, intente reducir la velocidad de fotogramas (FPS) en la configuración. Las velocidades de cuadros más altas a veces pueden hacer que los objetos físicos sean más difíciles de mover.\n        </div>\n  \n        <h2>Parte 3: El payaso y la montaña rusa</h2>\n        <p>\n          Después de abrir la puerta, ingresa al área del parque de diversiones custodiada por una entidad payaso <strong>Clown</strong>.\n        </p>\n  \n        <h3>Ecánica de entidades: el payaso</h3>\n        <ul>\n          <li><strong>Behavior:</strong> El Payaso funciona de manera similar a un "Ángel Llorón". Ataca cuando <strong> no puedes verlo </strong> (o si le das la espalda). Debes mantener tu línea de visión con él para congelarlo en su lugar.</li>\n          <li><strong>Objetivo:</strong> Un temporizador en la pared cuenta atrás desde <strong>100 segundos</strong>. Debes sobrevivir hasta que llegue a cero, momento en el que llegará el carrito de la montaña rusa.</li>\n        </ul>\n  \n        <h3>El exploit del punto seguro (estrategia de queso)</h3>\n        <p>\n          Como se muestra en el vídeo, no es necesario correr por la habitación arriesgándose a morir.\n        </p>\n        <ol>\n          <li><strong>Saltar la barandilla:</strong> Cerca de la entrada o de las mesas, puedes saltar las barandillas hasta los muebles.</li>\n          <li><strong>Pared invisible:</strong> Hay una pared invisible cerca del pilar central/taburetes. Si te agachas y saltas a esta esquina, la IA del Payaso no podrá alcanzarte.</li>\n          <li><strong>Configuración visual:</strong> Si la habitación está demasiado oscura, reduzca la "Calidad de sombra" en la configuración. Esto convierte al Payaso en un objeto blanco brillante, lo que lo hace más fácil de rastrear en la niebla.</li>\n        </ol>\n  \n        <img src="/images/levels/level-14-02.webp" alt="The Clown entity in the fog" />\n  \n        <p>\n          Una vez que el temporizador llega a 100 (o 0, según la pantalla), la puerta se abre. Corre hacia el carrito de la montaña rusa para salir del nivel y continúa hasta <strong>Nivel 6</strong>.\n        </p>\n      ',
  },
  {
    id: 15,
    title: 'Escape the Backrooms: Nivel 6 (luces apagadas)',
    pageTitle: 'Guía Escape the Backrooms nivel 6: luces apagadas, escáner LiDAR y Wretch Stealth',
    addressBar: 'level-6-lights-out-walkthrough',
    description:
      'Guía para el nivel 6 (luces apagadas). Domina la mecánica del escáner LiDAR, aprende la estrategia de navegación "Muro derecho", pasa sigilosamente a las entidades ciegas de Wretch y encuentra la salida al nivel 7.',
    imageUrl: '/images/levels/level-15.webp',
    imageAlt: 'Escape the Backrooms: Nivel 6: Luces apagadas (vista LiDAR)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 6 (luces apagadas)',
      difficulty: 'Difícil',
      objectives:
        'Recuperar el escáner LiDAR, pasar sigilosamente a los desgraciados, encontrar la salida',
    },
    featured: [
      {
        title: 'Nivel 94',
        description: 'Motion: el nivel anterior con la salida de la montaña rusa.',
        imageUrl: '/images/levels/level-14.webp',
        imageAlt: 'Nivel 94 - Movimiento',
        addressBar: 'level-94-motion-walkthrough',
      },
      {
        title: 'Nivel 7',
        description: 'Talasofobia: el nivel del océano inundado después de Lights Out.',
        imageUrl: '/images/levels/level-16.webp',
        imageAlt: 'Nivel 7 - Talasofobia',
        addressBar: 'level-7-thalassophobia-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 6 Lights Out Guía',
      description:
        'Guía de Escape the Backrooms: Guía para el nivel 6 (luces apagadas). Domina la mecánica del escáner LiDAR, aprende la estrategia de navegación "Muro.',
      keywords:
        'Nivel 6, Luces apagadas, Escape the Backrooms, Escáner LiDAR, Desgraciado, Behemoth, Entidad ciega, Sigilo',
    },
    detailsHtml:
      '\n        <p><strong>Nivel 6</strong>, conocido como "Lights Out", es uno de los niveles más desorientadores del juego. Es un laberinto negro como boca de lobo hecho de paredes de hormigón donde tus ojos son inútiles. Debes confiar en un escáner <strong>LiDAR</strong> para mapear tu entorno y en sigilo para sobrevivir a las entidades ciegas que deambulan en la oscuridad.</p>\n  \n        <h2>Escape the Backrooms: Video tutorial del nivel 6</h2>\n        <iframe src="https://www.youtube.com/embed/UNGLQ3pgFJM" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Suministros iniciales:</strong> Ubicar las salas de medicina y linterna cerca del lugar de aparición.</li>\n          <li><strong>El escáner LiDAR:</strong> Dónde encontrar la herramienta esencial para ver en la oscuridad.</li>\n          <li><strong>Regla de navegación:</strong> Por qué "abrazarse a la pared derecha" es la estrategia de búsqueda de caminos más efectiva.</li>\n          <li><strong>Sigilo ante entidades:</strong> Cómo caminar en cuclillas junto a los Miserables ciegos (Behemoths).</li>\n        </ul>\n  \n        <h2>Parte 1: La oscuridad y los suministros</h2>\n        <p>\n          Llegas al nivel 6 a través de la montaña rusa desde el nivel 94. El área está completamente oscura.\n        </p>\n        <ul>\n          <li><strong>La sala de la linterna:</strong> A su derecha al entrar, hay una sala que contiene una linterna. Si bien es útil, puede atraer atención no deseada.</li>\n          <li><strong>La Sala de Medicina:</strong> A su izquierda, hay una sala con Agua de Almendras/Medicina. Cógelos si tienes poca cordura o salud.</li>\n        </ul>\n  \n        <h2>Parte 2: El escáner LiDAR</h2>\n        <p>\n          Desde el área de inicio, sigue el camino pasando una mesa con un cajón. Continúe navegando con cuidado hasta llegar a una habitación con computadoras y equipos sobre una mesa. Aquí encontrará el escáner <strong>LiDAR</strong>.\n        </p>\n        <p>\n          <strong>Cómo funciona:</strong> El escáner emite puntos láser que se adhieren a paredes y objetos, delineando la geometría de la habitación. Es su única forma confiable de ver el camino a seguir.\n        </p>\n  \n        <img src="/images/levels/level-15-01.webp" alt="Using the LiDAR Scanner in Nivel 6" />\n  \n        <h2>Parte 3: El Miserable (Entidad Ciega)</h2>\n        <p>\n          El laberinto está habitado por <strong>Wretches</strong> (también conocidos como Behemoths en el video).\n        </p>\n        <ul>\n          <li><strong>Ceguera:</strong> Estas entidades no pueden verte. Se basan completamente en <strong>sonido</strong>.</li>\n          <li><strong>Estrategia sigilosa:</strong> <strong>SIEMPRE AGÁLLATE</strong> cuando te muevas cerca de ellos. Caminar o correr les alertará de tu ubicación.</li>\n          <li><strong>Lógica de ruta:</strong> La entidad generalmente rastrea su última posición conocida. Mientras sigas moviéndote silenciosamente y no retrocedas directamente hacia ellos, no podrán atraparte. Espere a que pasen antes de moverse.</li>\n        </ul>\n  \n        <h2>Parte 4: Estrategia de navegación: "Abraza a la derecha"</h2>\n        <p>\n          El laberinto es complejo y está lleno de callejones sin salida. Como se demuestra en el tutorial:\n        </p>\n        <ul>\n          <li><strong>Evite habitaciones pequeñas:</strong> Las puertas pequeñas suelen conducir a callejones sin salida. Busque aberturas y pasillos más grandes.</li>\n          <li><strong>La regla de oro:</strong> <strong>Abraza la pared de la derecha.</strong> Mientras que inicialmente el jugador intenta ir a la izquierda y llega a callejones sin salida, pegarse a la pared derecha y elegir giros a la derecha generalmente conduce al camino correcto a través de los espacios más grandes.</li>\n          <li><strong>Corrección:</strong> Si llega a un callejón sin salida, simplemente dé la vuelta y tome el otro camino. Los Miserables son lentos, así que tienes tiempo para corregir errores.</li>\n        </ul>\n  \n        <img src="/images/levels/level-15-02.webp" alt="Navigating the maze with LiDAR points" />\n  \n        <h2>Parte 5: La puerta oculta y la salida</h2>\n        <p>\n          Cerca del final del nivel, puede encontrar una puerta de metal marcada con el logotipo <strong>M.E.G.</strong>.\n        </p>\n        <ul>\n          <li><strong>El nivel oculto:</strong> Esta puerta conduce a un nivel secreto, pero está cerrada (en gris en el escáner) en tu primera partida. Solo se desbloquea después de haber completado todos los niveles del juego.</li>\n          <li><strong>La salida real:</strong> Continúe pasando la puerta oculta para encontrar una puerta residencial blanca estándar. Ábralo para salir del nivel 6 y continúe con <strong>Nivel 7 (Talasofobia)</strong>.</li>\n        </ul>\n      ',
  },
  {
    id: 16,
    title: 'Escape the Backrooms: Nivel 7 (Talasofobia)',
    pageTitle:
      'Escape the Backrooms Guía de nivel 7: recorrido por el océano, el fallo de niebla y el faro',
    addressBar: 'level-7-thalassophobia-walkthrough',
    description:
      'Tutorial para el nivel 7 (Talasofobia). Aprenda el truco fundamental de "Calidad de las sombras" para eliminar la niebla, cómo navegar por el océano de forma segura, localizar el faro y sobrevivir al descenso de la cueva submarina.',
    imageUrl: '/images/levels/level-16.webp',
    imageAlt: 'Escape the Backrooms: Nivel 7 - La casa y el océano inundados',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 7 (Talasofobia)',
      difficulty: 'Difícil',
      objectives: 'Cruza el océano, activa el faro, sumérgete en la cueva',
    },
    featured: [
      {
        title: 'Nivel 6',
        description: 'Lights Out: el oscuro laberinto que precede al océano.',
        imageUrl: '/images/levels/level-15.webp',
        imageAlt: 'Nivel 6 - Luces Apagadas',
        addressBar: 'level-6-lights-out-walkthrough',
      },
      {
        title: 'Nivel 8',
        description:
          'Sistema de cuevas: el siguiente nivel se encuentra al final del túnel submarino.',
        imageUrl: '/images/levels/level-17.webp',
        imageAlt: 'Nivel 8 - Sistema de cuevas',
        addressBar: 'level-8-cave-system-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 7 Thalassophobia Guía',
      description:
        'Guía de Escape the Backrooms: Tutorial para el nivel 7 (Talasofobia). Aprenda el truco fundamental de "Calidad de las sombras" para eliminar la niebla, cómo.',
      keywords:
        'Nivel 7, Talasofobia, Escape the Backrooms, Faro, Casco de buceo, Fallo de niebla, Rape',
    },
    detailsHtml:
      '\n        <p><strong>Nivel 7</strong>, también conocido como "Talasofobia", es un vasto nivel oceánico inundado. Comienzas en una habitación sumergida y debes navegar por aguas interminables para encontrar un faro. Debajo de la superficie se esconde una entidad enorme y un pez peligroso, lo que hace de esta una experiencia aterradora para aquellos que temen a las profundidades.</p>\n  \n        <h2>Escape the Backrooms: Video tutorial del nivel 7</h2>\n        <iframe src="https://www.youtube.com/embed/FDk9KG4pB4E" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>El fallo de niebla:</strong> Un ajuste de configuración crítico para eliminar la niebla densa y ver con claridad.</li>\n          <li><strong>Swimming Bug:</strong> Cómo obtener un aumento de velocidad al entrar al agua.</li>\n          <li><strong>El Faro:</strong> recuperando el casco de buceo para acceder a las profundidades.</li>\n          <li><strong>La salida de la cueva:</strong> Direcciones exactas (15 grados a la izquierda) para encontrar el túnel de salida.</li>\n        </ul>\n  \n        <h2>Parte 1: La habitación inundada y la advertencia del centro</h2>\n        <p>\n          Se ingresa por una puerta desde el nivel 6.\n        </p>\n        <div class="alert-box warning">\n          <strong>ADVERTENCIA:</strong> En lo alto de las escaleras, hay una puerta que conduce a "The Hub". Entre por esta puerta <strong>NOT</strong> si desea continuar con la progresión de nivel, ya que es posible que no pueda regresar. En su lugar, atraviesa la puerta que conduce a la sala de estar inundada con el sofá flotante.\n        </div>\n  \n        <h2>Parte 2: El océano y la niebla</h2>\n        <p>\n          Una vez que sales de la casa, estás en mar abierto. Hay dos amenazas principales: la distancia y los peces.\n        </p>\n  \n        <h3>Configuración crítica: quitar la niebla</h3>\n        <p>\n          Normalmente, este nivel queda cubierto por una niebla espesa y cegadora a mitad de la natación. Sin embargo, puedes eliminar esto por completo:\n        </p>\n        <ul>\n          <li><strong>El truco:</strong> Vaya a su <strong>Configuración</strong> -> <strong>Gráficos</strong> -> establezca <strong>Calidad de sombra</strong> en <strong>"Bajo"</strong> o <strong>"Apagado"</strong>.</li>\n          <li><strong>Resultado:</strong> La niebla desaparecerá, lo que te permitirá ver claramente el faro y los obstáculos submarinos. Esto hace que el nivel sea mucho más fácil.</li>\n        </ul>\n  \n        <h3>Transporte: Barco vs. Natación</h3>\n        <ul>\n          <li><strong>El barco:</strong> Hay un pequeño barco cerca. Pararse sobre él estará 100% a salvo de los peces en el agua.</li>\n          <li><strong>Natación:</strong> Nadar es más rápido pero peligroso. Un bocado de pez es muerte instantánea.</li>\n          <li><strong>Error de velocidad:</strong> Como se muestra en el video, presionar <strong>Shift</strong> en el momento en que te sumerges en el agua a veces puede desencadenar un error de aumento de velocidad, lo que te permite nadar increíblemente rápido.</li>\n        </ul>\n  \n        <h2>Parte 3: La pistola de bengalas (opcional)</h2>\n        <p>\n          Justo al principio hay una casa sobre pilotes. En el segundo piso, puedes encontrar una <strong>Flare Gun</strong>.\n        </p>\n        <ul>\n          <li><strong> Propósito: </strong> Se utiliza para señalar a los compañeros perdidos. Dispararlo al cielo crea un marcador visual incluso a través de la niebla.</li>\n          <li><strong>Necesidad:</strong> No es necesario superar el nivel. Si juegas solo o conoces el camino, puedes saltarte esto para ahorrar tiempo.</li>\n        </ul>\n  \n        <img src="/images/levels/level-16-01.webp" alt="The Lighthouse in Nivel 7" />\n  \n        <h2>Parte 4: El faro</h2>\n        <p>\n          Tu objetivo principal es el enorme <strong>Lighthouse</strong> visible en la distancia (especialmente claro con las sombras apagadas). Nada o navega hacia él.\n        </p>\n        <ul>\n          <li><strong>Allegada:</strong> La luz del faro se activará cuando te acerques.</li>\n          <li><strong>El casco de buceo:</strong> Camina hasta el final del muelle. Encontrarás un casco de buceo pesado. <strong>Mantenga presionado el clic izquierdo</strong> para colocarlo.</li>\n          <li><strong>La jaula:</strong> Entra en la jaula de metal al final del muelle. Con el casco equipado, la jaula descenderá automáticamente al agua oscura. Sin el casco no se moverá.</li>\n        </ul>\n  \n        <h2>Parte 5: Las profundidades y el rape</h2>\n        <p>\n          A medida que la jaula desciende, mira a tu izquierda. Verá un enorme pez pescador <strong>Angler Fish</strong> (que se asemeja a las entidades de bacterias/gusanos) dando vueltas en el área.\n        </p>\n        <ul>\n          <li><strong>La Entidad:</strong> No lo toques. Patrulla la zona.</li>\n          <li><strong>Esalga de la jaula:</strong> Una vez que la jaula llega al fondo, la puerta se abre. Nade inmediatamente.</li>\n        </ul>\n  \n        <h2>Parte 6: Encontrar la salida de la cueva</h2>\n        <p>\n          La navegación aquí es complicada debido a la oscuridad.\n        </p>\n        <ol>\n          <li><strong>Orientación:</strong> Salga de la jaula mirando hacia adelante.</li>\n          <li><strong>Girar a la izquierda:</strong> Girar aproximadamente <strong>15 a 20 grados a la izquierda</strong>.</li>\n          <li><strong>Ayuda visual:</strong> Aumente la configuración de <strong>Gamma</strong> si está demasiado oscuro para ver. El casco de buceo tiene una luz incorporada que ayuda.</li>\n          <li><strong>La cueva:</strong> Nada hacia adelante hasta que veas la entrada de una cueva en la pared de roca.</li>\n          <li><strong>Ascend:</strong> Ingrese a la cueva y nade <strong>hacia arriba</strong> a través del túnel hasta la superficie en la siguiente área.</li>\n        </ol>\n  \n        <img src="/images/levels/level-16-02.webp" alt="The underwater cave entrance" />\n  \n        <p>\n          Salir a la superficie de la piscina de la cueva lo llevará directamente al <strong>Nivel 8</strong>.\n        </p>\n      ',
  },
  {
    id: 17,
    title: 'Escape the Backrooms: Nivel 8 (Sistema de cuevas)',
    pageTitle:
      'Escape the Backrooms Guía de nivel 8: cuevas, ladrones de pieles y el salto de parkour',
    addressBar: 'level-8-cave-system-walkthrough',
    description:
      'Tutorial para el nivel 8 (sistema de cuevas). Domina las mecánicas de sigilo contra Polillas de la muerte y Ladrones de piel, sobrevive al Puente Colgante o aprende el error "Rock Climb" para pasar directamente al nivel 9.',
    imageUrl: '/images/levels/level-17.webp',
    imageAlt: 'Escape the Backrooms: Nivel 8 - El sistema de cuevas oscuras',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 8 (Sistema de cuevas)',
      difficulty: 'Difícil',
      objectives:
        'Navega por el laberinto, evita las polillas, escapa de los ladrones de piel, alcanza el nivel 9',
    },
    featured: [
      {
        title: 'Nivel 7',
        description: 'Talasofobia: el nivel del océano que precede a las cuevas.',
        imageUrl: '/images/levels/level-16.webp',
        imageAlt: 'Nivel 7 - Talasofobia',
        addressBar: 'level-7-thalassophobia-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 8 Cave System Guía',
      description:
        'Guía de Escape the Backrooms: Tutorial para el nivel 8 (sistema de cuevas). Domina las mecánicas de sigilo contra Polillas de la muerte y Ladrones de piel, sobrevive al.',
      keywords:
        'Nivel 8, Sistema de cuevas, Escape the Backrooms, Robador de pieles, Polilla de la muerte, Fallo de salto de nivel, Puente colgante',
    },
    detailsHtml:
      '\n        <p><strong>Nivel 8</strong> es un sistema sinuoso de cuevas oscuras infestadas de entidades hostiles. A diferencia del océano abierto del nivel 7, esta área es claustrofóbica y requiere un manejo cuidadoso de la linterna y la resistencia. Presenta dos amenazas principales: <strong>Polillas de la muerte</strong> y <strong>Ladrones de piel</strong>.</p>\n  \n        <h2>Escape the Backrooms: Video tutorial del nivel 8</h2>\n        <iframe src="https://www.youtube.com/embed/hDsXOxSmbLU" allowfullscreen></iframe>\n        \n        <h3>Videos destacados:</h3>\n        <ul>\n          <li><strong>Insecticida y puertas:</strong> Cómo abrir las puertas de la esclusa de aire utilizando el mecanismo de pulverización.</li>\n          <li><strong>Sigilo ante entidades:</strong> Agacharse pasando Polillas de la muerte y rompiendo la línea de visión con Ladrones de piel.</li>\n          <li><strong>El Puente:</strong> La forma segura de cruzar el mortal puente colgante.</li>\n          <li><strong>El salto principal:</strong> Un error de parkour que te permite saltarte el final del nivel 8 y la totalidad del nivel 0.11.</li>\n        </ul>\n  \n        <h2>Parte 1: La esclusa de aire y los suministros</h2>\n        <p>\n          Al llegar de la cueva submarina, encontrarás una mesa con suministros (Agua de Almendras). Delante hay una puerta de metal con una válvula de rueda.\n        </p>\n        <ul>\n          <li><strong>El mecanismo:</strong> Al girar la rueda se libera gas insecticida. Debes esperar a que se abra la puerta.</li>\n          <li><strong>La regla:</strong> Solo funciona una puerta a la vez. Si estás en el modo multijugador, asegúrate de que todos se reúnan antes de pasar, o las puertas podrían desincronizarse o bloquear a los demás.</li>\n        </ul>\n  \n        <h2>Parte 2: Polillas de la muerte</h2>\n        <p>\n          Encontrarás grandes polillas aferradas a las paredes de la cueva o volando en enjambres.\n        </p>\n        <ul>\n          <li><strong>Comportamiento:</strong> Se sienten atraídos por la luz y el movimiento. Si les iluminas con tu linterna directamente o pasas corriendo junto a ellos, es posible que te agarren.</li>\n          <li><strong>Estrategia:</strong> <strong>Agacharse</strong> cuando se mueve cerca de polillas. Como se muestra en el vídeo, agacharse reduce significativamente su rango de detección. Si eres un jugador experimentado, puedes pasarlos corriendo, pero esto es arriesgado.</li>\n        </ul>\n  \n        <h2>Parte 3: El ladrón de pieles (Xiepi)</h2>\n        <p>\n          El Ladrón de piel es una entidad humanoide alta que patrulla las cuevas.\n        </p>\n        <ul>\n          <li><strong>Mecánica de persecución:</strong> Corre más rápido que tú pero tiene poca capacidad de atención.</li>\n          <li><strong>Evasión:</strong> Si lo ven, regrese corriendo a través de una puerta o doblando una esquina cerrada. Como explica el vídeo, si rompes la línea de visión durante <strong>4-5 segundos</strong>, la entidad a menudo se "desconectará" y se alejará.</li>\n          <li><strong>Esconderse:</strong> A diferencia del nivel 6, hay menos puntos seguros, por lo que romper el contacto visual es tu mejor defensa.</li>\n        </ul>\n  \n        <h2>Parte 4: El puente colgante</h2>\n        <p>\n          Finalmente llegarás a un profundo abismo atravesado por un estrecho puente colgante de madera.\n        </p>\n        <div class="alert-box warning">\n          <strong>ADVERTENCIA CRÍTICA: </strong> <strong>NO corras</strong> (Shift) en el puente. <strong>NO debe haber más de una persona en el puente a la vez.</strong> Hacer cualquiera de las dos cosas hará que el puente se rompa y te enviará a la muerte.\n        </div>\n        <p>\n          Camine normalmente por el puente. Una vez que llegue al otro lado, gire la válvula para abrir la siguiente puerta de seguridad y activar un punto de control.\n        </p>\n  \n        <h2>Parte 5: El error "Rock Climb" (salto de nivel)</h2>\n        <p>\n          Este nivel presenta un exploit masivo que te permite saltarte una sección difícil y la totalidad del siguiente nivel de transición (Nivel 0.11).\n        </p>\n        <ul>\n          <li><strong>Ubicación:</strong> Cerca del área del puente colgante, busque una abertura de cueva específica que conduce a un callejón sin salida con repisas rocosas (que se muestra a las 03:00 en el video).</li>\n          <li><strong>El método:</strong>\n            <ol>\n              <li>Salta y agáchate hasta el primer pequeño saliente de la pared izquierda.</li>\n              <li>Salta y agáchate nuevamente a la plataforma más alta.</li>\n              <li>Continúa saltando por las rocas irregulares. El controlador de personajes en la versión actualizada es más delgado, lo que hace que sea mucho más fácil escalar geometría que antes.</li>\n            </ol>\n          </li>\n          <li><strong>El destino:</strong> Una vez que subas lo suficientemente alto, apunta a la gran roca que sobresale arriba y salta hacia ella. Atravesarás el techo/teletransportarte.</li>\n          <li><strong>Resultado:</strong> Esto te teletransporta directamente al inicio de <strong>Nivel 9 (Los suburbios)</strong>, evitando el resto de las cuevas y el rompecabezas de la sala de cristal.</li>\n        </ul>\n  \n        <img src="/images/levels/level-17-01.webp" alt="Climbing the rocks to skip Nivel 8" />\n  \n        <p>\n          Si eliges no utilizar el error, continúa por el camino estándar pasando el puente para llegar a la escalera que conduce al nivel 0.11. Sin embargo, el error se recomienda para carreras rápidas o difíciles.\n        </p>\n      ',
  },
  {
    id: 18,
    title: 'Escape the Backrooms: Nivel 8 (Sistema de cuevas)',
    pageTitle: 'Tutorial de nivel 8: polillas, ladrones de pieles y salto de escalada',
    addressBar: 'level-8-cave-system-guide',
    description:
      'Una guía completa para navegar por las cuevas oscuras del nivel 8. Aprenda cómo administrar las puertas de las esclusas de aire, evitar las polillas de la muerte y los ladrones de pieles, y utilizar un error importante para pasar directamente al nivel 9.',
    imageUrl: '/images/levels/level-18.webp',
    imageAlt: 'Guía Escape the Backrooms Nivel 8: Fallo de salto de cueva (Saltar nivel 0.11)',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Guía de nivel 8: Fallo de salto de cueva (Saltar nivel 0.11)',
      difficulty: 'Difícil',
      objectives:
        'Navega por las cuevas, evita las polillas, escapa de los ladrones de pieles, alcanza el nivel 9',
    },
    featured: [
      {
        title: 'Nivel 7',
        description: 'Talasofobia: el nivel del mar profundo que precede a las cuevas.',
        imageUrl: '/images/levels/level-16.webp',
        imageAlt: 'Nivel 7 - Talasofobia',
        addressBar: 'level-7-thalassophobia-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 8 Caves Guía completa',
      description:
        'Guía de Escape the Backrooms: Una guía completa para navegar por las cuevas oscuras del nivel 8. Aprenda cómo administrar las puertas de las esclusas de.',
      keywords:
        'Nivel 8, Sistema de cuevas, Escape the Backrooms, Ladrón de piel, Polilla de la muerte, Glitch, Salto de nivel, Tutorial',
    },
    detailsHtml:
      '\n        <p><strong>Nivel 8</strong> es un sistema de cuevas oscuras y claustrofóbicas que exige una gran conciencia situacional. La visibilidad es mínima y el entorno está poblado por dos de las entidades más peligrosas del juego: <strong>Polillas de la muerte</strong> y <strong>Ladrones de piel</strong>. El éxito depende del sigilo y del dominio de la mecánica de movimiento.</p>\n  \n        <h2>Guía en vídeo tutorial de nivel 8</h2>\n        <iframe src="https://www.youtube.com/embed/hDsXOxSmbLU" allowfullscreen></iframe>\n        \n        <h3>Conclusiones clave de la guía:</h3>\n        <ul>\n          <li><strong>Mecánica de esclusas:</strong> Comprender cómo operar las puertas con rociador de insecticida.</li>\n          <li><strong>Tácticas sigilosas:</strong> Agacharse junto a Polillas y explotar la línea de visión de Ladrón de piel.</li>\n          <li><strong>Protocolos de seguridad:</strong> Evitando los errores fatales en el Puente Colgante.</li>\n          <li><strong>Fallo de speedrun:</strong> Usando el método "Jump-Crouch" para omitir el final del nivel y el nivel 0.11.</li>\n        </ul>\n  \n        <h2>Parte 1: Esclusas de aire iniciales y suministros</h2>\n        <p>\n          Al ingresar al Nivel 8, encontrarás una mesa de suministros con agua de almendras y linternas. Delante hay una puerta mecánica con válvula de rueda.\n        </p>\n        <ul>\n          <li><strong>Spray insecticida:</strong> Al girar la válvula de la rueda se libera gas y se abre la puerta. Tenga en cuenta que <strong>solo se puede abrir una puerta a la vez</strong>. Si lo vuelves a girar, la puerta actual se cierra y la opuesta se abre.</li>\n          <li><strong>Puntos de control:</strong> Pasar a través de estas esclusas de aire generalmente activa un punto de guardado, lo cual es vital dada la dificultad que se avecina.</li>\n        </ul>\n  \n        <h2>Parte 2: Lidiando con las polillas de la muerte</h2>\n        <p>\n          Las polillas de la muerte están esparcidas por los túneles, a menudo aferrándose al techo o las paredes.\n        </p>\n        <ul>\n          <li><strong>Sigilo:</strong> Debes <strong>agacharte</strong> cuando te muevas cerca de ellos. Si bien los jugadores experimentados ocasionalmente pueden pasar corriendo, agacharse reduce significativamente su radio de detección.</li>\n          <li><strong>Consejo de ruta:</strong> Un truco útil para recordar es que <strong>Las polillas de la muerte generalmente caminan hacia la izquierda</strong> en túneles bifurcados. Si desea evitarlos, considere el camino de la derecha siempre que sea posible.</li>\n          <li><strong>Sensibilidad a la luz:</strong> Evite iluminar con su linterna directamente a una polilla durante períodos prolongados, ya que esto puede desencadenar un ataque.</li>\n        </ul>\n  \n        <h2>Parte 3: El ladrón de pieles (Xiepi)</h2>\n        <p>\n          El Ladrón de piel es una entidad humanoide rápida y agresiva que patrulla el suelo de la cueva.\n        </p>\n        <ul>\n          <li><strong>Comportamiento de la IA:</strong> Si bien es más rápido que el jugador, su IA se manipula fácilmente. Si te ve, corre detrás de una roca o atraviesa una puerta para romper tu línea de visión.</li>\n          <li><strong>Reinicio de agresividad:</strong> Como se explica en el vídeo, si logras mantenerte fuera de la visión del Ladrón de piel durante <strong>4 a 5 segundos</strong>, este perderá el interés y volverá a su patrulla.</li>\n          <li><strong>Consejo de ruta:</strong> A diferencia de las polillas, el <strong>Ladrón de piel normalmente patrulla hacia el lado derecho</strong> del sistema de cuevas.</li>\n        </ul>\n  \n        <h2>Parte 4: El puente colgante (puente Wei)</h2>\n        <p>\n          Finalmente, encontrarás un puente de madera que cruza un enorme abismo.\n        </p>\n        <div class="alert-box warning">\n          <strong>NORMAS CRÍTICAS DE SEGURIDAD:</strong>\n          1. <strong>NO corras (Shift)</strong> mientras estés en el puente; se romperá inmediatamente.\n          2. <strong>Solo un jugador</strong> debe estar en el puente en un momento dado.\n        </div>\n        <p>\n          Camine con normalidad y cuidado. Una vez cruzado, active la válvula en el lado más alejado para asegurar el área. Tenga en cuenta que el camino del puente en sí es riesgoso ya que carece de un punto de guardado a mitad de camino en comparación con el camino del túnel.\n        </p>\n  \n        <h2>Parte 5: El salto "Rock Climb" (fallo mayor)</h2>\n        <p>\n          El vídeo destaca un exploit importante que permite a los jugadores saltarse la sección final del nivel 8 y toda la transición del nivel 0.11.\n        </p>\n        <ul>\n          <li><strong>Ubicación:</strong> Cerca del puente colgante, ubique los afloramientos rocosos cerca de la entrada de la cueva (como se muestra a las 03:00 en el video).</li>\n          <li><strong>El método:</strong>\n            <ol>\n              <li>Utiliza un <strong>Jump-Crouch</strong> (salta y luego presiona inmediatamente Crouch) para aterrizar en la primera pequeña repisa irregular.</li>\n              <li>Realice un segundo Jump-Crouch para llegar a la plataforma más alta. El modelo de colisión en la versión actual es más indulgente, lo que facilita el escalado de la geometría.</li>\n              <li>Continúa hacia arriba hasta llegar a la cima de las rocas de la cueva.</li>\n            </ol>\n          </li>\n          <li><strong>Resultado:</strong> Una vez en la cima, apunta al "vacío" o al disparador de teletransporte específico de arriba. Esto evitará la escalera y el rompecabezas de la sala de cristal, teletransportándote directamente al <strong>Nivel 9 (Los suburbios)</strong>.</li>\n        </ul>\n  \n        <p>\n          Si bien el camino estándar implica subir una escalera hasta el nivel 0.11, el error Rock Climb es muy recomendable para aquellos que buscan evitar el pico de dificultad al final de las cuevas.\n        </p>\n      ',
  },
  level011,
  {
    id: 19,
    title: 'Escape the Backrooms: Nivel 9 (Los suburbios) y el laboratorio',
    pageTitle:
      'Guía de nivel 9: rompecabezas de los suburbios, evasión de Beishi y recorrido por el laboratorio',
    addressBar: 'level-9-suburbs-and-lab-walkthrough',
    description:
      'Domina el rompecabezas informático del nivel 9 (Los suburbios) y navega por el complejo laboratorio subterráneo. Aprenda a utilizar trucos para recortar paredes, evite Beishi y Big Eye y obtenga la insignia de salida.',
    imageUrl: '/images/levels/level-19.webp',
    imageAlt:
      'Escape the Backrooms: Nivel 9 - Los misteriosos suburbios y el laboratorio subterráneo',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 9 (Los suburbios)',
      difficulty: 'Difícil',
      objectives:
        'Active todas las terminales de seguridad, ingrese al laboratorio oculto, sintetice la cura y obtenga la tarjeta de identificación.',
    },
    featured: [
      {
        title: 'Nivel 8',
        description:
          'The Cave System: el nivel anterior que presenta el salto de escalada en roca.',
        imageUrl: '/images/levels/level-17.webp',
        imageAlt: 'Nivel 8 - Sistema de cuevas',
        addressBar: 'level-8-cave-system-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 9 Suburbs Lab Guía',
      description:
        'Guía de Escape the Backrooms: Domina el rompecabezas informático del nivel 9 (Los suburbios) y navega por el complejo laboratorio subterráneo. Aprenda a.',
      keywords:
        'Nivel 9, Suburbios, The Lab, Escape the Backrooms, Beishi, Big Eye, Tarjeta de identificación, Tutorial, Glitch',
    },
    detailsHtml:
      '\n      <p><strong>El nivel 9</strong> consta de dos fases distintas: un barrio suburbano cubierto de niebla y un laboratorio subterráneo de alta tecnología. Este nivel es una prueba de habilidad importante, que requiere resolver acertijos bajo presión y manipulación precisa de entidades.</p>\n\n      <h2>Escape the Backrooms: Nivel 9 y video tutorial del laboratorio</h2>\n      <iframe src="https://www.youtube.com/embed/kEZQ5NJM8sQ" allowfullscreen></iframe>\n      \n      <h3>Videos destacados:</h3>\n      <ul>\n        <li><strong>Mapa de terminal:</strong> Cómo leer los monitores de seguridad para encontrar todas las computadoras necesarias.</li>\n        <li><strong>Truco para recortar paredes:</strong> Interactuar con computadoras a través de las paredes de la casa para evitar el Beishi.</li>\n        <li><strong>The Big Eye Glitch:</strong> Un método para pasar al monstruo callejero gigante errante de forma segura.</li>\n        <li><strong>Procedimiento de laboratorio:</strong> Recolectando 4 botellas de concentrado y transformando al Beishi en un humano para la tarjeta de acceso.</li>\n      </ul>\n\n      <h2>Parte 1: El rompecabezas de los suburbios</h2>\n      <p>\n        Tu objetivo es encontrar varios terminales de ordenador repartidos por las casas. Las ubicaciones son aleatorias en cada partida.\n      </p>\n      <ul>\n        <li><strong>Lectura del mapa:</strong> Localice un centro de seguridad principal (normalmente cerca de vallas). La pantalla muestra puntos verdes (computadoras) y su ubicación actual.</li>\n        <li><strong>El truco de la pared:</strong> Como se demuestra en el vídeo (01:23), no siempre es necesario entrar a una casa. Se puede "hacer clic" en muchas computadoras a través del vidrio o las paredes desde el exterior, manteniéndote a salvo de entidades en el interior.</li>\n        <li><strong>Beishi (Stone Guardian):</strong> Esta entidad patrulla los interiores. A diferencia de las entidades ciegas del Nivel 6, el Beishi <strong> puede ver </strong>. Si debe entrar, agáchese sobre las barandillas de las escaleras para perder su agresividad.</li>\n      </ul>\n\n      <h2>Parte 2: El gran ojo y la seguridad en la calle</h2>\n      <p>\n        Un enorme monstruo "Big Eye" de múltiples patas patrulla las calles. Es extremadamente rápido y puede matarte instantáneamente.\n      </p>\n      <ul>\n        <li><strong>Aevitación:</strong> Permanece en las sombras y muévete entre casas rápidamente.</li>\n        <li><strong>El error de recorte:</strong> El video muestra un truco en el que los jugadores pueden "fallar" a través del Big Eye o usar árboles específicos para ocultar su hitbox, lo que hace que el monstruo no pueda registrar una muerte (08:15).</li>\n      </ul>\n\n      <h2>Parte 3: El laboratorio subterráneo</h2>\n      <p>\n        Después de que todas las computadoras estén activadas, el M.E.G. La puerta se abre y conduce a un laboratorio secreto debajo de los suburbios.\n      </p>\n      <ul>\n        <li><strong>La palanca y los respiraderos:</strong> Encuentra una palanca para abrir los conductos de ventilación. Estos pozos contienen las habitaciones ocultas donde se encuentran los concentrados de agua <strong>Xingren</strong>.</li>\n        <li><strong>Recogida de botellas:</strong> Necesitas <strong>4 botellas</strong> de concentrado. Algunos están a la vista, otros están detrás de puertas de acceso curioso.</li>\n        <li><strong>El rompecabezas del tanque:</strong> Empuja el tanque presurizado blanco grande en la ranura designada cerca del área de "Ducha de emergencia".\n          <div class="alert-box tip"><strong>PRO CONSEJO: </strong> Si es difícil mover el tanque, reduce la velocidad de fotogramas del juego en la configuración; a menudo hace que la interacción física sea mucho más fluida.</div>\n        </li>\n      </ul>\n\n      <h2>Parte 4: Obtención del ID de salida</h2>\n      <p>\n        Para abandonar el nivel, debes obtener una tarjeta de identificación física de un M.E.G. Investigador que se ha convertido en un Beishi.\n      </p>\n      <ol>\n        <li>Inserte las 4 botellas de concentrado en la máquina.</li>\n        <li>Atrae una entidad Beishi al centro de la plataforma de tratamiento (el área de la huella).</li>\n        <li>Corre rápidamente hacia la cabina de control y activa la ducha.</li>\n        <li>El gas transformará al Beishi nuevamente en un humano. Una vez que finalice la animación, ingresa a la habitación y <strong> toma la insignia </strong> del cofre del investigador.</li>\n      </ol>\n\n      <p>\n        Lleve la insignia a la última terminal de tarjetas al final del pasillo. Esto desbloqueará la puerta al <strong>Nivel 10 (Los campos)</strong>.\n      </p>\n    ',
  },
  {
    id: 20,
    title: 'Guía Escape the Backrooms Nivel 10: Acceso directo al campo de trigo para Arcade',
    pageTitle: 'Guía de nivel 10: campos de maíz, campana sin rostro y fallo de salto de valla',
    addressBar: 'level-10-the-fields-and-arcade-guide',
    description:
      'Conquista los interminables campos de maíz del nivel 10. Aprenda a optimizar los gráficos para una mejor visibilidad, escape de la Campana sin rostro y use el insecto de la cerca para alcanzar el nivel 3999 de manera segura.',
    imageUrl: '/images/levels/level-20.webp',
    imageAlt: 'Escape the Backrooms: Nivel 10 - Campos de maíz interminables al atardecer',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 10 (Los Campos)',
      difficulty: 'Medio a duro',
      objectives:
        'Sigue las luces de colores del molino de viento, evita las campanas sin rostro y llega al edificio Arcade (nivel 3999).',
    },
    featured: [
      {
        title: 'Nivel 9',
        description: 'The Suburbs: el nivel anterior con el rompecabezas del laboratorio.',
        imageUrl: '/images/levels/level-19.webp',
        imageAlt: 'Nivel 9 - Los suburbios',
        addressBar: 'level-9-suburbs-and-lab-walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 10 Fields Arcade Guía',
      description:
        'Guía de Escape the Backrooms: Conquista los interminables campos de maíz del nivel 10. Aprenda a optimizar los gráficos para una mejor visibilidad, escape.',
      keywords:
        'Nivel 10, Los Campos, Nivel 3999, La Sala de Juegos, Campana Sin Cara, Wu Mian Ling, Tutorial, Fallo, Salto de Valla',
    },
    detailsHtml:
      '\n      <p><strong>Nivel 10</strong> es un vasto campo de maíz bajo una eterna puesta de sol. El principal peligro aquí no es sólo perderse, sino también las "campanas sin rostro" que acechan entre los altos tallos.</p>\n\n      <h2>Video tutorial de arcade y campos de maíz de nivel 10</h2>\n      <iframe src="https://www.youtube.com/embed/VCNPh9_dLZI" allowfullscreen></iframe>\n      \n      <h3>Videos destacados:</h3>\n      <ul>\n        <li><strong>00:05:</strong> Consejo para gráficos: quitar el césped para obtener una visibilidad del 100 %.</li>\n        <li><strong>01:15:</strong> Navegación – Siguiendo las luces rojas y verdes del molino de viento.</li>\n        <li><strong>04:20:</strong> The Fence Skip: caminar con seguridad sobre las barandillas.</li>\n        <li><strong>07:25:</strong> Nivel 3999: ingreso a la puerta giratoria y la lógica del host.</li>\n      </ul>\n\n      <h2>Parte 1: El truco de los gráficos (maximizar la visibilidad)</h2>\n      <p>El maíz alto en el nivel 10 hace que sea casi imposible detectar entidades temprano. Sin embargo, existe una solución técnica: </p>\n      <div class="alert-box tip">\n        <strong> OPTIMIZACIÓN DE GRÁFICOS: </strong> Vaya a configuración y establezca <strong> "Calidad visual" </strong> en <strong>Low</strong>. Esto evita que la hierba se muestre en la distancia, brindándote una vista clara de todo el mapa y de los monstruos que acechan.\n      </div>\n\n      <h2>Parte 2: La "Campana sin rostro" (Wu Mian Ling)</h2>\n      <p>Encontrarás dos variaciones de Faceless Bell en este nivel:</p>\n      <ul>\n        <li><strong>The Grabber:</strong> Se acerca sigilosamente y te levanta para arrastrarte hacia el maíz. ¡Nunca dejes de moverte!</li>\n        <li><strong>La variante de motosierra:</strong> Mucho más agresiva y a menudo protege los caminos directos. Si escucha la motosierra, mantenga la distancia.</li>\n      </ul>\n\n      <h2>Parte 3: Navegando por los molinos de viento</h2>\n      <p>La navegación está a cargo de los grandes molinos de viento en el horizonte:</p>\n      <ul>\n        <li>Busque la <strong>luz roja</strong> en el cielo. Una vez que alcances e interactúes con ese molino de viento, el siguiente objetivo se volverá <strong>Green</strong>.</li>\n        <li>Utilice <strong>Bebidas energéticas (ácido de metasequoia)</strong> para cubrir las largas distancias entre campos más rápidamente.</li>\n      </ul>\n\n      <h2>Parte 4: El "movimiento profesional": fallo de salto de valla</h2>\n      <p>Si quieres evitar los campos de maíz y combatir por completo, usa el error que se muestra en (04:20):</p>\n      <ol>\n        <li>Ve al borde del camino donde se encuentran las vallas de madera negras.</li>\n        <li> Colócate en una esquina, mira la barandilla superior y presiona <strong>A + Jump</strong> simultáneamente.</li>\n        <li>Si lo hace correctamente, quedará "atascado" en la parte superior de la barandilla delgada.</li>\n        <li>Ahora puedes caminar a lo largo de la cerca directamente hacia el gran letrero <strong> "ARCADE"</strong> sin tocar el suelo donde aparecen los monstruos.</li>\n      </ol>\n\n      <h2>Parte 5: Nivel 3999 (El Arcade)</h2>\n      <p>An al final del camino, encontrará un edificio muy iluminado: The Arcade.</p>\n      <ul>\n        <li><strong>La puerta giratoria:</strong> Esta es la transición al nivel 3999.</li>\n        <li><strong>Nota multijugador:</strong> Si tus compañeros de equipo no pueden entrar, generalmente es porque el <strong>Host</strong> está demasiado lejos de la puerta. El anfitrión debe estar físicamente cerca de la puerta para que el activador funcione para todos.</li>\n      </ul>\n\n      <p>Una vez dentro del nivel 3999, habrás llegado a un punto de control seguro antes de que comience el siguiente conjunto de desafíos.</p>\n    ',
  },
  {
    id: 21,
    title: 'Guía Escape the Backrooms Nivel 3999: Ubicación y código de entradas para Arcade',
    pageTitle: 'Guía de nivel 3999: Arcade Hub, código de entrada y ascensor secreto',
    addressBar: 'level-3999-the-arcade-guide',
    description:
      'Explora el nivel 3999, el centro Arcade iluminado con luces de neón. Aprenda cómo encontrar el código secreto del boleto, desbloquear el ascensor y descubrir los requisitos para el Final Verdadero.',
    imageUrl: '/images/levels/level-21.webp',
    imageAlt: 'Nivel 3999 - El Centro Arcade de Neón en Escape the Backrooms',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 3999 (La Sala de Juegos)',
      difficulty: 'Segura',
      objectives:
        'Explora el centro Arcade, localiza el boleto del premio e ingresa la contraseña en el ascensor secreto.',
    },
    featured: [
      {
        title: 'Nivel 10',
        description: 'The Fields: el nivel anterior que conduce a Arcade.',
        imageUrl: '/images/levels/level-20.webp',
        imageAlt: 'Nivel 10 - Los Campos',
        addressBar: 'level-10-the-fields-and-arcade-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 3999 Arcade Guía',
      description:
        'Guía de Escape the Backrooms: Explora el nivel 3999, el centro Arcade iluminado con luces de neón. Aprenda cómo encontrar el código secreto del boleto.',
      keywords:
        'Nivel 3999, The Arcade, Escape the Backrooms, Código de entrada, 931, Final verdadero, M.E.G., Rompecabezas del ascensor',
    },
    detailsHtml:
      '\n    <p><strong>Nivel 3999</strong>, también conocido como "The Arcade", sirve como un enorme centro bañado de neón. A diferencia de los niveles anteriores, esta área es generalmente segura y actúa como punto de transición y lugar para desbloquear finales especiales.</p>\n\n    <h2>Nivel 3999: Vídeo tutorial de Arcade</h2>\n    <iframe src="https://www.youtube.com/embed/HGS4_EGr1m4" allowfullscreen></iframe>\n    \n    <h3>Videos destacados:</h3>\n    <ul>\n      <li><strong>00:05:</strong> Explorando el Hub – Navegando por las máquinas recreativas.</li>\n      <li><strong>00:15:</strong> El final verdadero: comprensión de los requisitos para el final secreto.</li>\n      <li><strong>00:23:</strong> La ubicación del ticket: encontrar el código oculto.</li>\n      <li><strong>00:40:</strong> El rompecabezas del ascensor: ingresa el código 931 para continuar.</li>\n    </ul>\n\n    <h2>Parte 1: La zona segura y el verdadero final</h2>\n    <p>El nivel 3999 es un refugio seguro lleno de máquinas recreativas retro y estética vaporwave. Es un lugar crítico para los jugadores que buscan completarlo.</p>\n    <div class="alert-box tip">\n      <strong>EL VERDADERO FINAL:</strong> Para desbloquear el "Nuevo Final" secreto en el nivel 3999, debes haber completado con éxito <strong>todos los niveles anteriores</strong>. Si te has saltado niveles usando fallos, es posible que el final permanezca bloqueado.\n    </div>\n\n    <h2>Parte 2: Encontrar el boleto de premio</h2>\n    <p>Para avanzar más en el M.E.G. áreas controladas, necesita un código de acceso específico que se encuentra en un boleto de premio.</p>\n    <ul>\n      <li>Dirígete hacia las áreas traseras de la sala de juegos, pasando las filas de gabinetes de juego.</li>\n      <li>Busque una habitación pequeña o un área de mostrador que contenga varios artículos.</li>\n      <li><strong>El código:</strong> Recoge el billete. El número escrito en él es <strong>931</strong>. Este código es esencial para el siguiente paso.</li>\n    </ul>\n\n    <h2>Parte 3: El ascensor secreto</h2>\n    <p> Una vez que tenga el código <strong>931</strong>, ubique el ascensor de alta tecnología cerca de los pilares de neón.</p>\n    <ul>\n      <li>Interactúa con el teclado al lado de las puertas del ascensor.</li>\n      <li>Ingrese el código: <strong>9 3 1</strong>.</li>\n      <li>Las puertas del ascensor se abrirán y lo llevarán a un espacio de transición donde un M.E.G. se reproducirá la transmisión.</li>\n    </ul>\n\n    <h2>Parte 4: M.E.G. Historia de la civilización</h2>\n    <p>A Mientras viaja en el ascensor, un monitor mostrará un mensaje del <strong>M.E.G. (Grupo de exploradores principales) </strong>. Le dan la bienvenida a su "civilización" y le explican su objetivo de crear espacios seguros y habitables dentro de los Backrooms. Este ascensor actúa como un puente entre los caóticos niveles exteriores y el organizado M.E.G. sectores.</p>\n    \n    <div class="guide-box">\n      <h4>Nota técnica:</h4>\n      <p>En versiones anteriores del juego, los jugadores podían hacer clic en indicaciones específicas en el M.E.G. pantallas para saltar directamente a los sectores de "Seguridad". En la versión actual, esto sirve principalmente como ritmo de la historia y puerta de entrada a los desafíos finales.</p>\n    </div>\n\n    <p>A partir de aquí, estás listo para avanzar hacia las etapas finales de tu viaje de escape.</p>\n  ',
  },
  {
    id: 22,
    title:
      "Escape the Backrooms: Guía de explotación y ejecución rápida del 'Camino antiguo' de nivel 0.2",
    pageTitle: 'Escape the Backrooms Nivel 0.2: recorrido por el camino antiguo',
    addressBar: 'level-0-2-ancient-path-walkthrough',
    description:
      'Ruta Escape the Backrooms Nivel 0.2: lea el plano, borre los 5 pares de puertas inferiores-superiores, contrarreste los Ojos Sonrientes y el Pelador de Piel, y use el clip de techo de la caja de fusibles de arranque si es necesario.',
    imageUrl: '/images/levels/level-22.webp',
    imageAlt: 'Nivel 0.2 Diseño del mapa plano',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 0.2: Camino Antiguo',
      difficulty: 'Medio/Conocimiento de ruta Pesado',
      objectives:
        'Estudie el mapa, desbloquee los 5 pares de puertas inferiores-superiores, administre los Ojos sonrientes y el Peeler de piel, luego abra la salida principal para alcanzar el nivel 6.1.',
    },
    featured: [
      {
        title: 'Clip de techo en la caja de fusibles de arranque',
        description:
          'Utilice el borde de la caja de fusibles y la unión pared-techo para sujetar por encima del techo del pasillo, evitar el recorrido estándar y romper la presión del Skin Peeler.',
        imageUrl: '/images/levels/level-22.webp',
        imageAlt: 'Reproductor recortando sobre los paneles del techo en el nivel 0.2',
        addressBar: '#ceiling-clip-exploit',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 0.2 Ancient Path Guía',
      description:
        'Ruta Escape the Backrooms Nivel 0.2: lea el plano, borre los 5 pares de puertas inferiores-superiores, contrarreste los Ojos Sonrientes y el Pelador de.',
      keywords:
        'escapar de las trastiendas nivel 0.2, trastiendas del camino antiguo, trastiendas de ojos sonrientes, falla del pelador de piel, mapa de trastiendas de nivel 0.2',
    },
    detailsHtml:
      '\n      <p> Nivel 0.2, titulado <strong> "Ancient Path", </strong> presenta a los jugadores un laberinto de corredores estrecho y segmentado. La supervivencia se basa en comprender la relación entre las puertas superior e inferior, mantener la conciencia espacial y administrar la batería de la linterna contra entidades que habitan en la oscuridad. A continuación se muestra nuestra guía de enrutamiento verificada manualmente, junto con un útil exploit de clip fuera de límites para evitar de forma segura los peligros estándar.</p>\n  \n      <h2>Escape the Backrooms Guía de nivel 0.2: Video del rompecabezas de la puerta del camino antiguo</h2>\n      <iframe src="https://www.youtube.com/embed/TvYjhNwfDSI" allowfullscreen></iframe>\n\n      <h2>1. Comprensión del mapa y la mecánica del nivel 0.2</h2>\n      <p>Cerca del comienzo del nivel, encontrará un plano enmarcado en la pared con la etiqueta <strong> "Nivel 0.2 - Plan general de renovación". </strong> Estudiar este plano es crucial para la progresión estándar:</p>\n      <ul>\n        <li><strong>La Zona Azul:</strong> Representa su área de inicio actual (zona segura).</li>\n        <li><strong>La Zona Roja:</strong> Indica el laberinto del corredor activo, que se divide en bucles de ruta superior e inferior.</li>\n        <li><strong>Los pares de puertas:</strong> Hay 5 puertas en el nivel superior y 5 puertas en el nivel inferior. Están emparejados numéricamente (del 1 al 5).</li>\n        <li><strong>La regla de desbloqueo:</strong> No puede abrir una puerta superior hasta que haya navegado por los pasillos inferiores y haya desbloqueado primero la puerta correspondiente inferior.</li>\n      </ul>\n\n      <img src="/images/levels/level-22-01.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <h2>2. La ruta estándar: emparejamiento de puertas y gestión de entidades</h2>\n      <p>Si eliges ejecutar este nivel normalmente sin salirte de los límites, debes ejecutar la secuencia de emparejamiento de puertas mientras evades dos entidades peligrosas:</p>\n      \n      <h3>Entidad 1: El ojo sonriente (笑魔)</h3>\n      <p>Estos aparecen como sonrisas flotantes y brillantes en los pasillos oscuros como boca de lobo.\n      <br>\n      * <strong>Contador estándar:</strong> Mantenga su linterna equipada. Cuando veas un ojo sonriente, dirige tu haz directamente hacia él. Desaparecerá rápidamente, permitiéndole pasar con seguridad.</p>\n  \n      <h3>Entidad 2: El pelador de piel (切皮)</h3>\n      <p>A Entidad humanoide rápida y altamente agresiva que deambula por los estrechos pasillos.\n      <br>\n      * <strong>Contador estándar:</strong> Si escuchas pasos o chirridos metálicos, apaga la linterna y agachate hacia un pasillo lateral. Si te ve, corre inmediatamente hacia la puerta abierta más cercana.</p>\n  \n      <h3>Progresión de puerta paso a paso:</h3>\n      <ol>\n        <li>Localice el primer corredor inferior activo y avance hasta encontrar <strong>Puerta inferior n.º 1</strong>. La interacción enciende su luz indicadora en verde.</li>\n        <li>Regrese al bucle superior; <strong>ULa puerta superior n.° 1</strong> ahora está accesible. Ábrelo para avanzar más profundamente en el laberinto.</li>\n        <li><strong>La trampa para agacharse (Puerta número 2):</strong> Cerca de la puerta número 2, las señales del mundo sugieren que debes agacharte para pasar las barricadas de hierro. Nuestras pruebas demostraron que puedes caminar en línea recta mientras estás de pie, lo que ahorra un tiempo valioso.</li>\n        <li>Repita este proceso para las puertas 3, 4 y 5. Una vez que todos los paneles indicadores estén en verde, la puerta de salida principal en la sala de inicio se desbloqueará.</li>\n      </ol>\n\n      <img src="/images/levels/level-22-02.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <h2 id="ceiling-clip-exploit">3. El exploit de clip de techo fuera de límites</h2>\n      <p>Si quieres evitar las entidades por completo y completar el nivel sin correr riesgos, puedes explotar un error de colisión de geometría justo en el área de inicio:</p>\n      \n      <div class="exploit-box">\n        <strong>Cómo ejecutar el clip de techo:</strong>\n        <ol>\n          <li>Dirígete al panel de la caja de fusibles eléctricos montado en la pared junto a las señales de advertencia de arranque.</li>\n          <li>Salta al pequeño borde que sobresale de la caja de fusibles, luego presiona la tecla de salto/trepada nuevamente para pararte completamente encima de él.</li>\n          <li>Coloca el modelo de tu personaje contra la unión de la esquina donde la pared curva se une al panel plano del techo.</li>\n          <li>Aapunta la cámara ligeramente hacia arriba en la costura, presiona hacia adelante y envía spam con las teclas de saltar/agacharse.</li>\n          <li>Si se hace correctamente, el modelo de tu personaje atravesará la capa de colisión del techo.</li>\n        </ol>\n      </div>\n  \n      <p>Una vez que esté encima de los paneles del techo, podrá caminar directamente sobre los pasillos del laberinto. Este exploit proporciona dos enormes ventajas: </p>\n      <ul>\n        <li><strong>Despawning the Skin Peeler:</strong> Escalar por encima de la colisión del techo a menudo causa que la ruta de IA del Skin Peeler se rompa. La entidad intentará alcanzarte verticalmente, atravesará los límites inferiores del mapa y quedará atrapada permanentemente en el vacío.</li>\n        <li><strong> The Smiling Eye AI Freeze: </strong> Si te dejas caer desde el techo directamente detrás de un Smiling Eye, su volumen de disparo no se inicializa. Puedes apuntar tu linterna directamente hacia él; No desaparecerá, pero tampoco te atacará ni te matará.</li>\n      </ul>\n\n      <img src="/images/levels/level-22-03.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <h2>4. Escapando al nivel 6.1</h2>\n      <p>Una vez que todas las puertas estén emparejadas y en verde, regrese a la sala de inicio principal. Tire de la palanca de salida principal. Esta acción deja caer una pesada puerta de hierro, bloqueando a las entidades itinerantes (Guodao/Bone Thief) afuera. Camine hacia el hueco del ascensor al final del corredor para bajar y subir de forma segura al <strong>Nivel 6.1 (LE6.1)</strong>.</p>\n    ',
  },
  {
    id: 23,
    title: "Escape the Backrooms: Nivel '!!' (Doble exclamación) Guía",
    pageTitle: "Escape the Backrooms: Nivel '!!' Tutorial completo de Chase",
    addressBar: 'level-double-exclamation',
    description:
      'Nivel Escape the Backrooms !! Ruta de persecución: maneja las placas de presión en solitario o en modo cooperativo, activa la rama, toma el atajo de escalera y sigue el camino exacto izquierda/derecha/izquierda/derecha.',
    imageUrl: '/images/levels/level-23.webp',
    imageAlt: 'Los pasillos iluminados en rojo del Nivel Doble Exclamación',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel !! (Doble exclamación)',
      difficulty: 'Ejecución dura/persecución',
      objectives:
        'Manejar el M.E.G. placas de presión de la alfombra, active la persecución de la rama, tome el atajo de escalera y mantenga presionada la ruta izquierda -> derecha -> izquierda -> derecha hacia la salida.',
    },
    featured: [
      {
        title: 'Estrategia multijugador para sujetar platos',
        description:
          'Mantenga a los jugadores ancla en el M.E.G. alfombras hasta que el corredor pase la línea de la puerta, o la ruta se reinicie y atrape la carrera.',
        imageUrl: '/images/levels/level-23.webp',
        imageAlt: 'MEG Placas de presión de alfombras al comienzo del nivel Doble exclamación',
        addressBar: '#plate-holding-strategy',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Level !! Chase Guía',
      description:
        'Nivel Escape the Backrooms !! Ruta de persecución: maneja las placas de presión en solitario o en modo cooperativo, activa la rama, toma el atajo de.',
      keywords:
        'escapar de las trastiendas nivel!!, doble exclamación trastiendas, nivel!! secuencia de giro, entidad de sucursal de trastienda, nivel!! guía de pasos',
    },
    detailsHtml:
      '\n      <p>A diferencia del diseño lleno de rompecabezas del nivel 0.2, <strong>Level \'!!\' (Doble exclamación)</strong> es un sprint puro de alta intensidad. Un giro equivocado o un movimiento vacilante harán que tu modelo sea consumido por bacterias. A continuación se muestra el desglose táctico de cómo la mecánica de niveles escala entre un jugador y multijugador, junto con la ruta exacta del corredor necesaria para sobrevivir.</p>\n  \n      <h2>Escape the Backrooms Nivel!! Guía: Orden de ejecución y fallos Video</h2>\n      <iframe src="https://www.youtube.com/embed/W4WGueErhlI" allowfullscreen></iframe>\n\n      <h2 id="plate-holding-strategy">1. Mecánica de placas en solitario o multijugador</h2>\n      <p>A Al comienzo del circuito del corredor rojo, encontrará puertas de color dorado con <strong>M.E.G. alfombras</strong> que sirven como placas de presión en el suelo. El juego maneja estos platos de manera diferente dependiendo del tamaño de tu grupo:</p>\n      \n      <ul>\n        <li><strong>En modo Solo:</strong> La mecánica es muy indulgente. Simplemente súbete al M.E.G. Mueva la alfombra una vez para activar la secuencia de la puerta y podrá continuar inmediatamente por el pasillo. Las puertas permanecerán abiertas.</li>\n        <li><strong>En modo multijugador:</strong> La coordinación es obligatoria. Un jugador debe actuar como el "Corredor" designado mientras que los jugadores restantes sirven como "Anclas" parándose firmemente sobre las placas de presión.\n          <br>\n          <em>Nota Crucial: </em> Los Ancladores <strong> no pueden levantar sus pies </strong> ni salir de la placa mientras el Runner está ejecutando la tarea. Si un ancla se baja, las puertas volverán a bajar, atrapando al corredor dentro. Sólo cuando el corredor regrese sano y salvo podrá el resto del equipo soltar las placas y avanzar.</li>\n      </ul>\n\n      <img src="/images/levels/level-23-01.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <h2>2. Desencadenando la persecución: la entidad "sucursal" </h2>\n      <p>Una vez que presiones el botón de la pared para abrir las puertas, activarás la aparición de la "Rama" <strong> </strong>, una masa masiva y agresiva de extremidades que te persiguen por los pasillos.</p>\n      <ul>\n        <li><strong>Las reglas de la persecución:</strong> No mires atrás para comprobar su distancia; Mirar hacia atrás ralentiza el impulso hacia adelante. Mantener un sprint.</li>\n        <li>En el modo multijugador, asegúrate de que los jugadores que sostienen las placas esperen hasta que el corredor esté completamente alejado de la línea de la puerta antes de unirse al sprint; de lo contrario, la puerta que se cierra aplastará al corredor.</li>\n      </ul>\n  \n      <h2>3. El atajo para saltar escaleras y Speedrun</h2>\n      <p>A Mientras corres por los pasillos rojos, llegarás a una serie de escaleras que conducen hacia abajo.\n      <br>\n      * <strong>El salto experto:</strong> En lugar de subir las escaleras normalmente, puedes saltar la barandilla/barandilla y bajar directamente al nivel inferior. Este salto ahorra aproximadamente de 2 a 3 segundos de tiempo de ejecución, lo que a menudo marca la diferencia a la hora de superar a Branch.</p>\n  \n      <img src="/images/levels/level-23-02.webp" alt="Level 0.2 Blueprint Map layout" />\n\n      <h2>4. La ruta del corredor crucial (la regla L-R-L-R)</h2>\n      <p>Tomar un solo giro equivocado te llevará a callejones sin salida infestados de bacterias terminales. Según nuestras pruebas, debes memorizar y seguir esta secuencia exacta de movimientos:</p>\n      \n      <div class="warning-box">\n        <strong>La secuencia de giro del corredor:</strong>\n        <ul>\n          <li><strong>Antes de la escalera:</strong> Tome siempre los senderos de giro <strong>LEFT</strong>.</li>\n          <li><strong>Después de bajar las escaleras:</strong> Gire a <strong>RIGHT</strong>, luego inmediatamente a <strong>LEFT</strong>, y luego a <strong>RIGHT</strong> nuevamente (R-L-R).</li>\n          <li><strong>El tramo final:</strong> Continúe recto por el pasillo iluminado hacia la puerta de salida.</li>\n        </ul>\n      </div>\n\n      <img src="/images/levels/level-23-03.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <p>Una vez que ejecutes con éxito la secuencia de giro, pasarás por una última puerta hacia un pasillo limpio e iluminado de azul del hospital. Apague su linterna, cambie sus artículos consumibles si es necesario para recuperar resistencia y salga por la puerta al final del pasillo para pasar a la siguiente etapa.</p>\n    ',
  },
  {
    id: 24,
    title: "Escape the Backrooms: Tutorial de nivel 188 'Patio' y explotación de omisión de TV",
    pageTitle: 'Escape the Backrooms Nivel 188: Guía completa del patio',
    addressBar: 'level-188-courtyard-walkthrough',
    description:
      'Escape the Backrooms Ruta de nivel 188: mueva los televisores A, B y C a través del camino del montacargas, evite las muertes de la araña del techo y el espíritu de la cortina, o use el salto diagonal de 1 televisor.',
    imageUrl: '/images/levels/level-24.webp',
    imageAlt: 'Pasillos del hotel del nivel 188 con vistas al patio.',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 188: Patio',
      difficulty: 'Ruta de rompecabezas difícil / lenta',
      objectives:
        'Mueva los televisores A, B y C a través de la ruta de carga, evite la araña del techo y los espíritus de la cortina, o use el clip diagonal de 1 televisor para saltarse el rompecabezas completo.',
    },
    featured: [
      {
        title: 'Salto de ascensor de carga diagonal de 1 TV',
        description:
          'Coloque un solo televisor en diagonal en la esquina del montacargas y fuerce la colisión para que se rompa en lugar de terminar la ruta completa del televisor A-B-C.',
        imageUrl: '/images/levels/level-24.webp',
        imageAlt: 'Carro de TV CRT encajado en diagonal dentro del montacargas',
        addressBar: '#tv-clipping-skip',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 188 Courtyard Guía',
      description:
        'Escape the Backrooms Ruta de nivel 188: mueva los televisores A, B y C a través del camino del montacargas, evite las muertes de la araña del techo y el.',
      keywords:
        'escapar de las trastiendas nivel 188, rompecabezas de televisión de nivel 188, espíritu de cortina de trastiendas, agujero de araña de trastiendas, falla de nivel 188, 1 salto de ascensor de televisión',
    },
    detailsHtml:
      '\n      <p>El nivel 188, inspirado en los infames pasillos del hotel <strong>"Courtyard"</strong>, es un escenario tedioso y de ritmo lento en condiciones normales. Requiere que ubique y clasifique televisores CRT pesados ​​en varios pisos utilizando un sistema de ascensor específico. Sin embargo, el nivel presenta un exploit speedrun altamente confiable que te permite saltarte el 90% del trabajo. A continuación se muestra el desglose táctico tanto para la ejecución estándar como para el salto de 1 TV.</p>\n  \n      <h2>Escape the Backrooms Guía de nivel 188: rompecabezas de 1 TV y video de falla</h2>\n      <iframe src="https://www.youtube.com/embed/2Giiy2ixJNw" allowfullscreen></iframe>\n\n      <h2>1. La ruta estándar: el rompecabezas de clasificación de televisores y ascensores</h2>\n      <p>Normalmente, debe ubicar tres televisores CRT pesados ​​con las etiquetas <strong>A, B y C</strong> repartidos por los pisos 2 y 3 del hotel. Su objetivo es devolverlos a sus lugares designados y etiquetados en el centro central.</p>\n      \n      <h3>Ascensores de carga versus pasajeros:</h3>\n      <p>El diseño presenta dos huecos de ascensor distintos.\n      <br>\n      * <strong>La regla:</strong> <strong>No puedes</strong> empujar los carros de TV hacia el elevador de pasajeros (el juego bloquea físicamente la entrada). Debes empujarlos hacia el <strong>elevador de carga</strong> para transportarlos entre pisos.</p>\n    \n      <img src="/images/levels/level-24-01.webp" alt="Level 0.2 Blueprint Map layout" />\n\n      <h3>Optimización de movimiento (ataque deslizante):</h3>\n      <p> Empujar manualmente los carros de TV es tremendamente lento. Para moverlos eficientemente, no camines simplemente detrás de ellos:</p>\n      <ul>\n        <li><strong>El sprint:</strong> Mantén presionado <code>Shift</code> para correr y empujar, pero controla tu resistencia de cerca. Bebe latas de refresco si te quedas sin energía.</li>\n        <li><strong>El método de entrada deslizante:</strong> Para obtener la máxima velocidad, mantenga presionado <code>Shift</code> + <code>Clic izquierdo</code> para realizar una entrada deslizante directamente en la parte posterior del carrito de TV. Esto hará que el carrito se deslice por los pasillos alfombrados al triple de la velocidad normal.</li>\n      </ul>\n  \n      <h2>2. Perfiles de peligro de entidad</h2>\n      <p>Mientras buscas los televisores, recorrerás peligrosos corredores patrullados por tres amenazas distintas:</p>\n      \n      <h3>La araña del techo (entidad del agujero)</h3>\n      <p>Mira el techo. Verá orificios de ventilación abiertos y oscuros. Si caminas directamente debajo de ellos, una araña enorme e hiperrápida caerá para matarte. No puedes dejarlo atrás en línea recta.</p>\n      <ul>\n        <li><strong> Cebo de proximidad multijugador: </strong> En el modo cooperativo, la araña siempre descenderá del agujero del jugador que llegue primero a su respectivo agujero del corredor. Haga que un jugador se acerque a un agujero para cebar la caída, luego retroceda rápidamente mientras el segundo jugador pasa corriendo.</li>\n      </ul>\n  \n      <h3>El espíritu de la cortina </h3>\n      <p>No ingrese a habitaciones de hotel con cortinas cerradas que muestren ojos rojos brillantes. Acercarte demasiado desencadena un ataque de muerte instantánea en el que la entidad te empuja a través de la cortina.</p>\n  \n      <h3>El ojo sonriente</h3>\n      <p>Dispélalos iluminando directamente su cara con el haz de tu linterna.</p>\n\n      <img src="/images/levels/level-24-02.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <h2 id="tv-clipping-skip">3. El salto diagonal de TV de nivel 1 de Dios</h2>\n      <p>¿Por qué perder el tiempo buscando los tres televisores cuando solo necesitas uno? Puedes evitar por completo el rompecabezas de clasificación y las entidades del piso alto usando este exploit de colisión:</p>\n      \n      <div class="exploit-box">\n        <strong>Cómo ejecutar el salto de 1 TV:</strong>\n        <ol>\n          <li>Ubica solo <strong>un carrito de TV</strong> (cualquier letra) en los pisos inferiores.</li>\n          <li>Empújalo dentro del <strong>elevador de carga</strong>.</li>\n          <li>En lugar de estacionarlo normalmente, coloque el carro <strong> en diagonal</strong> en la esquina de la pared del ascensor.</li>\n          <li> Mantenga presionada la tecla de sprint/acelerar y envíe spam con su entrada de empuje (<code>F</code>) para empujar el carro con fuerza hacia los límites de colisión de la pared.</li>\n          <li>El modelo de tu personaje o el disparador de transición del ascensor atravesarán los límites del piso, cargándote instantáneamente al siguiente nivel.</li>\n        </ol>\n      </div>\n\n      <img src="/images/levels/level-24-03.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <p>Al ejecutar este clip, evitarás la necesidad de recoger los televisores restantes, evitando por completo los peligrosos pisos superiores. Una vez que haya terminado, camine por el corredor para pasar de manera segura a la siguiente etapa.</p>\n    ',
  },
  {
    id: 25,
    title: "Escape the Backrooms: Guía completa de nivel 37.2 'Salas de billar' y omitir fallos",
    pageTitle: 'Escape the Backrooms Nivel 37.2: Tutorial completo de las salas de billar',
    addressBar: 'level-37-2-poolrooms-walkthrough',
    description:
      'Escape the Backrooms Ruta de nivel 37.2: cruza agua tóxica con saltos en cuclillas, supera las fases de 4, 3 y 7 válvulas, explota la ventana de interacción segura en Zhi Tuan o usa el clip F11.',
    imageUrl: '/images/levels/level-25.webp',
    imageAlt: 'Pasillos de piscina con gresite clorado del nivel 37.2',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 37.2: Salas de billar',
      difficulty: 'Daño duro/alto, multifase',
      objectives:
        'Cruza aguas tóxicas con saltos en cuclillas o carreras sobre salientes, limpia las secciones de 4, 3 y 7 válvulas, abusa de la ventana de interacción segura en Zhi Tuan o sáltate la ruta final con el clip de agua F11.',
    },
    featured: [
      {
        title: 'Clip de agua con ventana F11',
        description:
          'Habilite V-Sync y el modo de ventana, luego active F11 en la gota de agua para deslizarse a través de la piscina tóxica y evitar la última sección de la válvula.',
        imageUrl: '/images/levels/level-25.webp',
        imageAlt: 'Jugador recortando la superficie de la piscina tóxica en el nivel 37.2',
        addressBar: '#f11-window-clip',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 37.2 Poolrooms Guía',
      description:
        'Escape the Backrooms Ruta de nivel 37.2: cruza agua tóxica con saltos en cuclillas, supera las fases de 4, 3 y 7 válvulas, explota la ventana de interacción.',
      keywords:
        'escapar de las trastiendas nivel 37.2, guía de las trastiendas de las salas de billar, explotación de zhi tuan de las trastiendas, falla del nivel 37.2, derivación del clip de agua f11',
    },
    detailsHtml:
      '\n      <p> Nivel 37.2, parte del infame <strong> "Poolrooms", </strong> es una prueba agotadora de precisión de movimiento y trayectoria. El agua está saturada de bacterias hidrolíticas que acabarán con tu salud en segundos. Si bien la ruta prevista requiere girar múltiples conjuntos de válvulas para drenar las piscinas, el código del juego presenta dos fallas masivas que permiten desviaciones fáciles y que ahorran tiempo. A continuación se muestra la guía para los exploits de navegación estándar y speedrun.</p>\n  \n      <h2>Escape the Backrooms Guía de nivel 37.2: F11 y VSync Omitir vídeo</h2>\n      <iframe src="https://www.youtube.com/embed/LVHeNjt0XQ0" allowfullscreen></iframe>\n\n      <h2>1. Conceptos básicos de ruta y movimiento previstos</h2>\n      <p>Para sobrevivir a los circuitos de pasillos estándar, debes minimizar el tiempo de contacto con el agua tóxica y evitar ser acorralado por entidades.</p>\n      \n      <h3>La técnica de sentadilla-salto (salto-agacha):</h3>\n      <p>Para cruzar senderos de aguas poco profundas sin perder la salud, no camines simplemente. Presione la tecla de salto (<code>Space</code>) y luego presione la tecla de agacharse (<code>Ctrl</code>) en la cima de su salto. Este salto en cuclillas te permite saltar a través de las secciones de agua con un contacto mínimo.</p>\n\n      <img src="/images/levels/level-25-01.webp" alt="Level 0.2 Blueprint Map layout" />\n\n      <h3> Balsa frente a carrera por cornisa: </h3>\n      <p>Los desarrolladores colocaron una balsa inflable al comienzo del nivel. Sin embargo, la balsa es lenta y difícil de manejar. Evite la balsa por completo: simplemente corra a lo largo de las estrechas repisas de las paredes de azulejos para evitar los canales de aguas profundas de manera segura.</p>\n  \n      <h3>Los conjuntos de válvulas:</h3>\n      <p>La progresión estándar requiere que ubiques los tanques de combustible y gires sus válvulas correspondientes para drenar las piscinas. Debes hacer esto en tres áreas cada vez más complejas:\n      <br>\n      * <strong>Area 1:</strong> Requiere girar 4 válvulas.\n      <br>\n      * <strong>Area 2:</strong> Requiere girar 3 válvulas.\n      <br>\n      * <strong>Area 3:</strong> Requiere girar 7 válvulas.\n      </p>\n  \n      <h2>2. El exploit de interacción "Estado muerto" (Contador Zhi Tuan)</h2>\n      <p>Los pasillos de válvulas inferiores están patrullados por <strong>Zhi Tuan </strong>. Si te pillan inactivo, te matarán instantáneamente. Sin embargo, puedes aprovechar una laguna en el código de interacción del juego: </p>\n      <ul>\n        <li><strong>Cómo funciona:</strong> Si un Zhi Tuan ya te está persiguiendo activamente (aggro rojo), seguirá atacando. Sin embargo, si comienzas la animación de giro de válvula <em> antes de </em>, la entidad se acerca lo suficiente como para activar su estado agresivo, su IA te ignorará por completo.</li>\n        <li>En el código del juego, los personajes del jugador se marcan como "muertos/inactivos" mientras interactúan con objetos del rompecabezas. El Zhi Tuan simplemente pasará junto a tu personaje mientras giras la válvula de forma segura.</li>\n      </ul>\n\n      <img src="/images/levels/level-25-02.webp" alt="Level 0.2 Blueprint Map layout" />\n\n      <h2 id="f11-window-clip">3. El innovador clip de agua con ventana F11</h2>\n      <p>Si desea omitir por completo la enorme y tediosa secuencia de 7 válvulas, puede aprovechar un error de colisión de subprocesos de renderizado para caer directamente a la salida sin drenar la piscina:</p>\n      \n      <div class="exploit-box">\n        <strong>Cómo ejecutar el clip de agua F11:</strong>\n        <ol>\n          <li> Abra la configuración del juego, habilite <strong>V-Sync </strong> y configure su pantalla en <strong>Modo de ventana</strong>.</li>\n          <li>Camine hasta el borde de la plataforma alta de azulejos con vista a la piscina profunda.</li>\n          <li>Salta hacia el agua.</li>\n          <li>Justo antes de que su modelo choque con la superficie del agua, presione <code>F11</code> (o la tecla de alternancia entre ventana y pantalla completa).</li>\n          <li>Esto suspende temporalmente el hilo de renderizado, lo que reduce la velocidad de fotogramas y permite que el modelo de colisión se deslice directamente a través del volumen de agua tóxica sin registrar daños, aterrizándolo de manera segura en el disparador de transición del nivel inferior.</li>\n        </ol>\n      </div>\n\n      <img src="/images/levels/level-25-03.webp" alt="Level 0.2 Blueprint Map layout" />\n  \n      <p>Este contenedor le permite omitir toda la rutina de giro de válvulas en el último piso. Una vez que lo atraviese, suba las escaleras y camine por la puerta de salida para ingresar a <strong>Level Fang Plus / Le Fang Plus </strong>.</p>.\n    ',
  },
  {
    id: 26,
    title:
      'Escape the Backrooms Level Fun+: ¡Todos los códigos de colores y truco de FPS con máquina de garras!',
    pageTitle:
      'Escape the Backrooms Level Fun+: ¡Todos los códigos de colores y truco de FPS con máquina de garras!',
    addressBar: 'escape-the-backrooms-level-fun-plus-guide',
    description:
      "Un tutorial completo y probado por jugadores para Escape the Backrooms Level Fun+ (Levian's House). Aprenda cómo sobrevivir a los asistentes a la fiesta, localice cada llave aleatoria, resuelva el rompecabezas de la barra luminosa del cuarto oscuro y use un exploit V-Sync exclusivo para omitir la animación final.",
    imageUrl: '/images/levels/level-26.webp',
    imageAlt:
      'Escape the Backrooms Sala central Level Fun Plus y zona de peligro para los asistentes a la fiesta',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel Diversión+ (Casa de Levian)',
      difficulty: 'Difícil/Pesadilla Recomendado',
      objectives:
        'Infíltrate en cuatro peligrosas subhabitaciones, resuelve los acertijos ambientales para obtener cuatro llaves ocultas y preséntalas en la máquina expendedora central para escapar.',
    },
    featured: [
      {
        title: 'Exploit V-Sync: evita los retrasos de las máquinas expendedoras',
        description:
          'Descubra cómo desbloquear su velocidad de fotogramas en el juego acelera la torpe animación de envío de claves para una salida de nivel instantánea.',
        imageUrl: '/images/levels/level-26.webp',
        imageAlt: 'Inserción de llaves en máquinas expendedoras Level Fun Plus',
        addressBar: '#vsync-fps-exploit',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Level Fun+ FPS Guía',
      description:
        "Un tutorial completo y probado por jugadores para Escape the Backrooms Level Fun+ (Levian's House). Aprenda cómo sobrevivir a los asistentes a la fiesta.",
      keywords:
        'escapar de las trastiendas nivel diversión+, nivel diversión+ guía, casa levian, código de color, 4 llaves, salto de fps, sigilo del asistente a la fiesta',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Un plan de viajero experimentado para nivelar la diversión+</h2>\n        <p>Si has llegado a <strong>Level Fun+</strong> (a menudo llamado Levian\'s House o Levon Plus) en <em>Escape the Backrooms</em>, sabrás que el horror estándar con temática infantil ha aumentado significativamente. El diseño aquí lo lleva a un eje central con cuatro puertas distintas. Detrás de cada puerta se encuentra una sala de rompecabezas única que protege exactamente <strong>one key</strong>. Tu objetivo principal es simple pero estresante: sobrevivir a las cuatro pruebas, tomar las llaves y llevarlas de vuelta a la máquina expendedora central con forma de garra para desbloquear la salida.</p>\n        \n        <p>\n          <strong>Advertencia en modo difícil y pesadilla:</strong> Si estás jugando en dificultades más fáciles, puedes tomar una tecla y presionar instantáneamente "Reiniciar" en tu menú para teletransportarte de regreso al centro. Sin embargo, como jugador activo que ejecuta configuraciones de alta dificultad, debo advertirles que <strong> este truco de deformación de menú está completamente desactivado en Difícil y Nightmare</strong>. Si estás luchando por lograr esos logros, tendrás que volver a cruzar las puertas físicamente cada vez.\n        </p>\n      </section>\n\n      <h2>Escape the Backrooms Guía Level Fun+: Todas las claves y vídeo de trucos FPS</h2>\n      <iframe src="https://www.youtube.com/embed/D223jekpV4Q" allowfullscreen></iframe>\n  \n      <section>\n        <h2>Prueba 1: La cinta VCR y la secuencia de memoria de 5 colores</h2>\n        <p>Cuando entres por la primera puerta a la derecha, te encontrarás en un grupo de tres habitaciones pequeñas. Este es un juego de observación y memoria. Su primera tarea es buscar en el área una única cinta de vídeo VHS. Puede aparecer aleatoriamente en mesas, escritorios o estantes altos, pero solo necesitas asegurar uno.</p>\n        <p>Una vez que tomes la cinta, dirígete al monitor de TV y deslízala hacia adentro. La pantalla se encenderá y te pedirá que interactúes con los botones de colores en el panel de la pared. Si bien el mensaje inicial puede parecer impredecible, el patrón de apilamiento de colores subyacente es completamente estático. Para superar esto sin sudar, memoriza y apila las entradas en este orden exacto a lo largo de las rondas:</p>\n        <blockquote>\n          <strong>Verde → Amarillo → Azul → Rojo → Rosa</strong>\n        </blockquote>\n        <p>Siga ingresando esta secuencia exacta a medida que las rondas agreguen más pasos. Una vez que completes la quinta ronda, se abrirá un compartimento oculto que te dará tu primera llave.</p>\n      </section>\n\n      <img src="/images/levels/level-26-01.webp" alt="Level Fun Plus Trial 1" />\n  \n      <section>\n        <h2>Prueba 2: Explosión de globos y tácticas de sigilo en la mesa</h2>\n        <p>La puerta azul cielo abre una habitación donde un asistente a la fiesta que patrulla pone a prueba tus habilidades de sigilo. El objetivo aquí es hacer estallar globos para localizar la segunda llave, pero debes tener mucho cuidado con tu posicionamiento.</p>\n        <ul>\n          <li><strong>Rompiendo la línea de visión:</strong> En el momento en que escuches los fuertes pasos de un asistente a la fiesta o sepas que te han visto, inmediatamente agáchate y deslízate completamente debajo de la mesa larga más cercana. La habitación es lo suficientemente oscura como para que las mesas funcionen como zonas de sigilo absoluto; La IA de la entidad te perderá la pista instantáneamente siempre que permanezcas escondido debajo.</li>\n          <li><strong>Eseguimiento eficiente del globo:</strong> No corras simplemente haciendo estallar todo lo que esté a la vista. La clave está codificada para aparecer en algunos grupos específicos, en su mayoría más profundos en las habitaciones traseras. De hecho, puedes arrastrarte debajo de las mesas y hacer estallar con seguridad los globos que estén dentro de tu alcance a medida que avanzas.</li>\n          <li><strong>El cebo de entrada:</strong> Cuando entras por primera vez, es posible que notes un globo flotante justo en la puerta de entrada que deja caer una llave cuando se abre. No caigas en ello. Esta clave específica es un elemento ficticio vinculado estrictamente a ese lugar y no contará para su máquina central. Ignóralo y concéntrate completamente en limpiar las habitaciones interiores.</li>\n        </ul>\n      </section>\n  \n      <section>\n        <h2>Prueba 3: El cuarto oscuro de tono negro y los objetivos de la barra luminosa</h2>\n        <p>La puerta roja conduce a una prueba que te sumerge en una oscuridad casi total. Para esta sala, debes confiar completamente en barras luminosas de neón de colores para iluminar dibujos ocultos en las paredes.</p>\n        <p>Antes de subir las escaleras hasta el piso principal del rompecabezas, mira alrededor del nivel del suelo y reúne tus suministros. Coge al menos una barra luminosa para cada uno de los cuatro colores principales: <strong>Azul, Rojo, Verde y Amarillo</strong>. Cuando subas las escaleras, mantén los oídos abiertos. Un fiestero que se mueve lentamente patrulla los pasillos oscuros. Afortunadamente, su visión es tan mala como la tuya en la oscuridad, así que mantenlo alejado y estarás completamente a salvo.</p>\n        <p> Para desbloquear el pedestal de la llave, debes equipar y lanzar tus barras luminosas haciendo clic con el botón izquierdo directamente en los íconos de pared ambientales correctos:</p>\n        <ul>\n          <li><strong>Red Glow Stick:</strong> Apunta y lanza esto al dibujo <em>Gift Box</em> que se encuentra inmediatamente a tu izquierda al entrar a la sala principal.</li>\n          <li><strong>Palo luminoso verde:</strong> Tira esto al boceto <em>Balloon</em> que se encuentra en la pared inmediatamente a la derecha de la entrada.</li>\n          <li><strong>Ybarra luminosa amarilla:</strong> Mire más adentro de la habitación y arroje esto directamente al ícono <em>Eye</em>.</li>\n          <li><strong>Barra luminosa azul:</strong> Encuentre el patrón de forma final coincidente en la sección restante de la pared e ilumínelo.</li>\n        </ul>\n        <p>Si no está seguro de si su lanzamiento aterrizó correctamente, verifique la estructura del techo. Hay una fila de bombillas indicadoras en el techo que se encienden individualmente para cada coincidencia correcta. Si la jaula central todavía está cerrada, mira hacia arriba, detecta qué bombilla está oscura e inmediatamente sabrás qué color te perdiste. Toma tu tercera llave y sal.</p>\n      </section>\n  \n      <img src="/images/levels/level-26-02.webp" alt="Level Fun Plus Trial 2" />\n\n      <section>\n        <h2>Prueba 4: Eliminación de los anfitriones de la fiesta y gestión de picos de agresión</h2>\n        <p>La puerta azul oscuro alberga el desafío más caótico del nivel. Aquí, recibes cargas explosivas para destruir las entidades mutadas estacionarias que cuelgan del techo, conocidas como Party Hosts.</p>\n        <p>Al lanzar estos explosivos con clic izquierdo, debes priorizar tu propia seguridad. La explosión presenta un fuego amigo increíblemente devastador. Si te paras cerca de la explosión, te llevará junto al monstruo. Lanza tu carga y sumérgete instantáneamente para cubrirte.</p>\n        <p> Cada vez que logras hacer explotar con éxito a un anfitrión de la fiesta o alcanzar un objetivo del escenario, un asistente normal saldrá de las escotillas del piso para cazarte. En el juego en solitario, este engendro no es aleatorio en absoluto; la entidad está programada para emerger de la trampilla específica <strong> más cercana a su ubicación actual </strong>. Cuando lo veas abandonar la caza y volver a bajar, quédate debajo de la mesa durante uno o dos segundos más. La IA frecuentemente repite su animación y mirará hacia afuera o saldrá de la escotilla para obtener una ventana de truco adicional de medio segundo. Una vez que todos los hosts del techo estén libres, la búsqueda se detendrá por completo, permitiéndote recoger la cuarta llave de forma segura.</p>\n      </section>\n  \n      <section id="vsync-fps-exploit">\n        <h2>El truco definitivo de Speedrun: el truco de framerate de la máquina expendedora</h2>\n        <p>Una vez que regrese al centro principal con las 4 llaves en la mano, deberá insertarlas en la máquina expendedora. Normalmente, el juego te obliga a realizar una animación tediosa y lenta para cada tecla individual. Si quieres evitar esto por completo y completar tu escape al instante, puedes usar un ingenioso exploit de optimización vinculado a la simulación física del motor del juego:</p>\n        \n        <div>\n          <strong>Escape de FPS ilimitado paso a paso:</strong>\n          <ol>\n            <li>Camine hasta el panel de interacción frontal de la máquina expendedora.</li>\n            <li>Presiona <code>ESC</code> en tu teclado para abrir el menú principal del juego y abrir tu Configuración gráfica.</li>\n            <li>Busque la configuración <strong>V-Sync (Sincronización vertical)</strong> y gírela completamente <strong>Desactivado</strong>.</li>\n            <li>Establezca su límite máximo de velocidad de cuadros en <strong>Ilimitado</strong>.</li>\n            <li>Aplica cambios, regresa al juego y envía spam con tu clave de interacción para enviar las claves.</li>\n          </ol>\n        </div>\n\n        <img src="/images/levels/level-26-03.webp" alt="Level Fun Plus Trial 3" />\n\n        <p>Debido a que <em>Escape the Backrooms</em> ejecuta sus animaciones de interacción mecánica directamente en paralelo a la velocidad de fotogramas de renderizado, saltar de 60 FPS bloqueados a cientos de fotogramas hace que la lógica interna avance rápidamente. Las lentas animaciones de giro de llaves y dispensación se saltarán por completo, concluyendo el nivel y abriendo tu camino de escape en un abrir y cerrar de ojos.</p>\n      </section>\n    ',
  },
  winter, furniture,
  {
    id: 27,
    title: 'Guía Escape the Backrooms Nivel 52: Pasillos escolares y camino de cazarrecompensas',
    pageTitle:
      'Guía Escape the Backrooms Nivel 52: Pasillos escolares y camino de cazarrecompensas',
    addressBar: 'escape-the-backrooms-level-52-guide',
    description:
      'Conquista el nivel 52 (salas escolares) en Escape the Backrooms con esta guía verificada por jugadores. Aprenda a administrar los rangos agresivos actualizados de Partygoer, sincronizar con el amigable NPC compañero y usar el reinicio de la pantalla de carga.',
    imageUrl: '/images/levels/level-27.webp',
    imageAlt:
      'Escape the Backrooms Tutorial de pasillos escolares y NPC complementarios de nivel 52',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 52 (salas escolares)',
      difficulty: 'Normal / Difícil (Rango Aggro ampliado en una actualización reciente)',
      objectives:
        'Navega por los pasillos de la escuela con poca luz siguiendo a un amigable NPC para evadir a los asistentes a la fiesta en alerta máxima, o usa un fallo de carga avanzado para pasar directamente a la escalera de escape final.',
    },
    featured: [
      {
        title: 'Revisión sigilosa: sobrevivir a la IA mejorada de los asistentes a la fiesta',
        description:
          'Las últimas actualizaciones del juego han ampliado el radio de detección de entidades. Aprenda a adaptar su posición para que no lo atrapen instantáneamente.',
        imageUrl: '/images/levels/level-27.webp',
        imageAlt: 'Zona de detección de asistentes a la fiesta de nivel 52 y pasillos oscuros',
        addressBar: '#section-stealth-strategy',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 52 School Halls Guía',
      description:
        'Conquista el nivel 52 (salas escolares) en Escape the Backrooms con esta guía verificada por jugadores. Aprenda a administrar los rangos agresivos.',
      keywords:
        'escapar de las trastiendas nivel 52, guía de nivel 52, pasillos escolares, seguir su ruta, fiestero aggro, reiniciar saltar, acompañante invitado',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Navegando por el Hub y conociendo a su improbable guía</h2>\n        <p> Cuando te materialices por primera vez en el nivel 52</strong>, también ampliamente reconocido como los pasillos escolares, te encontrarás en un área central de transición. Antes de dar un solo paso adelante, déjame darte un consejo crucial de alguien que ha corrido este nivel docenas de veces: <strong> no deambules sin rumbo por los pasillos del lado equivocado</strong>. Si accidentalmente tomas un giro equivocado y te encuentras más profundamente en un pasillo sin marcar, debes dar la vuelta y seguir tus pasos hasta la sala principal. Mire los marcos de las puertas hasta que vea el que está claramente marcado con el número <strong>52</strong>; ese es su único punto de partida correcto.</p>\n        \n        <p>A Cuando te acerques a esta puerta, notarás un mensaje siniestro grabado en la estructura que te indicará que lo sigas para encontrar la salida. El "él" al que se refiere el juego es una entidad amigable y anómala a la que la comunidad de jugadores llama cariñosamente el invitado acompañante. En cuanto a la tradición, estas criaturas pasivas se extinguieron casi por completo después de la Guerra Divertida, lo que hace que este guía en particular sea probablemente el último miembro superviviente de su especie. Para sobrevivir a este nivel de manera convencional, toda tu carrera depende de cooperar con este guía silencioso mientras te guía a través de peligrosos pasillos laberínticos.</p>\n      </section>\n\n      <h2>Escape the Backrooms Guía de nivel 52: pasillos escolares y camino de cazarrecompensas Video</h2>\n      <iframe src="https://www.youtube.com/embed/d-Xwm5CY4tM" allowfullscreen></iframe>\n  \n      <section id="section-stealth-strategy">\n        <h2>Descifrando el código sigiloso: cómo sincronizar con el movimiento de la guía</h2>\n        <p>Si regresas a este nivel después de un descanso, necesito agitar una enorme bandera roja. Una actualización reciente del juego modificó en secreto la codificación de IA aquí, y <strong> el rango de detección y activación de los asistentes a la fiesta que patrullan es significativamente mayor de lo que solía ser </strong>. En versiones anteriores del juego, podía levantarme fácilmente y correr a través de ciertos espacios abiertos sin consecuencias. Ahora, si te atreves a levantarte prematuramente, los asistentes a la fiesta provocarán agresión desde el otro lado del pasillo y te perseguirán agresivamente en cuestión de segundos. Esto significa que tu disciplina postural debe ser absolutamente perfecta.</p>\n        \n        <p>Para los jugadores que se enfrentan a esto por primera vez, el método más seguro es tratar al NPC compañero como una estricta imagen reflejada. Cuando él se agacha, tú te agachas inmediatamente. Cuando él se mantiene erguido, tú te mantienes erguido. Sin embargo, si quieres moverte por esta área como un profesional experimentado en lugar de simplemente copiar sus animaciones cuadro por cuadro, debes comprender que <strong> el juego verifica tus coordenadas físicas, no solo tu sincronización </strong>. En lugar de ponerse de pie exactamente el milisegundo que lo hace el NPC, observe el lugar físico exacto en el suelo donde eligió ponerse de pie. Mueve tu personaje directamente a ese mosaico específico y <em> luego </em> levántate. Esto garantiza que esté utilizando perfectamente los bloques estructurales naturales de la línea de visión del nivel.</p>\n        \n        <p>Además, no es necesario que estés pegado a su cadera todo el tiempo. Los pasillos de la escuela están llenos de profundas bolsas de sombras de un tono negro como boca de lobo. Mientras permanezcas completamente envuelto en estas zonas oscuras y sin iluminación, la IA enemiga quedará efectivamente cegada, lo que te permitirá caminar libremente y ajustar tu posición sin temor a desencadenar una secuencia de persecución. Una vez que su guía lo acompañe de manera segura hasta la puerta de salida final al final del pasillo, el camino a seguir estará despejado. Si tiene ganas de experimentar un pequeño huevo de Pascua de desarrollador, haga una pausa en el umbral por un momento antes de irse; la entidad amiga se dará la vuelta y te dará un cálido saludo de despedida antes de ascender.</p>\n      </section>\n\n      <img src="/images/levels/level-27-01.webp" alt="Nivel 52 Companion NPC" />\n  \n      <section>\n        <h2>El último error de Speedrun: Cómo pasar por completo los pasillos de la escuela</h2>\n        <p>Si bien jugar el rompecabezas sigiloso con tu compañero es la experiencia prevista, puede volverse increíblemente tedioso al repetirlo y ofrece casi cero margen de error en la dificultad Nightmare. Si quieres omitir toda la secuencia del corredor al instante, descubrí un poderoso bucle de explotación a nivel del motor que engaña al juego para que marque el nivel como superado en el momento en que apareces. Aquí se explica exactamente cómo ejecutar este error de salto de nivel:</p>\n        \n        <div>\n          <strong> Deformación de pantalla de carga paso a paso: </strong>\n          <ol>\n            <li>En el mismo momento en que se carga el nivel 52 y obtienes el control de tu personaje, gira inmediatamente 180 grados para mirar hacia atrás.</li>\n            <li>Camina directamente de regreso al umbral oscuro por donde técnicamente acabas de ingresar (el límite absoluto de tu punto de aparición inicial).</li>\n            <li>A Cuando tu pantalla pase a negro y el juego comience a cargar la zona anterior, debes actuar con extrema velocidad. Presione instantáneamente <code>ESC</code> para abrir el menú del sistema y haga clic como spam en el botón <strong>Reiniciar nivel</strong> antes de que se complete la carga.</li>\n            <li>Si su sincronización es correcta, el motor romperá su lógica de validación posicional. Cuando el nivel termine de recargarse, no aparecerás al principio. En cambio, el juego fuerza tus coordenadas hasta el final absoluto del nivel 52.</li>\n          </ol>\n        </div>\n\n        <img src="/images/levels/level-27-02.webp" alt="Nivel 52 Restart Skip" />\n\n        <p>Cuando la pantalla desaparezca del problema, te encontrarás parado directamente frente a la escalera de salida final. Todos los corredores peligrosos y las entidades patrulleras estarán completamente detrás de ti, lo que te permitirá simplemente dar un paso adelante, subir los peldaños y asegurarte de completar el nivel al instante y sin problemas.</p>\n      </section>\n    ',
  },
  {
    id: 28,
    title:
      'Guía Escape the Backrooms Nivel 55.1: ¡Final normal y final secreto de "Puerta equivocada"!',
    pageTitle:
      'Guía Escape the Backrooms Nivel 55.1: ¡Final normal y final secreto de "Puerta equivocada"!',
    addressBar: 'escape-the-backrooms-level-55-1-guide',
    description:
      'Domina Escape the Backrooms Nivel 55.1 con las rutas del final normal y la "Puerta equivocada", los requisitos fotográficos en solitario y cooperativo, la preparación del ascensor y las fotografías seguras de entidades.',
    imageUrl: '/images/levels/level-28.webp',
    imageAlt:
      'Escape the Backrooms Tutorial sobre el final normal y el final secreto del nivel 55.1',
    category: 'Niveles principales',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 55.1',
      difficulty: 'Normal/Pesadilla (Requiere Secuencia Específica)',
      objectives:
        'Utilice la mecánica de la cámara para fotografiar todas las entidades requeridas, administrar la ubicación de la cabina del ascensor y ejecutar opciones específicas para desbloquear los finales secretos tanto normal como de "puerta equivocada".',
    },
    featured: [
      {
        title: 'Solo versus cooperativo: solución alternativa al seguimiento de la cámara',
        description:
          '¿Atrapado sin compañeros de equipo? Descubre cómo la mecánica de pared diseñada por el desarrollador sustituye la progresión multijugador para que puedas avanzar en solitario sin problemas.',
        imageUrl: '/images/levels/level-28.webp',
        imageAlt: 'Ubicación de la pared del objetivo de la cámara de nivel 55.1',
        addressBar: '#camera-mechanics',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 55.1 final normal Guía',
      description:
        'Domina el nivel Escape the Backrooms 55.1 con esta guía completa que cubre tanto el final normal como el final secreto de la "puerta equivocada". Aprenda.',
      keywords:
        'escapar de las trastiendas nivel 55.1, guía de nivel 55.1, ruta de la cámara, foto de pared en solitario, disparador de bacterias, fotos de entidades, final normal',
    },
    detailsHtml:
      '\n      <section id="camera-mechanics">\n        <h2>Comprensión del nivel 55.1 y los requisitos de la cámara</h2>\n        <p>Cuando cargue por primera vez en <strong>Nivel 55.1</strong>, notará inmediatamente que este nivel único cambia su enfoque en gran medida hacia la navegación y la fotografía. Su primera orden del día es recoger la cámara proporcionada en el área de inicio. Las indicaciones de texto que se muestran en la carcasa de la cámara dictan tus objetivos de progresión según el tamaño actual de tu grupo. Si juegas este nivel en modo cooperativo multijugador con un lobby completo de cuatro jugadores, tu tarea principal es tomar una fotografía grupal que capture con éxito a tus tres compañeros de equipo juntos. </p>\n        \n        <p>Sin embargo, si estás abordando este nivel completamente solo, obviamente no podrás tomar fotografías de otros vagabundos. Para tener en cuenta esto, los desarrolladores implementaron una solución específica: en lugar de apuntar a los jugadores, debes pararte en la zona de inicio y tomar una fotografía clara de la sección de pared específicamente marcada justo frente a ti. Al tomar esta foto, el objetivo inicial se marca como completo, lo que te permite avanzar por el resto del nivel sin diferencias mecánicas entre los modos en solitario o multijugador.</p>\n      </section>\n\n      Guía <h2>Escape the Backrooms Nivel 55.1: ¡Final normal y final secreto de "Puerta equivocada"! Vídeo</h2>\n      <iframe src="https://www.youtube.com/embed/PRsArou9ipY" allowfullscreen></iframe>\n  \n      <section>\n        <h2>Administrar la cabina del ascensor y evitar bloqueos suaves</h2>\n        <p>Directamente debajo de su posición inicial de fotografía, hay una cabina de ascensor que desempeña un papel operativo importante en la forma de salir del nivel. Como jugador experimentado que ha analizado múltiples errores de optimización de rutas, no puedo enfatizar lo suficiente: <strong> no saltes simplemente a los niveles inferiores sin dejar caer primero la cabina del ascensor </strong>. Si bien es físicamente posible saltar directamente a los pasillos inferiores en dificultades más bajas para acelerar la ruta, al hacerlo, el automóvil se queda varado en los niveles superiores. </p>\n        \n        <p>Si juegas solo y desciendes sin mover el vehículo, te encontrarás completamente atrapado en la parte inferior sin forma física de tocar o interactuar con el auto para completar tu extracción. Si estás corriendo en dificultad Nightmare, donde las deformaciones de menú y los reinicios sueltos están muy restringidos, este descuido bloqueará completamente tu ejecución, forzando un reinicio total del nivel. Asegúrese de tirar de las palancas de activación superiores para dejar caer correctamente el vehículo en el área de preparación inferior antes de comprometerse a descender.</p>\n      </section>\n\n      <img src="/images/levels/level-28-01.webp" alt="Nivel 55.1 Elevator Car" />\n  \n      <section>\n        <h2>Fotografía de entidades: Bacteria, Smiler y Skin-Stealer</h2>\n        <p>Una vez que estés seguro en los corredores inferiores, debes ubicar y fotografiar varias entidades distintas nativas de esta zona para satisfacer completamente tu lista de objetivos. La prioridad de amenaza aquí es muy diferente a la de otros niveles estándar y debes adaptar tus estilos de movimiento en consecuencia:</p>\n        <ul>\n          <li><strong>Bacteria:</strong> esta variante de la capa Nivel 0.3 es más lenta que la de Nivel 0, pero la foto aún te deja expuesto. Elige antes el armario o el elevador que usarás para terminar la persecución.</li>\n          <li><strong>Smiler y Skin-Stealer:</strong> mantén la luz de la cámara sobre la cara del Smiler mientras encuadras. El Skin-Stealer también es lento en esta ruta; saca la foto con distancia y entra en un armario cercano.</li>\n        </ul>\n        <p>Después de obtener con éxito fotografías limpias de la estatua de piedra, el Sonriente, el Ladrón de pieles y las Bacteria, su rastreador de objetivos se actualizará. Si pasó por alto la cabina del ascensor antes, tendrá que elegir entre volver a subir usando los elevadores mecánicos o ejecutar un reinicio de nivel calculado para restablecer su posición de seguimiento de forma segura con la cabina bajada.</p>\n      </section>\n\n      <img src="/images/levels/level-28-02.webp" alt="Nivel 55.1 Bacteria" />\n  \n      <section>\n        <h2>Desbloqueo de la secuencia final normal</h2>\n        <p>Con todos los requisitos de fotografía de su entidad completamente marcados y la cabina del ascensor correctamente colocada en los compartimentos inferiores, ahora puede proceder hacia el punto de extracción. Ubique la unión de control principal y tire del mecanismo de palanca principal hacia arriba y hacia abajo para realizar un ciclo completo de energía. Desde esta plataforma, alinea a tu personaje con la zona de caída central y salta con seguridad hacia la bahía de extracción. </p>\n        \n        <p>Descender por este camino activa la secuencia oficial <strong>final normal</strong> para el nivel 55.1. Se recomienda encarecidamente asegurar primero esta ruta de finalización estándar; completar el final principal es un prerrequisito codificado que actualiza tu estado de guardado, desbloqueando permanentemente las banderas necesarias para acceder al final secreto oculto "Puerta equivocada" y ramas laterales alternativas en partidas posteriores.</p>\n      </section>\n    ',
  },
  level421,
  {
    id: 29,
    title: 'Guía Escape the Backrooms Nivel B: El M.E.G. Zona segura y centro de ascensores',
    pageTitle: 'Guía Escape the Backrooms Nivel B: El M.E.G. Zona segura y centro de ascensores',
    addressBar: 'escape-the-backrooms-level-b-unlock-guide',
    description:
      'Desbloquea Escape the Backrooms Nivel B a través del M.E.G. Búnker después del nivel 55.1. Utilice esta lista de verificación de ruta para encontrar las puertas de la tarjeta de identificación, el portal del nivel 931 y la conexión del ascensor al Hub 3999.',
    imageUrl: '/images/levels/level-29.webp',
    imageAlt: 'Escape the Backrooms Nivel B M.E.G. Zona segura y centro de ascensores',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel B/M.E.G. Búnker',
      difficulty: 'Desbloqueo de ruta/Acceso a nivel oculto',
      objectives:
        'Completa el nivel 55.1, abandona el M.E.G. dormitorio, abra las puertas de la tarjeta de identificación, identifique el portal del supermercado Nivel 931 y use el elevador del búnker para la ruta del Nivel B.',
    },
    featured: [
      {
        title: 'Nivel 55.1 Ruta final normal',
        description:
          'El nivel 55.1 es la ruta de requisito previo que se muestra antes de que comience la secuencia de desbloqueo del nivel oculto.',
        imageUrl: '/images/levels/level-28.webp',
        imageAlt: 'Ruta de requisitos previos de nivel 55.1 Escape the Backrooms',
        addressBar: 'escape-the-backrooms-level-55-1-guide',
      },
      {
        title: 'Centro de arcade de nivel 3999',
        description:
          'El elevador del búnker se conecta nuevamente hacia el Hub 3999, lo que hace que la ruta Arcade sea relevante después del desbloqueo.',
        imageUrl: '/images/levels/level-21.webp',
        imageAlt: 'Escape the Backrooms Centro de arcade de nivel 3999',
        addressBar: 'level-3999-the-arcade-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel B M.E.G. Safe Zone Guía',
      description:
        'Desbloquea Escape the Backrooms Nivel B a través del M.E.G. Búnker después del nivel 55.1. Utilice esta lista de verificación de ruta para encontrar las.',
      keywords:
        'escapar de las trastiendas del nivel b, m.e.g. zona segura, centro de ascensores, guía de nivel b, portal de nivel 931, puertas con tarjeta de identificación, desbloqueo de nivel 55.1',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Requisito de inicio: Borrar nivel 55.1 primero</h2>\n        <p><strong>El nivel B</strong> no se abre desde una puerta Hub normal. La ruta de desbloqueo comienza después de terminar el camino de la historia principal que pasa por <strong>Nivel 55.1</strong>. Cuando la transferencia funciona correctamente, te despiertas dentro de un pequeño M.E.G. dormitorio en lugar de volver a cargarlo en un pasillo de nivel estándar.</p>\n\n        <p>Usa esa sala de despertador como tu primera comprobación de ruta. Si todavía estás sosteniendo la cámara en el nivel 55.1, parado en el Hub 3999 o caminando por un pasillo normal de Backrooms, todavía no estás en la ruta de desbloqueo del nivel B. La carrera correcta comienza cuando puedes salir del dormitorio y entrar en el M.E.G. Interior del búnker.</p>\n      </section>\n\n      <h2>Escape the Backrooms: Cómo desbloquear el nivel B (el búnker M.E.G.) y el portal de nivel 931 Video</h2>\n      <iframe src="https://www.youtube.com/embed/tDD7YKWHY9Y" allowfullscreen></iframe>\n\n      <section>\n        <h2>Paso 1: Deje el M.E.G. Dormitorio</h2>\n        <p>Después de la transición, gira hacia la puerta del dormitorio y ábrela. Esto lo lleva al <strong>M.E.G. Bunker</strong>, un área de instalación controlada donde la principal verificación de progresión es el control de acceso, no el sigilo o la gestión de entidades.</p>\n\n        <div>\n          <strong>Comprobación de ruta rápida:</strong>\n          <ul>\n            <li>Te despiertas en un área para dormir utilizada por M.E.G. miembros.</li>\n            <li>La primera puerta utilizable está directamente dentro o cerca de esa habitación.</li>\n            <li>El siguiente espacio parece una instalación de búnker, no un bucle normal de Backrooms.</li>\n          </ul>\n        </div>\n      </section>\n\n      <img src="/images/levels/level-29-01.webp" alt="Escape the Backrooms Level B M.E.G. Safe Zone" />\n\n      <section>\n        <h2>Paso 2: Utilice las puertas para tarjetas de identificación</h2>\n        <p>Dentro del búnker, la progresión está controlada por el acceso de la tarjeta <strong>ID</strong>. Acérquese al lector de tarjetas, pase la tarjeta y luego presione <code>C</code> cuando la interacción de la puerta esté disponible. Si la puerta no se abre, quédate en el lector y repite la interacción en lugar de abandonar la ruta.</p>\n\n        <p>Es fácil pensar demasiado en esta sección porque parece un centro de nuevo nivel. Es realmente una cadena de acceso controlado. Tu trabajo es seguir moviéndote de puerta en puerta a través del búnker hasta que la ruta se divida entre la rama del portal del nivel 931 y el camino del ascensor.</p>\n      </section>\n\n      <section>\n        <h2>Paso 3: Identificar el portal de nivel 931</h2>\n        <p>Después de la primera puerta de acceso, se llega a otra puerta con llave que conduce hacia la ruta del <strong>supermercado</strong>. Esa sucursal es el portal <strong>Nivel 931</strong>. Si su objetivo inmediato es el nivel 931, tome este camino de supermercado.</p>\n\n        <p> Para una ejecución de desbloqueo de nivel B, trate la puerta de nivel 931 como un punto de referencia. Confirma que estás en el área de acceso de nivel oculto correcta, pero no es la misma salida que el Nivel B. La ruta del Nivel B continúa a través del camino del elevador del búnker.</p>\n      </section>\n\n      <img src="/images/levels/level-29-03.webp" alt="Escape the Backrooms Level B M.E.G. Safe Zone" />\n\n      <section>\n        <h2>Paso 4: Tome el ascensor hacia el nivel B</h2>\n        <p>El último objeto clave es el elevador del búnker. Este ascensor conecta la ruta del búnker con <strong>Hub 3999</strong> y el camino de nivel oculto que comienza con <strong>B</strong>. Después de confirmar la sucursal del nivel 931, use la ruta del ascensor para continuar hacia el nivel B.</p>\n\n        <p>La lista de verificación de limpieza es simple: borra el nivel 55.1, despierta en el M.E.G. dormitorio, abra la puerta del búnker, pase las puertas de la tarjeta de identificación, identifique el portal del supermercado Nivel 931, luego tome la ruta del ascensor hacia el Nivel B. El principal punto de falla es la confusión en la ruta, no el combate, así que muévase lo suficientemente lento para confirmar cada puerta antes de comprometerse.</p>\n      </section>\n    ',
  },
  {
    id: 30,
    title:
      'Escape the Backrooms Graffiti de nivel 2: Cómo resolver el rompecabezas de tubos y ventiladores de colores',
    pageTitle:
      'Escape the Backrooms Graffiti de nivel 2: Cómo resolver el rompecabezas de tubos y ventiladores de colores',
    addressBar: 'escape-the-backrooms-level-2-graffiti-guide',
    description:
      'Resuelve el rompecabezas de ventiladores y tubos de colores Graffiti Escape the Backrooms Nivel 2. Esta ruta cubre bebidas rápidas, transportar NPC, evitar bacterias, romper los ventiladores y entrar al tubo final.',
    imageUrl: '/images/levels/level-30.webp',
    imageAlt: 'Escape the Backrooms Nivel 2 Graffiti tubos de colores y rompecabezas de abanicos',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Grafiti nivel 2',
      difficulty: 'Ruta de alta presión / Patrullas de bacterias',
      objectives:
        'Recoge bebidas rápidas, lleva cuatro NPC a los orificios del tubo, usa las gotas para desactivar los ventiladores, espera a que los cuatro orificios se oscurezcan y luego presiona F para ingresar al tubo de salida.',
    },
    featured: [
      {
        title: 'Nivel B M.E.G. Ruta de la zona segura',
        description:
          'Nivel B y el M.E.G. Las rutas centrales se conectan en la cadena de progresión de nivel oculto.',
        imageUrl: '/images/levels/level-29.webp',
        imageAlt: 'Escape the Backrooms Nivel B M.E.G. Zona segura',
        addressBar: 'escape-the-backrooms-level-b-unlock-guide',
      },
      {
        title: 'Sueños imposibles de nivel 2',
        description:
          'Revise la ruta estándar de Nivel 2 si necesita los conceptos básicos anteriores de supervivencia en el área de tuberías.',
        imageUrl: '/images/levels/level-03.webp',
        imageAlt: 'Escape the Backrooms Sueños imposibles de nivel 2',
        addressBar: 'level-2-pipe-dreams-Walkthrough',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 2 rompecabezas de grafiti Guía',
      description:
        'Resuelve el rompecabezas de ventiladores y tubos de colores Graffiti Escape the Backrooms Nivel 2. Esta ruta cubre bebidas rápidas, transportar NPC, evitar.',
      keywords:
        'escapar de las trastiendas graffiti de nivel 2, rompecabezas de tubos de colores, rompecabezas de ventiladores, bebidas rápidas, npcs transportados, ruta de bacterias, entrada final al tubo',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Primera verificación de ruta: plaza, puertas cerradas y cuatro orificios para tubos</h2>\n        <p><strong>Graffiti de nivel 2</strong> comienza en un área similar a una plaza con tres puertas que aún no están listas para abrirse y cuatro orificios para tubos atados al rompecabezas del ventilador. No saltes a los agujeros inmediatamente. Al comienzo de la ruta, esas caídas no son seguras porque los fanáticos que están dentro pueden matarte antes de que cambie el estado del rompecabezas.</p>\n\n        <p>Antes de salir de la plaza, toma la bebida rápida cerca del área de cambio. También hay un trozo de papel debajo del interruptor. Al apretar el interruptor se abre la ruta exterior, pero la bebida es la verdadera herramienta de supervivencia para el nivel. Sin bebidas, transportar objetivos se vuelve lento y las patrullas de bacterias pueden alcanzarlos fácilmente.</p>\n      </section>\n\n      <h2>Escape the Backrooms Graffiti de nivel 2: cómo resolver los tubos de colores y el video del rompecabezas del ventilador</h2>\n      <iframe src="https://www.youtube.com/embed/LysnApdBzxY" allowfullscreen></iframe>\n\n      <section>\n        <h2>Por qué son importantes las bebidas rápidas</h2>\n        <p>La ruta depende de mover los NPC transportados de regreso a los orificios del tubo. Mientras llevas a alguien, tu movimiento está muy restringido: sigue presionando <code>W</code> para avanzar, evita <code>S</code> y no presiones <code>Shift</code> a menos que quieras soltar el transporte. La bebida rápida compensa esa desaceleración y te permite cruzar espacios abiertos antes de que la presión de las bacterias se convierta en un problema.</p>\n\n        <div>\n          <strong>Reglas de manipulación de bebidas:</strong>\n          <ul>\n            <li>Recoge la primera bebida antes de abandonar la zona de salida.</li>\n            <li>Use bebidas antes de transportes largos o antes de cruzar un espacio con mucha patrulla.</li>\n            <li>Si se te acaba, reinicia y reabastece en lugar de forzar transportes lentos a través de las rutas de bacterias.</li>\n          </ul>\n        </div>\n      </section>\n\n      <img src="/images/levels/level-30-01.webp" alt="Escape the Backrooms Nivel 2 Graffiti colored tubes and fan puzzle" />\n\n      <section>\n        <h2>Lleva los NPC a los orificios del tubo</h2>\n        <p>Tu objetivo principal es encontrar los cuerpos parecidos a NPC alrededor del nivel y llevarlos de regreso a los cuatro orificios de los tubos. Empiece por permanecer a la izquierda de la ruta abierta. El primer objetivo está en el camino del lado izquierdo. Recógelo, bebe si es necesario, luego regresa a la plaza sin usar <code>Shift</code> o retroceder con <code>S</code>.</p>.\n\n        <p>An cada orificio del tubo, arroje el cuerpo transportado por la abertura. La gota se utiliza para romper el ventilador de abajo. No siga inmediatamente al cuerpo hacia el interior del agujero; incluso después de que se rompa un ventilador, la ruta no estará lista hasta que se completen los cuatro estados del tubo. Observe el texto de interacción y el estado del hoyo después de cada caída exitosa.</p>\n      </section>\n\n      <section>\n        <h2>Use el enrutamiento de la pared izquierda y del lado derecho para encontrar los cuatro</h2>\n        <p>Para los dos primeros acarreos, la ruta más segura es seguir trabajando por el lado izquierdo y regresar a la plaza después de cada recogida. Pueden aparecer patrullas de bacterias a lo largo de este camino, pero la bebida rápida te permite escapar de ellas si sigues moviéndote limpiamente y evitas desperdiciar energía en malos giros.</p>\n\n        <p>Para otra recogida, avance hacia el lado derecho donde la ruta sube hacia un segundo piso o sección alta. Utilice la escalera/ruta alta para reposicionarse y luego bájese si es necesario. Se puede alcanzar otro objetivo desde la ruta de la puerta del medio moviéndose hacia la derecha en un ángulo de aproximadamente 45 grados hacia el punto de referencia del OVNI/pegatina, y luego llevándolo hacia atrás en diagonal desde ese lado.</p>\n      </section>\n\n      <img src="/images/levels/level-30-02.webp" alt="Escape the Backrooms Nivel 2 Graffiti colored tubes and fan puzzle" />\n\n      <section>\n        <h2>Termina el rompecabezas del ventilador y entra al hoyo final</h2>\n        <p>Después de que los cuatro cuerpos transportados se arrojan a los orificios del tubo correctos, los cuatro orificios se vuelven oscuros. Ese cambio visual es tu señal de finalización. En ese punto, elija cualquier agujero completado y presione <code>F</code> para bajar.</p>\n\n        <p>El error importante a evitar es entrar demasiado pronto. Si sólo se han roto uno o dos ventiladores, la ruta sigue siendo insegura y está incompleta. Trate el rompecabezas como una lista de verificación de cuatro pasos: recolecte bebidas, lleve cada objetivo hacia atrás, arroje uno en cada orificio del tubo, confirme que los cuatro orificios hayan cambiado de estado y luego use <code>F</code> para la salida.</p>\n      </section>\n    ',
  },
  {
    id: 31,
    title:
      'Escape the Backrooms: Cómo superar el rompecabezas de hierba "Crecimiento loco" (Nivel 931)',
    pageTitle:
      'Escape the Backrooms: Cómo superar el rompecabezas de hierba "Crecimiento loco" (Nivel 931)',
    addressBar: 'escape-the-backrooms-level-931-crazy-growth-guide',
    description:
      'Supera el rompecabezas de hierba Escape the Backrooms Nivel 931 Crazy Growth con esta guía de ruta. Sigue moviéndote sobre el césped, usa las palancas del carro, lleva el cuchillo, libera a tus compañeros, presiona los cuatro botones y llega al ascensor final.',
    imageUrl: '/images/levels/level-31.webp',
    imageAlt: 'Escape the Backrooms Nivel 931 Rompecabezas de hierba de crecimiento loco',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 931: Crecimiento Loco',
      difficulty: 'Presión de movimiento / Peligro de atrapamiento de hierba',
      objectives:
        'Sigue moviéndote sobre el césped, usa el carro y las palancas, toma el cuchillo, corta las cuerdas y atrapa a los compañeros de equipo, activa cuatro luces de botón y luego toma el ascensor final.',
    },
    featured: [
      {
        title: 'Nivel B M.E.G. Ruta de la zona segura',
        description:
          'Utilice el M.E.G. Ruta de Zona Segura para entender cómo se llega a la sucursal del portal Nivel 931.',
        imageUrl: '/images/levels/level-29.webp',
        imageAlt: 'Escape the Backrooms Nivel B M.E.G. Zona segura',
        addressBar: 'escape-the-backrooms-level-b-unlock-guide',
      },
      {
        title: 'Rompecabezas de tubo de graffiti nivel 2',
        description:
          'Otro rompecabezas de rutas ocultas construido en torno a la presión del movimiento y el orden de interacción exacto.',
        imageUrl: '/images/levels/level-30.webp',
        imageAlt: 'Escape the Backrooms Rompecabezas de tubo de graffiti nivel 2',
        addressBar: 'escape-the-backrooms-level-2-graffiti-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 931 Crazy Growth Guía',
      description:
        'Supera el rompecabezas de hierba Escape the Backrooms Nivel 931 Crazy Growth con esta guía de ruta. Sigue moviéndote sobre el césped, usa las palancas del.',
      keywords:
        'escapar de los cuartos traseros nivel 931, guía de crecimiento loco, rompecabezas de hierba, palancas de carro, rescate con cuchillo, cortes de cuerda, luces de cuatro botones, ascensor final',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Regla básica: Nunca te quedes quieto en el césped</h2>\n        <p><strong>Crazy Growth</strong> se basa en una simple regla de castigo: si dejas de moverte en el campo de césped, el césped puede inmovilizarte. Trate cada sección de césped como un control de movimiento. Continúe tocando el movimiento, haga círculos en su lugar si es necesario y nunca haga una pausa para leer la habitación mientras está parado sobre la superficie de peligro.</p>\n\n        <p>Antes de entrar en la ruta, busque a la persona atada que se muestra encima del área como advertencia. El nivel te enseña la mecánica principal desde el principio: el césped no es solo decoración. Es la amenaza activa, y la lenta toma de decisiones es lo que atrapa a los jugadores.</p>\n      </section>\n\n      <h2>Escape the Backrooms: Cómo superar el rompecabezas de hierba "Crazy Growth" (nivel 931) Video</h2>\n      <iframe src="https://www.youtube.com/embed/sYQfhIlponU" allowfullscreen></iframe>\n\n      <section>\n        <h2>Utilice el carro de palanca para cruzar el primer espacio</h2>\n        <p>Baja desde el lado inicial y usa la palanca para mover el carro o la plataforma del elevador a través del espacio. En el juego en solitario, el carro puede moverse por sí solo una vez que lo activas correctamente. En modo cooperativo, es posible que un jugador necesite accionar la palanca desde abajo mientras otro viaja o espera en el lado opuesto.</p>\n\n        <p>Cuando pise el césped o el suelo cubierto de cuerdas cerca de esta sección, siga moviéndose todo el tiempo. La ruta no es mecánicamente difícil, pero castiga a los jugadores que se detienen para alinearse con demasiado cuidado. Tire de la palanca, cruce hacia el lado opuesto y use el interruptor allí para abrir la puerta al otro lado de la ruta.</p>\n      </section>\n\n      <img src="/images/levels/level-31-01.webp" alt="Escape the Backrooms Nivel 931 Crazy Growth grass puzzle" />\n\n      <section>\n        <h2>Manipulación cooperativa de cuerdas y el cuchillo</h2>\n        <p>On el lado opuesto, hay una cuerda que se usa para levantar a un compañero de equipo. Los jugadores en solitario pueden ignorar parte de esa configuración de rescate porque la ruta del carro maneja el movimiento requerido por sí sola. En modo cooperativo, suelta o coloca la cuerda de manera que el jugador de abajo pueda subirse de forma segura.</p>\n\n        <p>A continuación, toma el <strong>cuchillo</strong>. El cuchillo es una herramienta de rescate, no un arma general. Si un compañero de equipo queda atrapado en la hierba, utiliza el cuchillo para liberarlo. Ten cuidado con los golpes innecesarios: si no hay césped sobre el compañero, puedes dañarlo o matarlo en lugar de ayudarlo.</p>\n      </section>\n\n      <section>\n        <h2>Corta la cuerda y rompe la cubierta de vidrio</h2>\n        <p>Después de asegurar el cuchillo, mueva la ruta de la palanca nuevamente para poder regresar a través del camino de la plataforma. Muévete sobre la tabla de madera y encuentra la cuerda atada cerca del área de la cubierta de vidrio. Corta la cuerda para dejar caer la bobina o el peso sobre el vidrio. Esto rompe la cubierta y abre la siguiente capa del rompecabezas.</p>\n\n        <p>Escuche el sonido chisporroteante o tenso mientras se mueve por las secciones de césped. Ese sonido es el aviso de que la hierba está a punto de atarte. Si lo escuchas, no dejes de pelear con el mecánico; sigue moviéndote hasta que estés libre.</p>\n      </section>\n\n      <img src="/images/levels/level-31-02.webp" alt="Escape the Backrooms Nivel 931 Crazy Growth grass puzzle" />\n\n      <section>\n        <h2>Encuentra los cuatro botones y observa las luces</h2>\n        <p>Después de que se rompa el vidrio, busque las cuatro luces indicadoras. Comienzan en un estado incompleto y cada vez que se presiona correctamente el botón se enciende una luz blanca. Un botón está cerca del primer lado accesible, otro está en la ruta izquierda y varios botones se encuentran en el camino del lado derecho o en la ruta superior.</p>\n\n        <p>El diseño incluye un pequeño laberinto y escaleras cerca de los botones posteriores. Muévete por el laberinto, sube las escaleras y presiona el botón superior. Si todavía tienes suficiente resistencia, puedes bajar después de presionarlo para acortar el regreso. Una vez que las cuatro luces han cambiado, la puerta se abre.</p>\n      </section>\n\n      <section>\n        <h2>Salida final del ascensor</h2>\n        <p> Cuando se abra la puerta de cuatro botones, pasa y presiona el ascensor. Evite retroceder demasiado después de comprometerse con la sala del ascensor, porque algunas transiciones de ruta pueden dejarlo fuera de la nota anterior o del área lateral.</p>\n\n        <p>La lista de verificación para completar de forma segura es: seguir moviéndose sobre el césped, operar las palancas del carrito, usar el soporte de cuerda en el modo cooperativo, tomar el cuchillo, cortar a los compañeros de equipo atrapados o romper las cuerdas solo cuando sea necesario, presionar los cuatro botones, confirmar que la puerta se abre y luego ingresar al ascensor.</p>\n      </section>\n    ',
  },
  {
    id: 32,
    title:
      'Guía Escape the Backrooms Nivel 363: Cómo ingresar al nivel secreto del huevo de Pascua (¡sin trampas!)',
    pageTitle:
      'Guía Escape the Backrooms Nivel 363: Cómo ingresar al nivel secreto del huevo de Pascua (¡sin trampas!)',
    addressBar: 'escape-the-backrooms-level-363-secret-easter-egg-guide',
    description:
      'Ingresa al nivel 363 de Escape the Backrooms sin trampas usando la ruta de agarre de araña. Esta breve guía de huevos de Pascua explica el momento, la entrada a la transición de la muerte, la puerta cerrada con llave y el camino de regreso.',
    imageUrl: '/images/levels/level-32.webp',
    imageAlt: 'Escape the Backrooms Nivel 363 nivel secreto del huevo de Pascua',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 363',
      difficulty: 'Entrada secreta del huevo de Pascua/transición de la muerte',
      objectives:
        'Activa la ruta de agarre de la araña, cruza la línea de entrada antes de que termine la transición de la muerte, sube al nivel 363, evita la puerta cerrada y usa el lado de retorno al salir.',
    },
    featured: [
      {
        title: 'Nivel 931 Ruta de Crecimiento Loco',
        description:
          'Otra ruta de nivel oculto donde el momento exacto del movimiento importa más que el combate.',
        imageUrl: '/images/levels/level-31.webp',
        imageAlt: 'Escape the Backrooms Nivel 931 Ruta de crecimiento loco',
        addressBar: 'escape-the-backrooms-level-931-crazy-growth-guide',
      },
      {
        title: 'Nivel B M.E.G. Ruta de la zona segura',
        description:
          'Utilice el M.E.G. Guía de zona segura para rastrear la cadena de acceso de nivel oculto antes de ramificarse más profundamente.',
        imageUrl: '/images/levels/level-29.webp',
        imageAlt: 'Escape the Backrooms Nivel B M.E.G. Zona segura',
        addressBar: 'escape-the-backrooms-level-b-unlock-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 363 Secret Entry Guía',
      description:
        'Ingresa al nivel 363 de Escape the Backrooms sin trampas usando la ruta de agarre de araña. Esta breve guía de huevos de Pascua explica el momento, la.',
      keywords:
        'escapar de las trastiendas nivel 363, guía de nivel 363, nivel secreto del huevo de Pascua, entrada sin trampas, sincronización de agarre de araña, puerta cerrada con llave, camino de regreso',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Qué nivel 363 es</h2>\n        <p><strong>Nivel 363</strong> es un nivel secreto de huevo de Pascua en <em>Escape the Backrooms</em>. No se presenta como una ruta de puerta central normal. El truco importante es atravesar un encuentro con una araña sin utilizar trucos, modificadores ni herramientas externas.</p>\n\n        <p>La ruta es corta, pero el tiempo importa. Estás utilizando el momento en el que la araña intenta agarrarte como ventana de entrada. Si cruzas lo suficiente durante esa transición de agarre/muerte, el juego aún puede colocarte dentro del nivel 363.</p>\n      </section>\n\n      <h2>Escape the Backrooms Guía de nivel 363: Cómo ingresar al nivel secreto del huevo de Pascua (¡sin trucos!) Video</h2>\n      <iframe src="https://www.youtube.com/embed/I3iu31tuNu0" allowfullscreen></iframe>\n\n      <section>\n        <h2>Ruta de entrada sin trampas</h2>\n        <p> Colóquese cerca del camino de entrada de la araña, luego corra hacia el lado de acceso mientras la araña comienza a agarrarse. El objetivo no es sobrevivir al golpe. El objetivo es avanzar lo suficiente en la ruta de entrada antes de que el estado de muerte se resuelva por completo.</p>\n\n        <div>\n          <strong>Lista de verificación de entrada:</strong>\n          <ul>\n            <li>No utilices modificadores ni hagas trampa en el movimiento.</li>\n            <li>Deja que la araña se comprometa a agarrar mientras corres por la ruta.</li>\n            <li>Sigue avanzando hacia el lado de entrada incluso si comienza la transición de muerte.</li>\n            <li>Si el tiempo funciona, la siguiente carga te ubica dentro del nivel 363.</li>\n          </ul>\n        </div>\n      </section>\n\n      <img src="/images/levels/level-32-01.webp" alt="Escape the Backrooms Nivel 363 secret Easter egg level" />\n\n      <section>\n        <h2>Nivel interior 363</h2>\n        <p>Una vez que la transición tiene éxito, aparecerás dentro del área del huevo de Pascua. No esperes una ruta de combate completa o una cadena de rompecabezas aquí. El nivel 363 es principalmente un destino secreto y una confirmación de que el truco de entrada funcionó.</p>\n\n        <p>Hay una puerta detrás de ti donde a veces se pueden escuchar golpes, pero esa puerta no es la ruta de salida. Trátelo como parte de la atmósfera del huevo de Pascua en lugar de como una puerta de progresión utilizable.</p>\n      </section>\n\n      <section>\n        <h2>Cómo salir</h2>\n        <p>Si ingresó por el lado correcto, puede regresar usando la ruta del lado opuesto en lugar de forzar la puerta cerrada. El nivel es pequeño, así que lo principal que debes recordar es qué lado es decorativo y qué lado realmente te permite salir.</p>\n\n        <p> Para intentos repetidos, concéntrese en el tiempo de la araña. Si mueres demasiado pronto, no aprobarás la entrada. Si avanzas lo suficiente antes de que se complete la transición, el nivel 363 se carga sin necesidad de configurar ningún truco.</p>\n      </section>\n    ',
  },
  {
    id: 33,
    title: 'Guía Escape the Backrooms Nivel 974: Cómo escapar de la casa de Kitty (Final secreto)',
    pageTitle:
      'Guía Escape the Backrooms Nivel 974: Cómo escapar de la casa de Kitty (Final secreto)',
    addressBar: 'escape-the-backrooms-level-974-kittys-house-guide',
    description:
      'Completa el nivel Escape the Backrooms 974 (Casa de Kitty) con la ruta de entrada al deslizar la tarjeta, las reglas de aparición de elementos, el control de agresión de Kitty y el activador de final secreto.',
    imageUrl: '/images/levels/level-33.webp',
    imageAlt: "Escape the Backrooms Nivel 974 Jugabilidad de Kitty's House",
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 974 (Casa de Kitty)',
      difficulty: 'Teletransportación Aggro dura/fija',
      objectives:
        'Accede a la puerta de entrada deslizando la tarjeta, localiza 5 lindos muñecos de peluche que aparecen aleatoriamente mediante el sonido, evita los ataques directos de Kitty mediante el contacto visual, coloca todos los elementos en los taburetes del vestíbulo y sal a la luz para desencadenar el final secreto.',
    },
    featured: [
      {
        title: 'Nivel 363 Ruta secreta de los huevos de Pascua',
        description:
          'Otra capa oculta de Backrooms donde la sincronización precisa y la física de transición de la muerte desbloquean una zona no catalogada.',
        imageUrl: '/images/levels/level-32.webp',
        imageAlt: 'Escape the Backrooms Nivel 363 nivel secreto del huevo de Pascua',
        addressBar: 'escape-the-backrooms-level-363-secret-easter-egg-guide',
      },
      {
        title: 'Nivel 931 Ruta de Crecimiento Loco',
        description:
          'Navega por un camino frenético y oculto donde la eficiencia del movimiento y la conciencia espacial importan más que resolver acertijos.',
        imageUrl: '/images/levels/level-31.webp',
        imageAlt: 'Escape the Backrooms Nivel 931 Ruta de crecimiento loco',
        addressBar: 'escape-the-backrooms-level-931-crazy-growth-guide',
      },
    ],
    seo: {
      title: "Escape the Backrooms Nivel 974 Kitty's House Guía",
      description:
        'Completa el nivel Escape the Backrooms 974 (Casa de Kitty) con la ruta de entrada al deslizar la tarjeta, las reglas de aparición de elementos, el control.',
      keywords:
        'escapar de las trastiendas nivel 974, guía de nivel 974, casa de gatitos, cómo vencer el nivel 974, trastiendas de gatitos, guía final secreta, muñecas de nivel 974, ubicación de los peluches de las trastiendas',
    },
    detailsHtml:
      '\n      <section>\n        <h2>Qué es el nivel 974</h2>\n        <p><strong>Nivel 974</strong>, ampliamente reconocido en la historia como <strong> "Kitty\'s House", </strong> es un nivel secreto único en <em>Escape the Backrooms</em>. A diferencia de las puertas centrales progresivas normales, acceder a este nivel requiere navegar por una secuencia oculta específica entre el nivel 6 y el nivel 7. Visualmente, el nivel se asemeja a una casa suburbana acogedora y de colores brillantes de color rosa pastel, que contrasta marcadamente con los entornos sombríos de otros niveles. Sin embargo, su engañoso confort doméstico esconde un escenario de supervivencia intenso y de alta presión.</p>\n\n        <p>El objetivo principal del nivel 974 es una búsqueda del tesoro: los jugadores deben localizar cinco juguetes de peluche ocultos (como ositos de peluche o muñecos) repartidos por la casa de dos pisos y devolverlos a los taburetes centrales del vestíbulo principal. Completar este ritual activa un pilar de luz místico, proporcionando una ruta de salida limpia y desbloqueando una transición final secreta única.</p>\n      </section>\n\n      <h2>Escape the Backrooms Guía de nivel 974: Cómo escapar de la casa de Kitty (final secreto) Video</h2>\n      <iframe src="https://www.youtube.com/embed/uGpIdqnQq8w" allowfullscreen></iframe>\n\n      <section>\n        <h2>Cómo acceder a la ruta de ingreso al nivel 974 (paso a paso)</h2>\n        <p>Para llegar a Kitty\'s House, debes seguir un camino deliberado después de alcanzar el espacio de transición entre el nivel 6 y el nivel 7 (accesible después de completar el ciclo principal del juego). Localiza la puerta metálica cerrada con llave que se ilumina cuando te acercas. Para desbloquearlo, debe poseer la credencial de trabajo correcta: deslice su tarjeta de identificación de trabajo <strong>/tarjeta de acceso NC</strong> por el terminal de tarjetas para activar los mecanismos de la puerta.</p>\n\n        <p>Una vez que bajes en el ascensor, te encontrarás en un inquietante y oscuro pasillo de servicios públicos lleno de tuberías. No entre en pánico por el diseño confuso; Los jugadores veteranos usan una regla de navegación simple para superar este laberinto de manera eficiente.</p>\n\n        <div>\n          <strong>Acceso a la lista de verificación de la casa y la regla de ruta:</strong>\n          <ul>\n            <li>Despeja el camino de progresión principal para llegar al corredor terminal del subnivel entre el nivel 6 y el nivel 7.</li>\n            <li>Equipe su credencial de trabajo/tarjeta de acceso e interactúe con la interfaz del lector electrónico iluminado.</li>\n            <li>Baja en el ascensor y sal al pasillo de servicios públicos de hormigón oscuro.</li>\n            <li><strong>La regla del lado derecho:</strong> Navegue continuamente hacia el lado derecho del diseño del corredor. Camine hacia adelante y cada vez que vea un espacio o un pasillo que se abre a su derecha, gire hacia allí. Continúe repitiendo este proceso de giro a la derecha hasta llegar a la entrada principal rosa que enmarca Kitty\'s House.</li>\n          </ul>\n        </div>\n      </section>\n\n      <img src="/images/levels/level-33-01.webp" alt="Escape the Backrooms Nivel 974 Kitty\'s House entryway" />\n\n      <section>\n        <h2>Sobrevivir a Kitty: mecánica de entidades centrales y comportamiento de la IA</h2>\n        <p>El único residente del nivel 974 es <strong>Kitty</strong>, una enorme entidad de silueta negra que se mueve con una velocidad y agilidad aterradoras. Sobrevivir en solitario en este nivel se considera excepcionalmente difícil y muy opresivo debido a las reglas únicas de comportamiento agresivo de Kitty:</p>\n\n        <ul>\n          <li><strong>La regla del contacto visual (agresividad fija):</strong> Kitty opera con una mecánica similar a SCP-173 o "Peanut". Si mantienes contacto visual directo y continuo con Kitty, la entidad permanece bloqueada en su lugar y no puede hacerte daño. Darle la espalda a la entidad o romper la línea de visión desencadena instantáneamente un ataque agresivo.</li>\n          <li><strong>Teletransportación e interacción con puertas:</strong> Kitty posee la capacidad de parpadear y teletransportarse delante de tu posición, lo que facilita correr directamente hacia su cara al girar en las esquinas. Tenga en cuenta que cerrar las puertas NO garantizará su seguridad indefinidamente; Kitty tiene la capacidad de abrir puertas cerradas para perseguir objetivos.</li>\n          <li><strong>Bloqueo de objetivo multijugador (no interceptable):</strong> En sesiones multijugador, el aggro de Kitty apunta a un solo jugador de forma completamente aleatoria. NO se basa en quién sostiene un muñeco de peluche. Fundamentalmente, si Kitty está fijada en ti, los compañeros de equipo no pueden interceptar ni generar hostilidad mirando a Kitty por ti; el jugador objetivo debe mantener su propio contacto visual.</li>\n        </ul>\n        <p><em>Consejo de supervivencia profesional:</em> Al explorar habitaciones no buscadas, siempre abra puertas y atraviese umbrales <strong>hacia atrás</strong>. Esto garantiza que si Kitty se ha teletransportado dentro de la habitación, ya estás manteniendo el contacto visual necesario para congelar a la entidad instantáneamente al entrar, evitando sobresaltos de muerte súbita.</p>\n      </section>\n\n      <section>\n        <h2>Búsqueda del tesoro: reglas de aparición de muñecos y peluches</h2>\n        <p>Para escapar, los jugadores deben localizar 5 muñecos de peluche distintos distribuidos al azar en la cocina, el comedor, los dormitorios y los pasillos sin salida del primer y segundo piso. Estos apariciones son muy dinámicos; un área que aparece vacía al comienzo de una partida puede actualizar o completar dinámicamente un peluche más adelante en la carrera.</p>\n\n        <p><strong>Seguimiento mediante señales de audio (y fallos de audio):</strong> La clave absoluta para localizar elementos de manera eficiente es escuchar distintos efectos de sonido. A medida que te acerques físicamente a un muñeco de peluche escondido, se reproducirá una risa débil y repetitiva, parecida a la de un niño, o un sonido de juguete musical. Sin embargo, debes tener en cuenta dos comportamientos de aparición críticos:</p>\n        <ul>\n          <li><strong>Señales de audio retrasadas:</strong> A veces, una habitación permanecerá completamente en silencio cuando entre por primera vez. No la abandone inmediatamente; Espere unos segundos, ya que la señal de audio a veces puede retrasarse o no activarse hasta que se encuentre directamente junto al contenedor del mueble del artículo.</li>\n          <li><strong>Engendros silenciosos:</strong> En casos raros, un peluche (como el elemento de carne cruda u osos específicos) puede aparecer de manera completamente silenciosa en callejones sin salida profundos sin hacer ningún ruido. Si le falta un último elemento para despejar el nivel, vuelva a verificar manualmente todas las esquinas del primer piso, incluso si suenan en silencio.</li>\n        </ul>\n      </section>\n\n      <section>\n        <h2>Activando la salida final secreta</h2>\n        <p>Una vez que haya adquirido con éxito un artículo, regrese con cuidado al área del vestíbulo principal. Coloque el artículo recogido en uno de los taburetes de madera a juego dispuestos en el centro de la habitación. El envío de elementos cumple progresivamente los requisitos de extracción.</p>\n\n        <p>Después de que los cinco peluches estén colocados de forma segura en los taburetes, una columna celestial de luz descenderá al vestíbulo. La cantidad de rayos de luz activos aumenta con precisión para coincidir con el número de jugadores de su sesión (por ejemplo, un rayo para jugadores en solitario, más para equipos cooperativos). Para asegurar su escape, asegúrese de que todos los supervivientes entren directamente a la zona iluminada simultáneamente. La pantalla se llenará de humo estructural, simulando una transición de sueño profundo, concluyendo de forma segura el nivel 974 y despejando el camino secreto.</p>\n      </section>\n    ',
  },
  {
    id: 34,
    title:
      "Guía Escape the Backrooms Nivel 922: Hack FPS de escaleras de caracol y final secreto de 'Los suburbios'",
    pageTitle:
      "Guía Escape the Backrooms Nivel 922: Hack FPS de escaleras de caracol y final secreto de 'Los suburbios'",
    addressBar: 'escape-the-backrooms-level-922-spiral-stairs-fps-hack-guide',
    description:
      'Supera el nivel Escape the Backrooms 922 (Escalera de caracol) con la ruta de entrada de la tarjeta NC, el truco del límite de FPS, las reglas de aparición del piso 94 y el final secreto de The Suburbs.',
    imageUrl: '/images/levels/level-34.webp',
    imageAlt: 'Escape the Backrooms Juego de escaleras de caracol sin fin de nivel 922',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 922 (Escaleras de caracol)',
      difficulty: 'Caída media/precisión y fallo de FPS',
      objectives:
        'Accede al corredor oculto de la azotea usando la tarjeta de acceso NC, entra en el interludio oscuro e interminable, desciende la escalera de caracol infinita para localizar el Piso 94 que se genera aleatoriamente y ejecuta un salto de precisión para desbloquear el final secreto.',
    },
    featured: [
      {
        title: 'Guía de supervivencia de la casa de Kitty nivel 974',
        description:
          'Sobrevive a las reglas agresivas fijas de Kitty y completa la búsqueda del tesoro de muñecas para desbloquear otro final profundo y secreto.',
        imageUrl: '/images/levels/level-33.webp',
        imageAlt: 'Escape the Backrooms Nivel 974 La casa de Kitty',
        addressBar: 'escape-the-backrooms-level-974-kittys-house-guide',
      },
      {
        title: 'Nivel 363 Ruta secreta de los huevos de Pascua',
        description:
          'Domina el tiempo de transición de la muerte del agarre de araña para ingresar a un mapa de desarrollador oculto y no listado sin usar trampas.',
        imageUrl: '/images/levels/level-32.webp',
        imageAlt: 'Escape the Backrooms Nivel 363 nivel secreto del huevo de Pascua',
        addressBar: 'escape-the-backrooms-level-363-secret-easter-egg-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 922 Spiral Stairs Guía',
      description:
        'Supera el nivel Escape the Backrooms 922 (Escalera de caracol) con la ruta de entrada de la tarjeta NC, el truco del límite de FPS, las reglas de aparición.',
      keywords:
        'escapar de las trastiendas nivel 922, guía del nivel 922, escaleras de caracol trastiendas, fps hackear trastiendas, caída del piso 94, cómo superar el nivel 922, el final secreto de los suburbios',
    },
    detailsHtml:
      '\n    <section>\n      <h2>Qué es el nivel 922</h2>\n      <p><strong>Nivel 922</strong>, ampliamente conocido dentro de la comunidad como <strong>"Escaleras de caracol sin fin"</strong> o <strong>"Interludio sin fin", </strong> es un nivel oculto enfocado verticalmente en <em>Escape the Backrooms</em>. Estructuralmente, consta de una escalera de caracol de hormigón descendente infinitamente rodeada de oscuridad total. El nivel no tiene entidades enemigas estándar que te persigan dinámicamente por las escaleras, pero presenta un severo desafío psicológico y mecánico: encontrar la elusiva puerta de salida <strong>Piso 94</strong> entre cientos de pisos idénticos.</p>\n\n      <p>El objetivo principal es engañosamente simple pero mecánicamente tedioso: debes descender la escalera de caracol hasta que veas un prominente "94" pintado en el pilar de soporte de concreto, luego inmediatamente te arrojas por la cornisa hacia el abismo central para activar la secuencia final secreta de "Los Suburbios". Debido a que el piso correcto aparece completamente al azar, completar este nivel normalmente puede llevar una inmensa cantidad de tiempo.</p>\n    </section>\n\n    <h2>Escape the Backrooms Nivel 922: ¡Hack FPS de escaleras de caracol y final secreto de "Los suburbios"! Vídeo</h2>\n    <iframe src="https://www.youtube.com/embed/AN6K0M1pz1Y" allowfullscreen></iframe>\n\n    <section>\n      <h2>Cómo acceder al nivel 922 (ruta de deslizamiento de tarjeta en la azotea)</h2>\n      <p>Tras las recientes actualizaciones del juego, se ha reposicionado la ruta de entrada al nivel 922. Ahora solo se puede acceder a él después de superar con éxito todos los niveles progresivos primarios. Debes navegar hasta el punto de acceso elevado de la azotea mientras estás atento a amenazas locales como <em>Xiao Yan</em>, que te perseguirán implacablemente hasta que pases el umbral de la última puerta de seguridad.</p>\n\n      <div>\n        <strong>Lista de verificación de acceso de nivel 922:</strong>\n        <ul>\n          <li>Asegúrate de que todos los mapas de progresión básicos estén completamente limpios para desbloquear los caminos del techo del final del juego.</li>\n          <li>Imprime a la zona de entrada de alta seguridad y pierde cualquier agresión de entidad activa en el marco de la puerta.</li>\n          <li>Equite su tarjeta de acceso <strong>NC (insignia de trabajo)</strong> y deslícela por el panel del lector electrónico iluminado para desbloquear la pesada puerta.</li>\n          <li>Entra en la sala de transición oscura como boca de lobo que tienes delante para acceder al interludio infinito de escaleras. (Nota: hay una puerta de retorno separada ubicada inmediatamente adentro si desea retroceder).</li>\n        </ul>\n      </div>\n    </section>\n\n    <img src="/images/levels/level-34-01.webp" alt="Escape the Backrooms Nivel 922 infinite spiral stairs entrance" />\n\n    <section>\n      <h2>El truco del límite de FPS: cómo descender más rápido</h2>\n      <p>Un condiciones normales de juego, correr por el borde exterior de las escaleras de caracol requiere una manipulación cuidadosa de la cámara y lleva varios minutos debido a la enorme cantidad de posibles apariciones en el piso. Los corredores de velocidad experimentados utilizan un truco de limitación <strong>FPS</strong> vinculado a la física de movimiento del juego:</p>\n\n      <ul>\n        <li><strong>El mecánico:</strong> Vaya a la configuración de gráficos de su juego y limite manualmente su velocidad de fotogramas (FPS) a un valor muy bajo (por ejemplo, 30 FPS o menos) para inducir un gran retraso estructural.</li>\n        <li><strong>La ejecución:</strong> Abraza el borde exterior de la barandilla de hormigón y corre hacia adelante. Debido a cómo la velocidad de movimiento del jugador aumenta con velocidades de cuadro bajas, tu personaje comenzará a girar alrededor del pilar central a una velocidad extrema y automatizada.</li>\n        <li><strong>The Glitch Automation:</strong> Este método te hace girar hacia abajo tan rápido que ni siquiera necesitas mirar los marcadores de piso individuales. Cuando el modelo de tu personaje pasa el Piso 94 cargado dinámicamente, el retraso extremo combinado con tu alta velocidad de descenso a menudo hará que falles de forma natural y atravieses los límites del piso, cayendo automáticamente hacia el gatillo de salida.</li>\n      </ul>\n    </section>\n\n    <section>\n      <h2>Ubicando el Piso 94 y Activando el Salto de Fe</h2>\n      <p>Si prefieres una carrera legítima o si el error de FPS no te recorta automáticamente a través del mapa, debes comprender las reglas de aparición aleatoria que rigen el Piso 94. El piso de salida es completamente impredecible: puede aparecer tan alto como el piso 10 o 20, o puede enterrarse profundamente en los 60, 100 o incluso mucho más allá del piso 150. escaleras.</p>\n\n      <p>AMientras corres o giras hacia abajo, vigila de cerca los pilares verticales de hormigón. En el momento en que confirmes visualmente los números pintados <strong>"94"</strong>, detén inmediatamente tu impulso hacia adelante. No sigas corriendo para pasarlo. Camine directamente hasta la cornisa adyacente al letrero número 94 y realice un acto de fe a ciegas hacia el abismo hueco central. Al alcanzar esta zona específica correctamente se evita el bucle infinito, lo que inmediatamente hace que la pantalla se vuelva negra y te carga de forma segura en el área final secreta de "The Suburbs".</p>\n    </section>\n  ',
  },
  {
    id: 35,
    title:
      'Guía Escape the Backrooms nivel 3999: Cómo desbloquear el final verdadero maestro (El escape final)',
    pageTitle:
      'Guía Escape the Backrooms nivel 3999: Cómo desbloquear el final verdadero maestro (El escape final)',
    addressBar: 'escape-the-backrooms-level-3999-true-ending-guide',
    description:
      'Desbloquea el verdadero final en Escape the Backrooms Nivel 3999 con el M.E.G. Deslizamiento de tarjeta de ascensor, 4 activaciones de gabinetes arcade y ruta de NPC conserje.',
    imageUrl: '/images/levels/level-35.webp',
    imageAlt: 'Escape the Backrooms Nivel 3999 Arcade juego con final real',
    category: 'Niveles ocultos',
    isHome: false,
    sideBarInfo: {
      name: 'Nivel 3999 (La Sala de Juegos)',
      difficulty: 'Difícil / Requisito de finalización del juego del 100%',
      objectives:
        'Despeja todos los niveles principales y ocultos para activar las pantallas arcade, desliza el M.E.G. para acceder al ascensor restringido, encender los 4 últimos gabinetes de arcade principales, interactuar con el NPC conserje para desbloquear las puertas de salida y expulsar la cinta CRT para escapar.',
    },
    featured: [
      {
        title: 'Hack FPS de escaleras de caracol nivel 922',
        description:
          'Utilice el truco exclusivo de limitación de velocidad de fotogramas para atravesar los pisos y localizar la salida aleatoria del Piso 94 al estilo speedrun.',
        imageUrl: '/images/levels/level-34.webp',
        imageAlt: 'Escape the Backrooms Nivel 922 escaleras de caracol infinitas',
        addressBar: 'escape-the-backrooms-level-922-spiral-stairs-fps-hack-guide',
      },
      {
        title: 'Guía de supervivencia de la casa de Kitty nivel 974',
        description:
          'Sobrevive a las opresivas reglas agresivas fijas de Kitty y completa la búsqueda del tesoro de muñecas para desbloquear un camino final alternativo de color rosa.',
        imageUrl: '/images/levels/level-33.webp',
        imageAlt: 'Escape the Backrooms Nivel 974 La casa de Kitty',
        addressBar: 'escape-the-backrooms-level-974-kittys-house-guide',
      },
    ],
    seo: {
      title: 'Escape the Backrooms Nivel 3999 True Ending Guía',
      description:
        'Desbloquea el verdadero final en Escape the Backrooms Nivel 3999 con el M.E.G. Deslizamiento de tarjeta de ascensor, 4 activaciones de gabinetes arcade y.',
      keywords:
        'escapar de las trastiendas nivel 3999, guía de nivel 3999, trastiendas con final verdadero, final de escape final, m.e.g. conserje npc, rompecabezas de gabinetes arcade, rollo de créditos de trastiendas',
    },
    detailsHtml:
      '\n    <section>\n      <h2>Qué nivel 3999 es</h2>\n      <p><strong>Nivel 3999</strong>, titulado <strong>"The Arcade"</strong> o <strong>"The Final Escape", </strong> representa la verdadera ruta final de <em>Escape the Backrooms</em>. A diferencia de las salidas progresivas estándar de las habitaciones o las burbujas de supervivencia alternativas, este nivel sirve como la marca de verificación mecánica final para todo el juego. Visualmente presentado como una amplia zona de arcade retro iluminada con luces de neón y llena de nostalgia, este entorno no alberga entidades hostiles persiguiendo, pero impone un estricto punto de control completista.</p>\n\n      <p>El principal desafío aquí no es la supervivencia dinámica, sino <strong>activación estructural</strong>. El rompecabezas maestro requiere encender un conjunto de cuatro gabinetes arcade finales distintos escondidos dentro de las secciones restringidas del nivel. Al hacerlo, se desencadena un evento histórico crítico con un <strong>M.E.G. Conserje NPC</strong>, que posee la llave física definitiva para desbloquear las salidas del mundo real e iniciar la lista de créditos oficiales del desarrollador.</p>\n    </section>\n\n    <h2>Recorrido del nivel 3999 "Final Escape": El NPC conserje y todos los créditos Video</h2>\n    <iframe src="https://www.youtube.com/embed/0hSXEPpTuH4" allowfullscreen></iframe>\n\n    <section>\n      <h2>La regla de finalización del 100%: desbloquear las pantallas de Arcade</h2>\n      <p>El mayor obstáculo que experimentan los nuevos jugadores al llegar al nivel 3999 es encontrar todas las terminales arcade principales completamente a oscuras y sin responder. Esta es una puerta codificada deliberada. Incluso para comenzar la secuencia de rompecabezas del nivel 3999, debes satisfacer una condición incondicional de limpieza de nivel <strong>100%</strong>.</p>\n\n      <p><strong>Por qué tus pantallas están en negro:</strong> Si omitiste o saltaste niveles ocultos anteriores (como el nivel 363, el nivel 974 o el nivel 922), el estado del juego maestro se negará a iniciar la lógica del nivel 3999. Primero debes jugar y borrar todos los subniveles principales y ocultos del universo de trastienda. Solo cuando se cumpla este criterio, los monitores de la terminal arcade pasarán automáticamente de un estado negro muerto a pantallas activas e iluminadas a su llegada.</p>\n    </section>\n\n    <img src="/images/levels/level-35-01.webp" alt="Escape the Backrooms Nivel 3999 Arcade master terminal activation" />\n\n    <section>\n      <h2>Ruta final verdadera paso a paso y M.E.G. Ascensor</h2>\n      <p>Una vez que el estado del juego confirme la finalización total del nivel, ejecuta la siguiente ruta de movimiento precisa observada en las imágenes de speedrun del veterano para activar con éxito la secuencia de escape final:</p>\n\n      <div>\n        <strong>Lista de verificación de la secuencia de escape final:</strong>\n        <ul>\n          <li><strong> Cómo montar el M.E.G. Ascensor:</strong> Navegue hasta el área central segura del subnivel y acérquese al ascensor electrónico de alta seguridad. Saque su Insignia de Trabajo <strong> / M.E.G. Tarjeta de acceso NC</strong>, deslícela por la consola terminal iluminada y suba en el ascensor directamente a la zona principal del nivel 3999.</li>\n          <li><strong>Alimentando los 4 gabinetes maestros:</strong> Desplácese por los pasillos laberínticos de las salas de juegos secretas. Ubique los cuatro gabinetes de juegos principales centralizados. Dado que cumplió con el requisito de nivel del 100%, interactúe manualmente con cada consola para alimentar la red, activando completamente sus interfaces.</li>\n          <li><strong> Localización del NPC conserje: </strong> Una vez que las cuatro pantallas estén en línea, se abrirá una puerta de seguridad cercana. Camine profundamente en el corredor de mantenimiento detrás del piso de la sala de juegos para encontrar un <strong>M.E.G. Conserje NPC</strong> barriendo los pisos.</li>\n          <li><strong>Activación del diálogo de salida:</strong> Camina directamente hacia el conserje e interactúa con él. Recorre completamente sus árboles de diálogo de historia contextual. Al concluir la conversación, el conserje se acercará a las puertas seguras cerradas con llave en la parte trasera de la habitación y las desbloqueará físicamente.</li>\n        </ul>\n      </div>\n    </section>\n\n    <section>\n      <h2>La expulsión final: Regreso al mundo real</h2>\n      <p>Con las puertas del compartimento de mantenimiento oficialmente desatornilladas por el conserje, cruce el umbral y avance hacia el centro de la sala de control final. En el centro del espacio de la terminal, encontrará una unidad de visualización CRT principal cargada con un diseño de cinta magnética retro.</p>\n\n      <p>Accede a la consola y activa la opción <strong> "Final Escape" Tape Eject</strong>. El casete físico saldrá de la plataforma del lector de simulación, oscureciendo instantáneamente la representación digital del entorno de Backrooms. Tu personaje saldrá de forma segura del bucle espacial liminal y despertará de nuevo en el mundo real objetivo, activando la secuencia de créditos oficiales del desarrollador para indicar un final verdadero, completo e impecable.</p>\n    </section>\n  ',
  },
]
