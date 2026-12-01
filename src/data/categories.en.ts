import type { EnCategoryCopy } from "./en-catalog/types";

/**
 * 13 个分类的英文名称与简介（ticket #95）。中文分类定义仍在
 * `src/data/categories.ts` 且保持不变；这里只补英文列。
 */
export const enCategoryCopy: Readonly<Record<string, EnCategoryCopy>> = {
  nav: {
    label: "Directory & Reference",
    description: "Lookup tables for developers, networks, and public resources",
  },
  pdf: {
    label: "PDF Tools",
    description: "Merge, split, and edit PDF files in your browser",
  },
  image: {
    label: "Images",
    description: "Compress, convert, and edit images in your browser",
  },
  media: {
    label: "Audio & Video",
    description: "Process audio, video, and subtitles in your browser",
  },
  dev: {
    label: "Text & Developer",
    description: "Text processing, data formats, and developer helpers",
  },
  chinese: {
    label: "Chinese Language",
    description: "Chinese characters, pinyin, honorifics, and language-learning tools",
  },
  life: {
    label: "Everyday & Chores",
    description: "Daily calculators, efficiency helpers, printing, and everyday lookups",
  },
  finance: {
    label: "Finance & Calculators",
    description: "Loan, tax, investment, and spending calculators",
  },
  css: {
    label: "CSS Generators",
    description: "Visually generate common CSS code and effects",
  },
  ee: {
    label: "Electronics",
    description: "Circuit calculators such as Ohm's law and dividers, with SI-notation input",
  },
  electrician: {
    label: "Electrician Tools",
    description:
      "Browser-local estimates for low-voltage wiring, ampacity, voltage drop, protective devices, and lighting",
  },
  electrical: {
    label: "Electrical Engineering",
    description:
      "Browser-local estimates for building and industrial power: loads, transformers, short circuits, and grounding",
  },
  puzzle: {
    label: "Puzzles",
    description: "Brain-training and puzzle tools you can play in your browser",
  },
};
