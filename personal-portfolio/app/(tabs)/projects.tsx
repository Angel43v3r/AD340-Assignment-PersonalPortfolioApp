import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";

export default function ProjectsScreen() {
    const router = useRouter();

    const openProject = (id: string) => {
        router.push(`/project/${id}` as any);
    };
    
    return (
    <ScrollView>
        <View style={styles.container}>
            <Text style={styles.header}> Projects </Text>
            <View style={styles.projectContainer}>
                <TouchableOpacity onPress={() => openProject('taskmanagement')}>
                    <Text style={styles.textTitle}>Task Management</Text>
                    <Text style={styles.text}>A B2B SaaS tool built to enhance workflow efficiency for Admin, and Developer teams.</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.projectContainer}>
                <TouchableOpacity onPress={() => openProject('zebralifechatbot')}>
                    <Text style={styles.textTitle}>ZebraLife Chatbot</Text>
                    <Text style={styles.text}>A high-security, internal intelligence chatbot designed for professionals operating in high-risk environments. Built with a Django backend and a RAG (Retrieval-Augmented Generation) pipeline, it provides real-time safety alerts and travel intelligence while maintaining a zero-trust architecture. Unlike public platforms, it ensures total anonymity and data privacy by eliminating third-party footprints.</Text>
                </TouchableOpacity>
            </View>

        </View>
    </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.primary,
        alignItems: 'center',
        marginTop: 60,
        padding: 24,
    },
    header: {
        color: '#ff8db9',
        fontSize: 32,
        fontWeight: 'bold',
        marginTop: 16,
        textTransform: 'uppercase',
        textShadowColor: '#fff',
        textShadowOffset: { width: 3, height: 3 },
        textShadowRadius: 0,
    },
    text: {
        color: Colors.light.text,
        fontSize: 16,
        margin: 12,
        textAlign: 'center',
    },
    textTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 8,
        textAlign: 'center',
    },
    projectContainer: {
        backgroundColor: Colors.light.secondary,
        width: '90%',
        height: 'auto',
        padding: 16,
        margin: 12,
        borderRadius: 12,
        borderLeftWidth: 6,
        borderLeftColor: '#ff8db9',
    }
});