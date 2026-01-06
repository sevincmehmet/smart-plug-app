import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

type Props = {
  isActive: boolean;
};

const BlinkingIndicator = ({}: Props) => {
  const [isGreen, setIsGreen] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGreen((prev) => !prev);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.socket}>
        <View style={styles.innerRing}></View>
        <View style={styles.middleRing}></View>

        {/* Delikler */}
        <View style={[styles.hole, styles.leftHole]} />
        <View style={[styles.hole, styles.rightHole]} />

        {/* Vida */}
        <View style={styles.bolt}></View>

        {/* GÖSTERGE IŞIĞI */}
        <View
          style={[
            styles.indicator,
            {
              backgroundColor: isGreen ? "#4CAF50" : "#FF9800",
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  socket: {
    width: 180,
    height: 180,
    borderRadius: 30,
    backgroundColor: "#ccbfbd",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  innerRing: {
    width: "60%",
    height: "60%",
    borderRadius: 15,
    position: "absolute",
    top: "20%",
    left: "20%",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.7)",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  middleRing: {
    width: "46%",
    height: "46%",
    borderRadius: 100,
    position: "absolute",
    top: "27%",
    left: "27%",
    backgroundColor: "#b3a7a5",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  hole: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#111",
    position: "absolute",
    top: "46%",
  },
  leftHole: {
    left: "36%",
  },
  rightHole: {
    right: "36%",
  },
  bolt: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#eee",
    position: "absolute",
    top: "46%",
    left: "46%",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.5)",
  },
  indicator: {
    position: "absolute",
    top: 18,
    left: 18,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#333",
  },
});

export default BlinkingIndicator;
