import type { AsterismDefinition } from "../types/constellations.types";

/**
 * Astronomical positions:
 * - Equatorial coordinates (RA / Dec)
 * - Reference epoch: J2000.0
 * - Star identifiers: Hipparcos catalogue
 *
 * Each star is associated with one skill from skills.data.ts.
 */

// Shared catalogue reference for the coordinate data.
// Verify individual catalogue records before treating this as a final scientific dataset.
const starCatalogue = {
  name: "Hipparcos / HYG Star Database",
  url: "https://www.astronexus.com/projects/hyg",
  referenceEpoch: "J2000.0",
  license: "CC BY-SA 4.0",
} as const;

// ==================== PROGRAMMING LANGUAGES — GREAT SQUARE OF PEGASUS ====================
const greatSquareStars = [
  {
    id: "alpheratz",
    name: "Alpheratz",
    designation: "Alpha Andromedae",
    hipparcosId: 677,
    ra: 2.097083,
    dec: 29.090556,
    magnitude: 2.06,
    skillId: "javascript",
  },
  {
    id: "scheat",
    name: "Scheat",
    designation: "Beta Pegasi",
    hipparcosId: 113881,
    ra: 345.94375,
    dec: 28.082778,
    magnitude: 2.42,
    skillId: "typescript",
  },
  {
    id: "markab",
    name: "Markab",
    designation: "Alpha Pegasi",
    hipparcosId: 113963,
    ra: 346.190417,
    dec: 15.205278,
    magnitude: 2.49,
    skillId: "python",
  },
  {
    id: "algenib",
    name: "Algenib",
    designation: "Gamma Pegasi",
    hipparcosId: 1067,
    ra: 3.309167,
    dec: 15.183611,
    magnitude: 2.83,
    skillId: "c",
  },
];

const greatSquareConnections = [
  { from: "alpheratz", to: "scheat" },
  { from: "scheat", to: "markab" },
  { from: "markab", to: "algenib" },
  { from: "algenib", to: "alpheratz" },
];

// ==================== FRONTEND DEVELOPMENT — TEAPOT OF SAGITTARIUS ====================
const teapotStars = [
  {
    id: "kaus-australis",
    name: "Kaus Australis",
    designation: "Epsilon Sagittarii",
    hipparcosId: 90185,
    ra: 276.042917,
    dec: -34.384722,
    magnitude: 1.85,
    skillId: "html5",
  },
  {
    id: "nunki",
    name: "Nunki",
    designation: "Sigma Sagittarii",
    hipparcosId: 92855,
    ra: 283.81625,
    dec: -26.296667,
    magnitude: 2.02,
    skillId: "css3",
  },
  {
    id: "ascella",
    name: "Ascella",
    designation: "Zeta Sagittarii",
    hipparcosId: 93506,
    ra: 285.652917,
    dec: -29.880278,
    magnitude: 2.6,
    skillId: "tailwind-css",
  },
  {
    id: "kaus-media",
    name: "Kaus Media",
    designation: "Delta Sagittarii",
    hipparcosId: 89931,
    ra: 275.24875,
    dec: -29.828056,
    magnitude: 2.7,
    skillId: "react",
  },
  {
    id: "kaus-borealis",
    name: "Kaus Borealis",
    designation: "Lambda Sagittarii",
    hipparcosId: 90496,
    ra: 276.9925,
    dec: -25.421667,
    magnitude: 2.81,
    skillId: "react-router",
  },
  {
    id: "alnasl",
    name: "Alnasl",
    designation: "Gamma Sagittarii",
    hipparcosId: 88635,
    ra: 271.452083,
    dec: -30.424167,
    magnitude: 2.99,
    skillId: "bootstrap",
  },
  {
    id: "phi-sagittarii",
    name: "Phi Sagittarii",
    designation: "Phi Sagittarii",
    hipparcosId: 92041,
    ra: 281.414167,
    dec: -26.990833,
    magnitude: 3.17,
    skillId: "framer-motion",
  },
  {
    id: "tau-sagittarii",
    name: "Tau Sagittarii",
    designation: "Tau Sagittarii",
    hipparcosId: 93864,
    ra: 286.735,
    dec: -27.670556,
    magnitude: 3.32,
    skillId: "nextjs",
  },
];

const teapotConnections = [
  { from: "tau-sagittarii", to: "nunki" },
  { from: "tau-sagittarii", to: "ascella" },
  { from: "nunki", to: "phi-sagittarii" },
  { from: "phi-sagittarii", to: "ascella" },
  { from: "phi-sagittarii", to: "kaus-borealis" },
  { from: "phi-sagittarii", to: "kaus-media" },
  { from: "kaus-borealis", to: "kaus-media" },
  { from: "kaus-media", to: "alnasl" },
  { from: "alnasl", to: "kaus-australis" },
  { from: "kaus-media", to: "kaus-australis" },
  { from: "ascella", to: "kaus-australis" },
];

// ==================== BACKEND & DATABASES — KEYSTONE OF HERCULES ====================
const keystoneStars = [
  {
    id: "zeta-herculis",
    name: "Zeta Herculis",
    designation: "Zeta Herculis",
    hipparcosId: 81693,
    ra: 250.321667,
    dec: 31.603056,
    magnitude: 2.81,
    skillId: "mongodb",
  },
  {
    id: "pi-herculis",
    name: "Pi Herculis",
    designation: "Pi Herculis",
    hipparcosId: 84380,
    ra: 258.761667,
    dec: 36.809167,
    magnitude: 3.16,
    skillId: "sql",
  },
  {
    id: "eta-herculis",
    name: "Eta Herculis",
    designation: "Eta Herculis",
    hipparcosId: 81833,
    ra: 250.724167,
    dec: 38.922222,
    magnitude: 3.53,
    skillId: "postgresql",
  },
  {
    id: "epsilon-herculis",
    name: "Epsilon Herculis",
    designation: "Epsilon Herculis",
    hipparcosId: 83207,
    ra: 255.0725,
    dec: 30.926389,
    magnitude: 3.92,
    skillId: "prisma",
  },
];

const keystoneConnections = [
  { from: "zeta-herculis", to: "pi-herculis" },
  { from: "pi-herculis", to: "eta-herculis" },
  { from: "eta-herculis", to: "epsilon-herculis" },
  { from: "epsilon-herculis", to: "zeta-herculis" },
];

// ==================== AI-ASSISTED WORKFLOW — WINTER HEXAGON ====================
const winterHexagonStars = [
  {
    id: "capella",
    name: "Capella",
    designation: "Alpha Aurigae",
    hipparcosId: 24608,
    ra: 79.1725,
    dec: 45.998056,
    magnitude: 0.08,
    skillId: "chatgpt",
  },
  {
    id: "aldebaran",
    name: "Aldebaran",
    designation: "Alpha Tauri",
    hipparcosId: 21421,
    ra: 68.98,
    dec: 16.509167,
    magnitude: 0.87,
    skillId: "claude",
  },
  {
    id: "rigel",
    name: "Rigel",
    designation: "Beta Orionis",
    hipparcosId: 24436,
    ra: 78.634583,
    dec: -8.201667,
    magnitude: 0.12,
    skillId: "gemini",
  },
  {
    id: "sirius",
    name: "Sirius",
    designation: "Alpha Canis Majoris",
    hipparcosId: 32349,
    ra: 101.287083,
    dec: -16.716111,
    magnitude: -1.46,
    skillId: "github-copilot",
  },
  {
    id: "procyon",
    name: "Procyon",
    designation: "Alpha Canis Minoris",
    hipparcosId: 37279,
    ra: 114.825417,
    dec: 5.225,
    magnitude: 0.38,
    skillId: "grok",
  },
  {
    id: "pollux",
    name: "Pollux",
    designation: "Beta Geminorum",
    hipparcosId: 37826,
    ra: 116.32875,
    dec: 28.026111,
    magnitude: 1.14,
    skillId: "antigravity",
  },
];

const winterHexagonConnections = [
  { from: "capella", to: "aldebaran" },
  { from: "aldebaran", to: "rigel" },
  { from: "rigel", to: "sirius" },
  { from: "sirius", to: "procyon" },
  { from: "procyon", to: "pollux" },
  { from: "pollux", to: "capella" },
];

// ==================== TOOLS & PLATFORMS — SICKLE OF LEO ====================

const sickleStars = [
  {
    id: "regulus",
    name: "Regulus",
    designation: "Alpha Leonis",
    hipparcosId: 49669,
    ra: 152.092917,
    dec: 11.967222,
    magnitude: 1.35,
    skillId: "git",
  },
  {
    id: "eta-leonis",
    name: "Eta Leonis",
    designation: "Eta Leonis",
    hipparcosId: 49583,
    ra: 151.833333,
    dec: 16.762778,
    magnitude: 3.52,
    skillId: "github",
  },
  {
    id: "algieba",
    name: "Algieba",
    designation: "Gamma Leonis",
    hipparcosId: 50583,
    ra: 154.992917,
    dec: 19.841667,
    magnitude: 2.61,
    skillId: "vite",
  },
  {
    id: "adhafera",
    name: "Adhafera",
    designation: "Zeta Leonis",
    hipparcosId: 50335,
    ra: 154.1725,
    dec: 23.417222,
    magnitude: 3.44,
    skillId: "figma",
  },
  {
    id: "rasalas",
    name: "Rasalas",
    designation: "Mu Leonis",
    hipparcosId: 48455,
    ra: 148.190833,
    dec: 26.006944,
    magnitude: 3.88,
    skillId: "vercel",
  },
  {
    id: "epsilon-leonis",
    name: "Epsilon Leonis",
    designation: "Epsilon Leonis",
    hipparcosId: 47908,
    ra: 146.462917,
    dec: 23.774167,
    magnitude: 2.98,
    skillId: "netlify",
  },
];

const sickleConnections = [
  { from: "regulus", to: "eta-leonis" },
  { from: "eta-leonis", to: "algieba" },
  { from: "algieba", to: "adhafera" },
  { from: "adhafera", to: "rasalas" },
  { from: "rasalas", to: "epsilon-leonis" },
];

// ==================== COMPLETE CONSTELLATION DEFINITIONS ====================
export const constellations: AsterismDefinition[] = [
  {
    id: "languages",
    name: "Great Square of Pegasus",
    parentConstellation: "Pegasus",
    subtitle: "The languages behind my code.",
    stars: greatSquareStars,
    connections: greatSquareConnections,
    source: starCatalogue,
  },
  {
    id: "frontend",
    name: "Teapot of Sagittarius",
    parentConstellation: "Sagittarius",
    subtitle: "Building interactive user experiences.",
    stars: teapotStars,
    connections: teapotConnections,
    source: starCatalogue,
  },
  {
    id: "backend",
    name: "Keystone of Hercules",
    parentConstellation: "Hercules",
    subtitle: "Working with data and backend technologies.",
    stars: keystoneStars,
    connections: keystoneConnections,
    source: starCatalogue,
  },
  {
    id: "ai-workflow",
    name: "Winter Hexagon",
    parentConstellation: "Multiple constellations",
    subtitle: "AI tools that support my development process.",
    stars: winterHexagonStars,
    connections: winterHexagonConnections,
    source: starCatalogue,
  },
  {
    id: "tools",
    name: "Sickle of Leo",
    parentConstellation: "Leo",
    subtitle: "Tools I use throughout development.",
    stars: sickleStars,
    connections: sickleConnections,
    source: starCatalogue,
  },
];
