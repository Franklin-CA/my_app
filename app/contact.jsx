import { StyleSheet, Text, View, Pressable } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const Contact = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contact</Text>
            <Text>This is the contact page</Text>

            <Link href="/" asChild>
                <Pressable style={styles.btn}>
                    <Text style={styles.btnText}>Go to Home</Text>
                </Pressable>
            </Link>
        </View>

    )
}

export default Contact

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontWeight: 'bold',
        fontSize: 30
    },
     btn: {
        backgroundColor: 'lightblue',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginTop: 50,
        alignItems: 'center',
    },
    btnText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
})