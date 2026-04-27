import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { Colors } from "@/constants/theme";
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ContactScreen() {
  const email = "jovyannnelson@gmail.com";
  const github = "https://github.com/Angel43v3r";
  const linkedin = "https://www.linkedin.com/in/jovyann-nelson/";

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.header}>Get In Touch</Text>
        <Text style={styles.subHeader}>
          I'm always open to discussing frontend projects, software development, or AI apps!
        </Text>

        {/* Email Card */}
        <TouchableOpacity 
          style={styles.contactCard} 
          onPress={() => openLink(`mailto:${email}`)}
        >
          <View style={styles.iconContainer}>
            <IconSymbol name="envelope.fill" size={24} color="#fff" />
          </View>
          <View>
            <Text style={styles.cardLabel}>Email Me</Text>
            <Text style={styles.cardValue}>{email}</Text>
          </View>
        </TouchableOpacity>

        {/* GitHub Card */}
        <TouchableOpacity 
          style={styles.contactCard} 
          onPress={() => openLink(github)}
        >
          <View style={styles.iconContainer}>
            <IconSymbol name="cat.fill" size={24} color="#fff" />
          </View>
          <View>
            <Text style={styles.cardLabel}>GitHub</Text>
            <Text style={styles.cardValue}>View my Repositories</Text>
          </View>
        </TouchableOpacity>

        {/* LinkedIn Card */}
        <TouchableOpacity 
          style={styles.contactCard} 
          onPress={() => openLink(linkedin)}
        >
          <View style={styles.iconContainer}>
            <IconSymbol name="person.fill" size={24} color="#fff" />
          </View>
          <View>
            <Text style={styles.cardLabel}>LinkedIn</Text>
            <Text style={styles.cardValue}>Let's Connect</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Based in Everett, Washington</Text>
          <Text style={styles.footerSubText}>Available for Remote Roles</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: Colors.light.primary,
  },
  container: {
    padding: 24,
    paddingTop: 80,
    alignItems: 'center',
  },
  header: {
    color: '#ff8db9',
    fontSize: 34,
    fontWeight: 'bold',
    marginVertical: 16,
    textTransform: 'uppercase',
    textShadowColor: '#fff',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  subHeader: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    opacity: 0.8,
  },
  contactCard: {
    backgroundColor: Colors.light.secondary,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    borderLeftWidth: 6,
    borderLeftColor: '#ff8db9',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  iconContainer: {
    backgroundColor: '#ff8db9',
    padding: 12,
    borderRadius: 15,
    marginRight: 20,
  },
  cardLabel: {
    color: '#ff8db9',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cardValue: {
    color: '#fff',
    fontSize: 16,
    marginTop: 2,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  footerText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  footerSubText: {
    color: '#ff8db9',
    fontSize: 12,
    marginTop: 4,
    fontWeight: 'bold',
  }
});