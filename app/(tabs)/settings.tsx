import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import {
  ExternalLink,
  Github,
  Star,
  Download,
  Palette,
} from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Toggle } from '@/components/ui/Toggle';
import { Badge } from '@/components/ui/Badge';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [animations, setAnimations] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>
          Customize your component library experience
        </Text>
      </View>

      {/* Theme Settings */}
      <Card title="Appearance" style={styles.section}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Dark Mode</Text>
            <Text style={styles.settingDescription}>
              Switch to dark theme for better visibility in low light
            </Text>
          </View>
          <Toggle value={darkMode} onValueChange={setDarkMode} />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Animations</Text>
            <Text style={styles.settingDescription}>
              Enable smooth transitions and micro-interactions
            </Text>
          </View>
          <Toggle value={animations} onValueChange={setAnimations} />
        </View>
      </Card>

      {/* Preferences */}
      <Card title="Preferences" style={styles.section}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Auto-save Code</Text>
            <Text style={styles.settingDescription}>
              Automatically save copied component code to clipboard
            </Text>
          </View>
          <Toggle value={autoSave} onValueChange={setAutoSave} />
        </View>
      </Card>

      {/* Library Info */}
      <Card title="Library Information" style={styles.section}>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Version</Text>
            <View style={styles.badgeContainer}>
              <Badge variant="primary">1.0.0</Badge>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Components</Text>
            <View style={styles.badgeContainer}>
              <Badge variant="success">10+</Badge>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Framework</Text>
            <View style={styles.badgeContainer}>
              <Badge variant="default">React Native</Badge>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Platform</Text>
            <View style={styles.badgeContainer}>
              <Badge variant="warning">Expo</Badge>
            </View>
          </View>
        </View>
      </Card>

      {/* Actions */}
      <Card title="Actions" style={styles.section}>
        <View style={styles.actionGrid}>
          <View style={styles.actionRow}>
            <Button
              title="View on GitHub"
              onPress={() =>
                openLink('https://github.com/ItisSubham/CraftUI-Native')
              }
              variant="outline"
              style={styles.actionButton}
            />

            <Button
              title="Download"
              onPress={() =>
                openLink('https://github.com/ItisSubham/CraftUI-Native')
              }
              variant="outline"
              style={styles.actionButton}
            />
          </View>

          <View style={styles.actionRow}>
            <Button
              title="Report Issues"
              onPress={() =>
                openLink('https://github.com/ItisSubham/CraftUI-Native')
              }
              variant="outline"
              style={styles.actionButton}
            />

            <Button
              title="Star Project"
              onPress={() =>
                openLink('https://github.com/ItisSubham/CraftUI-Native')
              }
              variant="primary"
              style={styles.actionButton}
            />
          </View>
        </View>
      </Card>

      {/* Features */}
      <Card title="Features" style={styles.section}>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Palette size={20} color="#22c55e" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Copy-Paste Friendly</Text>
              <Text style={styles.featureDescription}>
                No npm installation required. Copy component code directly.
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <Star size={20} color="#f59e0b" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>TypeScript Support</Text>
              <Text style={styles.featureDescription}>
                Full TypeScript definitions for better development experience.
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <Download size={20} color="#3b82f6" />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Responsive Design</Text>
              <Text style={styles.featureDescription}>
                Components work seamlessly across mobile, tablet, and web.
              </Text>
            </View>
          </View>
        </View>
      </Card>

      {/* Footer */}
      <Card style={styles.section}>
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Built with ❤️ using React Native and Expo
          </Text>
          <Text style={styles.footerSubtext}>CraftUI Native v1.0.0</Text>
        </View>
      </Card>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    marginBottom: 16,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  infoItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  badgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionGrid: {
    gap: 12,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
  featureList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    padding: 16,
  },
  footerText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 14,
    color: '#9ca3af',
  },
  bottomSpacing: {
    height: 100,
  },
});
