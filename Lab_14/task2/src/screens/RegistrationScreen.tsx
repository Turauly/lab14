import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

type FormState = {
  name: string;
  email: string;
  password: string;
};

type ErrorState = {
  email: string;
};

export default function RegistrationScreen() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<ErrorState>({
    email: '',
  });

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setForm((current) => ({ ...current, email: text }));

    if (text.length > 0 && !emailRegex.test(text)) {
      setErrors({ email: 'Invalid student email format' });
      return;
    }

    setErrors({ email: '' });
  };

  const handleRegister = () => {
    Keyboard.dismiss();

    if (!errors.email && form.email && form.password) {
      console.log('RegistrationPayload:', form);
      Alert.alert('Registration complete', `Welcome, ${form.name || 'student'}!`);
    }
  };

  const isDisabled = !form.email || !form.password || errors.email !== '';

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.headerArea}>
            <Text style={styles.title}>Welcome Abroad</Text>
            <Text style={styles.subtitle}>Enter your details to register</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Askar Almatov"
              placeholderTextColor="#999"
              value={form.name}
              onChangeText={(text) => setForm((current) => ({ ...current, name: text }))}
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>ALMAU Email</Text>
            <TextInput
              style={[styles.input, errors.email ? styles.inputError : null]}
              placeholder="id2024@almau.edu.kz"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
              value={form.email}
              onChangeText={validateEmail}
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Secure Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Min 8 characters"
              placeholderTextColor="#999"
              secureTextEntry
              returnKeyType="done"
              value={form.password}
              onChangeText={(text) => setForm((current) => ({ ...current, password: text }))}
            />
          </View>

          <TouchableOpacity
            style={[styles.btn, isDisabled ? styles.btnDisabled : null]}
            onPress={handleRegister}
            disabled={isDisabled}
          >
            <Text style={styles.btnText}>Create Account</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 30,
    justifyContent: 'center',
  },
  headerArea: {
    marginBottom: 40,
  },
  title: {
    marginBottom: 10,
    fontSize: 32,
    fontWeight: '800',
    color: '#111',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
  },
  input: {
    height: 55,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
  },
  inputError: {
    borderColor: '#dc3545',
    backgroundColor: '#fff8f8',
  },
  errorText: {
    marginTop: 5,
    fontSize: 12,
    color: '#dc3545',
  },
  btn: {
    marginTop: 20,
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0066cc',
    shadowColor: '#0066cc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  btnDisabled: {
    backgroundColor: '#a0c4e4',
    shadowOpacity: 0,
    elevation: 0,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
