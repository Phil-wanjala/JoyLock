import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppIcon from '../components/AppIcon';
import TimerActionContainer from '../components/TimerActionContainer';
import CurvedBackground from '../components/CurvedBackground';

const HomeScreen = () => {
    const handleNotificationPress = () => {
        console.log('Notification icon pressed from HomeScreen!');
        // You can add navigation logic or other actions here.
    };

    return (
        <View style={styles.container}>
            {/* Background Blue Section with curves */}
            <CurvedBackground />

            {/* Using SafeAreaView to handle notches and status bar for content */}
            <SafeAreaView style={styles.safeArea}>
                {/* Header content */}
                <View style={styles.headerContent}>
                    <Text style={styles.logoText}>Logo Ipsum</Text>
                    <AppIcon onPress={handleNotificationPress} color="#FFF" />
                </View>

                {/* Main content area */}
                <View style={styles.content}>
                    <TimerActionContainer />
                </View>
            </SafeAreaView>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f49d', // A light background color
    },
    safeArea: {
        flex: 1,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        zIndex: 1, // Ensure header content is above the curve
    },
    logoText: {
        fontSize: 22,
        fontWeight: 'bold',
        fontFamily: 'monospace', // or any font you’ve set up
        color: '#FFF',
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 60, // Pushes the card down from the header
    },
});
