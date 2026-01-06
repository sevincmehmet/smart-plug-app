const tintColorLight = "#3B82F6"; // blue-500
const tintColorDark = "#00547A"; // custom primary tone

export const Colors = {
  light: {
    text: "#0F172A", // slate-900
    background: "#F8F8F8", // slate-100
    tint: tintColorLight,
    icon: "#475569", // slate-600
    tabIconDefault: "#94A3B8", // slate-400
    tabIconSelected: tintColorLight,

    name: "Light Mode",
    type: "light",
    system: false,
    primaryColor: "#3B82F6", // blue-500
    light: "#fff", // blue-100
    borderColor: "#CBD5E1", // slate-300
    greyColor: "#94A3B8", // slate-400
    darkColor: "#1E293B", // slate-800
    semiDarkColor: "#334155", // slate-700
    secondary: "#BFDBFE", // blue-200
    accent: "#2563EB", // blue-600
    danger: "#DC2626", // red-600
    inactive: "#CBD5E1", // slate-300
    inactiveLight: "#E2E8F0", // slate-200
    active: "#3B82F6", // blue-500
    activeLight: "#60A5FA", // blue-400
    textSecondary: "#64748B", // slate-500
  },

  dark: {
    text: "#F9FAFB", // Neredeyse beyaz
    background: "#031A26", // #00547A tonuna uygun çok koyu ton
    tint: tintColorDark,
    icon: "#8E887E", // İkonlarda sekonder renk
    tabIconDefault: "#8E887E", // Sekonder tonu tab ikon default
    tabIconSelected: tintColorDark,

    name: "Night Mode",
    type: "dark",
    system: false,
    primaryColor: "#00547A", // Ana renk
    light: "#0A2C3D", // Hover veya daha açık varyantı
    borderColor: "#4A5E67", // Soğuk soft bir border
    greyColor: "#8E887E", // Sekonder/nötr ton
    darkColor: "#021117", // Çok koyu alanlar
    semiDarkColor: "#0F2D3A", // Daha açık koyu
    secondary: "#8E887E", // Sekonder
    accent: "#0080B3", // Accent için biraz daha canlı versiyon
    danger: "#EF4444", // Canlı kırmızı
    inactive: "#4B5563", // Gri
    inactiveLight: "#6B7280", // Daha açık gri
    active: "#00547A", // Ana aktif renk
    activeLight: "#0577A3", // Hover efekti için
    textSecondary: "#C5C5C5", // Sekonder metin
  },
};
