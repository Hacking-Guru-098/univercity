import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MessageCircle, Heart, Share2, BookOpen, Users, ShoppingBag } from 'lucide-react-native';
import { router } from 'expo-router';
import Colors from '@/constants/Colors';
import Typography from '@/constants/Typography';
import { useTheme } from '@/lib/theme';

const posts = [
  {
    id: 1,
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
    },
    content: 'Just finished my presentation on Renewable Energy! Thanks everyone for the great feedback! 🌟',
    likes: 24,
    comments: 8,
    time: '2h ago',
  },
  {
    id: 2,
    author: {
      name: 'Marcus Johnson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80',
    },
    content: 'Looking for study partners for the upcoming Physics exam! Anyone interested? 📚',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    likes: 15,
    comments: 12,
    time: '4h ago',
  },
];

const quickLinks = [
  { id: 1, title: 'Study Groups', icon: BookOpen, color: Colors.primary, route: '/study-groups' },
  { id: 2, title: 'Clubs', icon: Users, color: Colors.secondary, route: '/clubs' },
  { id: 3, title: 'Marketplace', icon: ShoppingBag, color: '#10B981', route: '/marketplace' },
];

export default function SocialScreen() {
  const { colors, isDarkMode } = useTheme();
  const [likedPosts, setLikedPosts] = useState([]);
  
  // Function to navigate to quick link routes
  const navigateToRoute = (route) => {
    router.push(route);
  };
  
  // Function to handle post likes
  const handleLike = (postId) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter(id => id !== postId));
    } else {
      setLikedPosts([...likedPosts, postId]);
    }
  };
  
  // Function to handle post comments
  const handleComment = (post) => {
    Alert.alert(
      "Add Comment",
      `Write a comment to ${post.author.name}'s post`,
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Post",
          onPress: () => Alert.alert("Comment Posted", "Your comment has been added successfully!")
        }
      ]
    );
  };
  
  // Function to handle post sharing
  const handleShare = (post) => {
    Alert.alert(
      "Share Post",
      "Choose where to share this post",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Share",
          onPress: () => Alert.alert("Post Shared", "You've successfully shared this post!")
        }
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.cardBackground, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Social</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.quickLinks}>
          {quickLinks.map((link) => (
            <TouchableOpacity 
              key={link.id} 
              style={styles.quickLink}
              onPress={() => navigateToRoute(link.route)}
            >
              <View style={[styles.iconContainer, { backgroundColor: link.color }]}>
                <link.icon size={24} color={Colors.white} />
              </View>
              <Text style={[styles.quickLinkText, { color: colors.text }]}>{link.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activity</Text>
        
        {posts.map((post) => (
          <View key={post.id} style={[styles.postCard, { backgroundColor: colors.cardBackground }]}>
            <View style={styles.postHeader}>
              <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
              <View>
                <Text style={[styles.authorName, { color: colors.text }]}>{post.author.name}</Text>
                <Text style={[styles.postTime, { color: colors.textSecondary }]}>{post.time}</Text>
              </View>
            </View>
            
            <Text style={[styles.postContent, { color: colors.text }]}>{post.content}</Text>
            
            {post.image && (
              <Image source={{ uri: post.image }} style={styles.postImage} />
            )}
            
            <View style={styles.postActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleLike(post.id)}
              >
                <Heart 
                  size={20} 
                  color={likedPosts.includes(post.id) ? colors.error : colors.textSecondary}
                  fill={likedPosts.includes(post.id) ? colors.error : 'transparent'} 
                />
                <Text 
                  style={[
                    styles.actionText,
                    { color: colors.textSecondary },
                    likedPosts.includes(post.id) && [styles.likedActionText, { color: colors.error }]
                  ]}
                >
                  {likedPosts.includes(post.id) 
                    ? post.likes + 1 
                    : post.likes}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleComment(post)}
              >
                <MessageCircle size={20} color={colors.textSecondary} />
                <Text style={[styles.actionText, { color: colors.textSecondary }]}>{post.comments}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleShare(post)}
              >
                <Share2 size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h2,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  quickLink: {
    alignItems: 'center',
    width: '31%',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickLinkText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    textAlign: 'center',
  },
  sectionTitle: {
    fontFamily: Typography.fontFamily.heading.medium,
    fontSize: Typography.fontSize.h3,
    marginBottom: 16,
  },
  postCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  authorName: {
    fontFamily: Typography.fontFamily.body.semiBold,
    fontSize: Typography.fontSize.body,
    marginBottom: 2,
  },
  postTime: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.caption,
  },
  postContent: {
    fontFamily: Typography.fontFamily.body.regular,
    fontSize: Typography.fontSize.body,
    lineHeight: 22,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.extraLightGray,
    paddingTop: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    fontFamily: Typography.fontFamily.body.medium,
    fontSize: Typography.fontSize.caption,
    marginLeft: 4,
  },
  likedActionText: {
    fontFamily: Typography.fontFamily.body.semiBold,
  },
});