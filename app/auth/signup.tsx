import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ActivityIndicator, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { Mail, Lock, User, Briefcase, GraduationCap } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useAuth, UserProfile } from '@/lib/auth';
import { useTheme } from '@/lib/theme';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [year, setYear] = useState('');
  
  const { signup, error, loading, clearError, isAuthenticated } = useAuth();
  const { isDarkMode } = useTheme();
  const theme = isDarkMode ? Colors.dark : Colors.light;

  // If already authenticated, redirect to main app
  if (isAuthenticated && !loading) {
    router.replace('/(tabs)');
    return null;
  }

  const handleSignup = async () => {
    clearError();
    
    // Validate form inputs
    if (!email || !password || !name) {
      alert('Please fill in all required fields (email, password, name)');
      return;
    }
    
    // Create profile object
    const profile: UserProfile = {
      displayName: name,
      role: role,
      year: year,
      photoURL: '' // Default empty, can be updated later
    };
    
    await signup(email, password, profile);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
          style={styles.headerImage}
        />
        <View style={styles.overlay} />
        <Text style={[styles.title, { color: Colors.light.white }]}>Join Campus Connect</Text>
        <Text style={[styles.subtitle, { color: Colors.light.white }]}>Create your account to get started</Text>
      </View>

      <View style={styles.form}>
        {error ? <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text> : null}

        {/* Name Input */}
        <View style={[styles.inputContainer, { backgroundColor: theme.lightGray }]}>
          <User size={20} color={theme.mediumGray} />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Full Name"
            placeholderTextColor={theme.mediumGray}
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Email Input */}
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

        {/* Password Input */}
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

        {/* Role Input (e.g., Major) */}
        <View style={[styles.inputContainer, { backgroundColor: theme.lightGray }]}>
          <Briefcase size={20} color={theme.mediumGray} />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Major (e.g., Computer Science)"
            placeholderTextColor={theme.mediumGray}
            value={role}
            onChangeText={setRole}
          />
        </View>

        {/* Year Input */}
        <View style={[styles.inputContainer, { backgroundColor: theme.lightGray }]}>
          <GraduationCap size={20} color={theme.mediumGray} />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Year (e.g., Year 3)"
            placeholderTextColor={theme.mediumGray}
            value={year}
            onChangeText={setYear}
          />
        </View>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: baseColors.primary }]} 
          onPress={handleSignup} 
          disabled={loading || !email || !password || !name}
        >
          {loading ? (
            <ActivityIndicator color={Colors.light.white} />
          ) : (
            <Text style={[styles.buttonText, { color: Colors.light.white }]}>Create Account</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.mediumGray }]}>Already have an account? </Text>
          <Link href="/auth/login" style={styles.loginLink}>
            <Text style={[styles.signupText, { color: baseColors.primary }]}>Sign In</Text>
          </Link>
        </View>
      </View>
    </ScrollView>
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
    height: 250,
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
    marginTop: 8,
  },
  buttonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  footerText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  loginLink: {
    marginLeft: 4,
  },
  signupText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
  },
});