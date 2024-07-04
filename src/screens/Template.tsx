import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import {Header, NavigationMenu} from "../components";

type TemplateProps = {
    children: React.ReactNode;
}

export const Template = ({children} : TemplateProps) => {
    return (
        <SafeAreaView style={styles.container}>

            <Header />

            <ScrollView>
                {children}
            </ScrollView>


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