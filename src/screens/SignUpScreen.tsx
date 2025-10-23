import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, Button, Image, StyleSheet, ScrollView, Alert, ActivityIndicator, TouchableOpacity 
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Signup'>;
};

type User = {
  fullName: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  imageUri?: string | null;
};

const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Validation state for fields (optional)
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pick profile image
  const pickImage = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo' });
    if (result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri || null);
    }
  };

  // Simple field validation
  const validateFields = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!username.trim()) errs.username = 'Username is required';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Invalid email format';
    if (!phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    if (!password) errs.password = 'Password is required';
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Handle user signup
  const handleSignup = async () => {
    if (!validateFields()) return;

    setLoading(true);
    const newUser: User = {
      fullName: fullName.trim(),
      username: username.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      phoneNumber: phoneNumber.trim(),
      password,
      imageUri,
    };

    try {
      const existingUsers = JSON.parse((await AsyncStorage.getItem('@users')) || '[]');

      // Check for duplicate username or email
      const duplicate = existingUsers.find(
        (u: User) => u.username === newUser.username || u.email === newUser.email
      );

      if (duplicate) {
        Alert.alert('Signup Error', 'Username or email already exists.');
        setLoading(false);
        return;
      }

      // Save user
      const updatedUsers = [...existingUsers, newUser];
      await AsyncStorage.setItem('@users', JSON.stringify(updatedUsers));

      // Auto-login new user
      await AsyncStorage.setItem('@loggedUser', JSON.stringify(newUser));

      Alert.alert('Success', 'Account created successfully!');
      navigation.replace('Login');
    } catch (error) {
      console.error('Error saving user:', error);
      Alert.alert('Error', 'Something went wrong while saving your data.');
    } finally {
      setLoading(false);
    }
  };

  // Disable signup if any required field empty or passwords don't match
  const isFormValid =
    fullName.trim() &&
    username.trim() &&
    email.trim() &&
    /\S+@\S+\.\S+/.test(email) &&
    phoneNumber.trim() &&
    password &&
    confirmPassword &&
    password === confirmPassword;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Signup</Text>

        <TextInput
          style={[styles.input, errors.fullName && styles.inputError]}
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />
        {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

        <TextInput
          style={[styles.input, errors.username && styles.inputError]}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />
        {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <TextInput
          style={[styles.input, errors.phoneNumber && styles.inputError]}
          placeholder="Phone Number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />
        {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}

        <TextInput
          style={[styles.input, errors.password && styles.inputError]}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        <TextInput
          style={[styles.input, errors.confirmPassword && styles.inputError]}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />
        {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

        <View style={styles.imagePickerContainer}>
          <Button title="Pick Profile Image (Optional)" onPress={pickImage} />
          {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
        </View>

        <TouchableOpacity
          style={[styles.signupButton, !isFormValid && styles.signupButtonDisabled]}
          onPress={handleSignup}
          disabled={!isFormValid || loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.signupButtonText}>Register</Text>
          )}
        </TouchableOpacity>

        <View style={{ marginVertical: 15, alignItems: 'center' }}>
          <Text>Already have an account?</Text>
          <Button title="Go to Login" onPress={() => navigation.navigate('Login')} />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  container: {
    padding: 20,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 4, // shadow on android
    shadowColor: '#000', // shadow on ios
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 25,
    alignSelf: 'center',
    color: '#222',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  inputError: {
    borderColor: '#e53935',
  },
  errorText: {
    color: '#e53935',
    marginBottom: 8,
    marginLeft: 4,
  },
  imagePickerContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  image: {
    width: 110,
    height: 110,
    marginTop: 10,
    borderRadius: 55,
  },
  signupButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  signupButtonDisabled: {
    backgroundColor: '#a0cfff',
  },
  signupButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SignupScreen;
