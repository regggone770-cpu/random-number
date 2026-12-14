import React, { useRef, useState } from "react";
import { Animated, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";


// Sau khi deploy Vercel, đổi thành URL thật, ví dụ https://quay-so.vercel.app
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
