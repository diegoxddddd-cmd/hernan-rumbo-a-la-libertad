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

/* Imágenes provisionales (Unsplash). Reemplázalas por fotos propias
   en img/productos/ y cambia la ruta en cada producto. */
const U = (id, w) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=80";

window.CATEGORIAS = [
  { id: "cafes", nombre: "Cafés", sub: "Con Ganoderma", desc: "Tu café de siempre, con extracto de Ganoderma.", img: U("1541167760496-1628856ab772") },
  { id: "bebidas", nombre: "Bebidas", sub: "Para toda la familia", desc: "Cacao, noni y tés para cualquier momento.", img: U("1542990253-0d0f5be5f0ed") },
  { id: "suplementos", nombre: "Suplementos", sub: "Ganoderma y spirulina", desc: "Cápsulas y tabletas para tu rutina diaria.", img: U("1630623081968-3d73bc9b39ff") },
  { id: "cuidado-personal", nombre: "Cuidado personal", sub: "Día a día", desc: "Pasta dental, jabón y champú con Ganoderma.", img: U("1584305574647-0cc949a2bb9f") },
  { id: "piel", nombre: "Cuidado de la piel", sub: "Rutina facial y corporal", desc: "Limpieza e hidratación para cada día.", img: U("1581182800629-7d90925ad072") }
];

/* PRODUCTOS
   - precio: POR CONFIRMAR. Debe ser el precio oficial de DXN Perú
     (el reglamento DXN §13 no permite cambiarlo ni hacer descuentos propios).
   - Las descripciones evitan afirmaciones de salud (reglamento DXN §26.4). */
window.PRODUCTOS = [
  {
    id: "lingzhi-coffee-3-en-1", cat: "cafes", nombre: "Lingzhi Coffee 3 en 1", sub: "Café con Ganoderma",
    precio: 75, presentacion: "Caja de 20 sobres × 21 g", tag: "Más pedido", destacado: true,
    img: U("1541167760496-1628856ab772"),
    desc: "Café instantáneo con crema, azúcar y extracto de Ganoderma. Suave, cremoso y listo en segundos.",
    uso: "Disuelve un sobre en 150 ml de agua caliente. Remueve y disfruta.",
    ingredientes: "Café instantáneo, crema no láctea, azúcar y extracto de Ganoderma."
  },
  {
    id: "lingzhi-black-coffee-2-en-1", cat: "cafes", nombre: "Lingzhi Black Coffee 2 en 1", sub: "Café negro",
    precio: 70, presentacion: "Caja de 20 sobres × 12 g",
    img: U("1610632380989-680fe40816c6"),
    desc: "Café negro con azúcar y extracto de Ganoderma, de sabor intenso para quienes lo prefieren sin crema.",
    uso: "Disuelve un sobre en 150 ml de agua caliente.",
    ingredientes: "Café instantáneo, azúcar y extracto de Ganoderma."
  },
  {
    id: "zhi-mocha", cat: "cafes", nombre: "Zhi Mocha", sub: "Café y cacao",
    precio: 78, presentacion: "Caja de 20 sobres × 21 g",
    img: U("1517578239113-b03992dcdd25"),
    desc: "La unión de café, cacao y crema con extracto de Ganoderma. Una taza dulce y reconfortante.",
    uso: "Disuelve un sobre en 150 ml de agua caliente.",
    ingredientes: "Café instantáneo, cacao, crema no láctea, azúcar y extracto de Ganoderma."
  },
  {
    id: "cocozhi", cat: "bebidas", nombre: "Cocozhi", sub: "Bebida de cacao", tag: "Familiar", destacado: true,
    precio: 72, presentacion: "Caja de 20 sobres × 20 g",
    img: U("1542990253-0d0f5be5f0ed"),
    desc: "Bebida de cacao con extracto de Ganoderma. Para el desayuno o la tarde, ideal para compartir en familia.",
    uso: "Disuelve un sobre en 150 ml de agua caliente o leche.",
    ingredientes: "Cacao en polvo, azúcar, crema no láctea y extracto de Ganoderma."
  },
  {
    id: "morinzhi", cat: "bebidas", nombre: "Morinzhi", sub: "Bebida de noni",
    precio: 85, presentacion: "Botella de 700 ml",
    img: U("1762883469122-c15463bbce28"),
    desc: "Bebida a base de jugo de noni con un toque frutal. Se toma fría, sola o diluida.",
    uso: "Agita antes de servir. Refrigera una vez abierto.",
    ingredientes: "Jugo de noni y jugos de frutas."
  },
  {
    id: "spica-tea", cat: "bebidas", nombre: "Spica Tea", sub: "Infusión de hierbas",
    precio: 45, presentacion: "Caja de 20 sobres",
    img: U("1571934811356-5cc061b6821f"),
    desc: "Infusión de hierbas aromáticas para tomar caliente o fría, a cualquier hora del día.",
    uso: "Infusiona un sobre en una taza de agua caliente de 3 a 5 minutos.",
    ingredientes: "Mezcla de hierbas aromáticas."
  },
  {
    id: "reishi-gano", cat: "suplementos", nombre: "Reishi Gano (RG)", sub: "Cuerpo fructífero", tag: "Clásico", destacado: true,
    precio: 180, presentacion: "Frasco de 90 cápsulas",
    img: U("1630623081968-3d73bc9b39ff"),
    desc: "Cápsulas de polvo de Ganoderma elaboradas a partir del cuerpo fructífero del hongo, cultivado por DXN.",
    uso: "Sigue la recomendación de la etiqueta. Consulta a tu médico si estás en tratamiento.",
    ingredientes: "Polvo de Ganoderma (cuerpo fructífero)."
  },
  {
    id: "ganocelium", cat: "suplementos", nombre: "Ganocelium (GL)", sub: "Micelio de Ganoderma",
    precio: 160, presentacion: "Frasco de 90 cápsulas",
    img: U("1630623093155-4a30d25b1fbf"),
    desc: "Cápsulas de micelio de Ganoderma. Junto al RG forman el dúo más conocido de DXN.",
    uso: "Sigue la recomendación de la etiqueta. Consulta a tu médico si estás en tratamiento.",
    ingredientes: "Polvo de micelio de Ganoderma."
  },
  {
    id: "spirulina", cat: "suplementos", nombre: "Spirulina DXN", sub: "Tabletas",
    precio: 65, presentacion: "Frasco de 120 tabletas",
    img: U("1664956618403-175f565f18be"),
    desc: "Tabletas de espirulina, una microalga cultivada en las granjas propias de DXN.",
    uso: "Sigue la recomendación de la etiqueta.",
    ingredientes: "Espirulina."
  },
  {
    id: "pasta-dental-ganozhi", cat: "cuidado-personal", nombre: "Pasta dental Ganozhi", sub: "Sabor fresco",
    precio: 30, presentacion: "Tubo de 150 g",
    img: U("1787202742502-8c1ea05638a5"),
    desc: "Pasta dental con extracto de Ganoderma y sabor fresco para toda la familia.",
    uso: "Cepilla tus dientes después de cada comida.",
    ingredientes: "Fórmula dental con extracto de Ganoderma."
  },
  {
    id: "jabon-ganozhi", cat: "cuidado-personal", nombre: "Jabón Ganozhi", sub: "Jabón de tocador",
    precio: 18, presentacion: "Barra de 80 g",
    img: U("1584305574647-0cc949a2bb9f"),
    desc: "Jabón de tocador con extracto de Ganoderma, de espuma suave para el uso diario.",
    uso: "Aplica sobre la piel húmeda, forma espuma y enjuaga.",
    ingredientes: "Base de jabón con extracto de Ganoderma."
  },
  {
    id: "champu-ganozhi", cat: "cuidado-personal", nombre: "Champú Ganozhi", sub: "Uso diario",
    precio: 45, presentacion: "Frasco de 250 ml",
    img: U("1618840313409-66c0d92d6f26"),
    desc: "Champú suave con extracto de Ganoderma para un cabello limpio cada día.",
    uso: "Aplica sobre el cabello húmedo, masajea y enjuaga.",
    ingredientes: "Fórmula de champú con extracto de Ganoderma."
  },
  {
    id: "limpiador-facial", cat: "piel", nombre: "Limpiador facial", sub: "Gel suave", // POR CONFIRMAR: nombre real del producto DXN
    precio: 55, presentacion: "Tubo de 100 ml",
    img: U("1581182800629-7d90925ad072"),
    desc: "Gel limpiador suave que retira impurezas sin resecar la piel.",
    uso: "Aplica sobre el rostro húmedo, masajea y enjuaga. Mañana y noche.",
    ingredientes: "Por confirmar."
  },
  {
    id: "crema-hidratante", cat: "piel", nombre: "Crema hidratante", sub: "Rostro", tag: "Nuevo", destacado: true, // POR CONFIRMAR
    precio: 70, presentacion: "Pote de 50 g",
    img: U("1581182815808-b6eb627a8798"),
    desc: "Crema ligera para hidratar el rostro por la mañana y por la noche.",
    uso: "Aplica sobre el rostro limpio con movimientos ascendentes.",
    ingredientes: "Por confirmar."
  },
  {
    id: "locion-corporal", cat: "piel", nombre: "Loción corporal", sub: "Absorción rápida", // POR CONFIRMAR
    precio: 50, presentacion: "Frasco de 250 ml",
    img: U("1552046122-03184de85e08"),
    desc: "Loción de rápida absorción para una piel suave todo el día.",
    uso: "Aplica sobre la piel limpia y seca.",
    ingredientes: "Por confirmar."
  }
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
