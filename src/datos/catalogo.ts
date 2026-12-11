/**
 * Catálogo de Margarita Nativa.
 *
 * Los precios están transcritos de las planillas publicadas de Google (ver
 * README). En Plantas se toma la columna "Precio venta Web"; "Precio compra" es
 * una referencia interna del dueño y no va al sitio. Los precios mayoristas
 * van aparte, en mayoristas.json (scripts/importar-mayoristas.mjs). Al actualizar precios,
 * actualizar también las tarjetas impresas de
 * `_resources/Margarita Nativa/Productos/` para que no se desfasen.
 */

export interface Tamano {
  /**
   * "Chica", "3 litros", "Albahaca"... Se muestra en el selector y se suma al
   * nombre en el pedido ("Lavanda chica"). Es la columna "Tamaño" de la
   * planilla, que también sirve para variedades al mismo precio.
   */
  nombre: string;
  precio: number;
  /** Medidas de la variante, en texto ("40 cm de alto · 28 cm de boca"). Macetas. */
  medidas?: string;
  /** Para qué planta conviene ("Ideal para hortensia"). Macetas. */
  ideal?: string;
  /** Colores en que viene esta medida; sin esto, todos los del producto. */
  colores?: string[];
}

export interface Color {
  nombre: string;
  /** Nombre de la foto en src/assets/fotos/<categoria>/, sin extensión. */
  foto?: string;
}

export interface Item {
  nombre: string;
  detalle?: string;
  precio: number;
  /** Para precios "desde X" en lugar de un valor cerrado. */
  desde?: boolean;
  /**
   * Variantes de un mismo producto (tamaños o variedades), de menor a mayor
   * precio. Cuando hay, `precio` es el más bajo y la variante se elige en la
   * fila del catálogo antes de agregar al pedido.
   */
  tamanos?: Tamano[];
  /** Como en Tamano, para un producto de una sola medida. */
  medidas?: string;
  ideal?: string;
  /** Opcional que se puede sumar, en una línea aparte debajo del detalle. */
  extra?: string;
  /** Marca chica al lado del nombre: "Autorriego". */
  etiqueta?: string;
  /** Lista dentro de la categoría, con subtítulo: "Rotomoldeadas rústicas". */
  lista?: string;
  /** Colores para elegir en la fila, además de la medida. */
  colores?: Color[];
  /** La foto muestra todos los colores: la fila arranca así, sin color elegido. */
  vistaGeneral?: boolean;
}

/**
 * Un producto que viene en varias variantes. En la planilla es una fila por
 * variante, con el mismo nombre y la columna "Tamaño" cargada ("Palmera areca /
 * 3 litros", "Palmera areca / 5 litros"); acá son un solo producto con el
 * precio "desde" el más bajo, o sin "desde" si todas valen lo mismo.
 * scripts/importar-fotos.mjs junta esas filas con la misma regla, así que la
 * foto es una sola: `<slug>.jpg`.
 */
function conTamanos(nombre: string, tamanos: [string, number][], detalle?: string): Item {
  const lista = tamanos.map(([n, precio]) => ({ nombre: n, precio })).sort((a, b) => a.precio - b.precio);
  const desde = lista[0]!.precio !== lista[lista.length - 1]!.precio;
  return { nombre, detalle, precio: lista[0]!.precio, desde, tamanos: lista };
}

export const RAMOS: Item[] = [
  { nombre: 'Mini', detalle: 'Una sola variedad de flores a elección.', precio: 15000 },
  { nombre: 'Lirio, cala o pajarito', detalle: 'Cada uno.', precio: 10000 },
  {
    nombre: 'Clásico',
    detalle: 'Variedad de flores de temporada con follaje y verde. Sin lirio, cala o pajarito.',
    precio: 25000,
  },
  {
    nombre: 'Grande',
    detalle: 'Variedad de flores de temporada con follaje y verde. Con lirio, cala o pajarito.',
    precio: 35000,
  },
  {
    nombre: 'Personalizado',
    detalle:
      'Variedad de flores de temporada con follaje y verde. Con lirio, cala o pajarito y presentación especial en bolsa de papel kraft.',
    precio: 50000,
  },
  {
    nombre: 'Premium',
    detalle: 'Ramos únicos diseñados especialmente para vos. Elegís las flores, el estilo y el tamaño.',
    // No tiene valor cerrado: arranca en 60000.
    precio: 60000,
    desde: true,
    extra: 'Personalizalo con un calco transfer con la leyenda que quieras.',
  },
];

/** `precio` es el valor por ramo; `precioMensual` es el total del período. */
export interface Plan extends Item {
  ramosPorMes: number;
  precioMensual: number;
}

export const SUSCRIPCION: Plan[] = [
  { nombre: 'Semanal', detalle: '4 ramos al mes', precio: 20000, ramosPorMes: 4, precioMensual: 80000 },
  { nombre: 'Quincenal', detalle: '2 ramos al mes', precio: 25000, ramosPorMes: 2, precioMensual: 50000 },
  { nombre: 'Mensual', detalle: '1 ramo al mes', precio: 30000, ramosPorMes: 1, precioMensual: 30000 },
];

export const PLANTAS: Item[] = [
  { nombre: 'Jazmín chino', precio: 15000 },
  { nombre: 'Santa Rita', precio: 15000 },
  { nombre: 'Bambú de la suerte', precio: 16000 },
  { nombre: 'Pino', precio: 18000 },
  { nombre: 'Palo de agua', precio: 20000 },
  conTamanos('Lavanda', [['Chica', 12000], ['Grande', 28000]]),
  { nombre: 'Monstera / Costilla de Adán', precio: 40000 },
  { nombre: 'Cala de color', precio: 30000 },
  { nombre: 'Anturio', detalle: 'Flor de santuario', precio: 40000 },
  { nombre: 'Lilium', precio: 40000 },
  { nombre: 'Orquídea', precio: 60000 },
  { nombre: 'Pandurata', precio: 60000 },
  conTamanos('Palmera areca', [['3 litros', 36000], ['5 litros', 75000]]),
  { nombre: 'Stromanthe tricolor', precio: 35000 },
  { nombre: 'Hortensia', precio: 60000 },
  { nombre: 'Helecho', precio: 50000 },
  { nombre: 'Platycerium', detalle: 'Cuernos de alce', precio: 35000 },
  { nombre: 'Estrella federal', precio: 30000 },
  { nombre: 'Petunias', precio: 2500 },
  // Tres variedades al mismo precio: se elige cuál en la fila, como un tamaño.
  conTamanos('Aromáticas', [['Albahaca', 2500], ['Romero', 2500], ['Menta', 2500]]),
  { nombre: 'Rafis', precio: 50000 },
  { nombre: 'Monstera de agujeros', precio: 75000 },
  { nombre: 'Cheflera', precio: 20000 },
  { nombre: 'Gomero', precio: 55000 },
  { nombre: 'Jazmín del Cabo', precio: 60000 },
  { nombre: 'Bromelia', precio: 40000 },
  // Las de la sección "Cajones" de la planilla, al precio por unidad.
  { nombre: 'Hypoestes', precio: 3500 },
  { nombre: 'Pilea depressa', precio: 3500 },
  { nombre: 'Suculentas', precio: 2000 },
  { nombre: 'Cactus', precio: 2500 },
];

/**
 * Macetas, platos, colgantes y floreros. No se transcriben a mano: los genera
 * scripts/importar-macetas.mjs desde la pestaña "Macetas" de la planilla, solo
 * con las filas que tienen Publicar = Si y precio de venta.
 */
import datosMacetas from './macetas.json';

interface Maceta extends Partial<Item> {
  nombre: string;
  tipo: string;
}

// Con --ejemplo el importador deja precios de prueba para ver el diseño en
// local. Que nunca lleguen al sitio publicado.
if ((datosMacetas as { ejemplo?: boolean }).ejemplo && import.meta.env.PROD) {
  throw new Error('src/datos/macetas.json tiene datos de ejemplo: correr node scripts/importar-macetas.mjs antes de publicar.');
}

/** Modelos con varias medidas que muestran el precio de la elegida, sin "desde". */
const SIN_DESDE = new Set(['Uovo']);

function aItem({ tipo, ...m }: Maceta): Item {
  if (!m.tamanos?.length) return { ...m, precio: m.precio ?? 0 } as Item;
  const precios = m.tamanos.map((t) => t.precio);
  const minimo = Math.min(...precios);
  return { ...m, precio: minimo, desde: minimo !== Math.max(...precios) && !SIN_DESDE.has(m.nombre) } as Item;
}

export const MACETAS = (datosMacetas.macetas as unknown as Maceta[]).map(aItem);

/**
 * El exhibidor se presta sin costo: lo que se cobra es el servicio mensual de
 * ramos, que se reponen según lo que venda el local.
 */
export const EXHIBIDOR = {
  exhibidor: {
    nombre: 'Exhibidor',
    detalle: 'Sin costo. Disponible en blanco o negro.',
    precio: 0,
  } satisfies Item,
  ramos: {
    nombre: 'Ramos',
    detalle: 'Consultá la variedad de ramos.',
    precio: 10000,
    desde: true,
  } satisfies Item,
  servicio: 'El servicio se cobra por mes, con reposición de ramos según la demanda de tu negocio.',
};

/** Condiciones comunes a suscripción y exhibidor, tal como figuran en las tarjetas. */
export const CUIDADOS = [
  'El cliente realiza los cuidados básicos de los ramos: cambio de agua, limpieza del recipiente y ubicación adecuada.',
  'De ser necesario, reponemos las flores que estén en mal estado o se deterioren.',
];

/** Formatea un precio en pesos argentinos sin decimales: 25000 → "$25.000". */
export function precio(valor: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })
    .format(valor)
    .replace(/\s/g, '');
}

/* ------------------------------------------------------------------
   Vista unificada para la página de catálogo
   ------------------------------------------------------------------ */

export type Categoria = 'ramos' | 'suscripcion' | 'plantas' | 'macetas' | 'exhibidor';

export interface ItemCatalogo extends Item {
  categoria: Categoria;
  /** Identificador estable para anclas y para mapear la foto del producto. */
  slug: string;
  /** Texto chico después del precio, p. ej. "c/u" o "por ramo". */
  sufijo?: string;
}

/**
 * `enCatalogo` marca qué categorías se listan en /catalogo. Suscripción y
 * exhibidor quedan afuera: son servicios recurrentes y viven juntos en la
 * sección de suscripción de la home, no en el listado de productos sueltos.
 */
export const CATEGORIAS: {
  clave: Categoria;
  nombre: string;
  epigrafe?: string;
  enCatalogo: boolean;
}[] = [
  { clave: 'ramos', nombre: 'Ramos', epigrafe: 'Para todas las ocasiones', enCatalogo: true },
  { clave: 'plantas', nombre: 'Plantas', enCatalogo: true },
  // Se lista solo cuando hay alguna maceta con Publicar = Si en la planilla.
  { clave: 'macetas', nombre: 'Macetas', enCatalogo: MACETAS.length > 0 },
  { clave: 'suscripcion', nombre: 'Suscripción', epigrafe: 'Flores frescas, siempre', enCatalogo: false },
  { clave: 'exhibidor', nombre: 'Exhibidor', epigrafe: 'Para locales y comercios', enCatalogo: false },
];

/** Solo lo que se muestra en /catalogo. */
export const CATEGORIAS_CATALOGO = CATEGORIAS.filter((c) => c.enCatalogo);

export function aSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function marcar(items: Item[], categoria: Categoria, sufijo?: string): ItemCatalogo[] {
  return items.map((item) => ({ ...item, categoria, slug: aSlug(item.nombre), sufijo }));
}

/** Todo el catálogo en una sola lista, para filtrar y recorrer. */
export const CATALOGO: ItemCatalogo[] = [
  ...marcar(RAMOS, 'ramos'),
  ...marcar(SUSCRIPCION, 'suscripcion', 'por ramo'),
  ...marcar(PLANTAS, 'plantas'),
  ...marcar(MACETAS, 'macetas'),
  ...marcar([EXHIBIDOR.exhibidor], 'exhibidor'),
  ...marcar([EXHIBIDOR.ramos], 'exhibidor', 'c/u'),
];

export function porCategoria(categoria: Categoria): ItemCatalogo[] {
  return CATALOGO.filter((item) => item.categoria === categoria);
}

/**
 * Precio más bajo de una categoría, para los "desde $X" de la home.
 * En exhibidor se toma el precio por ramo: el exhibidor en sí no se cobra.
 */
export function precioDesde(categoria: Categoria): number {
  if (categoria === 'exhibidor') return EXHIBIDOR.ramos.precio;
  return Math.min(...porCategoria(categoria).map((item) => item.precio));
}
