import type { Project } from "@/types/portfolio";

// Urutan pertama menjadi proyek unggulan. Tambahkan status dan stack bila sudah pasti.
export const projects: Project[] = [
  {
    slug: "fleetdinas",
    title: "FleetDinas",
    category: "web",
    artwork: "fleet",
    summary: {
      id: "Sistem informasi peminjaman kendaraan dinas berbasis web.",
      en: "A web-based system for managing official vehicle loans.",
    },
    problem: {
      id: "Bagaimana mengatur peminjaman kendaraan dinas agar informasi peminjaman mudah ditelusuri?",
      en: "How can an organization keep track of requests to borrow its vehicles?",
    },
    solution: {
      id: "Mengelola informasi peminjaman kendaraan dinas melalui satu aplikasi web.",
      en: "Bring vehicle loan information together in a single web application.",
    },
    stack: [],
    gallery: [],
  },
  {
    slug: "ppdb-pesantren",
    title: "PPDB Pesantren",
    category: "web",
    artwork: "admission",
    summary: {
      id: "Sistem informasi pendaftaran peserta didik baru berbasis web untuk pesantren.",
      en: "An online admissions system for new students at an Islamic boarding school.",
    },
    problem: {
      id: "Bagaimana calon santri dapat mengikuti proses pendaftaran melalui web?",
      en: "How can prospective students apply to a boarding school online?",
    },
    solution: {
      id: "Menyediakan alur pendaftaran santri baru melalui aplikasi web.",
      en: "Provide a web application for new student registration.",
    },
    stack: [],
    gallery: [],
  },
  {
    slug: "meeting-room",
    title: "Meeting Room Booking System",
    category: "other",
    artwork: "meeting",
    summary: {
      id: "Sistem informasi ketersediaan dan pemesanan ruang rapat.",
      en: "A system for checking meeting room availability and making reservations.",
    },
    problem: {
      id: "Bagaimana mengetahui ruang yang tersedia sebelum membuat pemesanan?",
      en: "How can people check which rooms are free before making a booking?",
    },
    solution: {
      id: "Menghubungkan informasi ketersediaan ruangan dengan proses reservasi.",
      en: "Connect room availability information with the reservation process.",
    },
    stack: [],
    gallery: [],
  },
  {
    slug: "task-management",
    title: "Task Management System",
    category: "other",
    artwork: "task",
    summary: {
      id: "Aplikasi untuk mengelola tugas dan memantau tenggat waktu.",
      en: "An application for organizing tasks and keeping track of deadlines.",
    },
    problem: {
      id: "Bagaimana melihat tugas beserta tenggat waktunya dalam satu tempat?",
      en: "How can people keep their tasks and deadlines in one place?",
    },
    solution: {
      id: "Menyatukan daftar tugas dan informasi tenggat waktu dalam satu aplikasi.",
      en: "Keep tasks and due dates together in one application.",
    },
    stack: [],
    gallery: [],
  },
];
