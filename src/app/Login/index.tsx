import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import styles from './styles';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Erro', 'Por favor, insira um email válido');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter no mínimo 6 caracteres');
      return;
    }

    setLoading(true);
    try {
      // Simulando uma requisição de login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Aqui você pode integrar com Supabase ou outro serviço de autenticação
      Alert.alert('Sucesso', `Login realizado com sucesso! Bem-vindo, ${email}`);
      onLoginSuccess(email);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao fazer login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Erro', 'Por favor, insira um email válido');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter no mínimo 6 caracteres');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não correspondem');
      return;
    }

    setLoading(true);
    try {
      // Simulando uma requisição de cadastro
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Aqui você pode integrar com Supabase ou outro serviço de autenticação
      Alert.alert('Sucesso', 'Conta criada com sucesso! Faça login para continuar.');
      setIsSignUp(false);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      Alert.alert('Erro', 'Falha ao criar conta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>
          {isSignUp ? 'Criar conta' : 'Bem-vindo de volta!'}
        </Text>
        <Text style={styles.welcomeSubtitle}>
          {isSignUp
            ? 'Crie sua conta para começar a comprar'
            : 'Faça login para acessar sua conta'}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>✉️</Text>
            <TextInput
              style={styles.input}
              placeholder="E-mail"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              editable={!loading}
            />
          </View>
        </View>

        <View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />
          </View>
        </View>

        {isSignUp && (
          <View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirmar Senha"
                placeholderTextColor="#999"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                editable={!loading}
              />
            </View>
          </View>
        )}
      </View>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={isSignUp ? handleSignUp : handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginButtonText}>
          {loading ? 'Carregando...' : isSignUp ? 'Criar conta' : 'Entrar'}
        </Text>
      </TouchableOpacity>

      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>
          {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}
        </Text>
        <TouchableOpacity onPress={() => {
          setIsSignUp(!isSignUp);
          setEmail('');
          setPassword('');
          setConfirmPassword('');
        }} disabled={loading}>
          <Text style={styles.signupLink}>
            {isSignUp ? 'Fazer login' : 'Criar conta'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
