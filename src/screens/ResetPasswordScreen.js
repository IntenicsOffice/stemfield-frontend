import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    ActivityIndicator,
    Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { postResetPassword } from '../../controller/CommonController';

export default function ResetPasswordScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const email = route.params?.email || '';

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleResetPassword = async () => {
        if (!newPassword || !confirmPassword) {
            setError('Please fill in both password fields');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await postResetPassword({
                email: email,
                newPassword: newPassword,
            });

            if (response?.status === 200 || response?.success) {
                setSuccess(true);
            } else {
                setError(response?.message || 'Failed to reset password. Please try again.');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Success Screen
    if (success) {
        return (
            <SafeAreaProvider style={styles.container}>
                <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
                <View style={styles.background}>
                    <View style={styles.content}>
                        <View style={styles.card}>
                            <Text style={styles.successIcon}>🎉</Text>
                            <Text style={styles.successTitle}>Password Reset Successful!</Text>
                            <Text style={styles.successSubtitle}>
                                Your password has been updated successfully.{'\n'}
                                You can now login with your new password.
                            </Text>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={() => navigation.navigate('Login')}
                            >
                                <Text style={styles.buttonText}>Go to Login</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaProvider>
        );
    }

    // Main Reset Password Screen
    return (
        <SafeAreaProvider style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

            <View style={styles.background}>
                {/* Decorative Circles */}
                <View style={styles.circle1} />
                <View style={styles.circle2} />

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardAvoid}
                >
                    <View style={styles.content}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Image
                                source={require('../../assets/images/logo.png')}
                                style={styles.logo}
                            />
                            <Text style={styles.tagline}>Learn • Grow • Succeed ✨</Text>
                        </View>

                        {/* Card */}
                        <View style={styles.card}>
                            <Text style={styles.title}>Set New Password</Text>
                            <Text style={styles.subtitle}>for {email}</Text>

                            {error ? <Text style={styles.errorText}>{error}</Text> : null}

                            <TextInput
                                style={styles.input}
                                placeholder="New Password"
                                placeholderTextColor="#94a3b8"
                                value={newPassword}
                                onChangeText={setNewPassword}
                                secureTextEntry
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Confirm New Password"
                                placeholderTextColor="#94a3b8"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                            />

                            <TouchableOpacity
                                style={[styles.button, loading && styles.buttonDisabled]}
                                onPress={handleResetPassword}
                                disabled={loading}
                                activeOpacity={0.85}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" size="small" />
                                ) : (
                                    <Text style={styles.buttonText}>Update Password</Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.backContainer}
                                onPress={() => navigation.goBack()}
                            >
                                <Text style={styles.backText}>← Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </SafeAreaProvider>
    );
}

/* ====================== STYLES ====================== */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    background: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    circle1: {
        position: 'absolute',
        top: -80,
        right: -60,
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: '#bae6fd',
        opacity: 0.25,
    },
    circle2: {
        position: 'absolute',
        bottom: -100,
        left: -70,
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#7dd3fc',
        opacity: 0.18,
    },

    keyboardAvoid: { flex: 1 },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
    },

    header: {
        alignItems: 'center',
        marginBottom: 50,
    },
    logo: {
        width: 260,
        height: 105,
        resizeMode: 'contain',
    },
    tagline: {
        fontSize: 16.5,
        color: '#64748b',
        marginTop: 10,
        fontWeight: '500',
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 28,
        padding: 32,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.12,
        shadowRadius: 30,
        elevation: 25,
    },

    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1e2937',
        textAlign: 'center',
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15.5,
        color: '#64748b',
        textAlign: 'center',
        marginBottom: 32,
    },

    input: {
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 16,
        color: '#1e2937',
        fontSize: 16.5,
        marginBottom: 16,
        borderWidth: 1.2,
        borderColor: '#e2e8f0',
    },

    button: {
        backgroundColor: '#0ea5e9',
        borderRadius: 16,
        paddingVertical: 17,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#0ea5e9',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 15,
        elevation: 12,
    },
    buttonDisabled: {
        backgroundColor: '#94a3b8',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 17.5,
        fontWeight: '700',
    },

    errorText: {
        color: '#ef4444',
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 14.5,
    },

    backContainer: {
        alignSelf: 'center',
        marginTop: 30,
    },
    backText: {
        color: '#0284c8',
        fontSize: 15.5,
        fontWeight: '600',
    },

    /* Success State */
    successIcon: {
        fontSize: 70,
        marginBottom: 20,
    },
    successTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: '#1e2937',
        textAlign: 'center',
        marginBottom: 12,
    },
    successSubtitle: {
        fontSize: 16,
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 30,
    },
});