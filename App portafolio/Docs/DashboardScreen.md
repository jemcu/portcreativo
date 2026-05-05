// mobile/src/screens/DashboardScreen.jsx
// ─────────────────────────────────────────
// App móvil con React Native + Expo
// ─────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://TU_IP_LOCAL:5000/api'; // Cambiar en producción

// Hook para llamadas API autenticadas
const useApi = () => {
  const call = async (method, path, body) => {
    const token = await AsyncStorage.getItem('token');
    const res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw await res.json();
    return res.json();
  };
  return { get: (p) => call('GET', p), post: (p, b) => call('POST', p, b) };
};

export default function DashboardScreen({ navigation }) {
  const api = useApi();
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/portfolios')
      .then((d) => setPortfolios(d.portfolios))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#0ea5e9" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mis Portafolios</Text>

        {portfolios.map((p) => (
          <TouchableOpacity key={p.id} style={styles.card}
            onPress={() => navigation.navigate('Editor', { id: p.id })}>
            <Text style={styles.cardTitle}>{p.title}</Text>
            <Text style={styles.cardSub}>{p.is_published ? '✅ Publicado' : '📝 Borrador'}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.button}
          onPress={() => navigation.navigate('Chat')}>
          <Text style={styles.buttonText}>🤖 Asistente IA</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#f8fafc', marginBottom: 20 },
  card: {
    backgroundColor: '#1e293b', borderRadius: 16,
    padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#334155',
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#f8fafc', marginBottom: 4 },
  cardSub: { fontSize: 13, color: '#94a3b8' },
  button: {
    backgroundColor: '#0ea5e9', borderRadius: 14,
    padding: 16, alignItems: 'center', marginTop: 20,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});