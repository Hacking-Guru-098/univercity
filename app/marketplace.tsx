import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, BookOpen, ShoppingBag, Tag, MessageCircle, Heart, Share2, Plus } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

// Sample marketplace listings
const listings = [
  {
    id: '1',
    title: 'Calculus Textbook',
    category: 'Books',
    price: 45,
    condition: 'Like New',
    seller: {
      name: 'Alex Johnson',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
      rating: 4.8,
    },
    description: 'Calculus: Early Transcendentals, 8th Edition. Only used for one semester, no highlights or markings.',
    image: 'https://images.unsplash.com/photo-1576872381149-7847515ce5d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    postedDate: '2 days ago',
  },
  {
    id: '2',
    title: 'Desk Lamp',
    category: 'Home & Dorm',
    price: 18,
    condition: 'Good',
    seller: {
      name: 'Emma Liu',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
      rating: 4.6,
    },
    description: 'Adjustable LED desk lamp with 3 brightness settings and USB charging port. Works perfectly.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    postedDate: '5 days ago',
  },
  {
    id: '3',
    title: 'Acoustic Guitar',
    category: 'Musical Instruments',
    price: 150,
    condition: 'Good',
    seller: {
      name: 'Marcus Patel',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
      rating: 4.9,
    },
    description: 'Yamaha FG800 acoustic guitar. Comes with case, extra strings, and beginner songbook. Great sound quality.',
    image: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    postedDate: '1 week ago',
  },
  {
    id: '4',
    title: 'Graphing Calculator',
    category: 'Electronics',
    price: 65,
    condition: 'Very Good',
    seller: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
      rating: 4.7,
    },
    description: 'TI-84 Plus graphing calculator. All functions work perfectly. Comes with protective case and manual.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    postedDate: '3 days ago',
  },
];

// Categories for filtering
const categories = [
  { id: '1', name: 'All Items', icon: ShoppingBag },
  { id: '2', name: 'Books', icon: BookOpen },
  { id: '3', name: 'Electronics', icon: ShoppingBag },
  { id: '4', name: 'Home & Dorm', icon: ShoppingBag },
  { id: '5', name: 'Musical Instruments', icon: ShoppingBag },
];

export default function MarketplaceScreen() {
  const { colors, isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('1');
  const [savedListings, setSavedListings] = useState([]);

  // Function to navigate back to Social screen
  const navigateToSocial = () => {
    router.push('/(tabs)/social');
  };

  // Function to toggle save listing
  const toggleSave = (listingId) => {
    if (savedListings.includes(listingId)) {
      setSavedListings(savedListings.filter(id => id !== listingId));
    } else {
      setSavedListings([...savedListings, listingId]);
    }
  };

  // Function to contact seller
  const contactSeller = (listing) => {
    Alert.alert(
      "Contact Seller",
      `Would you like to message ${listing.seller.name} about "${listing.title}"?`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Send Message",
          onPress: () => Alert.alert("Message Sent", "Your message has been sent to the seller.")
        }
      ]
    );
  };

  // Function to share listing
  const shareListing = (listing) => {
    Alert.alert("Share", `Sharing "${listing.title}" listing with friends`);
  };

  // Filter listings based on search and category
  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          listing.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === '1' || listing.category === categories.find(c => c.id === activeCategory)?.name;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={navigateToSocial} style={styles.backButton}>
          <ArrowLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Marketplace</Text>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.cardBackground }]}>
        <View style={[styles.searchBar, { backgroundColor: colors.background }]}>
          <Search size={20} color={colors.textSecondary} />
          <TextInput 
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search items..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.categoriesContainer, { backgroundColor: colors.cardBackground }]}>
        {categories.map(category => (
          <TouchableOpacity 
            key={category.id} 
            style={[
              styles.categoryButton,
              { backgroundColor: activeCategory === category.id ? colors.primary : colors.background },
              activeCategory === category.id && styles.activeCategoryButton
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <category.icon 
              size={20} 
              color={activeCategory === category.id ? Colors.white : colors.primary} 
            />
            <Text 
              style={[
                styles.categoryButtonText,
                { color: activeCategory === category.id ? Colors.white : colors.text },
                activeCategory === category.id && styles.activeCategoryButtonText
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.content}>
        {filteredListings.map(listing => (
          <View key={listing.id} style={[styles.listingCard, { backgroundColor: colors.cardBackground }]}>
            <Image source={{ uri: listing.image }} style={styles.listingImage} />
            
            <View style={[styles.listingPriceTag, { backgroundColor: colors.primary }]}>
              <Text style={styles.listingPrice}>${listing.price}</Text>
            </View>
            
            <View style={styles.listingContent}>
              <View style={styles.listingHeader}>
                <Text style={[styles.listingTitle, { color: colors.text }]}>{listing.title}</Text>
                <TouchableOpacity 
                  onPress={() => toggleSave(listing.id)}
                  style={styles.saveButton}
                >
                  <Heart 
                    size={20} 
                    color={savedListings.includes(listing.id) ? colors.error : colors.textSecondary}
                    fill={savedListings.includes(listing.id) ? colors.error : 'transparent'} 
                  />
                </TouchableOpacity>
              </View>
              
              <View style={styles.listingMeta}>
                <View style={[styles.categoryTag, { backgroundColor: colors.primary + '15' }]}>
                  <Tag size={14} color={colors.primary} />
                  <Text style={[styles.categoryTagText, { color: colors.primary }]}>{listing.category}</Text>
                </View>
                <Text style={[styles.conditionText, { color: colors.textSecondary }]}>{listing.condition}</Text>
                <Text style={[styles.postedDate, { color: colors.textSecondary }]}>{listing.postedDate}</Text>
              </View>
              
              <Text style={[styles.listingDescription, { color: colors.textSecondary }]}>{listing.description}</Text>
              
              <View style={[styles.sellerInfo, { borderTopColor: colors.border }]}>
                <Image source={{ uri: listing.seller.avatar }} style={styles.sellerAvatar} />
                <View>
                  <Text style={[styles.sellerName, { color: colors.text }]}>{listing.seller.name}</Text>
                  <View style={styles.sellerRating}>
                    <Text style={[styles.sellerRatingText, { color: colors.textSecondary }]}>Rating: {listing.seller.rating}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.listingActions}>
                <TouchableOpacity 
                  style={[styles.contactButton, { backgroundColor: colors.primary }]}
                  onPress={() => contactSeller(listing)}
                >
                  <MessageCircle size={20} color={Colors.white} />
                  <Text style={styles.contactButtonText}>Contact Seller</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.shareButton, { backgroundColor: colors.background, borderColor: colors.primary }]}
                  onPress={() => shareListing(listing)}
                >
                  <Share2 size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primary }]}>
        <Plus size={24} color={Colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h2,
  },
  searchContainer: {
    padding: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
  },
  categoriesContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  activeCategoryButton: {
    backgroundColor: Colors.primary,
  },
  categoryButtonText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginLeft: 8,
  },
  activeCategoryButtonText: {
    color: Colors.white,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  listingCard: {
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listingImage: {
    width: '100%',
    height: 200,
  },
  listingPriceTag: {
    position: 'absolute',
    top: 16,
    left: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  listingPrice: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    color: Colors.white,
  },
  listingContent: {
    padding: 16,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listingTitle: {
    fontFamily: Typography.fontFamily.heading.semiBold,
    fontSize: Typography.fontSize.h3,
    flex: 1,
  },
  saveButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
  },
  categoryTagText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginLeft: 4,
  },
  conditionText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
    marginRight: 12,
  },
  postedDate: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  listingDescription: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    lineHeight: 22,
    marginBottom: 16,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    marginBottom: 16,
  },
  sellerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  sellerName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 2,
  },
  sellerRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerRatingText: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  listingActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    marginRight: 16,
  },
  contactButtonText: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    color: Colors.white,
    marginLeft: 8,
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
}); 