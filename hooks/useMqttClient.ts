// hooks/useMqttClient.ts
import { Client, Message } from "paho-mqtt";
import { useEffect, useRef, useState } from "react";

export const useMqttClient = () => {
  const clientRef = useRef<Client | null>(null);
  const [lastMessage, setLastMessage] = useState<{
    topic: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const clientID = `my-smart-home-${Math.random().toString(16).slice(2, 8)}`;

    const client = new Client(
      "wss://j0630061.ala.us-east-1.emqxsl.com:8084/mqtt",
      clientID
    );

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
      userName: "model1",
      password: "Mfx616702!",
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
