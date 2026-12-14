import React, { useRef, useState } from "react";
import { Animated, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

// URL server đã deploy trên Vercel
const API_URL = "https://random-number-server-six.vercel.app";

// Mã thiết bị ngẫu nhiên cho mỗi lần mở app
const DEVICE = "app-" + Math.random().toString(36).slice(2, 8);

export default function App() {
  const [number, setNumber] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scale = useRef(new Animated.Value(1)).current;

  const spin = async () => {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(`${API_URL}/api/spin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ device: DEVICE }),
      });
      if (!r.ok) throw new Error();
      const s = await r.json();
      setNumber(s.number);
      setHistory((h) => [s, ...h].slice(0, 30));
      scale.setValue(0.5);
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    } catch {
      setError("Không kết nối được server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>🎲 Quay số 1–100</Text>
      <Animated.Text style={[s.big, { transform: [{ scale }] }]}>{number ?? "?"}</Animated.Text>
      <Pressable style={[s.btn, loading && { opacity: 0.5 }]} onPress={spin} disabled={loading}>
        <Text style={s.btnText}>{loading ? "Đang quay…" : "QUAY"}</Text>
      </Pressable>
      {!!error && <Text style={s.err}>{error}</Text>}
      <Text style={s.h}>Lịch sử phiên này</Text>
      <FlatList
        style={{ alignSelf: "stretch" }}
        data={history}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <View style={s.row}>
            <Text style={s.rowNum}>{item.number}</Text>
            <Text style={s.rowTime}>{new Date(item.at).toLocaleTimeString()}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0f172a", alignItems: "center", paddingTop: 60, paddingHorizontal: 24 },
  title: { color: "#e2e8f0", fontSize: 24, fontWeight: "700" },
  big: { color: "#38bdf8", fontSize: 120, fontWeight: "800", marginVertical: 24 },
  btn: { backgroundColor: "#38bdf8", paddingVertical: 16, paddingHorizontal: 64, borderRadius: 999 },
  btnText: { color: "#0f172a", fontSize: 20, fontWeight: "800" },
  err: { color: "#f87171", marginTop: 12 },
  h: { color: "#94a3b8", marginTop: 28, marginBottom: 8, alignSelf: "flex-start" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#334155" },
  rowNum: { color: "#e2e8f0", fontWeight: "700", fontSize: 16 },
  rowTime: { color: "#94a3b8" },
});

  };

  return (
    <SafeAreaView style={s.root}>
      <Text style={s.title}>🎲 Quay số 1–100</Text>
      <Animated.Text style={[s.big, { transform: [{ scale }] }]}>{number ?? "?"}</Animated.Text>
      <Pressable style={[s.btn, loading && { opacity: 0.5 }]} onPress={spin} disabled={loading}>
        <Text style={s.btnText}>{loading ? "Đang quay…" : "QUAY"}</Text>
      </Pressable>
      {!!error && <Text style={s.err}>{error}</Text>}
      <Text style={s.h}>Lịch sử phiên này</Text>
      <FlatList
        style={{ alignSelf: "stretch" }}
        data={history}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <View style={s.row}>
            <Text style={s.rowNum}>{item.number}</Text>
            <Text style={s.rowTime}>{new Date(item.at).toLocaleTimeString()}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0f172a", alignItems: "center", paddingTop: 60, paddingHorizontal: 24 },
  title: { color: "#e2e8f0", fontSize: 24, fontWeight: "700" },
  big: { color: "#38bdf8", fontSize: 120, fontWeight: "800", marginVertical: 24 },
  btn: { backgroundColor: "#38bdf8", paddingVertical: 16, paddingHorizontal: 64, borderRadius: 999 },
  btnText: { color: "#0f172a", fontSize: 20, fontWeight: "800" },
  err: { color: "#f87171", marginTop: 12 },
  h: { color: "#94a3b8", marginTop: 28, marginBottom: 8, alignSelf: "flex-start" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#334155" },
  rowNum: { color: "#e2e8f0", fontWeight: "700", fontSize: 16 },
  rowTime: { color: "#94a3b8" },
});
