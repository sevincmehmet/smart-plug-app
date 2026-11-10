# Smart Plug — Akıllı Priz Mobil Uygulaması

**Akıllı prizleri gerçek zamanlı kontrol eden, Expo (React Native) ile geliştirilmiş IoT mobil uygulaması. Cihazla iletişim MQTT üzerinden.**

Arayüz tasarımı (UI/UX) ve mobil uygulama bana ait.

## Ekran görüntüleri

| | | | |
|---|---|---|---|
| <img width="200" src="https://github.com/user-attachments/assets/1f9505df-2104-4f94-a442-9b921e6798b2" /> | <img width="200" src="https://github.com/user-attachments/assets/154c4229-d561-42f4-9485-4b7b41e670fc" /> | <img width="200" src="https://github.com/user-attachments/assets/c222e54f-3d10-488d-9e23-717fc68d6044" /> | <img width="200" src="https://github.com/user-attachments/assets/c9bbfda9-bd0d-4efe-94cd-1bec7fadf99f" /> |
| <img width="200" src="https://github.com/user-attachments/assets/9546106f-e567-4e87-8ed2-30d78bbd453c" /> | <img width="200" src="https://github.com/user-attachments/assets/c20b818e-335b-40da-b1f3-72b5a19aeeed" /> | <img width="200" src="https://github.com/user-attachments/assets/2c59962a-62b1-4079-9452-30fc0664bb0c" /> | <img width="200" src="https://github.com/user-attachments/assets/a298c8a5-bd05-498e-85d5-ee65aa83c859" /> |

## Özellikler

- **Gerçek zamanlı kontrol:** Prizi açıp kapatma; komutlar `kontrol/priz_01` konusuna yayınlanıyor, cihaz durumu `durum/` ve `status/` konularından anlık okunuyor (MQTT over WebSocket, TLS)
- **Cihaz ekleme sihirbazı:** Bluetooth ve konum izni, cihaz bulma, isim ve ikon seçme, ışık kontrolü adımları
- **Panel ve cihaz detayı:** Cihaz durumları, açık/koyu tema, Lottie animasyonları
- **Dosya tabanlı yönlendirme:** Expo Router ile sekmeli yapı

## Mimari

```
app/                 Expo Router ekranları: sekmeler (panel, keşfet, ayarlar), cihaz ekleme, cihaz detayı
components/          Arayüz bileşenleri, cihaz ekleme adımları (stepItems/)
hooks/useMqttClient  MQTT bağlantısı: bağlanma, abone olma, yayınlama, son mesaj durumu
```

## Çalıştırma

```bash
npm install
cp .env.example .env     # kendi MQTT broker adresini ve bilgilerini yaz
npx expo start
```

Bir MQTT broker'ı gerekir (ör. EMQX Cloud, HiveMQ ya da yerelde Mosquitto). Not: `EXPO_PUBLIC_` değişkenleri uygulama paketine gömülür; gerçek bir üründe cihaz başına kısıtlı yetkili kimlik bilgileri ya da bir backend üzerinden token kullanılmalı.

## Teknolojiler

Expo · React Native · TypeScript · Expo Router · MQTT (paho-mqtt) · Lottie
