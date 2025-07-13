import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Copy, Code, Eye } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import * as Clipboard from 'expo-clipboard';

interface ComponentDoc {
  name: string;
  description: string;
  props: Array<{
    name: string;
    type: string;
    required: boolean;
    description: string;
    default?: string;
  }>;
  usage: string;
  category: string;
}

const componentDocs: ComponentDoc[] = [
  {
    name: 'Button',
    description: 'A customizable button component with multiple variants and sizes.',
    category: 'Form',
    props: [
      { name: 'title', type: 'string', required: true, description: 'Button text content' },
      { name: 'onPress', type: '() => void', required: true, description: 'Function called when button is pressed' },
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost'", required: false, description: 'Button style variant', default: 'primary' },
      { name: 'size', type: "'small' | 'medium' | 'large'", required: false, description: 'Button size', default: 'medium' },
      { name: 'disabled', type: 'boolean', required: false, description: 'Whether button is disabled', default: 'false' },
      { name: 'loading', type: 'boolean', required: false, description: 'Whether button shows loading state', default: 'false' },
    ],
    usage: `import { Button } from '@/components/ui/Button';

<Button
  title="Click me"
  onPress={() => console.log('Pressed!')}
  variant="primary"
  size="medium"
/>`,
  },
  {
    name: 'Input',
    description: 'A text input component with validation states and multiple types.',
    category: 'Form',
    props: [
      { name: 'label', type: 'string', required: false, description: 'Input label text' },
      { name: 'error', type: 'string', required: false, description: 'Error message to display' },
      { name: 'success', type: 'string', required: false, description: 'Success message to display' },
      { name: 'type', type: "'text' | 'email' | 'password'", required: false, description: 'Input type', default: 'text' },
    ],
    usage: `import { Input } from '@/components/ui/Input';

<Input
  label="Email"
  placeholder="Enter your email"
  type="email"
  error="Please enter a valid email"
/>`,
  },
  {
    name: 'Card',
    description: 'A container component with optional title and subtitle.',
    category: 'Layout',
    props: [
      { name: 'children', type: 'React.ReactNode', required: true, description: 'Card content' },
      { name: 'title', type: 'string', required: false, description: 'Card title' },
      { name: 'subtitle', type: 'string', required: false, description: 'Card subtitle' },
      { name: 'variant', type: "'default' | 'outlined' | 'elevated'", required: false, description: 'Card style variant', default: 'default' },
    ],
    usage: `import { Card } from '@/components/ui/Card';

<Card
  title="Card Title"
  subtitle="Card subtitle"
  variant="outlined"
>
  <Text>Card content goes here</Text>
</Card>`,
  },
  {
    name: 'Avatar',
    description: 'A user profile picture component with optional status indicator.',
    category: 'Display',
    props: [
      { name: 'source', type: '{ uri: string }', required: false, description: 'Image source for avatar' },
      { name: 'name', type: 'string', required: false, description: 'Name for initials fallback' },
      { name: 'size', type: "'small' | 'medium' | 'large'", required: false, description: 'Avatar size', default: 'medium' },
      { name: 'showStatus', type: 'boolean', required: false, description: 'Whether to show status indicator', default: 'false' },
      { name: 'statusColor', type: 'string', required: false, description: 'Status indicator color', default: '#22c55e' },
    ],
    usage: `import { Avatar } from '@/components/ui/Avatar';

<Avatar
  name="John Doe"
  size="large"
  showStatus
  statusColor="#22c55e"
/>`,
  },
];

export default function DocsScreen() {
  const [selectedComponent, setSelectedComponent] = useState<ComponentDoc | null>(null);

  const copyCode = async (code: string) => {
    await Clipboard.setStringAsync(code);
    // Toast notification would go here
    console.log('Code copied to clipboard!');
  };

  if (selectedComponent) {
    return (
      <View style={styles.container}>
        <View style={styles.detailHeader}>
          <TouchableOpacity
            onPress={() => setSelectedComponent(null)}
            style={styles.backButton}>
            <Text style={styles.backText}>🔙</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{selectedComponent.name}</Text>
          <Badge variant="primary" size="small">
            {selectedComponent.category}
          </Badge>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{selectedComponent.description}</Text>
          </Card>

          <Card style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Usage</Text>
              <TouchableOpacity
                onPress={() => copyCode(selectedComponent.usage)}
                style={styles.copyButton}>
                <Copy size={16} color="#6b7280" />
              </TouchableOpacity>
            </View>
            <View style={styles.codeBlock}>
              <Text style={styles.code}>{selectedComponent.usage}</Text>
            </View>
          </Card>

          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Props</Text>
            <View style={styles.propsTable}>
              {selectedComponent.props.map((prop, index) => (
                <View key={index} style={styles.propRow}>
                  <View style={styles.propHeader}>
                    <Text style={styles.propName}>{prop.name}</Text>
                    {prop.required && (
                      <Badge variant="error" size="small">
                        Required
                      </Badge>
                    )}
                  </View>
                  <Text style={styles.propType}>{prop.type}</Text>
                  <Text style={styles.propDescription}>{prop.description}</Text>
                  {prop.default && (
                    <Text style={styles.propDefault}>Default: {prop.default}</Text>
                  )}
                </View>
              ))}
            </View>
          </Card>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.mainHeader}>
        <Text style={styles.title}>Documentation</Text>
        <Text style={styles.subtitle}>
          Detailed component documentation and usage examples
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Getting Started</Text>
          <Text style={styles.description}>
            Welcome to the component library documentation. Each component is designed to be
            copy-paste friendly and fully customizable. Click on any component below to see
            detailed documentation, props, and usage examples.
          </Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Installation</Text>
          <View style={styles.codeBlock}>
            <Text style={styles.code}>
              {`// Copy the component files to your project
// Import and use in your React Native app

import { Button } from '@/components/ui/Button';`}
            </Text>
          </View>
        </Card>

        <Text style={styles.componentsHeader}>Available Components</Text>
        
        {componentDocs.map((doc, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectedComponent(doc)}
            style={styles.componentItem}>
            <Card variant="outlined" style={styles.componentCard}>
              <View style={styles.componentHeader}>
                <Text style={styles.componentName}>{doc.name}</Text>
                <View style={styles.componentActions}>
                  <Badge variant="primary" size="small">
                    {doc.category}
                  </Badge>
                  <Eye size={16} color="#6b7280" />
                </View>
              </View>
              <Text style={styles.componentDescription}>{doc.description}</Text>
            </Card>
          </TouchableOpacity>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: 60,
  },
  // Main header for documentation list view
  mainHeader: {
    paddingHorizontal: 20,
    marginBottom: 24,
    backgroundColor: '#ffffff', // Ensure background is visible
    minHeight: 80, // Ensure minimum height for header
  },
  // Detail header for component detail view
  detailHeader: {
    paddingHorizontal: 20,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff', // Ensure background is visible
    minHeight: 60, // Ensure minimum height for header
  },
  backButton: {
    padding: 8,
  },
  backText: {
    fontSize: 24,
    color: '#6b7280',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    textAlign: 'left', // Ensure text alignment
    includeFontPadding: false, // Android specific - removes extra padding
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'left', // Ensure text alignment
    includeFontPadding: false, // Android specific - removes extra padding
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
  },
  codeBlock: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  copyButton: {
    padding: 4,
  },
  propsTable: {
    gap: 16,
  },
  propRow: {
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  propHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  propName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    fontFamily: 'monospace',
  },
  propType: {
    fontSize: 14,
    color: '#7c3aed',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  propDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 4,
  },
  propDefault: {
    fontSize: 12,
    color: '#059669',
    fontFamily: 'monospace',
  },
  componentsHeader: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  componentItem: {
    marginBottom: 12,
  },
  componentCard: {
    padding: 16,
  },
  componentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  componentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  componentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  componentDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
  },
});