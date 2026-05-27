import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Platform,
} from 'react-native';
import Pdf from 'react-native-pdf';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function PDFViewerScreen() {
    const navigation = useNavigation();
    const route = useRoute();

    const { uri, title = 'Lesson PDF' } = route.params || {};

    console.log('PDF URI Received:', uri);

    if (!uri) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.errorText}>PDF file not found!</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
                <View style={{ width: 50 }} />
            </View>

            <View style={styles.pdfContainer}>
                <Pdf
                    source={{
                        uri: uri,
                        cache: true,         
                    }}
                    style={styles.pdf}

                    // 🔥 Yeh dono lines important hain error fix ke liye
                    trustAllCerts={Platform.OS === 'android' ? false : undefined}
                    onLoadComplete={(numberOfPages, filePath) => {
                        console.log(`✅ PDF Loaded: ${numberOfPages} pages`);
                        console.log('Saved Path:', filePath);
                    }}
                    onPageChanged={(page, numberOfPages) => {
                        console.log(`📄 Page: ${page}/${numberOfPages}`);
                    }}
                    onError={(error) => {
                        console.log('❌ PDF Error Details:', error);
                        Alert.alert(
                            'PDF Error',
                            'Unable to open PDF.\n\nPossible reasons:\n• Check your internet / local server\n• Server should allow CORS'
                        );
                    }}
                    enableRTL={false}
                    enableAnnotationRendering={true}
                    fitPolicy={0}        // Fit to width
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        backgroundColor: '#ffffff',
        paddingVertical: 16,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 4,
    },
    backButton: { padding: 6 },
    backText: {
        fontSize: 17,
        color: '#0ea5e9',
        fontWeight: '600',
    },
    headerTitle: {
        fontSize: 19,
        fontWeight: '700',
        color: '#1e2937',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 10,
    },
    pdfContainer: {
        flex: 1,
        backgroundColor: '#f1f5f9',
    },
    pdf: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    errorText: {
        fontSize: 18,
        color: '#ef4444',
        textAlign: 'center',
        marginTop: 100,
    },
});