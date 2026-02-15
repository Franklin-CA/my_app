import { StyleSheet, Text, View, Pressable } from 'react-native'
import { Link } from 'expo-router'
import React from 'react'

const About = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>About</Text>
            <Text>This is the about page</Text>

            <Link href="/" asChild>
                <Pressable style={styles.btn}>
                    <Text style={styles.btnText}>Go to Home</Text>
                </Pressable>
            </Link>
        </View>

    )
}

export default About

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