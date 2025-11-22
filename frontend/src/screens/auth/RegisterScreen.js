import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Feather } from '@expo/vector-icons';

import { login } from '../../store/slices/authSlice';
import { registerUser } from '../../services/authService';
import { registerSchema } from '../../utils/validation';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { getTheme } from '../../utils/theme';
import { useSelector } from 'react-redux';

const { width, height } = Dimensions.get('window');

const RegisterScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...userData } = data;
      const result = await registerUser(userData);
      
      // Automatically log the user in after successful registration
      dispatch(login(result));
      
      // Show success message
      Alert.alert(
        'Success', 
        'Account created successfully! You are now logged in.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Registration error:', error);
      
      // Provide more helpful error messages
      let errorMessage = error.message || 'Please check your information and try again';
      
      if (error.message?.includes('already registered') || error.message?.includes('already taken')) {
        if (error.field === 'username') {
          errorMessage = 'This username is already taken.\n\n💡 Try adding numbers or special characters to make it unique.';
        } else if (error.field === 'email') {
          errorMessage = 'This email is already registered.\n\n💡 Please use a different email address or try logging in instead.';
        } else {
          errorMessage = 'This username or email is already taken.\n\n💡 Try using different credentials or check if you already have an account.';
        }
      } else if (error.message?.includes('Network') || error.message?.includes('connection')) {
        errorMessage = 'Cannot connect to server. Please make sure your backend is running on http://localhost:3000';
      } else if (error.message?.includes('validation') || error.message?.includes('required')) {
        errorMessage = 'Please fill in all required fields correctly.';
      }
      
      Alert.alert(
        'Registration Failed', 
        errorMessage,
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
            <Feather name="user-plus" size={40} color={theme.primary} />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Create Account</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Join GrowUp and discover courses & events
          </Text>
        </View>

        {/* Form Section */}
        <View style={[styles.formContainer, { backgroundColor: theme.card }]}>
        <View style={styles.form}>
          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Username"
                placeholder="Choose a username"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.username?.message}
                icon="at-sign"
              />
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Email"
                placeholder="Enter your email"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.email?.message}
                keyboardType="email-address"
                autoCapitalize="none"
                icon="mail"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Password"
                placeholder="Create a password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry
                error={errors.password?.message}
                icon="lock"
              />
            )}
          />

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <InputField
                label="Confirm Password"
                placeholder="Confirm your password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry
                error={errors.confirmPassword?.message}
                icon="lock"
              />
            )}
          />

            <View style={styles.buttonContainer}>
          <Button
                title="Register"
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            style={styles.button}
                disabled={loading}
          />
            </View>
          </View>
        </View>

        {/* Footer Section */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity
              onPress={() => {
                console.log('RegisterScreen: Navigating to Login');
                navigation.navigate('Login');
              }}
              activeOpacity={0.7}
            >
              <Text style={[styles.linkText, { color: theme.primary }]}>
                Sign In
              </Text>
            </TouchableOpacity>
          </View>

        {/* Terms Section */}
        <View style={styles.termsContainer}>
          <Text style={[styles.termsText, { color: theme.textSecondary }]}>
            By creating an account, you agree to our{' '}
            <Text style={[styles.termsLink, { color: theme.primary }]}>
              Terms of Service
            </Text>
            {' '}and{' '}
            <Text style={[styles.termsLink, { color: theme.primary }]}>
              Privacy Policy
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  formContainer: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  form: {
    width: '100%',
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 10,
    width: '100%',
  },
  button: {
    width: '100%',
    minHeight: 50,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
  },
  termsContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  termsText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default RegisterScreen;
