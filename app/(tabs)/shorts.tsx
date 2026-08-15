import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockShorts } from '../../src/data/mockData';
import { useLMS } from '../../src/context/LMSContext';
import { AppleColors, AppleRadius, AppleShadow, AppleTypography } from '../../src/theme';
import { SpringPressable } from '../../src/components/common/SpringPressable';
import { Heart, MessageCircle, Bookmark, Share2, Play, Sparkles } from 'lucide-react-native';
import { Badge } from '../../src/components/common/Badge';

import { TeacherLiveStudioScreen } from '../../src/components/teacher/TeacherLiveStudioScreen';
import { AdminUsersScreen } from '../../src/components/admin/AdminUsersScreen';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ShortsScreen() {
  const insets = useSafeAreaInsets();
  const { user, themeMode } = useLMS();
  const colors = AppleColors[themeMode];

  if (user.role === 'teacher') {
    return <TeacherLiveStudioScreen />;
  }

  if (user.role === 'admin') {
    return <AdminUsersScreen />;
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [likesState, setLikesState] = useState<Record<string, { liked: boolean; count: number }>>({
    short_1: { liked: true, count: 4820 },
    short_2: { liked: false, count: 3450 },
    short_3: { liked: true, count: 5610 },
  });
  const [savedState, setSavedState] = useState<Record<string, boolean>>({
    short_1: true,
    short_2: false,
    short_3: true,
  });
  const [isPlaying, setIsPlaying] = useState(true);

  const currentShort = mockShorts[currentIndex];
  const shortLikes = likesState[currentShort.id] || { liked: false, count: currentShort.likes };
  const isSaved = savedState[currentShort.id] || false;

  const handleToggleLike = () => {
    setLikesState((prev) => ({
      ...prev,
      [currentShort.id]: {
        liked: !shortLikes.liked,
        count: shortLikes.liked ? shortLikes.count - 1 : shortLikes.count + 1,
      },
    }));
  };

  const handleToggleSave = () => {
    setSavedState((prev) => ({
      ...prev,
      [currentShort.id]: !isSaved,
    }));
  };

  const handleNext = () => {
    if (currentIndex < mockShorts.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Image / Reel Container */}
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => setIsPlaying(!isPlaying)}
        style={styles.mediaContainer}
      >
        <Image source={{ uri: currentShort.thumbnailUrl }} style={styles.backgroundImage} />
        {/* Dark Vignette Gradient Overlays */}
        <View style={[styles.gradientOverlay, { top: 0, height: 160 }]} />
        <View style={[styles.gradientOverlay, { bottom: 0, height: 320 }]} />

        {/* Play indicator if paused */}
        {!isPlaying && (
          <View style={styles.pauseOverlay}>
            <View style={styles.pauseCircle}>
              <Play size={36} color="#FFFFFF" fill="#FFFFFF" />
            </View>
          </View>
        )}
      </TouchableOpacity>

      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: Math.max(insets.top, 16) + 4 }]}>
        <View style={styles.topTabs}>
          <Text style={[styles.activeTab, AppleTypography.headline, { color: '#FFFFFF' }]}>
            Microlearning
          </Text>
          <Text style={[styles.inactiveTab, AppleTypography.headline, { color: 'rgba(255, 255, 255, 0.6)' }]}>
            Explore
          </Text>
        </View>
        <Badge label="Bite-Sized" variant="purple" />
      </View>

      {/* Right Side Action Dock */}
      <View style={styles.rightActionsDock}>
        {/* Like */}
        <SpringPressable onPress={handleToggleLike} style={styles.actionBtn}>
          <View style={[styles.actionCircle, { backgroundColor: shortLikes.liked ? 'rgba(244, 63, 94, 0.25)' : 'rgba(0, 0, 0, 0.4)' }]}>
            <Heart size={24} color={shortLikes.liked ? '#F43F5E' : '#FFFFFF'} fill={shortLikes.liked ? '#F43F5E' : 'transparent'} />
          </View>
          <Text style={[styles.actionText, AppleTypography.caption2]}>{shortLikes.count}</Text>
        </SpringPressable>

        {/* Comments */}
        <SpringPressable onPress={() => {}} style={styles.actionBtn}>
          <View style={styles.actionCircle}>
            <MessageCircle size={24} color="#FFFFFF" />
          </View>
          <Text style={[styles.actionText, AppleTypography.caption2]}>{currentShort.commentsCount}</Text>
        </SpringPressable>

        {/* Save */}
        <SpringPressable onPress={handleToggleSave} style={styles.actionBtn}>
          <View style={[styles.actionCircle, { backgroundColor: isSaved ? 'rgba(245, 158, 11, 0.25)' : 'rgba(0, 0, 0, 0.4)' }]}>
            <Bookmark size={24} color={isSaved ? '#F59E0B' : '#FFFFFF'} fill={isSaved ? '#F59E0B' : 'transparent'} />
          </View>
          <Text style={[styles.actionText, AppleTypography.caption2]}>{isSaved ? 'Saved' : 'Save'}</Text>
        </SpringPressable>

        {/* Share */}
        <SpringPressable onPress={() => {}} style={styles.actionBtn}>
          <View style={styles.actionCircle}>
            <Share2 size={24} color="#FFFFFF" />
          </View>
          <Text style={[styles.actionText, AppleTypography.caption2]}>Share</Text>
        </SpringPressable>
      </View>

      {/* Bottom Metadata Sheet */}
      <View style={styles.bottomMetaContainer}>
        <View style={styles.authorRow}>
          <Image source={{ uri: currentShort.authorAvatar }} style={styles.authorAvatar} />
          <Text style={[styles.authorName, AppleTypography.headline, { color: '#FFFFFF' }]}>
            {currentShort.authorName}
          </Text>
          <View style={styles.followPill}>
            <Text style={[styles.followText, AppleTypography.caption2, { color: '#FFFFFF' }]}>Follow</Text>
          </View>
        </View>

        <Text style={[styles.caption, AppleTypography.body, { color: '#FFFFFF' }]} numberOfLines={2}>
          {currentShort.caption}
        </Text>

        <View style={styles.tagRow}>
          <Sparkles size={14} color="#60A5FA" />
          <Text style={[styles.tagText, AppleTypography.footnote, { color: '#60A5FA' }]}>
            {currentShort.category} • Tap screen to pause
          </Text>
        </View>

        {/* Reel Nav buttons */}
        <View style={styles.reelNavRow}>
          {currentIndex > 0 && (
            <SpringPressable onPress={handlePrev} style={styles.reelNavBtn}>
              <Text style={[styles.reelNavBtnText, AppleTypography.caption1]}>↑ Previous</Text>
            </SpringPressable>
          )}
          <SpringPressable onPress={handleNext} style={[styles.reelNavBtn, { marginLeft: 'auto', backgroundColor: colors.accent }]}>
            <Text style={[styles.reelNavBtnText, AppleTypography.caption1, { color: '#FFFFFF' }]}>Next Short ↓</Text>
          </SpringPressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  mediaContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  pauseCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 20,
  },
  topTabs: {
    flexDirection: 'row',
    gap: 16,
  },
  activeTab: {
    fontWeight: '700',
  },
  inactiveTab: {
    fontWeight: '600',
  },
  rightActionsDock: {
    position: 'absolute',
    right: 16,
    bottom: 120,
    alignItems: 'center',
    gap: 16,
    zIndex: 30,
  },
  actionBtn: {
    alignItems: 'center',
  },
  actionCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  bottomMetaContainer: {
    position: 'absolute',
    left: 16,
    right: 76,
    bottom: 95,
    zIndex: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  authorAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  authorName: {
    fontWeight: '700',
  },
  followPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: AppleRadius.full,
  },
  followText: {
    fontWeight: '700',
  },
  caption: {
    marginBottom: 8,
    lineHeight: 20,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  tagText: {
    fontWeight: '600',
  },
  reelNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reelNavBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: AppleRadius.full,
  },
  reelNavBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
