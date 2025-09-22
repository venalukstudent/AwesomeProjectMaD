import React, {useState} from 'react';
import {Text, StyleSheet, View, TouchableOpacity} from 'react-native';
import Button from './components/Button';
import TextInput from './components/TextInput';
import Title from './components/Title';

const Exercise5 = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [title, SetTitle] = useState('');

  // Fungsi callback tambahan
  const onSignIn = () => {
    SetTitle('Welcome');
    console.log(title);
  };

  const handleLogin = () => {};

  const handleGoogleSignIn = () => {};

  const handleFacebookSignIn = () => {};

  const handleAppleSignIn = () => {};

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Header - Using Title Component */}
        <Title
          title="Welcome"
          subtitle="Silakan masuk ke akun Anda"
          spacing="medium"
          alignment="center"
        />

        {/* Form */}
        <View style={styles.form}>
          {/* Username Input - Using TextInput Component */}
          <TextInput
            label="Username"
            placeholder="Masukkan username anda"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Password Input - Using TextInput Component */}
          <TextInput
            label="Password"
            placeholder="Masukkan password kamu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText}>Lupa Password?</Text>
          </TouchableOpacity>

          {/* Sign In Button - Using Button Component */}
          <Button title="Sign In" onPress={handleLogin} variant="primary" />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>atau</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons - Using Button Component */}
          <View style={styles.socialContainer}>
            <Button
              title="Sign in with Google"
              onPress={handleGoogleSignIn}
              variant="google"
              onSignIn={onSignIn}
            />

            <Button
              title="Sign in with Facebook"
              onPress={handleFacebookSignIn}
              variant="facebook"
              onSignIn={onSignIn}
            />

            <Button
              title="Sign in with Apple"
              onPress={handleAppleSignIn}
              variant="apple"
              onSignIn={onSignIn}
            />
          </View>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Belum punya akun? </Text>
            <TouchableOpacity>
              <Text style={styles.registerLink}>Daftar di sini</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  form: {
    width: '100%',
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 32,
    marginTop: -8,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '500',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    fontSize: 14,
    color: '#666666',
    marginHorizontal: 16,
  },
  socialContainer: {
    marginBottom: 24,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  registerText: {
    fontSize: 14,
    color: '#666666',
  },
  registerLink: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
});

export default Exercise5;
