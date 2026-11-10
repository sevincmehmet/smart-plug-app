// hooks/useMqttClient.ts
import { Client, Message } from "paho-mqtt";
import { useEffect, useRef, useState } from "react";

// Bağlantı bilgileri .env dosyasından gelir (bkz. .env.example). Koda ya da repoya yazmayın.
const MQTT_URL = process.env.EXPO_PUBLIC_MQTT_URL ?? "";
const MQTT_KULLANICI = process.env.EXPO_PUBLIC_MQTT_KULLANICI ?? "";
const MQTT_SIFRE = process.env.EXPO_PUBLIC_MQTT_SIFRE ?? "";

export const useMqttClient = () => {
  const clientRef = useRef<Client | null>(null);
  const [lastMessage, setLastMessage] = useState<{
    topic: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const clientID = `my-smart-home-${Math.random().toString(16).slice(2, 8)}`;

    const client = new Client(MQTT_URL, clientID);

    client.onConnectionLost = (responseObject) => {
      if (responseObject.errorCode !== 0) {
        console.log("❌ Bağlantı koptu:", responseObject.errorMessage);
      }
    };

    client.onMessageArrived = (message) => {
      // Örnek: cihazlar/priz_01/durum -> online
      setLastMessage({
        topic: message.destinationName,
        message: message.payloadString,
      });
    };

    client.connect({
      userName: MQTT_KULLANICI,
      password: MQTT_SIFRE,
      useSSL: true,
      reconnect: true,
      onSuccess: () => {
        console.log("✅ MQTT Bağlantısı başarılı");

        // Priz kontrolü için
        client.subscribe("kontrol/priz_01");
        client.subscribe("durum/priz_01");
        client.subscribe("status/priz_01");
      },
      onFailure: (err) => {
        console.log("❌ Bağlantı hatası:", err);
      },
    });

    clientRef.current = client;

    return () => {
      if (clientRef.current?.isConnected()) {
        clientRef.current.disconnect();
      }
    };
  }, []);

  const publish = (topic: string, payload: string) => {
    if (clientRef.current?.isConnected()) {
      const msg = new Message(payload);
      msg.destinationName = topic;
      clientRef.current.send(msg);
    } else {
      console.warn("MQTT client bağlı değil.");
    }
  };

  return { publish, lastMessage };
};
