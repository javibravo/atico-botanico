/* ============================================================
   CONFIGURACIÓN
   Cambia el precio, el teléfono y el correo aquí.
   TELEFONO_WHATSAPP: solo dígitos, con prefijo de país. Ejemplo: 34600111222
   EMAIL_CONTACTO: ejemplo persona@correo.com
   Mientras sigan los textos de marcador, los botones no se muestran.
   ============================================================ */
const CONFIG = {
  telefonoWhatsapp: "34626740196",
  telefonoVisible: "+34 626 74 01 96",
  emailContacto: "javibravo85@gmail.com",
  precioMensual: 1400,
};

/* ============================================================
   TEXTOS
   Todo el texto visible está aquí, en español y en inglés.
   Las claves coinciden con los atributos data-i18n del HTML.
   ============================================================ */
const TEXTOS = {
  es: {
    saltar: "Saltar al contenido",
    idiomaGrupo: "Idioma",
    menu: "Secciones",
    navAtico: "El ático",
    navFotos: "Fotos",
    navPlano: "Plano",
    navDonde: "Dónde",
    navContacto: "Contacto",
    kickerLugar: "Puerto de la Cruz · Tenerife",
    tituloPortada: "Ático amueblado en El Botánico",
    entradilla: "Ático de una habitación más un pequeño despacho, con amplia terraza privada y barbacoa.",
    ctaContactar: "Contactar",
    ctaVer: "Ver el ático",
    precioUnidad: "€ al mes",
    precioLinea: "{precio} al mes",
    precioPie: "Alquiler {precio} al mes.",
    precioNota: "Incluye todo excepto agua, luz e internet.",
    kickerAtico: "El ático",
    h2Atico: "Ático con terraza privada y vistas",
    textoAtico1: "Ático de una habitación más un pequeño despacho, con amplia terraza privada y barbacoa. Tiene cocina equipada, un baño, el salón con balcón y una habitación principal con vestidor. Una escalera de caracol sube a la planta de arriba, donde están la terraza —con barbacoa y vistas al Valle de La Orotava, al Teide y al mar— y el despacho.",
    textoAtico2: "Se alquila amueblado, tal como se ve en las fotos, con televisión. Es un cuarto piso con ascensor e incluye garaje y trastero.",
    textoAtico3: "El edificio es muy tranquilo, con zonas ajardinadas y piscina comunitaria. Hay dos supermercados a 5 minutos a pie, una zona de bares y ocio a 8 minutos, acceso fácil a la autopista y el centro de Puerto de la Cruz queda muy cerca.",
    fichaPrecio: "Precio",
    fichaPlanta: "Planta",
    fichaPlantaValor: "Cuarta, con ascensor",
    fichaEntrega: "Se entrega",
    fichaEntregaValor: "Amueblado, con televisión",
    fichaDistribucion: "Distribución",
    fichaDistribucionValor: "Salón con balcón, cocina equipada, habitación con vestidor, baño y despacho",
    fichaTerraza: "Terraza",
    fichaTerrazaValor: "Privada, en la planta superior, con barbacoa",
    fichaVistas: "Vistas",
    fichaVistasValor: "Valle de La Orotava, el Teide y el mar",
    fichaEdificio: "Edificio",
    fichaEdificioValor: "Tranquilo, con zonas ajardinadas y piscina comunitaria",
    fichaIncluye: "Incluye",
    fichaIncluyeValor: "Garaje y trastero",
    fichaAlrededor: "Alrededores",
    fichaAlrededorValor: "Supermercados a 5 min a pie; bares y ocio a 8 min",
    kickerDistribucion: "Distribución",
    h2Distribucion: "Dos plantas, unidas por una escalera de caracol",
    textoDistribucion: "El croquis muestra la planta baja y la planta cubierta.",
    h3Baja: "Planta baja",
    baja1: "Salón con balcón",
    baja2: "Cocina equipada",
    baja3: "Habitación principal con vestidor",
    baja4: "Baño",
    baja5: "Arranque de la escalera de caracol",
    h3Cubierta: "Planta cubierta",
    alta1: "Terraza privada con barbacoa",
    alta2: "Vistas al Valle de La Orotava, al Teide y al mar",
    alta3: "Despacho",
    alta4: "Llegada de la escalera de caracol",
    kickerFotos: "Fotografías",
    h2Fotos: "Fotos del ático",
    textoFotos: "La vivienda se alquila amueblada tal como se ve aquí. La primera foto es la portada; las demás se abren a pantalla completa.",
    galeriaVacia: "Las fotografías se están renovando. Para publicarlas, añade los archivos en fotos/ y edita el array FOTOS de js/anuncio.js.",
    kickerPlano: "Plano",
    h2Plano: "Plano: planta baja y planta cubierta (terraza)",
    textoPlano: "Plano del ático: a la izquierda la planta cubierta y a la derecha la planta baja. Se amplía con los botones, la rueda del ratón o un gesto de pinza.",
    planoAyuda: "Plano del ático. Usa los botones o las teclas más y menos para ampliar.",
    planoEstado: "Plano: planta baja y planta cubierta (terraza)",
    planoZoom: "Croquis al {n} %",
    planoAlejar: "Alejar el plano",
    planoAcercar: "Acercar el plano",
    planoEncajar: "Encajar",
    planoEncajarAyuda: "Volver al tamaño inicial",
    planoAusente: "El croquis aparecerá aquí en cuanto esté el archivo fotos/plano.jpg.",
    planoAlt: "Plano: planta baja y planta cubierta (terraza)",
    kickerDonde: "Ubicación",
    h2Donde: "Edificio Vilella, en El Botánico",
    textoDonde: "Cuarto piso con ascensor. Edificio tranquilo, con zonas ajardinadas y piscina comunitaria, muy cerca del centro.",
    enlaceMapa: "Abrir la dirección en Google Maps",
    mapaTitulo: "Mapa de la calle Luis Rodríguez Figueroa en El Botánico, Puerto de la Cruz",
    mapaNota: "El marcador está en la calle Luis Rodríguez Figueroa, en El Botánico. El enlace de arriba abre el número 39 en Google Maps.",
    kickerContacto: "Contacto",
    h2Contacto: "Si te encaja, escribe",
    textoContacto: "El mensaje ya va escrito. Puedes escribir por WhatsApp o por correo.",
    notaDoc: "A las personas interesadas se les pedirá DNI o NIE y justificantes de ingresos.",
    avisoAntes: "Contacto pendiente de rellenar: ",
    avisoEntre: " y ",
    avisoDespues: ". Los botones aparecen solos cuando se sustituyan en js/anuncio.js.",
    botonWhatsapp: "Escribir por WhatsApp",
    botonCorreo: "Escribir por correo",
    mensajeWhatsapp: "Hola, me interesa el ático en alquiler de Puerto de la Cruz",
    asuntoEmail: "Ático en alquiler en Puerto de la Cruz",
    cuerpoEmail: "Hola, me interesa el ático en alquiler de Puerto de la Cruz, en el Edificio Vilella.",
    visor: "Visor de fotos",
    cerrar: "Cerrar",
    fotoAnterior: "Foto anterior",
    fotoSiguiente: "Foto siguiente",
    contador: "{n} de {total}",
    titulo: "Ático en alquiler en El Botánico, Puerto de la Cruz · {precio}/mes",
    metaDescripcion: "Ático amueblado en el Edificio Vilella, El Botánico (Puerto de la Cruz). Una habitación con vestidor, despacho, balcón y amplia terraza privada con barbacoa. {precio} al mes. Incluye todo excepto agua, luz e internet. Garaje y trastero.",
    ogTitulo: "Ático en alquiler en El Botánico · {precio}/mes",
    ogDescripcion: "Ático amueblado en Puerto de la Cruz, zona de El Botánico. Amplia terraza privada con barbacoa, vistas al valle, al Teide y al mar. Garaje y trastero. {precio} al mes. Incluye todo excepto agua, luz e internet.",
    ogImagenAlt: "Terraza soleada con dos tumbonas y vista a la montaña",
    ogLocale: "es_ES",
    jsonNombre: "Ático amueblado en el Edificio Vilella",
    jsonDescripcion: "Ático de una habitación más un pequeño despacho, con amplia terraza privada y barbacoa. Habitación principal con vestidor, balcón, cocina equipada y baño. Cuarto piso con ascensor. Amueblado, con televisión, garaje y trastero. Edificio tranquilo con zonas ajardinadas y piscina comunitaria. Incluye todo excepto agua, luz e internet.",
  },
  en: {
    saltar: "Skip to content",
    idiomaGrupo: "Language",
    menu: "Sections",
    navAtico: "The penthouse",
    navFotos: "Photos",
    navPlano: "Floor plan",
    navDonde: "Location",
    navContacto: "Contact",
    kickerLugar: "Puerto de la Cruz · Tenerife",
    tituloPortada: "Furnished penthouse in El Botánico",
    entradilla: "One-bedroom penthouse plus a small study, with a generous private terrace and barbecue.",
    ctaContactar: "Get in touch",
    ctaVer: "See the penthouse",
    precioUnidad: "/month",
    precioLinea: "{precio} / month",
    precioPie: "Rent {precio} / month.",
    precioNota: "All included except water, electricity and internet.",
    kickerAtico: "The penthouse",
    h2Atico: "A penthouse with a private terrace and views",
    textoAtico1: "One-bedroom penthouse plus a small study, with a generous private terrace and barbecue. It has an equipped kitchen, one bathroom, a living room with a balcony, and a main bedroom with a walk-in closet. A spiral staircase leads upstairs to the terrace — with a barbecue and views over the La Orotava Valley, Mount Teide and the sea — and to the study.",
    textoAtico2: "It is let furnished, as shown in the photographs, and includes a television. The flat is on the fourth floor, with a lift, and comes with a garage space and a storage room.",
    textoAtico3: "The building is very quiet, with landscaped areas and a communal swimming pool. Two supermarkets are a five-minute walk away, and bars and leisure are about eight minutes on foot. The motorway is easy to reach, and the centre of Puerto de la Cruz is close by.",
    fichaPrecio: "Price",
    fichaPlanta: "Floor",
    fichaPlantaValor: "Fourth, with a lift",
    fichaEntrega: "Handover",
    fichaEntregaValor: "Furnished, with a television",
    fichaDistribucion: "Layout",
    fichaDistribucionValor: "Living room with balcony, equipped kitchen, bedroom with walk-in closet, bathroom and study",
    fichaTerraza: "Terrace",
    fichaTerrazaValor: "Private, on the upper level, with a barbecue",
    fichaVistas: "Views",
    fichaVistasValor: "La Orotava Valley, Mount Teide and the sea",
    fichaEdificio: "Building",
    fichaEdificioValor: "Quiet, with gardens and a communal pool",
    fichaIncluye: "Included",
    fichaIncluyeValor: "Garage space and storage room",
    fichaAlrededor: "Around",
    fichaAlrededorValor: "Supermarkets a 5-minute walk; bars and leisure in 8 minutes",
    kickerDistribucion: "Layout",
    h2Distribucion: "Two levels, linked by a spiral staircase",
    textoDistribucion: "The drawing shows the lower floor and the roof terrace level.",
    h3Baja: "Lower floor",
    baja1: "Living room with balcony",
    baja2: "Equipped kitchen",
    baja3: "Main bedroom with walk-in closet",
    baja4: "Bathroom",
    baja5: "Foot of the spiral staircase",
    h3Cubierta: "Upper level",
    alta1: "Private terrace with barbecue",
    alta2: "Views of the La Orotava Valley, Mount Teide and the sea",
    alta3: "Study",
    alta4: "Top of the spiral staircase",
    kickerFotos: "Photographs",
    h2Fotos: "Photos of the penthouse",
    textoFotos: "The flat is let furnished, as shown here. The first photo is the cover; the others open full screen.",
    galeriaVacia: "The photographs are being updated. To publish them, add the files to fotos/ and edit the FOTOS array in js/anuncio.js.",
    kickerPlano: "Floor plan",
    h2Plano: "Floor plan: main floor and roof terrace",
    textoPlano: "Plan of the penthouse: the roof level is on the left and the main floor on the right. Zoom with the buttons, the mouse wheel or a pinch gesture.",
    planoAyuda: "Floor plan of the penthouse. Use the buttons or the plus and minus keys to zoom.",
    planoEstado: "Floor plan: main floor and roof terrace",
    planoZoom: "Plan at {n}%",
    planoAlejar: "Zoom out",
    planoAcercar: "Zoom in",
    planoEncajar: "Fit",
    planoEncajarAyuda: "Back to the original size",
    planoAusente: "The plan will appear here once the file fotos/plano.jpg is in place.",
    planoAlt: "Floor plan: main floor and roof terrace",
    kickerDonde: "Location",
    h2Donde: "Edificio Vilella, in El Botánico",
    textoDonde: "Fourth floor, with a lift. A quiet building, with landscaped areas and a communal pool, very close to the centre.",
    enlaceMapa: "Open the address in Google Maps",
    mapaTitulo: "Map of Calle Luis Rodríguez Figueroa in El Botánico, Puerto de la Cruz",
    mapaNota: "The marker is on Calle Luis Rodríguez Figueroa, in El Botánico. The link above opens number 39 in Google Maps.",
    kickerContacto: "Contact",
    h2Contacto: "If it suits you, write",
    textoContacto: "The message is already written. You can write on WhatsApp or by email.",
    notaDoc: "Anyone interested will be asked for a DNI or NIE and proof of income.",
    avisoAntes: "Contact details still to fill in: ",
    avisoEntre: " and ",
    avisoDespues: ". The buttons appear on their own once they are replaced in js/anuncio.js.",
    botonWhatsapp: "Message on WhatsApp",
    botonCorreo: "Send an email",
    mensajeWhatsapp: "Hello, I'm interested in the penthouse for rent in Puerto de la Cruz",
    asuntoEmail: "Penthouse for rent in Puerto de la Cruz",
    cuerpoEmail: "Hello, I'm interested in the penthouse for rent in Puerto de la Cruz, in Edificio Vilella.",
    visor: "Photo viewer",
    cerrar: "Close",
    fotoAnterior: "Previous photo",
    fotoSiguiente: "Next photo",
    contador: "{n} of {total}",
    titulo: "Penthouse for rent in El Botánico, Puerto de la Cruz · {precio}/month",
    metaDescripcion: "Furnished penthouse in Edificio Vilella, El Botánico (Puerto de la Cruz). One bedroom with a walk-in closet, a study, a balcony and a generous private terrace with barbecue. {precio} per month. All included except water, electricity and internet. Garage and storage.",
    ogTitulo: "Penthouse for rent in El Botánico · {precio}/month",
    ogDescripcion: "Furnished penthouse in Puerto de la Cruz, El Botánico. Generous private terrace with barbecue and views of the valley, Mount Teide and the sea. Garage and storage. {precio} per month. All included except water, electricity and internet.",
    ogImagenAlt: "Sunny terrace with two sun loungers and a mountain view",
    ogLocale: "en_GB",
    jsonNombre: "Furnished penthouse in Edificio Vilella",
    jsonDescripcion: "One-bedroom penthouse plus a small study, with a generous private terrace and barbecue. Main bedroom with a walk-in closet, balcony, equipped kitchen and bathroom. Fourth floor with a lift. Furnished, with a television, garage space and storage room. Quiet building with gardens and a communal pool. All included except water, electricity and internet.",
  },
};

/* ============================================================
   FOTOS
   Lista única. La primera es la portada.
   Para cambiarlas: copia los JPG en la carpeta fotos/ y edita este array.
   wide: true hace que una panorámica ocupe dos columnas en pantallas anchas.
   Ejemplo:
   { src: "fotos/IMG_0001.jpg", alt: "Terraza superior al sol", pie: "Terraza de la planta cubierta", wide: false }
   ============================================================ */
const FOTOS = [
  {
    src: "fotos/IMG_20180804_100319.jpg",
    alt: {
      es: "Terraza soleada con dos tumbonas y vista a la montaña y al valle",
      en: "Sunny terrace with two sun loungers and a view of the mountain and the valley",
    },
    pie: { es: "Terraza con sol", en: "Terrace in the sun" },
  },
  {
    src: "fotos/IMG_20181101_134557.jpg",
    alt: {
      es: "Terraza con pérgola, sofá de exterior y encimera con fregadero, a pleno sol",
      en: "Terrace with a pergola, outdoor sofa and a counter with a sink, in full sun",
    },
    pie: { es: "Terraza con pérgola y barbacoa", en: "Terrace with pergola and barbecue" },
  },
  {
    src: "fotos/PANO_20181111_144018.jpg",
    alt: {
      es: "Vista panorámica desde la terraza: palmeras, una piscina, el Teide y el mar",
      en: "Panoramic view from the terrace: palm trees, a pool, Mount Teide and the sea",
    },
    pie: { es: "Panorámica desde la terraza", en: "Panorama from the terrace" },
    wide: true,
  },
  {
    src: "fotos/IMG_20210911_113309.jpg",
    alt: {
      es: "Terraza con muro curvo, jardineras de piedra y el mar al fondo",
      en: "Terrace with a curved wall, stone planters and the sea beyond",
    },
    pie: { es: "Vista al mar desde la terraza", en: "Sea view from the terrace" },
  },
  {
    src: "fotos/IMG_20210911_113241.jpg",
    alt: {
      es: "Rincón de la terraza con el pueblo y la montaña al fondo",
      en: "A corner of the terrace, with the town and the mountain beyond",
    },
    pie: { es: "Terraza hacia el valle", en: "Terrace looking over the valley" },
  },
  {
    src: "fotos/IMG_20210911_113614.jpg",
    alt: {
      es: "Terraza bajo el toldo, con la barbacoa de obra y un sofá de exterior",
      en: "Terrace under the awning, with a built-in barbecue and an outdoor sofa",
    },
    pie: { es: "Toldo y barbacoa", en: "Awning and barbecue" },
  },
  {
    src: "fotos/IMG_20200107_112249.jpg",
    alt: {
      es: "Balcón junto al salón, con mesa, sillas de mimbre y vista a la montaña",
      en: "Balcony off the living room, with a table, wicker chairs and a mountain view",
    },
    pie: { es: "Balcón", en: "Balcony" },
  },
  {
    src: "fotos/IMG_20200107_113546.jpg",
    alt: {
      es: "Salón luminoso con mesa de cristal, sofá gris, mueble blanco y salida al balcón",
      en: "Bright living room with a glass table, grey sofa, white sideboard and doors to the balcony",
    },
    pie: { es: "Salón", en: "Living room" },
  },
  {
    src: "fotos/IMG_20200107_113557.jpg",
    alt: {
      es: "Salón con el comedor en primer plano, el sofá y las cortinas hacia el balcón",
      en: "Living room with the dining table in front, the sofa and curtains towards the balcony",
    },
    pie: { es: "Salón y comedor", en: "Living and dining room" },
  },
  {
    src: "fotos/IMG_20200107_113512.jpg",
    alt: {
      es: "Sofá gris del salón con cojines amarillos, estante con cuadros y lámparas de cobre",
      en: "Grey living-room sofa with yellow cushions, a picture shelf and copper lamps",
    },
    pie: { es: "Sofá del salón", en: "Living-room sofa" },
  },
  {
    src: "fotos/IMG_20181101_170053.jpg",
    alt: {
      es: "Escalera de caracol de madera y barandilla blanca que sube a la planta cubierta",
      en: "Wooden spiral staircase with a white rail, leading up to the roof terrace",
    },
    pie: { es: "Escalera de caracol", en: "Spiral staircase" },
  },
  {
    src: "fotos/IMG_20181101_170744.jpg",
    alt: {
      es: "Llegada de la escalera de caracol en la planta de arriba, con barandilla blanca",
      en: "Top of the spiral staircase on the upper level, with a white rail",
    },
    pie: { es: "Escalera en la planta cubierta", en: "Staircase on the upper level" },
  },
  {
    src: "fotos/IMG_20210110_124741.jpg",
    alt: {
      es: "Cocina equipada con muebles oscuros, vitrocerámica, horno y frigorífico",
      en: "Equipped kitchen with dark units, a ceramic hob, oven and fridge",
    },
    pie: { es: "Cocina", en: "Kitchen" },
  },
  {
    src: "fotos/IMG_20181101_102012.jpg",
    alt: {
      es: "Fregadero de la cocina frente a una ventana con vista al valle",
      en: "Kitchen sink in front of a window looking over the valley",
    },
    pie: { es: "Ventana de la cocina", en: "Kitchen window" },
  },
  {
    src: "fotos/IMG_20200107_123219.jpg",
    alt: {
      es: "Habitación principal con cama blanca, cabecero de madera y ventana con cortinas",
      en: "Main bedroom with a white bed, wooden headboard and a curtained window",
    },
    pie: { es: "Habitación principal", en: "Main bedroom" },
  },
  {
    src: "fotos/IMG_20200107_103746.jpg",
    alt: {
      es: "Habitación principal con lámpara de fibra, cabecero geométrico y puertas blancas",
      en: "Main bedroom with a fibre pendant light, geometric headboard and white doors",
    },
    pie: { es: "Habitación principal", en: "Main bedroom" },
  },
  {
    src: "fotos/IMG_20181101_132147.jpg",
    alt: {
      es: "Habitación principal con la cama, el vestidor abierto y la puerta del baño",
      en: "Main bedroom with the bed, the walk-in closet open and the bathroom door",
    },
    pie: { es: "Habitación, vestidor y baño", en: "Bedroom, closet and bathroom" },
  },
  {
    src: "fotos/IMG_20181101_083959.jpg",
    alt: {
      es: "Ventana de la habitación con el Teide al fondo",
      en: "Bedroom window with Mount Teide in the distance",
    },
    pie: { es: "Vista desde la habitación", en: "View from the bedroom" },
  },
  {
    src: "fotos/IMG_20181101_132226.jpg",
    alt: {
      es: "Vestidor de la habitación principal, con baldas, cajones y barra de colgar",
      en: "Walk-in closet in the main bedroom, with shelves, drawers and a hanging rail",
    },
    pie: { es: "Vestidor", en: "Walk-in closet" },
  },
  {
    src: "fotos/IMG_20181101_132613.jpg",
    alt: {
      es: "Baño con mueble verde, lavabo blanco y espejo grande",
      en: "Bathroom with a green vanity unit, white basin and a large mirror",
    },
    pie: { es: "Baño", en: "Bathroom" },
  },
  {
    src: "fotos/IMG_20181101_132324.jpg",
    alt: {
      es: "Baño con bañera, mampara de ducha y váter",
      en: "Bathroom with a bathtub, shower screen and toilet",
    },
    pie: { es: "Ducha y váter", en: "Shower and toilet" },
  },
  {
    src: "fotos/IMG_20181101_132438.jpg",
    alt: {
      es: "Lavabo del baño, puerta blanca y toallero junto a la ducha",
      en: "Bathroom basin, white door and towel rail beside the shower",
    },
    pie: { es: "Lavabo del baño", en: "Bathroom basin" },
  },
  {
    src: "fotos/IMG_20210110_110918.jpg",
    alt: {
      es: "Despacho con escritorio de madera y pared de ladrillo blanco",
      en: "Study with a wooden desk and a white brick wall",
    },
    pie: { es: "Despacho", en: "Study" },
  },
  {
    src: "fotos/IMG_20210110_110947.jpg",
    alt: {
      es: "Despacho con escritorio, puerta y ventana",
      en: "Study with a desk, a door and a window",
    },
    pie: { es: "Despacho", en: "Study" },
  },
  {
    src: "fotos/IMG_20181101_174327.jpg",
    alt: {
      es: "Cuarto con lavadora y termo de agua",
      en: "Utility space with a washing machine and a water heater",
    },
    pie: { es: "Lavadora y termo", en: "Washing machine and heater" },
  },
];

/* Croquis escaneado. Basta con dejar el archivo en fotos/plano.jpg. */
const PLANO = {
  src: "fotos/plano.jpg?v=2",
};

(() => {
  const CLAVE_IDIOMA = "vilella-lang";
  let idioma = "es";
  let escalaPlano = 1;
  let refrescarPlano = () => {};

  function t(clave) {
    const pack = TEXTOS[idioma] || TEXTOS.es;
    return pack[clave] ?? TEXTOS.es[clave] ?? clave;
  }

  function tx(valor) {
    if (valor && typeof valor === "object") return valor[idioma] || valor.es || "";
    return valor || "";
  }

  function rellenar(texto, datos) {
    return texto.replace(/\{(\w+)\}/g, (_, clave) => (datos[clave] ?? ""));
  }

  function cifraPrecio() {
    const separador = idioma === "en" ? "," : ".";
    const numero = String(CONFIG.precioMensual).replace(/\B(?=(\d{3})+(?!\d))/g, separador);
    return idioma === "en" ? `€${numero}` : numero;
  }

  function precioCompleto() {
    return idioma === "en" ? `${cifraPrecio()}` : `${cifraPrecio()} €`;
  }

  function leerIdiomaInicial() {
    const pedido = new URLSearchParams(location.search).get("lang");
    if (pedido === "en" || pedido === "es") return pedido;
    try {
      const guardado = localStorage.getItem(CLAVE_IDIOMA);
      if (guardado === "en" || guardado === "es") return guardado;
    } catch (error) {
      /* sin almacenamiento local */
    }
    return "es";
  }

  const portada = document.querySelector(".portada");
  const portadaImg = document.getElementById("portada-img");
  const portadaDibujo = document.getElementById("portada-dibujo");
  const galeria = document.getElementById("galeria");
  const galeriaVacia = document.getElementById("galeria-vacia");
  const visor = document.getElementById("visor");
  const visorImg = document.getElementById("visor-img");
  const visorPie = document.getElementById("visor-pie");
  const visorContador = document.getElementById("visor-contador");
  const visorAnterior = document.getElementById("visor-anterior");
  const visorSiguiente = document.getElementById("visor-siguiente");
  const visorCerrar = document.getElementById("visor-cerrar");

  let indiceVisor = 0;
  let fotosVisibles = [];

  function pintarPortada(foto) {
    if (!foto) return;
    portada.classList.add("con-foto");
    portadaDibujo.hidden = true;
    portadaImg.hidden = false;
    portadaImg.alt = tx(foto.alt);
    portadaImg.src = foto.src;
    portadaImg.addEventListener("error", () => {
      portada.classList.remove("con-foto");
      portadaImg.hidden = true;
      portadaDibujo.hidden = false;
    });
  }

  function abrirVisor(indice) {
    if (!fotosVisibles.length) return;
    indiceVisor = (indice + fotosVisibles.length) % fotosVisibles.length;
    const foto = fotosVisibles[indiceVisor];
    visorImg.src = foto.src;
    visorImg.alt = tx(foto.alt);
    visorPie.textContent = tx(foto.pie) || tx(foto.alt);
    visorContador.textContent = rellenar(t("contador"), {
      n: indiceVisor + 1,
      total: fotosVisibles.length,
    });
    const unica = fotosVisibles.length < 2;
    visorAnterior.hidden = unica;
    visorSiguiente.hidden = unica;
    if (!visor.open) visor.showModal();
  }

  function construirGaleria() {
    galeria.replaceChildren();
    fotosVisibles = [];
    if (!FOTOS.length) {
      galeriaVacia.hidden = false;
      return;
    }
    galeriaVacia.hidden = true;
    FOTOS.forEach((foto, indiceOriginal) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = foto.wide ? "foto foto-ancha" : "foto";
      const img = document.createElement("img");
      img.src = foto.src;
      img.alt = "";
      img.loading = indiceOriginal === 0 ? "eager" : "lazy";
      img.decoding = "async";
      if (indiceOriginal === 0) img.fetchPriority = "high";
      const pie = document.createElement("span");
      pie.setAttribute("aria-hidden", "true");
      pie.textContent = tx(foto.pie) || tx(foto.alt);
      boton.setAttribute("aria-label", tx(foto.alt));
      boton.append(img, pie);
      img.addEventListener("error", () => {
        boton.remove();
        fotosVisibles = fotosVisibles.filter((item) => item !== foto);
        if (!galeria.querySelector(".foto")) galeriaVacia.hidden = false;
      });
      boton.addEventListener("click", () => {
        const indice = fotosVisibles.indexOf(foto);
        if (indice >= 0) abrirVisor(indice);
      });
      galeria.append(boton);
      fotosVisibles.push(foto);
    });
    if (FOTOS[0]) pintarPortada(FOTOS[0]);
  }

  function telefonoListo(valor) {
    if (!valor || valor === "TELEFONO_WHATSAPP") return false;
    if (/[a-z]/i.test(valor)) return false;
    return valor.replace(/\D/g, "").length >= 9;
  }

  function emailListo(valor) {
    if (!valor || valor === "EMAIL_CONTACTO") return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  }

  function prepararContacto() {
    const acciones = document.getElementById("contacto-acciones");
    const aviso = document.getElementById("contacto-aviso");
    const fijo = document.getElementById("whatsapp-fijo");
    const hayTelefono = telefonoListo(CONFIG.telefonoWhatsapp);
    const hayEmail = emailListo(CONFIG.emailContacto);
    const pendientes = [];

    acciones.replaceChildren();

    if (hayTelefono) {
      const digitos = CONFIG.telefonoWhatsapp.replace(/\D/g, "");
      const href = `https://wa.me/${digitos}?text=${encodeURIComponent(t("mensajeWhatsapp"))}`;
      const enlace = document.createElement("a");
      enlace.className = "boton boton-whatsapp";
      enlace.href = href;
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
      enlace.textContent = `${t("botonWhatsapp")} · ${CONFIG.telefonoVisible}`;
      acciones.append(enlace);
      fijo.href = href;
      fijo.hidden = false;
      fijo.target = "_blank";
      fijo.rel = "noopener noreferrer";
    } else {
      pendientes.push("TELEFONO_WHATSAPP");
      fijo.hidden = true;
    }

    if (hayEmail) {
      const href = `mailto:${CONFIG.emailContacto}?subject=${encodeURIComponent(t("asuntoEmail"))}&body=${encodeURIComponent(t("cuerpoEmail"))}`;
      const enlace = document.createElement("a");
      enlace.className = "boton boton-principal";
      enlace.href = href;
      enlace.textContent = `${t("botonCorreo")} · ${CONFIG.emailContacto}`;
      acciones.append(enlace);
    } else {
      pendientes.push("EMAIL_CONTACTO");
    }

    if (pendientes.length) {
      aviso.hidden = false;
      aviso.replaceChildren();
      aviso.append(t("avisoAntes"));
      pendientes.forEach((marca, i) => {
        if (i) aviso.append(t("avisoEntre"));
        const codigo = document.createElement("code");
        codigo.textContent = marca;
        aviso.append(codigo);
      });
      aviso.append(t("avisoDespues"));
    } else {
      aviso.hidden = true;
      aviso.textContent = "";
    }
  }

  function prepararPlano() {
    const scan = document.getElementById("plano-scan");
    const ausente = document.getElementById("plano-ausente");
    const img = document.getElementById("plano-img");
    const escenario = document.getElementById("plano-escenario");
    const estado = document.getElementById("plano-estado");
    let escala = 1;
    let origenX = 0;
    let origenY = 0;
    const punteros = new Map();

    function aplicar() {
      escalaPlano = escala;
      img.style.transform = `translate(${origenX}px, ${origenY}px) scale(${escala})`;
      estado.textContent = escala === 1 ? t("planoEstado") : rellenar(t("planoZoom"), { n: Math.round(escala * 100) });
    }
    refrescarPlano = aplicar;

    function limitar(valor) {
      return Math.min(4, Math.max(1, valor));
    }

    function zoomHacia(factor, clienteX, clienteY) {
      const rect = escenario.getBoundingClientRect();
      const px = clienteX - rect.left - rect.width / 2;
      const py = clienteY - rect.top - rect.height / 2;
      const siguiente = limitar(escala * factor);
      const relacion = siguiente / escala;
      origenX = px - (px - origenX) * relacion;
      origenY = py - (py - origenY) * relacion;
      if (siguiente === 1) {
        origenX = 0;
        origenY = 0;
      }
      escala = siguiente;
      aplicar();
    }

    function encajar() {
      escala = 1;
      origenX = 0;
      origenY = 0;
      aplicar();
    }

    img.alt = t("planoAlt");
    img.addEventListener("load", () => {
      scan.hidden = false;
      ausente.hidden = true;
      encajar();
    });
    img.addEventListener("error", () => {
      scan.hidden = true;
      ausente.hidden = false;
    });
    img.src = PLANO.src;

    document.getElementById("plano-acercar").addEventListener("click", () => {
      zoomHacia(1.25, escenario.getBoundingClientRect().left + escenario.clientWidth / 2, escenario.getBoundingClientRect().top + escenario.clientHeight / 2);
    });
    document.getElementById("plano-alejar").addEventListener("click", () => {
      zoomHacia(0.8, escenario.getBoundingClientRect().left + escenario.clientWidth / 2, escenario.getBoundingClientRect().top + escenario.clientHeight / 2);
    });
    document.getElementById("plano-encajar").addEventListener("click", encajar);

    escenario.addEventListener(
      "wheel",
      (evento) => {
        evento.preventDefault();
        zoomHacia(evento.deltaY < 0 ? 1.12 : 0.9, evento.clientX, evento.clientY);
      },
      { passive: false }
    );

    escenario.addEventListener("keydown", (evento) => {
      if (evento.key === "+" || evento.key === "=") {
        evento.preventDefault();
        document.getElementById("plano-acercar").click();
      } else if (evento.key === "-" || evento.key === "_") {
        evento.preventDefault();
        document.getElementById("plano-alejar").click();
      } else if (evento.key === "0") {
        encajar();
      }
    });

    let distanciaPinza = 0;

    function distanciaActual() {
      const pts = [...punteros.values()];
      if (pts.length < 2) return 0;
      return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }

    escenario.addEventListener("pointerdown", (evento) => {
      punteros.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
      escenario.setPointerCapture(evento.pointerId);
      if (punteros.size === 2) distanciaPinza = distanciaActual();
    });
    escenario.addEventListener("pointermove", (evento) => {
      if (!punteros.has(evento.pointerId)) return;
      const anterior = punteros.get(evento.pointerId);
      punteros.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
      if (punteros.size === 2) {
        const ahora = distanciaActual();
        if (distanciaPinza > 0 && ahora > 0) {
          const pts = [...punteros.values()];
          zoomHacia(
            ahora / distanciaPinza,
            (pts[0].x + pts[1].x) / 2,
            (pts[0].y + pts[1].y) / 2
          );
          distanciaPinza = ahora;
        }
      } else if (punteros.size === 1 && escala > 1) {
        origenX += evento.clientX - anterior.x;
        origenY += evento.clientY - anterior.y;
        aplicar();
      }
    });
    function soltar(evento) {
      punteros.delete(evento.pointerId);
      distanciaPinza = distanciaActual();
    }
    escenario.addEventListener("pointerup", soltar);
    escenario.addEventListener("pointercancel", soltar);
  }

  function prepararVisor() {
    visorCerrar.addEventListener("click", () => visor.close());
    visorAnterior.addEventListener("click", () => abrirVisor(indiceVisor - 1));
    visorSiguiente.addEventListener("click", () => abrirVisor(indiceVisor + 1));
    visor.addEventListener("close", () => {
      visorImg.removeAttribute("src");
    });
    document.addEventListener("keydown", (evento) => {
      if (!visor.open) return;
      if (evento.key === "ArrowLeft") abrirVisor(indiceVisor - 1);
      if (evento.key === "ArrowRight") abrirVisor(indiceVisor + 1);
    });

    let inicioX = 0;
    let inicioY = 0;
    let rastreando = false;
    visor.addEventListener("pointerdown", (evento) => {
      if (evento.target.closest("button")) return;
      rastreando = true;
      inicioX = evento.clientX;
      inicioY = evento.clientY;
    });
    visor.addEventListener("pointerup", (evento) => {
      if (!rastreando) return;
      rastreando = false;
      const dx = evento.clientX - inicioX;
      const dy = evento.clientY - inicioY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      abrirVisor(indiceVisor + (dx < 0 ? 1 : -1));
    });
  }

  function aplicarIdioma() {
    document.documentElement.lang = idioma;
    document.querySelectorAll("[data-i18n]").forEach((nodo) => {
      nodo.textContent = t(nodo.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((nodo) => {
      nodo.setAttribute("aria-label", t(nodo.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((nodo) => {
      nodo.setAttribute("title", t(nodo.dataset.i18nTitle));
    });
    document.querySelectorAll("[data-elige-idioma]").forEach((boton) => {
      boton.setAttribute("aria-pressed", boton.dataset.eligeIdioma === idioma ? "true" : "false");
    });

    const cifra = cifraPrecio();
    const completo = precioCompleto();
    document.querySelectorAll("[data-precio-cifra]").forEach((nodo) => {
      nodo.textContent = cifra;
    });
    document.querySelectorAll("[data-precio-unidad]").forEach((nodo) => {
      nodo.textContent = t("precioUnidad");
    });
    document.querySelectorAll("[data-precio-linea]").forEach((nodo) => {
      nodo.textContent = rellenar(t("precioLinea"), { precio: completo });
    });
    document.querySelectorAll("[data-precio-pie]").forEach((nodo) => {
      nodo.textContent = rellenar(t("precioPie"), { precio: completo });
    });

    const metas = {
      description: rellenar(t("metaDescripcion"), { precio: completo }),
    };
    Object.entries(metas).forEach(([nombre, contenido]) => {
      const meta = document.querySelector(`meta[name="${nombre}"]`);
      if (meta) meta.setAttribute("content", contenido);
    });
    document.title = rellenar(t("titulo"), { precio: completo });
    const og = {
      "og:title": rellenar(t("ogTitulo"), { precio: completo }),
      "og:description": rellenar(t("ogDescripcion"), { precio: completo }),
      "og:locale": t("ogLocale"),
      "og:image:alt": t("ogImagenAlt"),
    };
    Object.entries(og).forEach(([propiedad, contenido]) => {
      const meta = document.querySelector(`meta[property="${propiedad}"]`);
      if (meta) meta.setAttribute("content", contenido);
    });

    const datos = document.querySelector('script[type="application/ld+json"]');
    if (datos) {
      try {
        const json = JSON.parse(datos.textContent);
        json.name = t("jsonNombre");
        json.description = t("jsonDescripcion");
        datos.textContent = JSON.stringify(json, null, 2);
      } catch (error) {
        /* el bloque de datos se queda como está */
      }
    }

    galeria.querySelectorAll(".foto").forEach((boton, indice) => {
      const foto = fotosVisibles[indice];
      if (!foto) return;
      const alt = tx(foto.alt);
      const pie = tx(foto.pie) || alt;
      boton.setAttribute("aria-label", alt);
      const texto = boton.querySelector("span");
      if (texto) texto.textContent = pie;
    });
    if (FOTOS[0] && !portadaImg.hidden) portadaImg.alt = tx(FOTOS[0].alt);
    const planoImg = document.getElementById("plano-img");
    if (planoImg) planoImg.alt = t("planoAlt");
    if (visor.open) abrirVisor(indiceVisor);
    refrescarPlano();
    prepararContacto();
  }

  function fijarIdioma(nuevo) {
    idioma = nuevo === "en" ? "en" : "es";
    try {
      localStorage.setItem(CLAVE_IDIOMA, idioma);
    } catch (error) {
      /* el idioma sigue valiendo para esta visita */
    }
    const url = new URL(location.href);
    if (idioma === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
    aplicarIdioma();
  }

  document.querySelectorAll("[data-elige-idioma]").forEach((boton) => {
    boton.addEventListener("click", () => fijarIdioma(boton.dataset.eligeIdioma));
  });

  construirGaleria();
  prepararPlano();
  prepararVisor();
  idioma = leerIdiomaInicial();
  aplicarIdioma();
})();
