import type { SkillGroup } from "@/types/portfolio";

// Tambah status "learning" atau "used" setelah dikonfirmasi. Tanpa status = netral.
export const skills: SkillGroup[] = [
  {
    category: { id: "Frontend", en: "Frontend" },
    items: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    category: { id: "Backend", en: "Backend" },
    items: [{ name: "PHP" }, { name: "Laravel" }, { name: "Node.js" }],
  },
  { category: { id: "Database", en: "Database" }, items: [{ name: "MySQL" }, { name: "MariaDB" }] },
  {
    category: { id: "Pengembangan Mobile", en: "Mobile Development" },
    items: [{ name: "Flutter" }, { name: "Dart" }],
  },
  {
    category: { id: "Peralatan & Lingkungan", en: "Tools & Environment" },
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "Visual Studio Code" },
      { name: "Linux" },
      { name: "Figma" },
    ],
  },
];
