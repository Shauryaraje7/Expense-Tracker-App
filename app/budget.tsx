import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';

export default function Budget() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Budget Feature Coming Soon!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    text: {
        color: Colors.textSecondary,
        fontSize: 18,
    }
});
