// src/data/devices.ts

import { Ionicons } from "@expo/vector-icons";

export interface DeviceProps {
  id: string;
  name: string;
  location: string;
  isActive: boolean;
  symbolName: keyof typeof Ionicons.glyphMap;
}

export const initialDevices: DeviceProps[] = [
  {
    id: "priz_01",
    name: "Modem",
    location: "Oturma Odası",
    isActive: true,
    symbolName: "wifi-outline",
  },
  {
    id: "61",
    name: "Bilgisayar",
    location: "Çalışma Odası",
    isActive: true,
    symbolName: "laptop-outline",
  },
  {
    id: "62",
    name: "Televizyon",
    location: "Oturma Odası",
    isActive: false,
    symbolName: "tv-outline",
  },
  {
    id: "63",
    name: "Yatak Aydınlatması",
    location: "Yatak Odası",
    isActive: true,
    symbolName: "bulb-outline",
  },
  {
    id: "64",
    name: "Playstation",
    location: "Çocuk Odası",
    isActive: false,
    symbolName: "tv-outline",
  },
];
