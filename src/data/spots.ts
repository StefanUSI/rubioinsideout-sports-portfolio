/**
 * Named places of gallery photos, taken from the coordinates the camera saved
 * and checked against the pictures. Photos that are not listed show only
 * country and year. `near` marks spots without a well-known name of their own.
 */
import type { Localized } from "../utils/i18n";

export interface Spot { name: Localized; near?: true; at: [lat: number, lon: number]; photos: string[] }

export const spots: Spot[] = [
  { name: { en: "Chiapa de Corzo", de: "Chiapa de Corzo" }, at: [16.71, -93.02], photos: ["2021-mexico/IMG_20250910_170843.jpg"] },
  { name: { en: "Monte Albán", de: "Monte Albán" }, at: [17.04, -96.77], photos: ["2021-mexico/IMG_20250907_103629.jpg"] },
  { name: { en: "Cobá", de: "Cobá" }, at: [20.49, -87.72], photos: ["2021-mexico/IMG_20250911_132702_edit_61288932860267.jpg"] },
  { name: { en: "Isla Holbox", de: "Isla Holbox" }, at: [21.53, -87.38], photos: ["2021-mexico/IMG_20250907_104248.jpg"] },
  { name: { en: "Lan Ha Bay", de: "Lan-Ha-Bucht" }, at: [20.79, 107.1], photos: ["2022-vietnam/IMG_20250914_124547.jpg"] },
  { name: { en: "Sol de Mañana", de: "Sol de Mañana" }, at: [-22.43, -67.76], photos: ["2023-bolivia/PSX_20250916_170719_edit_2319703676676.jpg"] },
  { name: { en: "Laguna Colorada", de: "Laguna Colorada" }, at: [-22.17, -67.8], photos: ["2023-bolivia/PSX_20250918_003855_edit_2299273554752.jpg"] },
  { name: { en: "Tupiza", de: "Tupiza" }, at: [-21.45, -65.76], photos: ["2023-bolivia/IMG_20240218_190411_edit_26315149116798.jpg"] },
  { name: { en: "Salar de Uyuni", de: "Salar de Uyuni" }, at: [-20.33, -67.02], photos: ["2023-bolivia/IMG_20240218_143525_edit_31827116391665.jpg", "2023-bolivia/PSX_20250916_170411_edit_2268669416981.jpg", "2023-bolivia/PSX_20250916_171605_edit_2228731886132.jpg"] },
  { name: { en: "Samaipata", de: "Samaipata" }, near: true, at: [-18.19, -63.7], photos: ["2023-bolivia/IMG_20250829_235810_edit_42927007420865.jpg", "2023-bolivia/PSX_20250916_173100_edit_2356667038755.jpg", "2023-bolivia/PSX_20250916_170807_edit_2386800081603.jpg"] },
  { name: { en: "Charquini", de: "Charquini" }, at: [-16.3, -68.11], photos: ["2023-bolivia/PSX_20250916_174344_edit_2205267254823.jpg"] },
  { name: { en: "Condoriri", de: "Condoriri" }, at: [-16.2, -68.25], photos: ["2023-bolivia/PSX_20250919_175220_edit_17850375704909.jpg"] },
  { name: { en: "Tatacoa Desert", de: "Tatacoa-Wüste" }, at: [3.22, -75.23], photos: ["2023-colombia/IMG_20250915_180321.jpg", "2023-colombia/IMG_20240204_150752.jpg", "2023-colombia/IMG_20240204_153030.jpg", "2023-colombia/IMG_20240204_153152.jpg", "2023-colombia/PSX_20250914_234302_edit_150165095814718.jpg", "2023-colombia/PSX_20250915_173857_edit_161159558063989.jpg", "2023-colombia/PSX_20250915_174033_edit_161213338508608.jpg", "2023-colombia/PSX_20250915_174056_edit_161263576877918.jpg"] },
  { name: { en: "Cocora Valley", de: "Cocora-Tal" }, at: [4.64, -75.49], photos: ["2023-colombia/IMG_20240204_141359(3)(1).jpg"] },
  { name: { en: "Salento", de: "Salento" }, at: [4.64, -75.55], photos: ["2023-colombia/IMG_20230921_144953(3)(1).jpg"] },
  { name: { en: "Las Gachas", de: "Las Gachas" }, at: [6.23, -73.41], photos: ["2023-colombia/IMG_20240205_101808(3).jpg"] },
  { name: { en: "Medellín", de: "Medellín" }, at: [6.31, -75.57], photos: ["2023-colombia/PSX_20250914_231333_edit_148658637503782.jpg"] },
  { name: { en: "Rosario Islands", de: "Rosario-Inseln" }, at: [10.17, -75.75], photos: ["2023-colombia/IMG_20240202_211410(3)(1).jpg"] },
  { name: { en: "Cartagena", de: "Cartagena" }, at: [10.43, -75.54], photos: ["2023-colombia/IMG_20240202_213102.jpg"] },
  { name: { en: "Puyo", de: "Puyo" }, near: true, at: [-1.59, -77.92], photos: ["2023-ecuador/IMG_20240207_184532(4).jpg", "2023-ecuador/IMG_20240207_184643(4).jpg", "2023-ecuador/PSX_20250915_224629_edit_179501644579313.jpg", "2023-ecuador/PSX_20250915_233835_edit_182582442490804.jpg", "2023-ecuador/IMG_20231026_125306(1)(1).jpg"] },
  { name: { en: "Baños", de: "Baños" }, at: [-1.4, -78.4], photos: ["2023-ecuador/PSX_20250915_205312_edit_172933173056383.jpg"] },
  { name: { en: "Tena", de: "Tena" }, near: true, at: [-1.02, -77.73], photos: ["2023-ecuador/IMG_20250915_220500.jpg"] },
  { name: { en: "Quilotoa", de: "Quilotoa" }, at: [-0.86, -78.92], photos: ["2023-ecuador/PSX_20250915_221334_edit_177455033498268.jpg", "2023-ecuador/PSX_20250915_211854_edit_174220298335229.jpg"] },
  { name: { en: "Quito", de: "Quito" }, near: true, at: [-0.48, -78.43], photos: ["2023-ecuador/IMG_2807(3).jpg"] },
  { name: { en: "Peguche Waterfall", de: "Peguche-Wasserfall" }, at: [0.24, -78.26], photos: ["2023-ecuador/IMG_20231028_181106(3)(1).jpg", "2023-ecuador/PSX_20250915_222936_edit_178458564104097.jpg"] },
  { name: { en: "Cuicocha", de: "Cuicocha" }, at: [0.3, -78.35], photos: ["2023-ecuador/PSX_20250915_185903_edit_165893023931117.jpg"] },
  { name: { en: "El Junco", de: "El Junco" }, at: [-0.9, -89.51], photos: ["2023-galapagos/IMG_20240207_213914(1)_edit_185679278047912.jpg", "2023-galapagos/PSX_20250916_003333_edit_185879951599924.jpg"] },
  { name: { en: "San Cristóbal", de: "San Cristóbal" }, at: [-0.72, -89.39], photos: ["2023-galapagos/IMG_20240207_214641(1)(1).jpg", "2023-galapagos/IMG_20240207_214757(1)(1).jpg", "2023-galapagos/PSX_20250916_001258_edit_184650031264774.jpg"] },
  { name: { en: "Bocas del Toro", de: "Bocas del Toro" }, at: [9.34, -82.24], photos: ["2023-panama/IMG_20240201_201821(1)(1).jpg"] },
  { name: { en: "Machu Picchu", de: "Machu Picchu" }, at: [-13.16, -72.55], photos: ["2023-peru/PSX_20250916_132250_edit_209793665921426.jpg"] },
  { name: { en: "Laguna Churup", de: "Laguna Churup" }, at: [-9.49, -77.43], photos: ["2023-peru/PSX_20250916_165325_edit_220107537902964.jpg"] },
  { name: { en: "Laguna Parón", de: "Laguna Parón" }, at: [-9.0, -77.68], photos: ["2023-peru/IMG_20250830_085306.jpg", "2023-peru/PSX_20250916_134057_edit_210549645476779.jpg"] },
];
