import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Link, router } from 'expo-router';
import { Mail, Lock } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useAuth } from '@/lib/auth';
import { useTheme } from '@/lib/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, error, loading, clearError, isAuthenticated } = useAuth();
  const { isDarkMode } = useTheme();
  const theme = isDarkMode ? Colors.dark : Colors.light;

  // If already authenticated, redirect to main app
  if (isAuthenticated && !loading) {
    router.replace('/(tabs)');
    return null;
  }

  const handleLogin = async () => {
    clearError();
    if (!email || !password) {
      return;
    }
    await login(email, password);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
          style={styles.headerImage}
        />
        <View style={styles.overlay} />
        <Text style={[styles.title, { color: Colors.light.white }]}>Campus Connect</Text>
        <Text style={[styles.subtitle, { color: Colors.light.white }]}>Your Academic Journey Starts Here</Text>
      </View>

      <View style={styles.form}>
        {error ? <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text> : null}
        
        <View style={[styles.inputContainer, { backgroundColor: theme.lightGray }]}>
          <Mail size={20} color={theme.mediumGray} />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Email"
            placeholderTextColor={theme.mediumGray}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={[styles.inputContainer, { backgroundColor: theme.lightGray }]}>
          <Lock size={20} color={theme.mediumGray} />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Password"
            placeholderTextColor={theme.mediumGray}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: baseColors.primary }]} 
          onPress={handleLogin} 
          disabled={loading || !email || !password}
        >
          {loading ? (
            <ActivityIndicator color={Colors.light.white} />
          ) : (
            <Text style={[styles.buttonText, { color: Colors.light.white }]}>Sign In</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.mediumGray }]}>Don't have an account? </Text>
          <Link href="/auth/signup" style={styles.signupLink}>
            <Text style={[styles.signupText, { color: baseColors.primary }]}>Sign Up</Text>
          </Link>
        </View>
      </View>
    </View>
  );
}

const baseColors = {
  primary: '#3A6EA5',
  error: '#EF4444',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 300,
    justifyContent: 'flex-end',
    padding: 24,
  },
  headerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  title: {
    fontFamily: Typography.fontFamily.heading.bold,
    fontSize: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.body,
    opacity: 0.8,
  },
  form: {
    flex: 1,
    padding: 24,
    paddingTop: 32,
  },
  errorText: {
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: Typography.fontFamily.body.medium,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 56,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  button: {
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  signupLink: {
    marginLeft: 4,
  },
  signupText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
});