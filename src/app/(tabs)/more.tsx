import { lightColors } from '@/src/theme/colors';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function MoreScreen() {
    return (
        <View style={styles.screen}>
            <Text>MoreScreen</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: lightColors.white,
    },
});
