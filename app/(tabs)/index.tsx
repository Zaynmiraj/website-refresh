import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Card, Divider, IconButton, List, ProgressBar, Text, TextInput } from 'react-native-paper';
import { useThemeContext } from '../context/ThemeContext';

export default function HomeScreen() {
  const [url, setUrl] = useState('https://example.com');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [intervalMinutes, setIntervalMinutes] = useState(5);
  const [refreshHistory, setRefreshHistory] = useState<string[]>([]);
  const { isDark, toggleTheme } = useThemeContext();
  const router = useRouter();

  const fetchWebsite = async () => {
    setLoading(true);
    try {
      const res = await fetch(url);
      const now = new Date().toLocaleTimeString();
      const result = res.ok
        ? `✅ Success at ${now}`
        : `❌ Failed (${res.status}) at ${now}`;
      setStatus(result);
      setRefreshHistory((prev) => [result, ...prev.slice(0, 4)]);
    } catch (e) {
      const err = `⚠️ Error at ${new Date().toLocaleTimeString()}`;
      setStatus(err);
      setRefreshHistory((prev) => [err, ...prev.slice(0, 4)]);
    }
    setLoading(false);
  };

  useEffect(() => {
    const interval = setInterval(fetchWebsite, intervalMinutes * 60 * 1000);
    return () => clearInterval(interval);
  }, [url, intervalMinutes]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Card style={{ padding: 16 }}>
        <Text variant="titleLarge" style={{ marginBottom: 8 }}>🌐 Website Refresher</Text>

        <TextInput
          label="Website URL"
          value={url}
          onChangeText={setUrl}
          mode="outlined"
          style={{ marginBottom: 12 }}
        />

        <Button
          mode="contained"
          onPress={fetchWebsite}
          icon="refresh"
          loading={loading}
          disabled={loading}
        >
          Refresh Now
        </Button>

        {loading && <ProgressBar indeterminate style={{ marginTop: 12 }} />}
        {!loading && status && (
          <Text style={{ marginTop: 12, fontWeight: '600' }}>{status}</Text>
        )}
      </Card>

      <Card style={{ marginTop: 20, padding: 16 }}>
        <Text variant="titleMedium" style={{ marginBottom: 8 }}>⏱ Refresh Frequency</Text>
        <Text>Every {intervalMinutes} minute(s)</Text>
        <Button
          mode="outlined"
          style={{ marginTop: 10 }}
          onPress={() =>
            setIntervalMinutes((m) => (m >= 30 ? 1 : m + 1))
          }
        >
          Increase Interval
        </Button>
      </Card>

      <Card style={{ marginTop: 20, padding: 16 }}>
        <Text variant="titleMedium" style={{ marginBottom: 8 }}>📜 Recent Refresh Logs</Text>
        {refreshHistory.length === 0 ? (
          <Text>No refreshes yet.</Text>
        ) : (
          refreshHistory.map((item, i) => (
            <List.Item
              key={i}
              title={item}
              left={() => <List.Icon icon="history" />}
            />
          ))
        )}
      </Card>

      <Divider style={{ marginVertical: 20 }} />

      <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
        <Button mode="outlined" icon="cog" onPress={() => router.push('/settings')}>
          Settings
        </Button>
        <Button mode="outlined" icon="account" onPress={() => router.push('/contact')}>
          Contact
        </Button>
        <IconButton
          icon={isDark ? 'white-balance-sunny' : 'moon-waning-crescent'}
          onPress={toggleTheme}
        />
      </View>
    </ScrollView>
  );
}
