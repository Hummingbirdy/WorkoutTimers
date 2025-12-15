import { StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import { Text, View } from '@/components/Themed';
import React from 'react';

type Props = {
    setNumber: number,
    repNumber: number,
    numberOfCountdownSeconds: number
}

export default function WeightTimer(props: Props) {

    return (
        <View style={styles.container}>
            {
                props.numberOfCountdownSeconds > 1 ? <Text style={styles.countDown}>{props.numberOfCountdownSeconds}</Text>
                    : (
                        <View style={styles.info}>
                            <View style={styles.infoBox}>
                                <Text style={styles.titleText}>Set</Text>
                                <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
                                <Text style={styles.text}>{props.setNumber}</Text>
                            </View>
                            <View style={styles.infoBox}>
                                <Text style={styles.titleText}>Rep</Text>
                                <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
                                <Text style={styles.text}>{props.repNumber}</Text>
                            </View>
                        </View>
                    )
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000',
        tint: '#fff',
    },
    info: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    infoBox: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-around'
    },
    countDown: {
        fontSize: 180,
        fontWeight: 'bold',
        color: "#f02c9c"
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    titleText: {
        fontSize: 45,
        fontWeight: 'bold',
        color: '#e86d05'
    },
    text: {
        fontSize: 120,
        fontWeight: 'bold',
        color: '#f02c9c'
    }
});
