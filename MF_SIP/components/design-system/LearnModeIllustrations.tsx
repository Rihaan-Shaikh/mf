import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const SIPFlowIllustration = () => (
    <View style={styles.container}>
        <Text style={styles.emoji}>📅 ➡️ 🏦 ➡️ 📈</Text>
    </View>
);

export const SIPvsTradingIllustration = () => (
    <View style={styles.container}>
        <Text style={styles.emoji}>🧘‍♂️ vs 🎢</Text>
    </View>
);

export const MutualFundFlowIllustration = () => (
    <View style={styles.container}>
        <Text style={styles.emoji}>👥 ➡️ 📦 ➡️ 💹</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: 12,
    },
    emoji: {
        fontSize: 40,
    }
});
