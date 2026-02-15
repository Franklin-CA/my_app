import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import { Link } from 'expo-router'


import Logo from '../assets/img/itachi.png'
import React from 'react'

const Home = () => {
    return (
        <View style={styles.container} >
            <Image source={Logo} style={styles.image} />

            <Text style={styles.title}>This is Home</Text>
            <Link href="/about" asChild>
                <Pressable style={styles.btn}>
                    <Text style={styles.btnText}>Go to About</Text>
                </Pressable>
            </Link>
            <Link href="/contact" asChild>
                <Pressable style={styles.btn}>
                    <Text style={styles.btnText}>Go to Contact</Text>
                </Pressable>
            </Link>
        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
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

    image: {
        width: 200,
        height: 200,
        marginBottom: 20,
        borderRadius: 100,
    }
})