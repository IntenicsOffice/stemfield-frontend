// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
//     KeyboardAvoidingView,
//     Platform,
//     StatusBar,
//     ActivityIndicator,
//     Image,
//     Dimensions,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { postLogin } from '../../controller/CommonController';

// const { width } = Dimensions.get('window');

// export default function LoginScreen() {
//     const navigation = useNavigation();

//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');

//     const handleLogin = async () => {
//         if (!email || !password) {
//             setError('Please fill in all fields');
//             return;
//         }
//         setError('');
//         setLoading(true);
//         try {
//             const formdata = { user_id: email, password: password };
//             const response = await postLogin(formdata);
//             console.log('postLogin------->>>>>>>', response)
//             if (response?.status === 200) {
//                 navigation.replace('Dashboard');
//             } else {
//                 setError('Invalid credentials');
//             }
//         } catch (err) {
//             setError('Something went wrong. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.container}>
//             <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

//             <KeyboardAvoidingView
//                 behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//                 style={{ flex: 1 }}
//                 keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
//             >
//                 <View style={styles.background}>
//                     {/* Soft decorative circles for depth */}
//                     <View style={styles.circle1} />
//                     <View style={styles.circle2} />

//                     <View style={styles.content}>
//                         {/* Header */}
//                         <View style={styles.header}>
//                             <Image
//                                 source={require('../../assets/images/logo.png')}
//                                 style={styles.logo}
//                             />
//                             <Text style={styles.tagline}>
//                                 Learn • Grow • Succeed ✨
//                             </Text>
//                         </View>

//                         {/* Clean White Card */}
//                         <View style={styles.card}>
//                             <Text style={styles.title}>Welcome Back</Text>
//                             <Text style={styles.subtitle}>
//                                 Sign in to continue your learning journey
//                             </Text>

//                             {error ? <Text style={styles.errorText}>{error}</Text> : null}

//                             <TextInput
//                                 style={styles.input}
//                                 placeholder="Email or User ID"
//                                 placeholderTextColor="#94a3b8"
//                                 value={email}
//                                 onChangeText={setEmail}
//                                 keyboardType="email-address"
//                                 autoCapitalize="none"
//                                 autoCorrect={false}
//                                 returnKeyType="next"
//                             />

//                             <TextInput
//                                 style={styles.input}
//                                 placeholder="Password"
//                                 placeholderTextColor="#94a3b8"
//                                 value={password}
//                                 onChangeText={setPassword}
//                                 secureTextEntry
//                                 returnKeyType="done"
//                             />

//                             <TouchableOpacity
//                                 style={[styles.button, loading && styles.buttonDisabled]}
//                                 onPress={handleLogin}
//                                 disabled={loading}
//                                 activeOpacity={0.85}
//                             >
//                                 {loading ? (
//                                     <ActivityIndicator color="#fff" size="small" />
//                                 ) : (
//                                     <Text style={styles.buttonText}>Sign In</Text>
//                                 )}
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 onPress={() => navigation.replace('ForgotPasswordScreen')}
//                                 style={styles.forgotContainer}
//                             >
//                                 <Text style={styles.forgotText}>Forgot Password?</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </KeyboardAvoidingView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#f8fafc',
//     },
//     background: {
//         flex: 1,
//         backgroundColor: '#f8fafc',
//     },

//     // Soft decorative elements
//     circle1: {
//         position: 'absolute',
//         top: -80,
//         right: -60,
//         width: 260,
//         height: 260,
//         borderRadius: 130,
//         backgroundColor: '#bae6fd',
//         opacity: 0.25,
//     },
//     circle2: {
//         position: 'absolute',
//         bottom: -100,
//         left: -70,
//         width: 300,
//         height: 300,
//         borderRadius: 150,
//         backgroundColor: '#7dd3fc',
//         opacity: 0.18,
//     },

//     content: {
//         flex: 1,
//         justifyContent: 'center',
//         paddingHorizontal: 24,
//     },

//     header: {
//         alignItems: 'center',
//         marginBottom: 50,
//     },
//     logo: {
//         width: 260,
//         height: 105,
//         resizeMode: 'contain',
//     },
//     tagline: {
//         fontSize: 16.5,
//         color: '#64748b',
//         marginTop: 10,
//         fontWeight: '500',
//     },

//     // Main Card
//     card: {
//         backgroundColor: '#ffffff',
//         borderRadius: 28,
//         padding: 32,
//         borderWidth: 1,
//         borderColor: '#e2e8f0',
//         shadowColor: '#64748b',
//         shadowOffset: { width: 0, height: 20 },
//         shadowOpacity: 0.12,
//         shadowRadius: 30,
//         elevation: 25,
//     },

//     title: {
//         fontSize: 30,
//         fontWeight: '700',
//         color: '#1e2937',
//         textAlign: 'center',
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 15.5,
//         color: '#64748b',
//         textAlign: 'center',
//         marginBottom: 32,
//         lineHeight: 22,
//     },

//     input: {
//         backgroundColor: '#f8fafc',
//         borderRadius: 16,
//         paddingHorizontal: 20,
//         paddingVertical: 16,
//         color: '#1e2937',
//         fontSize: 16.5,
//         marginBottom: 16,
//         borderWidth: 1.2,
//         borderColor: '#e2e8f0',
//     },

//     button: {
//         backgroundColor: '#0ea5e9',
//         borderRadius: 16,
//         paddingVertical: 17,
//         alignItems: 'center',
//         marginTop: 10,
//         shadowColor: '#0ea5e9',
//         shadowOffset: { width: 0, height: 10 },
//         shadowOpacity: 0.25,
//         shadowRadius: 15,
//         elevation: 12,
//     },
//     buttonDisabled: {
//         backgroundColor: '#94a3b8',
//     },
//     buttonText: {
//         color: '#ffffff',
//         fontSize: 17.5,
//         fontWeight: '700',
//     },

//     forgotContainer: {
//         alignSelf: 'center',
//         marginTop: 26,
//     },
//     forgotText: {
//         color: '#0284c8',
//         fontSize: 15,
//         fontWeight: '600',
//     },
//     errorText: {
//         color: '#ef4444',
//         textAlign: 'center',
//         marginBottom: 20,
//         fontSize: 14.5,
//     },
// });

import React, { useState, useEffect } from 'react';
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
    Dimensions,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { postLogin } from '../../controller/CommonController';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Check if user is already logged in (Token exists)
    const checkLoggedIn = async () => {
        try {
            const token = await AsyncStorage.getItem('accessToken');
            if (token) {
                navigation.replace('Dashboard');
            }
        } catch (err) {
            console.log('Error checking token:', err);
        }
    };

    // Check on screen focus (better than useEffect for navigation)
    useFocusEffect(
        React.useCallback(() => {
            checkLoggedIn();
        }, [])
    );

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }
        setError('');
        setLoading(true);
        try {
            const formdata = { user_id: email, password: password };
            const response = await postLogin(formdata);
            console.log('Login Response:', response);
            if (response?.status === 200 && response?.data?.accessToken) {
                await AsyncStorage.setItem('accessToken', response.data.accessToken);
                navigation.replace('Dashboard');
            } else {
                setError('Invalid credentials. Please try again.');
            }
        } catch (err) {
            console.log('Login Error:', err);
            setError('Something went wrong. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <View style={styles.background}>
                    {/* Decorative Circles */}
                    <View style={styles.circle1} />
                    <View style={styles.circle2} />

                    <View style={styles.content}>
                        {/* Header */}
                        <View style={styles.header}>
                            <Image
                                source={require('../../assets/images/logo.png')}
                                style={styles.logo}
                            />
                            <Text style={styles.tagline}>
                                Learn • Grow • Succeed ✨
                            </Text>
                        </View>

                        {/* Login Card */}
                        <View style={styles.card}>
                            <Text style={styles.title}>Welcome Back</Text>
                            <Text style={styles.subtitle}>
                                Sign in to continue your learning journey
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
                                autoCorrect={false}
                                returnKeyType="next"
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                placeholderTextColor="#94a3b8"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                                returnKeyType="done"
                            />

                            <TouchableOpacity
                                style={[styles.button, loading && styles.buttonDisabled]}
                                onPress={handleLogin}
                                disabled={loading}
                                activeOpacity={0.85}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" size="small" />
                                ) : (
                                    <Text style={styles.buttonText}>Sign In</Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => navigation.replace('ForgotPasswordScreen')}
                                style={styles.forgotContainer}
                            >
                                <Text style={styles.forgotText}>Forgot Password?</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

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
        fontSize: 30,
        fontWeight: '700',
        color: '#1e2937',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15.5,
        color: '#64748b',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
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

    forgotContainer: {
        alignSelf: 'center',
        marginTop: 26,
    },
    forgotText: {
        color: '#0284c8',
        fontSize: 15,
        fontWeight: '600',
    },
    errorText: {
        color: '#ef4444',
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 14.5,
    },
});