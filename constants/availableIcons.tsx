import { Ionicons } from "@expo/vector-icons";

export const availableIcons: (keyof typeof Ionicons.glyphMap)[] = [
  "flash-outline",      // Elektrik, priz, güçle ilgili
  "bulb-outline",       // Aydınlatma, lamba, ışık için
  "tv-outline",         // Televizyon, salon prizi gibi
  "home-outline",       // Genel ev kullanımı için
  "phone-portrait-outline", // Telefon şarj cihazları için
  "cafe-outline",       // Mutfak cihazları (kahve makinesi, kettle vb)
  "laptop-outline",     // Ofis ekipmanları için
  "fitness-outline",    // Spor ekipmanları, cihazlar için
  "videocam-outline",   // Kamera, projektör gibi cihazlar için
  "cloud-outline",      // Akıllı cihazlar, IoT için
  "wifi-outline",       // Modem, internetle ilgili prizler için
  "battery-charging-outline", // Şarj, enerji takibi için
];
