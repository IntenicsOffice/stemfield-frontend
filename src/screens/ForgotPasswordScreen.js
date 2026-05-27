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
import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { postForgotPasswordVerify } from '../../controller/CommonController'; 

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSendVerification = async () => {
        if (!email.trim()) {
            setError('Please enter your email');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await postForgotPasswordVerify({ email: email.trim().toLowerCase() });

            if (response?.status === 200 || response?.success) {
                setSuccess(true);
            } else {
                setError(response?.message || 'This email is not registered with us');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const goToResetPassword = () => {
        navigation.navigate('ResetPassword', { email }); // Pass email to next screen
    };

    return (
        <SafeAreaProvider style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

            <View style={styles.background}>
                <View style={styles.circle1} />
                <View style={styles.circle2} />

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardAvoid}
                >
                    <View style={styles.content}>
                        <View style={styles.header}>
                            <Image
                                source={require('../../assets/images/logo.png')}
                                style={styles.logo}
                            />
                            <Text style={styles.tagline}>Learn • Grow • Succeed ✨</Text>
                        </View>

                        <View style={styles.card}>
                            {!success ? (
                                <>
                                    <Text style={styles.title}>Forgot Password?</Text>
                                    <Text style={styles.subtitle}>
                                        Enter your registered email. We will verify it and allow you to set a new password.
                                    </Text>

                                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                                    <TextInput
                                        style={styles.input}
                                        placeholder="Email or User ID"
                                        placeholderTextColor="#94a3b8"
                                        value={email}
                                        onChangeText={setEmail}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoFocus
                                    />

                                    <TouchableOpacity
                                        style={[styles.button, loading && styles.buttonDisabled]}
                                        // onPress={handleSendVerification}
                                        onPress={()=> navigation.navigate('ResetPasswordScreen')}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <ActivityIndicator color="#fff" size="small" />
                                        ) : (
                                            <Text style={styles.buttonText}>Verify Email</Text>
                                        )}
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.backContainer}
                                        onPress={() =>  navigation.navigate('Login')}
                                    >
                                        <Text style={styles.backText}>← Back to Login</Text>
                                    </TouchableOpacity>
                                </>
                            ) : (
                                <View style={styles.successContainer}>
                                    <Text style={styles.successIcon}>✅</Text>
                                    <Text style={styles.successTitle}>Email Verified</Text>
                                    <Text style={styles.successSubtitle}>
                                        Your email has been verified successfully.{'\n'}
                                        You can now set a new password.
                                    </Text>

                                    <TouchableOpacity style={styles.button} onPress={goToResetPassword}>
                                        <Text style={styles.buttonText}>Set New Password</Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    background: { flex: 1, backgroundColor: '#f8fafc' },
    circle1: { position: 'absolute', top: -80, right: -60, width: 260, height: 260, borderRadius: 130, backgroundColor: '#bae6fd', opacity: 0.25 },
    circle2: { position: 'absolute', bottom: -100, left: -70, width: 300, height: 300, borderRadius: 150, backgroundColor: '#7dd3fc', opacity: 0.18 },
    keyboardAvoid: { flex: 1 },
    content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
    header: { alignItems: 'center', marginBottom: 50 },
    logo: { width: 260, height: 105, resizeMode: 'contain' },
    tagline: { fontSize: 16.5, color: '#64748b', marginTop: 10, fontWeight: '500' },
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
    title: { fontSize: 28, fontWeight: '700', color: '#1e2937', textAlign: 'center', marginBottom: 8 },
    subtitle: { fontSize: 15.5, color: '#64748b', textAlign: 'center', marginBottom: 32, lineHeight: 22 },
    input: {
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 16,
        color: '#1e2937',
        fontSize: 16.5,
        marginBottom: 20,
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
    buttonDisabled: { backgroundColor: '#94a3b8' },
    buttonText: { color: '#ffffff', fontSize: 17.5, fontWeight: '700' },
    errorText: { color: '#ef4444', textAlign: 'center', marginBottom: 20, fontSize: 14.5 },
    backContainer: { alignSelf: 'center', marginTop: 30 },
    backText: { color: '#0284c8', fontSize: 15.5, fontWeight: '600' },
    successContainer: { alignItems: 'center', paddingVertical: 20 },
    successIcon: { fontSize: 60, marginBottom: 20 },
    successTitle: { fontSize: 26, fontWeight: '700', color: '#1e2937', marginBottom: 12, textAlign: 'center' },
    successSubtitle: { fontSize: 16, color: '#64748b', textAlign: 'center', lineHeight: 24 },
});