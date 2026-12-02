import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CropPictureScreen } from "@/components/create-flows";
import { FIGMA_IMAGES, FigmaSvg } from "@/components/figma-assets";
import { GradientWave } from "@/components/lit-brand";

export type ProfilePhotoMode = "sheet" | "see" | "choose" | "crop";

const PROFILE_GALLERY_CHOICES: ImageSourcePropType[] = [
  FIGMA_IMAGES.profile_athik,
  FIGMA_IMAGES.profile_jayden,
  FIGMA_IMAGES.avatar_maya,
  FIGMA_IMAGES.story_your,
  FIGMA_IMAGES.user_emma,
  FIGMA_IMAGES.user_noah,
  FIGMA_IMAGES.user_olivia,
  FIGMA_IMAGES.user_ava,
  FIGMA_IMAGES.user_ethan,
  FIGMA_IMAGES.gallery_1,
  FIGMA_IMAGES.gallery_2,
  FIGMA_IMAGES.gallery_3,
];

/**
 * Implements all 4 Figma Profile Photo screens:
 * - `Profile photo` action sheet (283:1335)
 * - `See profile picture` (283:1444)
 * - `Chose profile picture` (283:1474)
 * - `Crop Picture` (283:1524)
 */
export function ProfilePhotoFlow({
  mode,
  currentAvatar,
  topPad,
  bottomPad,
  onChangeMode,
  onClose,
  onSaveAvatar,
}: {
  mode: ProfilePhotoMode;
  currentAvatar: ImageSourcePropType;
  topPad: number;
  bottomPad: number;
  onChangeMode: (next: ProfilePhotoMode) => void;
  onClose: () => void;
  onSaveAvatar: (avatar: ImageSourcePropType) => void;
}) {
  const [selectedChoice, setSelectedChoice] =
    useState<ImageSourcePropType>(currentAvatar);

  /* ── 1. Action Sheet (283:1335) ── */
  if (mode === "sheet") {
    return (
      <View style={styles.sheetBackdrop}>
        <Pressable style={{ flex: 1, width: "100%" }} onPress={onClose} />
        <View
          style={[
            styles.sheetCard,
            { paddingBottom: Math.max(bottomPad + 16, 28) },
          ]}
        >
          <View style={styles.sheetHandle} />
          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>Profile Photo</Text>
            <Pressable style={styles.closeCircle} onPress={onClose}>
              <FigmaSvg name="icon_close" width={16} height={16} />
            </Pressable>
          </View>

          <Pressable
            style={styles.sheetRow}
            onPress={() => onChangeMode("see")}
          >
            <View style={styles.sheetIconCircle}>
              <FigmaSvg name="nav_profile_inactive" width={18} height={18} />
            </View>
            <Text style={styles.sheetRowText}>See profile picture</Text>
          </Pressable>

          <Pressable
            style={styles.sheetRow}
            onPress={() => onChangeMode("choose")}
          >
            <View style={styles.sheetIconCircle}>
              <FigmaSvg name="icon_camera" width={16} height={16} />
            </View>
            <Text style={styles.sheetRowText}>Choose profile picture</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  /* ── 2. See Profile Picture (283:1444) ── */
  if (mode === "see") {
    return (
      <View style={styles.fullRoot}>
        <GradientWave height={275} />
        <View style={[styles.headerRow, { marginTop: topPad }]}>
          <Pressable style={styles.roundIconBtn} onPress={onClose} hitSlop={10}>
            <FigmaSvg name="icon_back_chevron" />
          </Pressable>
          <Text style={styles.headerTitle}>Profile Picture</Text>
          <Pressable
            style={styles.headerActionPill}
            onPress={() => onChangeMode("choose")}
          >
            <Text style={styles.headerActionText}>Change</Text>
          </Pressable>
        </View>

        <View style={styles.seeStage}>
          <View style={styles.seePhotoFrame}>
            <Image
              source={currentAvatar}
              style={styles.seePhotoImg}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>
    );
  }

  /* ── 3. Choose Profile Picture (283:1474) ── */
  if (mode === "choose") {
    return (
      <View style={styles.fullRoot}>
        <GradientWave height={275} />
        <View style={[styles.headerRow, { marginTop: topPad }]}>
          <Pressable style={styles.roundIconBtn} onPress={onClose} hitSlop={10}>
            <FigmaSvg name="icon_back_chevron" />
          </Pressable>
          <Text style={styles.headerTitle}>Choose Profile Picture</Text>
        </View>

        <View style={styles.choosePreviewWrap}>
          <Image
            source={selectedChoice}
            style={styles.choosePreviewImg}
            resizeMode="cover"
          />
        </View>

        <ScrollView
          contentContainerStyle={styles.chooseGrid}
          showsVerticalScrollIndicator={false}
        >
          {PROFILE_GALLERY_CHOICES.map((img, idx) => {
            const isSelected = selectedChoice === img;
            return (
              <Pressable
                key={idx}
                style={[
                  styles.chooseTile,
                  isSelected && styles.chooseTileSelected,
                ]}
                onPress={() => setSelectedChoice(img)}
              >
                <Image
                  source={img}
                  style={styles.chooseTileImg}
                  resizeMode="cover"
                />
                {isSelected && (
                  <View style={styles.chooseCheckBadge}>
                    <FigmaSvg
                      name="icon_checkbox_checked"
                      width={20}
                      height={20}
                    />
                  </View>
                )}
              </Pressable>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.footerBar,
            { paddingBottom: Math.max(bottomPad + 14, 24) },
          ]}
        >
          <Pressable
            style={styles.primaryBtn}
            onPress={() => onChangeMode("crop")}
          >
            <Text style={styles.primaryBtnText}>Next: Crop Picture</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  /* ── 4. Crop Picture (283:1524) ── */
  return (
    <View style={styles.fullRoot}>
      <CropPictureScreen
        topPad={topPad}
        bottomPad={bottomPad}
        image={selectedChoice}
        shape="circle"
        onBack={() => onChangeMode("choose")}
        onApply={() => {
          onSaveAvatar(selectedChoice);
          onClose();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sheetBackdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(7,7,14,0.7)",
    justifyContent: "flex-end",
    zIndex: 80,
  },
  sheetCard: {
    backgroundColor: "#0D0D18",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 8,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginBottom: 6,
  },
  sheetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  sheetTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  closeCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  sheetRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  sheetIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  sheetRowText: {
    color: "#F2F2F8",
    fontSize: 15,
    fontWeight: "500",
  },
  fullRoot: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#07070E",
    zIndex: 80,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  roundIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 88,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    flex: 1,
  },
  headerActionPill: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  headerActionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  seeStage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  seePhotoFrame: {
    width: 335,
    height: 335,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  seePhotoImg: {
    width: "100%",
    height: "100%",
  },
  choosePreviewWrap: {
    alignItems: "center",
    paddingVertical: 14,
  },
  choosePreviewImg: {
    width: 148,
    height: 148,
    borderRadius: 74,
    borderWidth: 2,
    borderColor: "#ED4113",
  },
  chooseGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 100,
  },
  chooseTile: {
    width: "31.5%",
    aspectRatio: 1,
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  chooseTileSelected: {
    borderColor: "#ED4113",
  },
  chooseTileImg: {
    width: "100%",
    height: "100%",
  },
  chooseCheckBadge: {
    position: "absolute",
    top: 6,
    right: 6,
  },
  footerBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: "#07070E",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.06)",
  },
  primaryBtn: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
