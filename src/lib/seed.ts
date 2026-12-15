import type { SiteData } from "./types";
import { DEFAULT_CONTENT } from "./content-schema";

/**
 * Contenido inicial. Se usa:
 *  1) para generar supabase/seed.sql (npm run seed:sql), y
 *  2) como respaldo mientras Supabase no está conectado o no se ha publicado nada.
 * Los precios son de EJEMPLO: cámbialos desde el panel antes de publicar.
 */
const sid = (n: number) => `5e000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const pid = (n: number) => `9a000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const aid = (n: number) => `ad000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const fid = (n: number) => `fa000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const cid = (n: number) => `ca000000-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const SEED: SiteData = {
  settings: {
    whatsapp: "527531241652",
    whatsapp_message: "Hola, Ritmo Web. Me interesa una página para mi negocio. ¿Me dan información?",
    facebook_url: null,
    instagram_url: null,
    messenger_url: null,
    tiktok_url: null,
    email: null,
    location: "Lázaro Cárdenas, Michoacán",
    legal_name: null,
    privacy_email: null,
    ga4_id: null,
    meta_pixel_id: null,
  },
  content: DEFAULT_CONTENT,
  banner: {
    is_active: false,
    eyebrow: "Convocatoria",
    message: "Página web gratis para un negocio local de Lázaro Cárdenas. Cuéntanos tu historia y participa.",
    cta_label: "Quiero participar",
    cta_url: null,
    starts_at: null,
    ends_at: null,
  },
  services: [
    {
      id: sid(1), slug: "pagina-web-para-negocios", name: "Página web empresarial", icon: "web",
      short_description: "Tu negocio con presencia profesional en internet.",
      solves: "Que te encuentren en Google y vean quién eres, qué vendes, tus horarios y cómo llegar.",
      ideal_for: "Negocios establecidos, consultorios, despachos y empresas de servicios.",
      description:
        "Una página con las secciones que tu negocio necesita: inicio, servicios o productos, galería, ubicación con mapa y contacto directo por WhatsApp. Adaptada a celular, rápida y preparada para aparecer en Google.",
      price_from: null,
      seo_title: "Páginas web para negocios en Lázaro Cárdenas",
      seo_description: "Diseño de páginas web para negocios en Lázaro Cárdenas, Michoacán y todo México. Adaptadas a celular y con botón de WhatsApp.",
      sort_order: 1,
    },
    {
      id: sid(2), slug: "catalogo-digital-whatsapp", name: "Catálogo digital", icon: "catalog",
      short_description: "Tus productos con foto y precio, listos para pedir por WhatsApp.",
      solves: "Tus clientes ven productos y precios sin preguntarte uno por uno, y te mandan el pedido armado.",
      ideal_for: "Tiendas, boutiques y emprendedores que venden por WhatsApp o redes.",
      description:
        "Un catálogo en línea ordenado por categorías, con fotos, precios y descripción de cada producto. Tus clientes eligen y te envían su pedido por WhatsApp con un toque. Ideal para compartir en estados, grupos y redes.",
      price_from: null,
      seo_title: "Catálogo digital para WhatsApp",
      seo_description: "Crea tu catálogo digital para WhatsApp con fotos y precios. Tus clientes eligen y te mandan su pedido listo.",
      sort_order: 2,
    },
    {
      id: sid(3), slug: "tienda-en-linea", name: "Tienda en línea", icon: "store",
      short_description: "Vende con carrito de compras y recibe pedidos completos.",
      solves: "Tus clientes arman su pedido con carrito, eligen entrega y tú recibes todo el detalle.",
      ideal_for: "Negocios con muchos productos, envíos a domicilio o ventas fuera de tu ciudad.",
      description:
        "Una tienda con carrito, categorías, buscador y resumen de pedido. Puedes recibir el pedido por WhatsApp o habilitar pagos en línea. Te enseñamos a actualizar productos y precios.",
      price_from: null,
      seo_title: "Tienda en línea para pequeños negocios",
      seo_description: "Tienda en línea con carrito de compras para pequeños negocios en México. Recibe pedidos por WhatsApp o pagos en línea.",
      sort_order: 3,
    },
    {
      id: sid(4), slug: "menu-digital-qr", name: "Menú digital con QR", icon: "qr",
      short_description: "Tu menú en el celular de tus clientes, sin reimprimir.",
      solves: "Cambias precios y platillos cuando quieras, sin pagar impresiones nuevas.",
      ideal_for: "Restaurantes, cafeterías, taquerías, bares y food trucks.",
      description:
        "Un menú digital con fotos, precios y categorías que tus clientes abren escaneando un código QR en la mesa o desde un enlace. Incluye botón para pedidos a domicilio por WhatsApp y el QR listo para imprimir.",
      price_from: null,
      seo_title: "Menú digital QR para restaurantes",
      seo_description: "Menú digital con código QR para restaurantes y cafeterías. Actualiza precios sin reimprimir y recibe pedidos por WhatsApp.",
      sort_order: 4,
    },
    {
      id: sid(5), slug: "agenda-de-citas", name: "Agenda de citas", icon: "calendar",
      short_description: "Tus clientes eligen día y hora sin llamarte.",
      solves: "Menos llamadas y mensajes para agendar, y menos citas olvidadas.",
      ideal_for: "Barberías, estéticas, uñas, consultorios, spas y asesores.",
      description:
        "Una página donde tus clientes ven tus servicios, precios y horarios disponibles, y apartan su cita. Recibes la confirmación al momento.",
      price_from: null,
      seo_title: "Agenda de citas en línea para barberías y estéticas",
      seo_description: "Agenda de citas en línea para barberías, estéticas y consultorios. Tus clientes eligen día y hora sin llamadas.",
      sort_order: 5,
    },
    {
      id: sid(6), slug: "landing-page", name: "Landing page", icon: "landing",
      short_description: "Una página enfocada en una sola oferta o campaña.",
      solves: "Convierte en mensajes a quienes llegan desde tus anuncios o publicaciones.",
      ideal_for: "Promociones, lanzamientos, eventos y anuncios en Facebook o Instagram.",
      description:
        "Una página de una sola sección, directa al punto: qué ofreces, por qué elegirte y un botón claro para escribirte. Perfecta para acompañar anuncios pagados.",
      price_from: null,
      seo_title: "Landing page para anuncios y promociones",
      seo_description: "Landing pages para anuncios en Facebook e Instagram. Una página clara con botón directo a WhatsApp.",
      sort_order: 6,
    },
    {
      id: sid(7), slug: "integracion-whatsapp", name: "Integración con WhatsApp", icon: "whatsapp",
      short_description: "Que te escriban con un toque y con el mensaje listo.",
      solves: "Tus clientes llegan a tu WhatsApp con el producto o servicio que les interesa ya escrito.",
      ideal_for: "Cualquier negocio que atiende y vende por WhatsApp.",
      description:
        "Botones de WhatsApp con mensajes prellenados por producto, paquete o servicio, enlace directo para tus redes y código QR para tu mostrador.",
      price_from: null,
      seo_title: "Botón y enlaces de WhatsApp para tu negocio",
      seo_description: "Integramos WhatsApp a tu página: botones con mensaje prellenado, enlaces para redes y QR para tu negocio.",
      sort_order: 7,
    },
    {
      id: sid(8), slug: "portafolio-profesional", name: "Portafolio profesional", icon: "portfolio",
      short_description: "Muestra tus trabajos y genera confianza.",
      solves: "Tus posibles clientes ven la calidad de tu trabajo antes de contactarte.",
      ideal_for: "Fotógrafos, arquitectos, diseñadores, carpinteros, herreros y oficios.",
      description:
        "Una galería ordenada de tus proyectos con fotos, descripción y antes/después, más tus datos de contacto y botón de WhatsApp.",
      price_from: null,
      seo_title: "Portafolio profesional en línea",
      seo_description: "Portafolio en línea para profesionistas y oficios. Muestra tus trabajos con fotos y recibe mensajes por WhatsApp.",
      sort_order: 8,
    },
    {
      id: sid(9), slug: "etiquetas-nfc-resenas-google", name: "Etiquetas NFC y letreros para reseñas", icon: "nfc",
      short_description: "Más reseñas en Google con solo acercar el celular.",
      solves: "Tus clientes dejan su reseña en Google en segundos, sin buscarte.",
      ideal_for: "Negocios con mostrador, restaurantes, estéticas y consultorios.",
      description:
        "Etiquetas NFC y letreros con código QR que abren directo tu formulario de reseñas en Google. Tus clientes acercan el celular o escanean, y listo.",
      price_from: null,
      seo_title: "Etiquetas NFC para reseñas en Google",
      seo_description: "Etiquetas NFC y letreros QR para conseguir más reseñas en Google. Tus clientes acercan el celular y te califican.",
      sort_order: 9,
    },
  ],
  packages: [
    {
      id: pid(1), slug: "arranque", name: "Arranque", kind: "package",
      tagline: "Para empezar a tener presencia en internet.",
      regular_price: 2500, promo_price: 1900, promo_ends_at: null, price_suffix: null,
      features: [
        "Página de 1 sección",
        "Botón de WhatsApp",
        "Adaptada a celular",
        "1 ronda de cambios",
      ],
      delivery_time: "5 días hábiles", is_featured: false, badge: null, sort_order: 1,
    },
    {
      id: pid(2), slug: "vitrina", name: "Vitrina", kind: "package",
      tagline: "Para mostrar tus productos y recibir pedidos.",
      regular_price: 4900, promo_price: 3900, promo_ends_at: null, price_suffix: null,
      features: [
        "Hasta 4 secciones",
        "Catálogo o menú digital de hasta 40 productos",
        "Pedido por WhatsApp",
        "Código QR",
        "2 rondas de cambios",
      ],
      delivery_time: "10 días hábiles", is_featured: true, badge: "El más pedido", sort_order: 2,
    },
    {
      id: pid(3), slug: "negocio-pro", name: "Negocio Pro", kind: "package",
      tagline: "Para vender en línea o agendar citas.",
      regular_price: 8900, promo_price: 7500, promo_ends_at: null, price_suffix: null,
      features: [
        "Sitio de hasta 6 secciones",
        "Tienda en línea o agenda de citas",
        "Alta en Google Maps",
        "Capacitación de 1 hora",
        "3 rondas de cambios",
      ],
      delivery_time: "15 a 20 días hábiles", is_featured: false, badge: null, sort_order: 3,
    },
    {
      id: pid(4), slug: "mantenimiento-mensual", name: "Mantenimiento mensual", kind: "maintenance",
      tagline: "Tu página siempre al día, sin preocuparte.",
      regular_price: 350, promo_price: null, promo_ends_at: null, price_suffix: "/mes",
      features: [
        "Hospedaje incluido",
        "Hasta 10 cambios de precios o productos al mes",
        "Soporte por WhatsApp",
      ],
      delivery_time: null, is_featured: false, badge: null, sort_order: 4,
    },
  ],
  addons: [
    { id: aid(1), name: "Dominio propio (.com o .mx)", description: "Registrado a tu nombre. Te ayudamos a comprarlo y conectarlo.", price: null, price_note: "Costo anual según el proveedor", sort_order: 1 },
    { id: aid(2), name: "Correo profesional", description: "Correo con el nombre de tu negocio, como hola@tunegocio.mx.", price: null, price_note: "Cotízalo", sort_order: 2 },
    { id: aid(3), name: "Alta en Google Maps", description: "Creamos u optimizamos tu Perfil de Negocio en Google.", price: null, price_note: "Cotízalo", sort_order: 3 },
    { id: aid(4), name: "Fotografía de productos", description: "Sesión básica de fotos para tu catálogo o menú.", price: null, price_note: "Cotízalo", sort_order: 4 },
    { id: aid(5), name: "Etiqueta NFC para reseñas", description: "Etiqueta o letrero que abre tus reseñas de Google.", price: null, price_note: "Cotízalo", sort_order: 5 },
  ],
  testimonials: [],
  portfolio: [
    {
      id: cid(1), slug: "cafe-marea", title: "Café Marea", industry: "Cafetería", city: "Lázaro Cárdenas",
      service_id: sid(4), service_name: "Menú digital con QR", service_slug: "menu-digital-qr",
      client_url: null,
      summary: "Caso de muestra: menú digital con QR en las mesas y pedidos a domicilio por WhatsApp.",
      challenge: "El menú impreso se quedaba viejo cada vez que cambiaban precios, y los pedidos a domicilio llegaban incompletos.",
      solution: "Menú digital por categorías con fotos, código QR para las mesas y botón que arma el pedido en WhatsApp.",
      is_example: true, is_featured: true, mockup: "cafe", testimonial_id: null, testimonial: null, images: [], sort_order: 1,
    },
    {
      id: cid(2), slug: "boutique-alba", title: "Boutique Alba", industry: "Tienda de ropa", city: "Zihuatanejo",
      service_id: sid(2), service_name: "Catálogo digital", service_slug: "catalogo-digital-whatsapp",
      client_url: null,
      summary: "Caso de muestra: catálogo digital con tallas, precios y pedido por WhatsApp.",
      challenge: "Las clientas preguntaban talla y precio de cada prenda por mensaje, una por una.",
      solution: "Catálogo con fotos, tallas disponibles y precio, ordenado por colección, con pedido directo por WhatsApp.",
      is_example: true, is_featured: true, mockup: "boutique", testimonial_id: null, testimonial: null, images: [], sort_order: 2,
    },
    {
      id: cid(3), slug: "barberia-el-faro", title: "Barbería El Faro", industry: "Barbería", city: "Lázaro Cárdenas",
      service_id: sid(5), service_name: "Agenda de citas", service_slug: "agenda-de-citas",
      client_url: null,
      summary: "Caso de muestra: agenda de citas en línea con servicios y precios.",
      challenge: "Se perdían citas por mensajes sin contestar mientras atendían a otros clientes.",
      solution: "Página con servicios, precios y horarios disponibles para que cada cliente aparte su cita solo.",
      is_example: true, is_featured: true, mockup: "barber", testimonial_id: null, testimonial: null, images: [], sort_order: 3,
    },
  ],
  faqs: [
    {
      id: fid(1),
      question: "¿Cuánto cuesta una página web?",
      answer:
        "Depende de lo que necesites. Tenemos tres paquetes con precio fijo (Arranque, Vitrina y Negocio Pro) y, si tu proyecto es distinto, te hacemos una cotización a la medida. Siempre sabrás el precio total antes de empezar, sin cobros sorpresa.",
    },
    {
      id: fid(2),
      question: "¿En cuánto tiempo está lista?",
      answer:
        "Entre 5 y 20 días hábiles, según el paquete. El tiempo empieza a contar cuando recibimos tus fotos, precios y textos; entre más rápido nos los mandes, más rápido queda.",
    },
    {
      id: fid(3),
      question: "¿Qué necesito para empezar?",
      answer:
        "Tu logo (si tienes), fotos de tus productos o de tu negocio, lista de precios, horarios, ubicación y tu número de WhatsApp. Si te falta algo, te orientamos; también podemos cotizar una sesión de fotos.",
    },
    {
      id: fid(4),
      question: "¿Quién paga el dominio?",
      answer:
        "El dominio (por ejemplo, tunegocio.mx) se paga una vez al año y se registra a tu nombre, para que siempre sea tuyo. Te ayudamos a comprarlo y conectarlo. El hospedaje va incluido en el mantenimiento mensual.",
    },
    {
      id: fid(5),
      question: "¿Puedo editar mi página después?",
      answer:
        "Sí. Con el mantenimiento mensual nosotros hacemos hasta 10 cambios de precios o productos al mes. En el paquete Negocio Pro te damos una capacitación para que actualices tus productos tú mismo.",
    },
    {
      id: fid(6),
      question: "¿Cuáles son las formas de pago?",
      answer:
        "Transferencia, depósito o tarjeta mediante enlace de pago. Normalmente se paga 50% para empezar y 50% al entregar tu página. Te damos comprobante de cada pago.",
    },
  ],
  published_at: null,
};
