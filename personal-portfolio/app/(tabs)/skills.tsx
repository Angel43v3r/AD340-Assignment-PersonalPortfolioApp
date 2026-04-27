import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors } from "@/constants/theme";
import { IconSymbol } from '@/components/ui/icon-symbol';

const SKILL_GROUPS = [
  {
    category: "Languages",
    icon: "terminal.fill",
    skills: ["Python", "Java", "JavaScript"]
  },
  {
    category: "Web & Mobile",
    icon: "iphone",
    skills: ["React Native", "React", "Tailwind", "HTML/CSS", "Material UI", "FlutterFlow"]
  },
  {
    category: "DevOps & Tools",
    icon: "hammer.fill",
    skills: ["Docker", "GitHub", "JIRA", "Confluence", "Agile", "GitBash"]
  },
  {
    category: "Database",
    icon: "cylinder.split.1x2.fill",
    skills: ["PostgreSQL", "MySQL", "SQLite", "JSON"]
  },
  {
    category: "Game & 3D",
    icon: "gamecontroller.fill",
    skills: ["Unreal Engine", "Godot", "Blender"]
  },
  {
    category: "Design",
    icon: "paintbrush.fill",
    skills: ["Figma", "GIMP"]
  }
];

export default function SkillsScreen() {
  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.header}>Technical Skills</Text>
        
        {SKILL_GROUPS.map((group, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.categoryHeader}>
              <IconSymbol name={group.icon as any} size={20} color="#ff8db9" />
              <Text style={styles.categoryTitle}>{group.category}</Text>
            </View>
            
            <View style={styles.chipContainer}>
              {group.skills.map((skill, sIndex) => (
                <View key={sIndex} style={styles.chip}>
                  <Text style={styles.chipText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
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
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    color: '#ff8db9',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
    marginVertical: 16,
    letterSpacing: 2,
    textShadowColor: '#fff',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  card: {
    backgroundColor: Colors.light.secondary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 6,
    borderLeftColor: '#ff8db9',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 10,
  },
  categoryTitle: {
    color: '#ff8db9',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    backgroundColor: Colors.light.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',

  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
  },
});