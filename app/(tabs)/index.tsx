import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Image,
} from 'react-native';
import { Search, Copy } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Toggle } from '@/components/ui/Toggle';
import { Spinner } from '@/components/ui/Spinner';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Checkbox } from '@/components/ui/Checkbox';
import * as Clipboard from 'expo-clipboard';

const isWeb = Platform.OS === 'web';

interface ComponentItem {
  id: string;
  name: string;
  description: string;
  category: string;
}

const components: ComponentItem[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Interactive button with multiple variants',
    category: 'Form',
  },
  {
    id: 'input',
    name: 'Input',
    description: 'Text input with validation states',
    category: 'Form',
  },
  {
    id: 'card',
    name: 'Card',
    description: 'Container with optional header and content',
    category: 'Layout',
  },
  {
    id: 'modal',
    name: 'Modal',
    description: 'Overlay dialog for focused content',
    category: 'Overlay',
  },
  {
    id: 'avatar',
    name: 'Avatar',
    description: 'User profile picture with status indicator',
    category: 'Display',
  },
  {
    id: 'badge',
    name: 'Badge',
    description: 'Small status indicator or label',
    category: 'Display',
  },
  {
    id: 'toggle',
    name: 'Toggle',
    description: 'Switch for boolean states',
    category: 'Form',
  },
  {
    id: 'spinner',
    name: 'Spinner',
    description: 'Loading indicator',
    category: 'Feedback',
  },
  {
    id: 'progress',
    name: 'Progress Bar',
    description: 'Visual progress indicator',
    category: 'Feedback',
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description: 'Multi-select input control',
    category: 'Form',
  },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [screenData, setScreenData] = useState(Dimensions.get('window'));

  useEffect(() => {
    const onChange = (result: any) => {
      setScreenData(result.window);
    };

    const subscription = Dimensions.addEventListener('change', onChange);
    return () => subscription?.remove();
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(components.map((c) => c.category))),
  ];

  const filteredComponents = components.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || component.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = async (text: string, componentName: string) => {
    if (isWeb) {
      navigator.clipboard.writeText(text);
    } else {
      await Clipboard.setStringAsync(text);
    }
    console.log(`${componentName} code copied to clipboard!`);
  };

  const renderComponentPreview = (componentId: string) => {
    switch (componentId) {
      case 'button':
        return (
          <View style={styles.previewContainer}>
            <Button title="Primary" onPress={() => {}} />
            <Button title="Secondary" onPress={() => {}} variant="secondary" />
            <Button title="Outline" onPress={() => {}} variant="outline" />
          </View>
        );
      case 'input':
        return (
          <View style={styles.previewContainer}>
            <Input placeholder="Enter your name" />
            <Input placeholder="Email" type="email" />
            <Input placeholder="Password" type="password" />
          </View>
        );
      case 'card':
        return (
          <View style={styles.previewContainer}>
            <View style={styles.cardShowcase}>
              <Card style={[styles.enhancedCard, styles.basicCard]}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardAvatar}>
                    <Text style={styles.cardAvatarText}>SP</Text>
                  </View>
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>Subham Paul</Text>
                    <Text style={styles.cardSubtitle}>Software Engineer</Text>
                  </View>
                </View>
                <Text style={styles.cardDescription}>
                  Building amazing user experiences with modern technologies.
                </Text>
                <View style={styles.cardActions}>
                  <TouchableOpacity style={styles.cardButton}>
                    <Text style={styles.cardButtonText}>View Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.cardButton, styles.cardButtonOutline]}
                  >
                    <Text
                      style={[
                        styles.cardButtonText,
                        styles.cardButtonOutlineText,
                      ]}
                    >
                      Message
                    </Text>
                  </TouchableOpacity>
                </View>
              </Card>
            </View>
          </View>
        );
      case 'modal':
        return (
          <View style={styles.previewContainer}>
            <View style={styles.modalShowcase}>
              <TouchableOpacity style={styles.enhancedModal}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Confirm Action</Text>
                  <TouchableOpacity style={styles.modalClose}>
                    <Text style={styles.modalCloseText}>×</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.modalContent}>
                  <View style={styles.modalIcon}>
                    <Text style={styles.modalIconText}>⚠️</Text>
                  </View>
                  <Text style={styles.modalMessage}>
                    Are you sure you want to delete this item? This action
                    cannot be undone.
                  </Text>
                </View>

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalButtonSecondary]}
                  >
                    <Text
                      style={[
                        styles.modalButtonText,
                        styles.modalButtonSecondaryText,
                      ]}
                    >
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalButton, styles.modalButtonDanger]}
                  >
                    <Text
                      style={[
                        styles.modalButtonText,
                        styles.modalButtonDangerText,
                      ]}
                    >
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        );
      case 'avatar':
        return (
          <View style={styles.previewContainer}>
            <Avatar name="John Doe" size="small" />
            <Avatar name="Jane Smith" size="medium" showStatus />
            <Avatar
              name="Bob Wilson"
              size="large"
              showStatus
              statusColor="#ef4444"
            />
          </View>
        );
      case 'badge':
        return (
          <View style={styles.previewContainer}>
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
          </View>
        );
      case 'toggle':
        return (
          <View style={styles.previewContainer}>
            <Toggle value={true} onValueChange={() => {}} />
            <Toggle value={false} onValueChange={() => {}} />
          </View>
        );
      case 'spinner':
        return (
          <View style={styles.previewContainer}>
            <Spinner size="small" />
            <Spinner size="medium" />
            <Spinner size="large" />
          </View>
        );
      case 'progress':
        return (
          <View style={styles.previewContainer}>
            <ProgressBar progress={25} />
            <ProgressBar progress={75} showLabel />
          </View>
        );
      case 'checkbox':
        return (
          <View style={styles.previewContainer}>
            <Checkbox
              checked={checkedItems['check1'] || false}
              onCheckedChange={(checked) =>
                setCheckedItems((prev) => ({ ...prev, check1: checked }))
              }
              label="Option 1"
            />
            <Checkbox
              checked={checkedItems['check2'] || false}
              onCheckedChange={(checked) =>
                setCheckedItems((prev) => ({ ...prev, check2: checked }))
              }
              label="Option 2"
            />
          </View>
        );
      default:
        return (
          <View style={styles.placeholderPreview}>
            <Text style={styles.placeholderText}>Preview</Text>
          </View>
        );
    }
  };

  // Responsive breakpoints
  const width = screenData.width;
  const isSmallMobile = width < 380;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  // Dynamic styles based on screen size
  const getContainerPadding = () => {
    if (isSmallMobile) return 12;
    if (isMobile) return 16;
    if (isTablet) return 24;
    return 32;
  };

  const getColumnsCount = () => {
    if (isSmallMobile) return 1;
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
  };

  const getCardWidth = () => {
    const padding = getContainerPadding();
    const columns = getColumnsCount();
    const gap = 16;

    if (columns === 1) {
      return '100%';
    }

    const availableWidth = width - padding * 2;
    const totalGap = gap * (columns - 1);
    const cardWidth = (availableWidth - totalGap) / columns;

    return cardWidth;
  };

  const getFontSize = (base: number) => {
    if (isSmallMobile) return base - 2;
    if (isMobile) return base;
    if (isTablet) return base + 2;
    return base + 4;
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      paddingHorizontal: getContainerPadding(),
    },
    title: {
      fontSize: getFontSize(24),
    },
    subtitle: {
      fontSize: getFontSize(14),
    },
    gridContainer: {
      flexDirection: getColumnsCount() === 1 ? 'column' : 'row',
      flexWrap: 'wrap',
      justifyContent: getColumnsCount() === 1 ? 'flex-start' : 'space-between',
      gap: 16,
    },
    componentCard: {
      width: getCardWidth(),
      maxWidth: getColumnsCount() === 1 ? '100%' : 400,
    },
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, dynamicStyles.container]}>
        <View style={styles.headerContent}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Image
              source={require('@/assets/images/craftuinative.png')}
              style={{ width: 35, height: 35, resizeMode: 'contain' }}
              accessibilityLabel="CraftUI Native Logo"
            />
            <Text style={[styles.title, dynamicStyles.title]}>
              CraftUI Native
            </Text>
          </View>
          <Text
            style={[styles.subtitle, dynamicStyles.subtitle, { paddingTop: 8 }]}
          >
            Beautiful, copy-paste React Native components
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, dynamicStyles.container]}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color="#9ca3af" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search components..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={[
            styles.categoriesContent,
            { paddingHorizontal: getContainerPadding() },
          ]}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.activeCategoryButton,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Components Grid */}
        <View style={[dynamicStyles.container, { paddingBottom: 100 }]}>
          <View style={dynamicStyles.gridContainer}>
            {filteredComponents.map((component) => (
              <Card
                key={component.id}
                style={[styles.componentCard, dynamicStyles.componentCard]}
                variant="outlined"
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.componentName}>{component.name}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      copyToClipboard(
                        `// ${component.name} component code`,
                        component.name
                      )
                    }
                    style={styles.copyButton}
                  >
                    <Copy size={16} color="#6b7280" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.componentDescription}>
                  {component.description}
                </Text>

                <View style={styles.componentPreview}>
                  {renderComponentPreview(component.id)}
                </View>

                <View style={styles.cardFooter}>
                  <Badge variant="primary" size="small">
                    {component.category}
                  </Badge>
                </View>
              </Card>
            ))}
          </View>

          {filteredComponents.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No components found matching your search.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: isWeb ? 40 : 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  headerContent: {
    flex: 1,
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
  searchContainer: {
    marginBottom: 20,
  },
  searchInputContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: 600,
  },
  searchIcon: {
    position: 'absolute',
    left: 12,
    top: 12,
    zIndex: 1,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingLeft: 40,
    paddingRight: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#ffffff',
    width: '100%',
  },
  content: {
    flex: 1,
  },
  categoriesContainer: {
    marginBottom: 24,
    maxHeight: 50,
  },
  categoriesContent: {
    paddingRight: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  activeCategoryButton: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  activeCategoryText: {
    color: '#ffffff',
  },
  componentCard: {
    marginBottom: 16,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  componentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  copyButton: {
    padding: 4,
  },
  componentDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
    lineHeight: 20,
  },
  componentPreview: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  previewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  placeholderPreview: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },

  // Enhanced Card Preview Styles
  cardShowcase: {
    gap: 12,
    width: '100%',
  },
  enhancedCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  basicCard: {
    padding: 16,
  },
  cardAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardAvatarText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  cardDescription: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  cardButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#000000ff',
    flex: 1,
    alignItems: 'center',
  },
  cardButtonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  cardButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ffffff',
  },
  cardButtonOutlineText: {
    color: '#374151',
  },

  // Stats Card Styles
  statsCard: {
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },

  // Enhanced Modal Preview Styles
  modalShowcase: {
    gap: 16,
    width: '100%',
    alignItems: 'center',
  },
  enhancedModal: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    minWidth: 280,
    maxWidth: 320,
  },
  successModal: {
    borderColor: '#10b981',
    borderWidth: 2,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  modalClose: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '600',
  },
  modalContent: {
    padding: 20,
    alignItems: 'center',
  },
  modalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fef3c7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalIconText: {
    fontSize: 24,
  },
  modalMessage: {
    fontSize: 14,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 20,
  },
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  modalButtonSecondary: {
    backgroundColor: '#f3f4f6',
  },
  modalButtonDanger: {
    backgroundColor: '#ef4444',
  },
  modalButtonSuccess: {
    backgroundColor: '#10b981',
  },
  modalButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  modalButtonSecondaryText: {
    color: '#374151',
  },
  modalButtonDangerText: {
    color: '#ffffff',
  },
  modalButtonSuccessText: {
    color: '#ffffff',
  },

  // Legacy styles (keeping for backward compatibility)
  miniCard: {
    padding: 8,
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  miniCardText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  modalPreview: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modalPreviewText: {
    fontSize: 12,
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  modalButtonPrimary: {
    backgroundColor: '#000000',
  },
  modalButtonTextPrimary: {
    color: '#ffffff',
  },
});
