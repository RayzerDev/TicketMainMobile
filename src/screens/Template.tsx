import React from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import {Header, NavigationMenu} from "../components";

type TemplateProps = {
    children: React.ReactNode;
}

export const Template = ({children} : TemplateProps) => {
    return (
        <SafeAreaView style={styles.container}>

            <Header />

            {children}

            <NavigationMenu />

        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    container : {
        flex: 1,
        justifyContent: 'space-between'
    }
});