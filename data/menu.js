/* ====================================================================
 *  Datos de la carta de Don Simón (empanadas criollas).
 *  Fuente: carta online de Just Eat (capturas del 4-dic-2026). Precios en números (8.5 = 8,50 €).
 *  Para otro restaurante: cambia este archivo y las fotos de assets/dishes. El resto se reutiliza.
 * ==================================================================== */
window.MENU_DATA = {
  restaurant: {"name": "Don Simón", "kind": "Empanadas criollas", "tagline": "Empanadas criollas", "tagline2": "de elaboración propia", "intro": "Salteñas, humitas, pollo frito y mucho más. Mira la carta, elige y disfruta.", "logo": "assets/logo.webp", "logoW": 900, "logoH": 900, "currency": "EUR", "locale": "es-ES", "contact": {"address": "Carrer d'Aragó, 14 · 07006 Palma", "phone": "", "whatsapp": "", "instagram": "", "mapsUrl": "https://www.google.com/maps/place/?q=place_id:ChIJR4zQWKOTlxIRxqf__IgZa3M"}, "note": ""},
  /* Inicio: review = enlace de Google para dejar reseña. Vacío = el botón no aparece.
     ⚠ Place ID de «Empanadas criollas Don Simón», Carrer Aragó 14, Palma (Google Maps). Confirmar que es el local correcto. */
  links: {"review": "https://search.google.com/local/writereview?placeid=ChIJR4zQWKOTlxIRxqf__IgZa3M"},
  defaultTab: "empanadas",
  theme: {},
  hero: {"dishes": ["saltenas", "combo2", "emp-pollo", "pollo6"]},
  marquee: ["Empanadas", "Salteñas", "Humitas", "Cuñapé", "Pollo frito", "Alitas", "Milanesa", "Salchipapa", "Combos", "Arroz frito", "Patacón"],
  tabs: [{"id": "empanadas", "label": "Empanadas", "icon": "empanada"}, {"id": "platos", "label": "Platos", "icon": "plate"}, {"id": "bebidas", "label": "Bebidas", "icon": "glass"}],
  searchHints: ["Empanada", "Pollo", "Alitas", "Combo", "Salchipapa", "Coca-Cola"],
  /* Platos destacados (tone: yellow | blue | red). "cat" = categoría a la que lleva. */
  featured: [
    {"name": "Salteñas Mixtas", "price": 3.5, "desc": "Rellenas de pollo, ternera, aceituna y pasas. Semipicantes.", "photo": "saltenas", "tone": "yellow", "cat": "empanadas-caseras"},
    {"name": "Empanada de Ternera", "price": 3.5, "desc": "Ternera al corte, huevo y un toque de cebolleta.", "photo": "emp-ternera", "tone": "blue", "cat": "empanadas-caseras"},
    {"name": "Cuñapé", "price": 2, "desc": "Pan de queso con harina de yuca, asado al horno.", "photo": "cunape", "tone": "red", "cat": "empanadas-caseras"},
    {"name": "Combo 2", "price": 14.9, "desc": "Pollo, patatas, arroz frito, plátano y bebida.", "photo": "combo2", "tone": "yellow", "cat": "combos"},
    {"name": "Menú Alitas BBQ 10 Piezas", "price": 14.9, "desc": "10 alitas a la barbacoa, patatas y bebida.", "photo": "bbq10", "tone": "blue", "cat": "pollo-frito"},
    {"name": "Milanesa de Ternera", "price": 14.9, "desc": "Filete empanado con ensalada y patatas fritas.", "photo": "milanesa", "tone": "red", "cat": "milanesa"},
    {"name": "Salchipapa", "price": 7, "desc": "Salchichas salteadas con patatas fritas y bebida.", "photo": "salchipapa", "tone": "yellow", "cat": "salchipapa"},
  ],
  /* Galería: {photo: clave de photos} o foto real {src, label, w, h, kind: "photo"} */
  gallery: [
    {"photo": "saltenas", "label": "Salteñas", "tone": "yellow"},
    {"src": "assets/gallery/pollo.webp", "label": "Pollo crujiente", "w": 599, "h": 799, "kind": "photo", "tone": "blue"},
    {"photo": "combo2", "label": "Combos", "tone": "red"},
    {"src": "assets/gallery/salsas.webp", "label": "Alitas y salsas", "w": 644, "h": 859, "kind": "photo", "tone": "yellow"},
    {"photo": "carimanola", "label": "Carimañolas", "tone": "blue"},
    {"photo": "salchipapa", "label": "Salchipapa", "tone": "red"},
  ],
  photos: {
    "saltenas": {"src": "assets/dishes/saltenas.webp", "w": 371, "h": 330, "alt": "Salteñas mixtas en un plato"},
    "emp-ternera": {"src": "assets/dishes/emp-ternera.webp", "w": 367, "h": 326, "alt": "Empanadas de ternera en un plato"},
    "emp-pollo": {"src": "assets/dishes/emp-pollo.webp", "w": 348, "h": 308, "alt": "Empanadas de pollo en un plato"},
    "carimanola": {"src": "assets/dishes/carimanola.webp", "w": 350, "h": 309, "alt": "Carimañolas de queso en un plato"},
    "cunape": {"src": "assets/dishes/cunape.webp", "w": 342, "h": 304, "alt": "Cuñapé, pan de queso"},
    "combo1": {"src": "assets/dishes/combo1.webp", "w": 329, "h": 329, "alt": "Combo 1: pollo, patatas y arroz frito"},
    "combo2": {"src": "assets/dishes/combo2.webp", "w": 337, "h": 337, "alt": "Combo 2: pollo, patatas, arroz frito y plátano"},
    "pollo6": {"src": "assets/dishes/pollo6.webp", "w": 333, "h": 333, "alt": "Menú de pollo frito con patatas"},
    "milanesa": {"src": "assets/dishes/milanesa.webp", "w": 586, "h": 403, "alt": "Milanesa con ensalada y patatas fritas"},
    "arroz-frito": {"src": "assets/dishes/arroz-frito.webp", "w": 391, "h": 395, "alt": "Arroz frito tres delicias"},
    "bebidas-disco": {"src": "assets/dishes/bebidas-disco.webp", "w": 360, "h": 360, "alt": "Bebidas"},
    "bebidas": {"src": "assets/dishes/bebidas.webp", "w": 837, "h": 516, "alt": "Postobón, Coca-Cola, Coca-Cola Zero, Pony Malta y agua mineral"},
    "t-agua": {"src": "assets/dishes/t-agua.webp", "w": 120, "h": 150, "alt": "Agua mineral"},
    "t-coca": {"src": "assets/dishes/t-coca.webp", "w": 120, "h": 150, "alt": "Coca-Cola"},
    "t-zero": {"src": "assets/dishes/t-zero.webp", "w": 120, "h": 150, "alt": "Coca-Cola Zero"},
    "t-postobon": {"src": "assets/dishes/t-postobon.webp", "w": 120, "h": 150, "alt": "Postobón uva"},
    "t-pony": {"src": "assets/dishes/t-pony.webp", "w": 120, "h": 150, "alt": "Pony Malta"},
    "bbq10": {"src": "assets/dishes/bbq10.webp", "w": 440, "h": 440, "alt": "Alitas a la barbacoa con patatas"},
    "salchipapa": {"src": "assets/dishes/salchipapa.webp", "w": 440, "h": 440, "alt": "Salchipapa"},
  },
  /* Categorías y platos. tab = pestaña (empanadas | platos | bebidas). note = descripción bajo el nombre. */
  categories: [
    {"id": "empanadas-caseras", "tab": "empanadas", "title": "Nuestras Empanadas", "kicker": "De elaboración propia", "photos": ["saltenas", "emp-ternera"], "items": [{"name": "Salteñas Mixtas", "price": 3.5, "note": "Con harina de trigo, rellenas de pollo, ternera, aceituna, uvas pasas, especias y chili (semipicante)."}, {"name": "Empanada de Ternera", "price": 3.5, "note": "Ternera al corte, huevo, un toque de cebolleta y especias."}, {"name": "Empanada de Pollo", "price": 3.5, "note": "Con harina de trigo, frita, con mucho pollo, un toque de guisante, zanahoria y especias."}, {"name": "Empanada Colombiana", "price": 3.2, "note": "Con harina de maíz, rellena de ternera, patata y especias."}, {"name": "Empanada de Queso al Horno (unidad)", "price": 3.2, "note": "Con harina de trigo, rellena de queso. Puede contener trazas de huevo."}, {"name": "Empanada de Queso", "price": 3.2, "note": "Con harina de trigo, asada al horno y rellena de queso. Puede contener trazas de huevo."}, {"name": "Humitas", "price": 6, "note": "Pastel de maíz dulce relleno de queso costeño, envuelto en la hoja del maíz."}, {"name": "Cuñapé, Pan de Queso (unidad)", "price": 2, "note": "Con harina de yuca, leche y queso costeño, asado al horno."}, {"name": "Carimañola de Queso", "price": 4, "note": "Bollito de yuca (mandioca) relleno de queso mozzarella."}]},
    {"id": "combos", "tab": "platos", "title": "Combos", "photos": ["combo2", "combo1"], "items": [{"name": "Combo 1", "price": 13.9, "note": "Pollo 2 piezas, patatas fritas, arroz frito tres delicias (guisante, zanahoria y huevo) y bebida a elegir."}, {"name": "Combo 2", "price": 14.9, "note": "Pollo 2 piezas, patatas fritas, arroz frito tres delicias (guisante, zanahoria y huevo), plátano frito y bebida a elegir."}, {"name": "Combo 3", "price": 15.9, "note": "Pollo 2 piezas, yuca frita, arroz frito tres delicias (guisante, zanahoria y huevo), plátano frito y bebida a elegir."}]},
    {"id": "pollo-frito", "tab": "platos", "title": "Menú de Pollo Frito", "photos": ["pollo6", "bbq10"], "items": [{"name": "Menú 2 Piezas", "price": 9.9, "note": "Pollo 2 piezas, patatas fritas y bebida a elegir."}, {"name": "Menú Alitas Broaster 5 Piezas", "price": 9.9, "note": "5 alitas broaster, patatas fritas y bebida a elegir."}, {"name": "Menú Alitas BBQ 5 Piezas", "price": 9.9, "note": "5 alitas a la barbacoa, patatas fritas y bebida a elegir."}, {"name": "Menú 3 Piezas", "price": 12.9, "note": "Pollo 3 piezas, patatas fritas y bebida a elegir."}, {"name": "Menú Alitas Broaster 10 Piezas", "price": 14.9, "note": "10 alitas broaster, patatas fritas y bebida a elegir."}, {"name": "Menú Alitas BBQ 10 Piezas", "price": 14.9, "note": "10 alitas a la barbacoa, patatas fritas y bebida a elegir."}, {"name": "Menú 6 Piezas", "price": 24, "note": "Pollo 6 piezas, patatas fritas y 2 bebidas a elegir."}]},
    {"id": "milanesa", "tab": "platos", "title": "Menú Milanesa", "photos": ["milanesa"], "items": [{"name": "Milanesa de Ternera", "price": 14.9, "note": "Filete de ternera empanado, ensalada, patatas fritas y bebida a elegir."}, {"name": "Milanesa de Pollo", "price": 14.9, "note": "Filete de pollo empanado, ensalada, patatas fritas y bebida a elegir."}]},
    {"id": "salchipapa", "tab": "platos", "title": "Salchipapa", "photos": ["salchipapa"], "items": [{"name": "Salchipapa", "price": 7, "note": "Salchichas salteadas, patatas fritas y bebida a elegir."}]},
    {"id": "extras", "tab": "platos", "title": "Extras", "photos": ["arroz-frito"], "items": [{"name": "Plátano Verde", "price": 5.9, "note": "Patacón."}, {"name": "Arroz Frito", "price": 5.9, "note": "Arroz frito tres delicias (guisante, zanahoria y huevo)."}, {"name": "Plátano Dulce Frito", "price": 5.9, "note": "Rodajas de plátano maduro fritas, doradas y tiernas, con dulzor natural."}, {"name": "Yuca Frita", "price": 5.5, "note": "Trozos de yuca (mandioca) frita."}, {"name": "Patatas Fritas", "price": 4.9, "note": "Patatas cortadas y fritas."}]},
    {"id": "refrescos", "tab": "bebidas", "title": "Bebidas", "photos": ["bebidas"], "thumb": "bebidas-disco", "items": [{"name": "Agua Mineral de Medio Litro", "price": 1.7, "photo": "t-agua"}, {"name": "Coca-Cola Lata 330 ml", "price": 2.7, "photo": "t-coca"}, {"name": "Coca-Cola Zero Lata 330 ml", "price": 2.7, "photo": "t-zero"}, {"name": "Postobón Uva 500 ml", "price": 3.5, "photo": "t-postobon"}, {"name": "Pony Malta 33 cl", "price": 3.5, "photo": "t-pony"}]},
  ],
};
