// Alamat publik situs. Saat domain sendiri sudah disambungkan, isi NEXT_PUBLIC_SITE_URL
// di Vercel (contoh: https://domain-anda.com) lalu deploy ulang.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hoodtech-id.vercel.app").replace(/\/+$/, "");
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");
