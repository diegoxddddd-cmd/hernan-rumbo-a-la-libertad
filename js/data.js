/* =========================================================
   DATOS DEL SITIO — edita aquí y se actualiza toda la web.
   Lo marcado con «POR CONFIRMAR» es provisional.
   ========================================================= */

window.SITE = {
  marca: "Rumbo a la Libertad",
  lider: "Hernán Quispe Supo",
  rango: "Diamante Corona Superior Ejecutivo", // POR CONFIRMAR: nombre exacto del rango en DXN
  aniosDXN: 10,

  // POR CONFIRMAR: código de distribuidor DXN de Hernán (9 dígitos).
  // Es obligatorio mostrarlo (reglamento DXN §26.3) y arma los enlaces de eWorld.
  codigoDXN: "",

  correo: "hernanqs98@gmail.com",
  telefono: "964 978 700",
  whatsapp: "51964978700", // POR CONFIRMAR que el 964 978 700 tenga WhatsApp

  tienda: {
    nombre: "Centro de Servicio DXN Sicuani",
    direccion: "Jr. Comercio 212",
    ciudad: "Sicuani, Canchis — Cusco",
    horario: "Lunes a sábado · horario por confirmar", // POR CONFIRMAR
    mapa: "https://www.google.com/maps?q=Jir%C3%B3n+Comercio+212,+Sicuani,+Cusco,+Per%C3%BA&output=embed",
    mapaLink: "https://www.google.com/maps/search/?api=1&query=Jir%C3%B3n+Comercio+212+Sicuani+Cusco+Per%C3%BA"
  },

  // Zonas donde se acepta pago contra entrega — POR CONFIRMAR con Hernán
  contraEntrega: ["Sicuani", "Cusco (ciudad)"],

  redes: {
    facebook: "https://www.facebook.com/hernan.rumbo.a.la.libertad"
  },

  eworld: {
    login: "https://eworld.dxn2u.com/auth/login/",
    registro: function (codigo) {
      return codigo
        ? "https://eworld.dxn2u.com/r/?c=" + encodeURIComponent(codigo) + "&l=es-419"
        : "https://eworld.dxn2u.com/auth/register/";
    }
  }
};

const U = (id, w) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=80";
/* Fotos de producto: img/productos/<id>.jpg (fotos oficiales de dxn2u.com). */
const IMG = (id) => "img/productos/" + id + ".jpg";

window.CATEGORIAS = [
  { id: "cafes", nombre: "Cafés", sub: "Con Ganoderma", desc: "Lingzhi, Zhi Mocha, Vita Café, Civattino y más.", img: IMG("lingzhi-coffee-3-en-1") },
  { id: "ootea", nombre: "Línea Ootea", sub: "Café con té oolong", desc: "Mezclas de café y té oolong en sobres individuales.", img: IMG("ootea-zhi-mocha-mix") },
  { id: "tes", nombre: "Tés e infusiones", sub: "Oolong, Oocha y más", desc: "Tés, lattes y bebidas de hierbas para cada momento.", img: IMG("oozhi-tea") },
  { id: "bebidas", nombre: "Bebidas y cacao", sub: "Para toda la familia", desc: "Cocozhi, Morinzhi, enzimas y bebidas listas.", img: IMG("cocozhi") },
  { id: "nutricion", nombre: "Nutrición y despensa", sub: "Cereales, miel y más", desc: "Cereales, frutos secos, mieles, condimentos y fideos.", img: IMG("spirulina-cereal") },
  { id: "suplementos", nombre: "Spirulina y aceites", sub: "Para tu rutina diaria", desc: "Spirulina en tabletas y aceite de coco VCO-L.", img: IMG("spirulina") },
  { id: "piel", nombre: "Cuidado de la piel", sub: "Línea Aloe.V", desc: "Limpieza, tónico, hidratación y mascarilla con aloe vera.", img: IMG("aloev-nutricare-cream") },
  { id: "cuidado-personal", nombre: "Cuidado personal", sub: "Línea Ganozhi", desc: "Pasta dental, champú, jabón y body foam con Ganoderma.", img: IMG("shampoo-ganozhi") },
  { id: "hogar", nombre: "Hogar y accesorios", sub: "Para tu casa", desc: "Olla a presión, sistema de agua, tazas y más.", img: IMG("olla-presion") }
];

/* PRODUCTOS — precios públicos de la lista oficial DXN Perú que envió Hernán.
   Descripciones redactadas a partir de la ficha oficial de cada producto en dxn2u.com,
   sin afirmaciones de salud (reglamento DXN §26.4).
   foto: false → el producto no tiene foto oficial y se muestra una tarjeta con su nombre. */
const P = (id, cat, nombre, precio, sub, presentacion, desc, extra) =>
  Object.assign({ id, cat, nombre, precio, sub, presentacion, desc, img: IMG(id) }, extra || {});

window.PRODUCTOS = [
  /* ---------- CAFÉS ---------- */
  P("lingzhi-coffee-3-en-1", "cafes", "Lingzhi Coffee 3 en 1", 123, "Café con Ganoderma", "Bolsa de 20 sobres × 21 g",
    "Todo lo que necesitas para una taza completa: café de granos seleccionados, crema y azúcar con extracto de Ganoderma. Sin colorantes, saborizantes ni preservantes artificiales.", { tag: "Más pedido", destacado: true }),
  P("lingzhi-coffee-2-en-1", "cafes", "Lingzhi Coffee 2 en 1", 123, "Café negro con azúcar", "Caja de 20 sobres × 11 g",
    "El clásico de siempre: café con azúcar y extracto de Ganoderma. Se disuelve fácil y deja una bebida aromática."),
  P("zhi-mocha", "cafes", "Zhi Mocha", 149, "Café y cacao", "Bolsa de 20 sobres × 21 g",
    "Café instantáneo de granos seleccionados, cacao en polvo y extracto de Ganoderma. Cremoso y dulce, delicioso caliente o con hielo."),
  P("white-coffee-zhino", "cafes", "White Coffee Zhino", 156, "Capuchino instantáneo", "Bolsa de 12 sobres × 28 g",
    "Un capuchino instantáneo denso y cremoso, a la vez ligero y espumoso, con un aroma que invita a la siguiente taza."),
  P("vita-cafe", "cafes", "Vita Café", 156, "Café 6 en 1", "Bolsa de 20 sobres",
    "Café 6 en 1 con ginseng, tongkat ali y extracto de Ganoderma. Sabor tradicional y aroma intenso; se disfruta caliente, frío o frappé."),
  P("zhi-cafe-classic", "cafes", "Zhi Café Classic", 128, "Café suave", "Caja de 20 sobres × 20 g",
    "La elección perfecta si te gusta un café de sabor suave y equilibrado, con extracto de Ganoderma."),
  P("civattino-coffee", "cafes", "Civattino Coffee", 554, "Café premium", "Frasco de 200 g",
    "El café más exclusivo de DXN, de sabor profundo y aroma intenso, para los verdaderos amantes del café."),
  P("black-coffee", "cafes", "DXN Black Coffee", 114, "Café negro sin azúcar", "Bolsa de 20 sobres × 4,5 g",
    "Café negro puro con extracto de Ganoderma, sin azúcar ni crema: el sabor auténtico del café."),
  P("spirulina-coffee", "cafes", "Spirulina Coffee", 135, "Café con spirulina", "Caja de 20 sobres × 21 g",
    "La unión del café instantáneo con la spirulina cultivada por DXN. Una forma distinta de empezar tu día."),
  P("zhi-roasted-coffee", "cafes", "Zhi Roasted Coffee", 117, "Café tostado", "Caja de 30 sobres × 4 g",
    "Mezcla de café tostado, café instantáneo y extracto de Ganoderma para una taza intensa y de aroma único."),
  P("lions-mane-coffee", "cafes", "Lion's Mane Coffee", 123, "Café con melena de león", "Caja de 20 sobres × 21 g",
    "Café premezclado con hongo melena de león (Lion's Mane), crema y azúcar. Fácil de preparar, caliente o frío."),
  P("lions-mane-coffee-cup", "cafes", "Lion's Mane Coffee (vaso)", 12, "Listo para llevar", "Vaso individual",
    "La versión individual del Lion's Mane Coffee, práctica para llevar y preparar donde estés.", { img: IMG("lions-mane-coffee") }),

  /* ---------- LÍNEA OOTEA ---------- */
  P("ootea-lingzhi-3-en-1-lite", "ootea", "Ootea Lingzhi Coffee Mix 3 en 1 Lite", 123, "Café y té oolong · menos azúcar", "Bolsa de 20 sobres × 21 g",
    "Café y té oolong con Ganoderma en versión ligera, en sobres individuales listos para preparar."),
  P("ootea-eu-cafe-mix", "ootea", "Ootea EU Café Mix", 134, "Café y té oolong", "Bolsa de 20 sobres × 21 g",
    "Café de granos seleccionados con té oolong premium. Para sentirte fresco y activo durante el día."),
  P("ootea-zhi-mocha-mix", "ootea", "Ootea Zhi Mocha Mix", 149, "Café, té y cacao", "Bolsa de 20 sobres × 21 g",
    "Café, té oolong y cacao con Ganoderma: tres sabores en cada sorbo, en prácticos sobres individuales."),
  P("ootea-vita-cafe-mix", "ootea", "Ootea Vita Café Mix", 156, "Café y té con ginseng", "Bolsa de 20 sobres × 21 g",
    "Café con té oolong, Ganoderma, tongkat ali y ginseng, en sobres individuales para llevar a todas partes."),
  P("ootea-cordyceps-coffee-mix", "ootea", "Ootea Cordyceps Coffee Mix 3 en 1", 123, "Café y té con cordyceps", "Bolsa de 20 sobres × 21 g",
    "Café de calidad con té oolong premium y cordyceps, listo para empezar el día con energía."),
  P("black-coffee-mix", "ootea", "Black Coffee Mix", 123, "Café negro y té oolong", "Bolsa de 20 sobres",
    "Ootea Lingzhi Black Coffee Mix: café con té oolong y Ganoderma, sin azúcar añadida. Para los puristas del café."),
  P("coffee-mix-3-en-1", "ootea", "Coffee Mix 3 en 1", 123, "Café y té oolong", "Bolsa de 20 sobres × 21 g",
    "Ootea Lingzhi Coffee Mix 3 en 1: café, té oolong, crema y azúcar con Ganoderma en sobres individuales."),
  P("coffee-mix-2-en-1", "ootea", "Coffee Mix 2 en 1", 155, "Café y té con azúcar", "Caja de 20 sobres × 11 g",
    "Ootea Lingzhi Coffee Mix 2 en 1: café y té oolong con azúcar y Ganoderma, en sobres individuales."),

  /* ---------- TÉS E INFUSIONES ---------- */
  P("tea-latte", "tes", "Tea Latte", 156, "Té con leche", "Caja de sobres individuales",
    "Té premium con crema no láctea y extracto de Ganoderma. Sabor intenso de té, menos amargo y muy cremoso."),
  P("spica-tea", "tes", "Spica Tea", 123, "Infusión de hierbas", "Caja de 20 sobres × 5 g",
    "Té aromático de sabor suave con Ganoderma, regaliz y otros ingredientes naturales. Para todas las edades."),
  P("zhitea", "tes", "Zhitea", 138, "Té con Ganoderma", "Frasco de 100 g",
    "Bebida de té instantáneo con Ganoderma, fácil de preparar y de sabor agradable."),
  P("oocha", "tes", "DXN Oocha", 156, "Té oolong con leche", "Caja de 12 sobres × 30 g",
    "Té oolong cremoso y poco amargo, con la fragancia inconfundible del oolong para empezar bien el día."),
  P("lions-mane-oocha", "tes", "Lion's Mane Oocha", 149, "Té oolong con melena de león", "Caja de 12 sobres × 30 g",
    "Té oolong premezclado con hongo melena de león, crema y azúcar. Caliente o frío."),
  P("oolong-tea-powder", "tes", "Oolong Tea Powder", 87, "Té oolong en polvo", "Frasco de 30 g",
    "Té oolong en polvo para beber o usar en recetas: batidos, yogur, postres y salteados."),
  P("oozhi-tea-chico", "tes", "Oozhi Tea (presentación chica)", 59, "Té oolong con Ganoderma", "Presentación por confirmar",
    "Té oolong de alta calidad mezclado con Ganoderma, sin preservantes ni aditivos. Sabor fresco, suave y dulce.", { img: IMG("oozhi-tea") }),
  P("oozhi-tea-mediano", "tes", "Oozhi Tea (presentación mediana)", 73, "Té oolong con Ganoderma", "Presentación por confirmar",
    "Té oolong de alta calidad mezclado con Ganoderma, sin preservantes ni aditivos. Sabor fresco, suave y dulce.", { img: IMG("oozhi-tea") }),
  P("oozhi-tea-grande", "tes", "Oozhi Tea (presentación grande)", 137, "Té oolong con Ganoderma", "Presentación por confirmar",
    "Té oolong de alta calidad mezclado con Ganoderma, sin preservantes ni aditivos. Sabor fresco, suave y dulce.", { img: IMG("oozhi-tea") }),
  P("lions-mane-lemon-matcha", "tes", "Lion's Mane Lemon Matcha", 105, "Té con limón", "Caja de 20 sobres × 22 g",
    "Mezcla de té negro y oolong con limón y hongo melena de león. Dulce y ácida, perfecta a cualquier hora."),
  P("zhi-mint", "tes", "Zhi Mint", 264, "Pastillas de menta", "Empaque individual",
    "Pastillas de menta suave con Ganoderma para un aliento fresco en cualquier momento. Fáciles de llevar."),

  /* ---------- BEBIDAS Y CACAO ---------- */
  P("cocozhi", "bebidas", "Cocozhi", 156, "Bebida de cacao", "Bolsa de 20 sobres × 32 g",
    "Cacao fino con extracto de Ganoderma en polvo, listo para preparar. Un chocolate caliente para toda la familia.", { tag: "Familiar", destacado: true }),
  P("lemonzhi", "bebidas", "Lemonzhi", 104, "Bebida de limón", "Bolsa de 20 sobres × 22 g",
    "Refrescante bebida de limón en polvo, ideal para quitar la sed del primer al último sorbo."),
  P("morinzhi", "bebidas", "Morinzhi", 131, "Jugo de noni y roselle", "Botella de 285 ml",
    "Jugo de fruta elaborado con noni (Morinda citrifolia) y enriquecido con roselle, que suaviza su sabor."),
  P("morinzyme", "bebidas", "Morinzyme", 131, "Bebida fermentada de noni", "Botella de 285 ml",
    "Bebida fermentada a base de noni, para tomar a diario."),
  P("apple-enzyme-drink", "bebidas", "Apple Enzyme Drink", 254, "Bebida de manzana fermentada", "Caja de 15 sobres × 50 ml",
    "Bebida de enzimas de manzana en sobres individuales de 50 ml, lista para tomar."),
  P("lions-mane-black-coffee-drink", "bebidas", "Lion's Mane Black Coffee Drink", 23, "Café listo para tomar", "Botella individual",
    "Café negro con melena de león, listo para tomar.", { foto: false }),
  P("lions-mane-coconut-latte", "bebidas", "Lion's Mane Coconut Latte Drink", 29, "Latte de coco listo para tomar", "Botella individual",
    "Latte de coco con melena de león, listo para tomar.", { foto: false }),
  P("chinese-cherry-sparkling", "bebidas", "Chinese Cherry Sparkling Drink", 23, "Bebida gasificada de cereza", "Botella individual",
    "Bebida gasificada sabor cereza china.", { foto: false }),
  P("apple-sparkling", "bebidas", "Apple Sparkling Drink", 21, "Bebida gasificada de manzana", "Botella individual",
    "Bebida gasificada sabor manzana.", { foto: false }),

  /* ---------- NUTRICIÓN Y DESPENSA ---------- */
  P("spirulina-cereal", "nutricion", "Spirulina Cereal", 272, "Cereal con spirulina", "Bolsa de 30 sobres × 30 g",
    "Cereal elaborado con granos de alta calidad y spirulina en polvo, práctico para el desayuno."),
  P("cordyceps-cereal", "nutricion", "Cordyceps Cereal", 314, "Cereal sabor chocolate", "Caja de 20 sobres × 30 g",
    "Cereal de avena y trigo con extracto de cordyceps y rico sabor a chocolate. Buena fuente de fibra."),
  P("nutrizhi", "nutricion", "Nutrizhi", 203, "Bebida de soya y malta", "Caja de 20 sobres × 30 g",
    "Bebida de soya y malta con extracto de micelio de Ganoderma. Cremosa, con sabor natural a soya y aroma a malta."),
  P("mycoveggie", "nutricion", "Mycoveggie", 716, "Batido de fibra", "Envase",
    "Batido alto en fibra con vegetales, hongos, spirulina, té verde, frutas, hierbas y especias."),
  P("spirulina-buckwheat-noodle", "nutricion", "Spirulina Buckwheat Noodle", 42, "Fideos de trigo sarraceno", "Caja de 4 paquetes × 104 g",
    "Fideos de trigo sarraceno con spirulina, sabor curry. Listos en minutos."),
  P("goji-berries", "nutricion", "Goji Berries", 221, "Bayas de goji deshidratadas", "Empaque",
    "Bayas de goji de la provincia de Ningxia (China), secadas sin preservantes ni colorantes. Para infusiones, comidas o como snack."),
  P("jujube-fruits", "nutricion", "Jujube Fruits", 87, "Dátiles chinos deshidratados", "Empaque",
    "Dátiles rojos (jujube) sin semilla, procesados con estricto control de calidad. Para infusiones, sopas o como snack."),
  P("honey-with-lemon", "nutricion", "DXN Honey with Lemon", 128, "Miel con limón", "Frasco",
    "Miel con limón, para endulzar tus bebidas o preparar una bebida caliente.", { foto: false }),
  P("zhi-honey", "nutricion", "DXN Zhi Honey", 251, "Miel", "Frasco de 460 g",
    "Miel versátil para endulzar, untar en el pan o usar en repostería y cocina."),
  P("apple-fermented-jam", "nutricion", "Apple Fermented Jam", 96, "Mermelada de manzana", "Caja de 20 sobres × 15 g",
    "Mermelada de manzanas frescas fermentadas de forma natural, en sobres individuales. Para untar o diluir en agua."),
  P("multipurpose-seasoning", "nutricion", "Multipurpose Seasoning", 128, "Sazonador", "Frasco de 120 g",
    "Sazonador multiuso para la preparación diaria de tus comidas."),
  P("hong-t", "nutricion", "DXN Hong-T", 123, "Hierbas para sopa", "Caja de 5 paquetes × 18 g",
    "Mezcla de hierbas Hong Tian Wu para preparar sopas caseras."),
  P("sugar", "nutricion", "DXN Sugar", 18, "Azúcar en sobres", "Sobres individuales",
    "Azúcar de caña granulada en porciones individuales, ideal para acompañar café o té."),
  P("non-dairy-creamer", "nutricion", "Non Dairy Creamer", 30, "Crema no láctea", "Caja de 30 sobres × 5 g",
    "Crema en polvo en porciones individuales para un café o té más cremoso."),

  /* ---------- SPIRULINA Y ACEITES ---------- */
  P("spirulina-120", "suplementos", "Spirulina 120 tabletas", 198, "Spirulina en tabletas", "Frasco de 120 tabletas × 250 mg",
    "Tabletas de spirulina (Spirulina platensis) cultivada en las granjas propias de DXN.", { img: IMG("spirulina"), tag: "Clásico", destacado: true }),
  P("spirulina-500", "suplementos", "Spirulina 500 tabletas", 717, "Spirulina en tabletas", "Frasco de 500 tabletas × 250 mg",
    "La presentación grande de spirulina DXN, para toda la familia.", { img: IMG("spirulina") }),
  P("vco-l", "suplementos", "VCO-L", 276, "Aceite de coco virgen", "Botella de 285 ml",
    "Aceite de coco virgen de alta calidad con Ganoderma. También sirve para cocinar y hornear."),
  P("vco-l-30", "suplementos", "VCO-L 30 ml", 45, "Aceite de coco virgen", "Botella de 30 ml",
    "La presentación pequeña del VCO-L, práctica para llevar.", { img: IMG("vco-l") }),

  /* ---------- CUIDADO DE LA PIEL (ALOE.V) ---------- */
  P("aloev-cleansing-gel", "piel", "Aloe.V Cleansing Gel", 96, "Gel limpiador", "Tubo de 100 ml",
    "Gel limpiador sin jabón con extracto de aloe vera. Limpia suavemente y deja la piel fresca."),
  P("aloev-hydrating-toner", "piel", "Aloe.V Hydrating Toner", 96, "Tónico hidratante", "Botella de 100 ml",
    "Tónico con aloe vera, hamamelis y aminoácidos. Completa la limpieza y deja la piel suave."),
  P("aloev-aqua-gel", "piel", "Aloe.V Aqua Gel", 131, "Gel hidratante", "Envase",
    "Hidratante ligero en gel con aloe vera que se absorbe rápido."),
  P("aloev-nutricare-cream", "piel", "Aloe.V Nutricare Cream", 131, "Crema nutritiva", "Envase",
    "Crema con aloe vera y extractos botánicos para mantener la piel hidratada.", { tag: "Piel", destacado: true }),
  P("aloev-hand-body-lotion", "piel", "Aloe.V Hand & Body Lotion", 96, "Loción para manos y cuerpo", "Envase",
    "Loción de manos y cuerpo con aloe vera para una piel suave todo el día."),
  P("aloev-facial-scrub", "piel", "Aloe.V Facial Scrub", 114, "Exfoliante facial", "Envase",
    "Exfoliante facial con aloe vera que retira impurezas y deja la piel renovada."),
  P("aloev-hydrating-mask", "piel", "Aloe.V Hydrating Mask", 131, "Mascarilla hidratante", "Envase",
    "Mascarilla hidratante con aloe vera para completar tu rutina."),

  /* ---------- CUIDADO PERSONAL (GANOZHI) ---------- */
  P("pasta-dental-ganozhi", "cuidado-personal", "Pasta dental Ganozhi", 68, "Pasta dental", "Tubo de 150 g",
    "Pasta dental con extracto de Ganoderma y mentol, sin sacarina ni colorantes. Aliento fresco."),
  P("shampoo-ganozhi", "cuidado-personal", "Shampoo Ganozhi", 110, "Champú", "Botella de 250 ml",
    "Champú con extracto de Ganoderma y pH balanceado, apto para todo tipo de cabello."),
  P("body-foam-ganozhi", "cuidado-personal", "Body Foam Ganozhi", 110, "Gel de baño", "Botella de 250 ml",
    "Gel de baño suave con extracto de Ganoderma que limpia sin quitar los aceites naturales de la piel."),
  P("aceite-masaje-gano", "cuidado-personal", "Aceite de masaje Gano", 87, "Aceite de masaje", "Botella de 75 ml",
    "Aceite de masaje con Ganoderma para relajar el cuerpo."),
  P("jabon-ganozhi", "cuidado-personal", "Jabón Ganozhi", 33, "Jabón de tocador", "Barra de 80 g",
    "Jabón con extracto de Ganoderma y aceite de palma que limpia e hidrata. Para todo tipo de piel."),

  /* ---------- HOGAR Y ACCESORIOS ---------- */
  P("otg-mug", "hogar", "OTG Mug", 320, "Termo", "450 ml",
    "Termo DXN para llevar tus bebidas a donde vayas. Capacidad de 450 ml."),
  P("olla-presion", "hogar", "Olla a presión 4/6 L", 1359, "Juego de ollas", "1 × 4 L y 1 × 6 L",
    "Juego de ollas a presión DXN para cocina eléctrica, a gas, vitrocerámica, inducción y halógena. Fácil de usar y limpiar."),
  P("tea-infuser", "hogar", "Tea Infuser", 138, "Taza infusora", "200 ml",
    "Taza de vidrio borosilicato con infusor de acero inoxidable, para preparar té en casa o en la oficina."),
  P("kimono-dxn", "hogar", "Kimono DXN", 252, "Kimono bordado", "Talla por confirmar",
    "Kimono azul oscuro con logo DXN bordado: chaqueta, pantalón y cinturón."),
  P("energy-plus-water-system", "hogar", "Energy Plus Water System", 7844, "Sistema de agua", "Equipo",
    "Sistema de filtración de agua con doble filtrado y tecnología de ultrafiltración, que suaviza el agua y reduce olores y sabores.")
];

/* FOTOS DE HERNÁN
   Guarda sus fotos en img/hernan/ con estos nombres y aparecerán solas.
   Mientras no existan, se muestra la imagen provisional (fallback). */
window.FOTOS = {
  retrato:      { src: "img/hernan/retrato.jpg",      fallback: U("1726989354148-ac192278869c", 1400), alt: "Hernán Quispe Supo" },
  hero:         { src: "img/hernan/hero.jpg",         fallback: U("1772744874693-c86b6dd87af7", 2000), alt: "Hernán Quispe Supo, líder de Rumbo a la Libertad" },
  kualaLumpur:  { src: "img/hernan/kuala-lumpur.jpg", fallback: U("1597148543182-830ef7bbb904", 1200), alt: "Hernán en las Torres Petronas, Kuala Lumpur" },
  aruba:        { src: "img/hernan/aruba.jpg",        fallback: U("1770837743733-c847e6385cb7", 1200), alt: "Viaje de incentivo DXN a Aruba" },
  campamento:   { src: "img/hernan/campamento.jpg",   fallback: U("1770563182950-7ce423af5116", 1600), alt: "Campamento de líderes en Sicuani" },
  equipo:       { src: "img/hernan/equipo.jpg",       fallback: U("1517486808906-6ca8b3f04846", 1200), alt: "El equipo de Rumbo a la Libertad" },
  reconocimiento:{ src: "img/hernan/reconocimiento.jpg", fallback: U("1588979355313-6711a095465f", 1200), alt: "Entrega de reconocimientos" },
  tienda:       { src: "img/hernan/centro-servicio.jpg", fallback: U("1511920170033-f8396924c348", 1200), alt: "Centro de Servicio DXN Sicuani" },
  ganoderma:    { src: "img/hernan/ganoderma.jpg",    fallback: U("1726989354148-ac192278869c", 1400), alt: "Ganoderma creciendo en un tronco" }
};

/* EQUIPO — POR CONFIRMAR: nombres, cargos y fotos reales */
window.EQUIPO = [
  { nombre: "Nombre por confirmar", cargo: "Atención en tienda", foto: "img/equipo/1.jpg" },
  { nombre: "Nombre por confirmar", cargo: "Pedidos y envíos", foto: "img/equipo/2.jpg" },
  { nombre: "Nombre por confirmar", cargo: "Líder de equipo", foto: "img/equipo/3.jpg" },
  { nombre: "Nombre por confirmar", cargo: "Capacitación", foto: "img/equipo/4.jpg" }
];
