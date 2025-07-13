import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal as RNModal, // Use React Native's built-in Modal
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Toggle } from '@/components/ui/Toggle';
import { Spinner } from '@/components/ui/Spinner';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Checkbox } from '@/components/ui/Checkbox';

// Web-style popup modal
const CustomModal = ({ visible, onClose, title, children }) => {
  return (
    <RNModal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity 
          style={styles.modalBackdrop} 
          activeOpacity={1} 
          onPress={onClose}
        />
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{title}</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              {children}
            </View>
          </View>
        </View>
      </View>
    </RNModal>
  );
};

export default function ComponentsScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [toggleValue, setToggleValue] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [checkboxValue, setCheckboxValue] = useState(false);
  const [progress, setProgress] = useState(65);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Components</Text>
        <Text style={styles.subtitle}>
          Explore and interact with all available components
        </Text>
      </View>

      {/* Buttons Section */}
      <Card title="Buttons" style={styles.section}>
        <View style={styles.buttonGrid}>
          <Button title="Primary" onPress={() => {}} />
          <Button title="Secondary" onPress={() => {}} variant="secondary" />
          <Button title="Outline" onPress={() => {}} variant="outline" />
          <Button title="Ghost" onPress={() => {}} variant="ghost" />
          <Button title="Small" onPress={() => {}} size="small" />
          <Button title="Large" onPress={() => {}} size="large" />
          <Button title="Loading" onPress={() => {}} loading />
          <Button title="Disabled" onPress={() => {}} disabled />
        </View>
      </Card>

      {/* Inputs Section */}
      <Card title="Input Fields" style={styles.section}>
        <View style={styles.inputContainer}>
          <Input
            label="Name"
            placeholder="Enter your name"
            value={inputValue}
            onChangeText={setInputValue}
          />
          <Input
            label="Email"
            placeholder="Enter your email"
            type="email"
          />
          <Input
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
          <Input
            label="With Error"
            placeholder="This field has an error"
            error="This field is required"
          />
          <Input
            label="With Success"
            placeholder="This field is valid"
            success="Looks good!"
          />
        </View>
      </Card>

      {/* Avatars Section */}
      <Card title="Avatars" style={styles.section}>
        <View style={styles.avatarGrid}>
          <Avatar name="John Doe" size="small" />
          <Avatar name="Jane Smith" size="medium" />
          <Avatar name="Bob Wilson" size="large" />
          <Avatar name="Alice Cooper" size="medium" showStatus />
          <Avatar name="Mike Johnson" size="medium" showStatus statusColor="#ef4444" />
          <Avatar name="Sarah Davis" size="large" showStatus statusColor="#f59e0b" />
        </View>
      </Card>

      {/* Badges Section */}
      <Card title="Badges" style={styles.section}>
        <View style={styles.badgeGrid}>
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
          <Badge size="small">Small</Badge>
          <Badge size="large">Large</Badge>
        </View>
      </Card>

      {/* Toggle Section */}
      <Card title="Toggle Switch" style={styles.section}>
        <View style={styles.toggleContainer}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Enable notifications</Text>
            <Toggle value={toggleValue} onValueChange={setToggleValue} />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Small toggle</Text>
            <Toggle value={true} onValueChange={() => {}} size="small" />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Large toggle</Text>
            <Toggle value={false} onValueChange={() => {}} size="large" />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Disabled toggle</Text>
            <Toggle value={false} onValueChange={() => {}} disabled />
          </View>
        </View>
      </Card>

      {/* Loading Section */}
      <Card title="Loading Indicators" style={styles.section}>
        <View style={styles.loadingGrid}>
          <View style={styles.loadingItem}>
            <Spinner size="small" />
            <Text style={styles.loadingLabel}>Small</Text>
          </View>
          <View style={styles.loadingItem}>
            <Spinner size="medium" />
            <Text style={styles.loadingLabel}>Medium</Text>
          </View>
          <View style={styles.loadingItem}>
            <Spinner size="large" />
            <Text style={styles.loadingLabel}>Large</Text>
          </View>
        </View>
      </Card>

      {/* Progress Section */}
      <Card title="Progress Bars" style={styles.section}>
        <View style={styles.progressContainer}>
          <ProgressBar progress={25} />
          <ProgressBar progress={50} showLabel />
          <ProgressBar progress={progress} showLabel />
          <View style={styles.progressControls}>
            <Button
              title="Decrease"
              onPress={() => setProgress(Math.max(0, progress - 10))}
              variant="outline"
              size="small"
            />
            <Button
              title="Increase"
              onPress={() => setProgress(Math.min(100, progress + 10))}
              variant="outline"
              size="small"
            />
          </View>
        </View>
      </Card>

      {/* Checkbox Section */}
      <Card title="Checkboxes" style={styles.section}>
        <View style={styles.checkboxContainer}>
          <Checkbox
            checked={checkboxValue}
            onCheckedChange={setCheckboxValue}
            label="I agree to the terms and conditions"
          />
          <Checkbox
            checked={true}
            onCheckedChange={() => {}}
            label="Pre-selected option"
          />
          <Checkbox
            checked={false}
            onCheckedChange={() => {}}
            label="Disabled option"
            disabled
          />
        </View>
      </Card>

      {/* Modal Section */}
      <Card title="Modal Dialog" style={styles.section}>
        <Button
          title="Open Modal"
          onPress={() => setModalVisible(true)}
        />
        <CustomModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          title="Example Modal">
          <Text style={styles.modalText}>
            This is an example modal dialog. You can put any content here,
            including forms, images, or other components.
          </Text>
          <View style={styles.modalButtons}>
            <Button
              title="Cancel"
              onPress={() => setModalVisible(false)}
              variant="outline"
            />
            <Button
              title="Confirm"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </CustomModal>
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
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  inputContainer: {
    gap: 16,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    alignItems: 'center',
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  toggleContainer: {
    gap: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleLabel: {
    fontSize: 16,
    color: '#374151',
  },
  loadingGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  loadingItem: {
    alignItems: 'center',
    gap: 8,
  },
  loadingLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  progressContainer: {
    gap: 16,
  },
  progressControls: {
    flexDirection: 'row',
    gap: 12,
  },
  checkboxContainer: {
    gap: 16,
  },
  modalText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 24,
    lineHeight: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  bottomSpacing: {
    height: 100,
  },
  // Web-style modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    position: 'relative',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    width: '90%',
    maxWidth: 500,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  closeButton: {
    padding: 8,
    borderRadius: 4,
  },
  closeButtonText: {
    fontSize: 28,
    color: '#9ca3af',
    fontWeight: '300',
    lineHeight: 28,
  },
  modalBody: {
    padding: 24,
  },
});