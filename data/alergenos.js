/* ====================================================================
 * Alérgenos (los 14 de declaración obligatoria en la UE).
 * ATENCIÓN: asignación ORIENTATIVA hecha SIN la receta de cada plato, a partir de lo que dice la carta.
 * El restaurante debe revisarla y corregirla antes de publicarla (ver revision-alergenos-donsimon.md).
 * items: nombre del plato (como en menu.js) → lista de alérgenos.
 *   []   = ninguno de los 14
 *   null = «consultar al personal»
 * ==================================================================== */
window.ALERGENOS = {
  list: [{"id": "gluten", "es": "Gluten", "en": "Gluten"}, {"id": "crustaceos", "es": "Crustáceos", "en": "Crustaceans"}, {"id": "huevos", "es": "Huevos", "en": "Eggs"}, {"id": "pescado", "es": "Pescado", "en": "Fish"}, {"id": "cacahuetes", "es": "Cacahuetes", "en": "Peanuts"}, {"id": "soja", "es": "Soja", "en": "Soya"}, {"id": "lacteos", "es": "Lácteos", "en": "Milk"}, {"id": "frutos_cascara", "es": "Frutos de cáscara", "en": "Tree nuts"}, {"id": "apio", "es": "Apio", "en": "Celery"}, {"id": "mostaza", "es": "Mostaza", "en": "Mustard"}, {"id": "sesamo", "es": "Sésamo", "en": "Sesame"}, {"id": "sulfitos", "es": "Sulfitos", "en": "Sulphites"}, {"id": "altramuces", "es": "Altramuces", "en": "Lupin"}, {"id": "moluscos", "es": "Moluscos", "en": "Molluscs"}],
  items: {
    "Salteñas Mixtas": ["gluten"],
    "Empanada de Ternera": ["gluten", "huevos"],
    "Empanada de Pollo": ["gluten"],
    "Empanada Colombiana": [],
    "Empanada de Queso al Horno (unidad)": ["gluten", "lacteos", "huevos"],
    "Empanada de Queso": ["gluten", "lacteos", "huevos"],
    "Humitas": ["lacteos"],
    "Cuñapé, Pan de Queso (unidad)": ["lacteos"],
    "Carimañola de Queso": ["lacteos"],
    "Combo 1": ["gluten", "huevos", "soja"],
    "Combo 2": ["gluten", "huevos", "soja"],
    "Combo 3": ["gluten", "huevos", "soja"],
    "Menú 2 Piezas": ["gluten"],
    "Menú Alitas Broaster 5 Piezas": ["gluten"],
    "Menú Alitas BBQ 5 Piezas": null,
    "Menú 3 Piezas": ["gluten"],
    "Menú Alitas Broaster 10 Piezas": ["gluten"],
    "Menú Alitas BBQ 10 Piezas": null,
    "Menú 6 Piezas": ["gluten"],
    "Milanesa de Ternera": ["gluten", "huevos"],
    "Milanesa de Pollo": ["gluten", "huevos"],
    "Salchipapa": null,
    "Plátano Verde": [],
    "Arroz Frito": ["huevos", "soja", "gluten"],
    "Plátano Dulce Frito": [],
    "Yuca Frita": [],
    "Patatas Fritas": [],
    "Agua Mineral de Medio Litro": [],
    "Coca-Cola Lata 330 ml": [],
    "Coca-Cola Zero Lata 330 ml": [],
    "Postobón Uva 500 ml": [],
    "Pony Malta 33 cl": ["gluten"]
  }
};
