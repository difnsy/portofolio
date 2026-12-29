import type { Profile, Locale } from "@/types/portfolio";

// Isi hanya data yang siap ditampilkan ke publik. Path aset dimulai dari public/.
export const profile: Profile = {
  fullName: "Dani Ijlal Fitriansyah",
  initials: "DIF",
  photo: undefined,
  email: undefined,
  whatsapp: undefined,
  linkedin: undefined,
  github: undefined,
  cv: undefined,
  location: undefined,
  role: { id: "Software Engineering Student", en: "Software Engineering Student" },
  introduction: {
    id: "Mahasiswa Rekayasa Perangkat Lunak di Universitas IPWIJA dengan minat pada pengembangan web dan teknologi.",
    en: "I study Software Engineering at Universitas IPWIJA, with a particular interest in web development and technology.",
  },
  biography: {
    id: "Saya tertarik pada cara perangkat lunak memecahkan masalah sehari-hari. Dari peminjaman kendaraan hingga pengaturan jadwal, saya senang memikirkan bagaimana sebuah alur bisa dibuat lebih sederhana bagi penggunanya.",
    en: "I’m interested in how software solves everyday problems. From vehicle loans to scheduling, I enjoy figuring out how to make a process simpler for the people who use it.",
  },
  goal: { id: "Software Engineer", en: "Software Engineer" },
  focus: { id: "Pengembangan web", en: "Web development" },
  interests: [
    { id: "Pengembangan web", en: "Web development" },
    { id: "Rekayasa perangkat lunak", en: "Software engineering" },
    { id: "Keamanan siber", en: "Cybersecurity" },
  ],
};

export const displayName = (locale: Locale) =>
  profile.fullName?.trim() || (locale === "id" ? "Nama Anda" : "Your Name");

const words = profile.fullName?.trim().split(/\s+/);
export const initials = (
  profile.initials?.trim() ||
  (words?.[0] ? words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "") : "NA")
)
  .toUpperCase()
  .slice(0, 3);
