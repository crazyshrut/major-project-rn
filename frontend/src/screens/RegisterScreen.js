import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { register } from '../services/api';

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student'); // Default to student

    const handleRegister = async () => {
        try {
            await register(name, email, password, role);
            Alert.alert('Success', 'Registered successfully! Please login.');
            navigation.navigate('Login');
        } catch (error) {
            Alert.alert('Registration Failed', error.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register</Text>
            <TextInput
                style={styles.input}
                placeholder="Name"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            {/* Simple Role Toggler for Demo Purpose */}
            <View style={styles.roleContainer}>
                <Text>Register as: </Text>
                <TouchableOpacity onPress={() => setRole('student')}>
                    <Text style={[styles.roleBtn, role === 'student' && styles.activeRole]}>Student</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setRole('admin')}>
                    <Text style={[styles.roleBtn, role === 'admin' && styles.activeRole]}>Admin</Text>
                </TouchableOpacity>
            </View>

            <Button title="Register" onPress={handleRegister} />
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.link}>Already have an account? Login</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
    link: { marginTop: 15, color: 'blue', textAlign: 'center' },
    roleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, justifyContent: 'center' },
    roleBtn: { padding: 10, borderWidth: 1, marginHorizontal: 5, borderRadius: 5 },
    activeRole: { backgroundColor: '#ddd' },
});

export default RegisterScreen;
