import ParallaxScrollView from '@/components/parallax-scroll-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { Link } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  return (
    <ScrollView>
        <View style={styles.container}>  
          <IconSymbol
            size={360}
            color={themeColors.secondary}
            name="heart.fill"
            style={styles.containerIcon}
          />
          <View style={styles.avatarContainer}>
            <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.avatar}
            />
          </View>
          <View style={styles.content}>
            <Text style={styles.header}>JOVY ANN</Text>
            <Text style={styles.subheading}>SOFTWARE DEVELOPER</Text>
            <View style={styles.containerBox}>
              <Text style={styles.description}>
              I am a nontraditional computer science student graduating on June 2026. I transferred from electrical engineering into computer science about 3 years ago, 
              and have been balancing school with being a parent throughout my studies. 
              This has taught me strong time management skills, adaptability, work under pressure, and resilience. 
              My strengths that I bring are my solid foundation in software development, experience in UI/UX design, teamwork, and my positive and enthusiastic spirit. 
              I want to grow both personally and professionally and 
              I hope to use my skills to create software or tools that improve everyday life, support cleaner energy solutions, and help create a more sustainable future.
            </Text>
            <Link href="/projects" style={styles.link}>
              <Text style={styles.linkText}>My Projects</Text>
            </Link>
            <Link href="/skills" style={styles.link}>
              <Text style={styles.linkText}>My Skills</Text>
            </Link>
            <Link href="/contact" style={styles.link}>
              <Text style={styles.linkText}>Contact Me</Text>
            </Link>
            </View>
          </View>
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: Colors.light.background,
  },
  avatarContainer: {
    alignItems: 'center',
    transform: [
      { translateY:'-136%'},
    ]
  },
  container: {
    flex: 1,
    backgroundColor: Colors.light.primary,
    alignItems: 'center',
    height: 240,
  },
  containerIcon: {
    alignSelf: 'center',
    marginTop: 10,
  },
  containerBox: {
    height: 'auto',
    width: '100%',
    backgroundColor: Colors.light.primary,
    padding: 20,
    marginTop: 12,
    shadowColor: '#151718',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  content: {
    alignItems: 'center',
    width: '100%',
    marginTop: 30,
    paddingHorizontal: 20,
    transform: [
      { translateY:'-70%'},
    ] 
  },
  description: {
    fontSize: 16,
    color: Colors.light.text,
    marginTop: 10,
  },
  header: {    
    fontSize: 40,
    fontWeight: 'bold',
    color: '#ff8db9',
    textShadowColor: '#fff',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  subheading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f6dae9',
    textShadowColor: '#ff8db9',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  link: {
    marginTop: 16,
    padding: 16,
    backgroundColor: Colors.light.secondary,
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',

  },
  linkText: {
    color: Colors.light.text,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  titleText: {
    color: Colors.light.text,
    fontSize: 24,
    fontFamily: 'roboto',
    fontWeight: 'condensedBold',
    textTransform: 'uppercase',
  }
});
