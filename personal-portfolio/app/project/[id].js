import { View, Text, StyleSheet, Button, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from "@/constants/theme";

// 1. DATA CENTER: This keeps your file clean. Add more projects here easily!
const PROJECT_DETAILS = {
  taskmanagement: {
    title: "Task Management",
    role: "Developer",
    tech: "GitHub, CI/CD, React, JavaScript, Node.js, MUI, PostgreSQL, Docker, Vitest, Keycloak, Swagger, Jira, Confluence",
    github: "https://github.com/Angel43v3r/TaskManagement_GroupA",
    bullets: [
      "Worked with a client as part of an 8 person team to build a task management tool to enhance workflow efficiency across Admin, Clinician, and Developer teams.",
      "Developed end-to-end role-based dashboards from wireframing to implementation, integrating the backend to display key metrics.",
      "Built reusable components using MUI such as stat cards, data tables, and pie charts.",
      "Implemented permissions middleware to enforce role-based access for tasks.",
      "Created unit tests to validate application logic and improve code quality."
    ]
  },
  zebralifechatbot: {
    title: "ZebraLife Chatbot",
    role: "Project Manager",
    tech: "GitHub, Huggin Face TinyLlama, Python, JavaScript, Django, PostgreSQL",
    github: "https://github.com/Angel43v3r/AD331_ChatBot",
    bullets: [
      "Served as a Project Manager overseeing the project progress, leading team meetings, assigning tasks, editing reports, and keeping the team on track to meet deadlines.",
      "Implemented the joke generation feature and refined the UI components to improve user experience.",
      "Fixed website navigational and functionality issues, resolved merged conflicts, and implemented the login authentication function to improve usability and keep user access safe.",
      "Created the system architecture diagram and README file to provide clear documentation and guidance for developers."
    ]
  }
};

export default function ProjectDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Find the data for the current ID, or default to Task Management if not found
  const project = PROJECT_DETAILS[id] || PROJECT_DETAILS.taskmanagement;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Dynamic Title */}
      <Text style={styles.title}>{project.title.toUpperCase()}</Text>
      
      <View style={styles.projectContainer}>
        <Text style={styles.textSub}>ROLE: </Text>
        <Text style={styles.whiteText}>{project.role}</Text>
        
        <Text style={styles.textSub}>TECHNOLOGIES:</Text>
        <Text style={styles.whiteText}>{project.tech}</Text>
        
        {/* 2. AUTOMATIC BULLETS: This loops through the array and adds the hearts */}
        <View style={styles.bulletSection}>
          {project.bullets.map((bullet, index) => (
            <View key={index} style={styles.bulletRow}>
              <IconSymbol
                size={14}
                color='#EC4899'
                name="heart.fill"
                style={styles.icon}
              />
              <Text style={styles.text}>{bullet}</Text>
            </View>
          ))}
        </View>
        {/* GitHub Link Button */}
        <TouchableOpacity 
          style={styles.githubButton} 
          onPress={() => Linking.openURL(project.github)}
        >
          <Text style={styles.githubText}>VIEW SOURCE ON GITHUB</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.buttonGroup}>

        {/* Back to Home Button */}
        <Button 
          title="Return to Home" 
          onPress={() => router.replace('/')} 
          color="#EC4899" 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 24, 
    backgroundColor: Colors.light.background,
    flexGrow: 1, 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#ff8db9', 
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 40,
    textShadowColor: '#fff',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  projectContainer: {
    backgroundColor: Colors.light.primary,
    width: '100%',
    padding: 20,
    borderRadius: 25,
    marginBottom: 20,
  },
  bulletSection: {
    marginTop: 10,
  },
  bulletRow: {
    flexDirection: 'row', 
    marginTop: 15,
    alignItems: 'flex-start',
  },
  icon: {
    marginTop: 4,
    marginRight: 10,
  },
  text: {
    color: Colors.light.text,
    fontSize: 15,
    flex: 1, 
    lineHeight: 22,
  },
  textSub: {
    color: '#ff8db9', 
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 12,
  },
  whiteText: {
    color: '#fff',
    fontSize: 16,
  },
  buttonGroup: {
    marginBottom: 40,
    gap: 10,
  },
  githubButton: {
    backgroundColor: '#f6dae9', 
    padding: 16,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 8,
  },
  githubText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  }
});