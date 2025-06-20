import { Stack } from 'expo-router';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
import { ThemeProvider, useThemeContext } from './context/ThemeContext';

function AppLayoutInner() {
  const { isDark } = useThemeContext();
  const theme = isDark ? MD3DarkTheme : MD3LightTheme;

  return (
    <PaperProvider theme={theme}>
      <Stack screenOptions={{ headerShown: false }} />
    </PaperProvider>
  );
}

export default function AppLayout() {
  return (
    <ThemeProvider>
      <AppLayoutInner />
    </ThemeProvider>
  );
}
