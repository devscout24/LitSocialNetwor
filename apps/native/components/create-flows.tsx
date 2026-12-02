import React, { useMemo, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { FIGMA_IMAGES, FigmaSvg } from "@/components/figma-assets";
import { GradientWave } from "@/components/lit-brand";

export interface TaggableUser {
  id: string;
  name: string;
  meta: string;
  avatar: ImageSourcePropType;
}

export const TAGGABLE_USERS: TaggableUser[] = [
  { id: "v1", name: "Emma Wilson", meta: "@emma_wilson · 9.3k vibers", avatar: FIGMA_IMAGES.user_emma },
  { id: "v2", name: "Noah Smith", meta: "@noah_smith23 · 8.1k vibers", avatar: FIGMA_IMAGES.user_noah },
  { id: "v3", name: "Olivia Brown", meta: "@olivia_b · 11.4k vibers", avatar: FIGMA_IMAGES.user_olivia },
  { id: "v4", name: "Ava Martinez", meta: "@ava_martinez · 15.2k vibers", avatar: FIGMA_IMAGES.user_ava },
  { id: "v5", name: "Lucas Davis", meta: "@lucas_d · 10.5k vibers", avatar: FIGMA_IMAGES.user_lucas },
  { id: "v6", name: "Mia Garcia", meta: "@mia_garcia · 7.8k vibers", avatar: FIGMA_IMAGES.user_mia },
  { id: "v7", name: "Ethan Rodriguez", meta: "@ethan_r · 13.6k vibers", avatar: FIGMA_IMAGES.user_ethan },
  { id: "v8", name: "Isabella Lee", meta: "@isabella_lee · 6.9k vibers", avatar: FIGMA_IMAGES.user_isabella },
  { id: "v9", name: "James Wilson", meta: "@james_wilson · 12.1k vibers", avatar: FIGMA_IMAGES.user_james },
  { id: "v10", name: "Sophia Clark", meta: "@sophia_c · 14.3k vibers", avatar: FIGMA_IMAGES.user_sophia },
];

const DEMO_LOCATIONS = [
  { id: "loc_1", name: "Warehouse 23 · Brooklyn, NY", checkins: "25.4K check-ins" },
  { id: "loc_2", name: "Sunset Rooftop · Manhattan", checkins: "22.1K check-ins" },
  { id: "loc_3", name: "Govt. Titumir College", checkins: "20.2K check-ins" },
  { id: "loc_4", name: "North South University", checkins: "18.7K check-ins" },
  { id: "loc_5", name: "University of Dhaka", checkins: "25.4K check-ins" },
  { id: "loc_6", name: "BRAC University", checkins: "22.1K check-ins" },
  { id: "loc_7", name: "Neon Underground Club", checkins: "17.9K check-ins" },
  { id: "loc_8", name: "Williamsburg Loft", checkins: "15.8K check-ins" },
  { id: "loc_9", name: "East West University", checkins: "12.3K check-ins" },
  { id: "loc_10", name: "IUBAT Campus", checkins: "10.5K check-ins" },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * 1. TAG PEOPLE & TAG PEOPLE SEARCH (607:12820 & 607:12675)
 * ═══════════════════════════════════════════════════════════════════════════ */
export function TagPeopleScreen({
  topPad,
  bottomPad,
  initialSelected,
  onBack,
  onSave,
}: {
  topPad: number;
  bottomPad: number;
  initialSelected: string[];
  onBack: () => void;
  onSave: (names: string[]) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>(initialSelected);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TAGGABLE_USERS;
    return TAGGABLE_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.meta.toLowerCase().includes(q),
    );
  }, [query]);

  const toggleUser = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
    );
  };

  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={onBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Tag People</Text>
        <Pressable
          style={styles.headerDonePill}
          onPress={() => onSave(selected)}
        >
          <Text style={styles.headerDoneText}>Done</Text>
        </Pressable>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchPill}>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search people..."
            placeholderTextColor="rgba(255,255,255,0.4)"
          />
          <FigmaSvg name="icon_search_orange" />
        </View>
        <Text style={styles.helperText}>
          Friends of tagged people may see your post.
        </Text>

        {/* Selected Chips Row (607:12675) */}
        {selected.length > 0 && (
          <View style={{ gap: 6 }}>
            <Text style={styles.selectedLabel}>
              Selected ({selected.length})
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.selectedChipsRow}
            >
              {selected.map((name) => (
                <Pressable
                  key={name}
                  style={styles.selectedChip}
                  onPress={() => toggleUser(name)}
                >
                  <Text style={styles.selectedChipText}>{name}</Text>
                  <FigmaSvg name="icon_close" width={12} height={12} />
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: Math.max(bottomPad + 24, 32) }}
        showsVerticalScrollIndicator={false}
      >
        {filtered.map((u) => {
          const isChecked = selected.includes(u.name);
          return (
            <Pressable
              key={u.id}
              style={styles.listRow}
              onPress={() => toggleUser(u.name)}
            >
              <Image source={u.avatar} style={styles.avatar} />
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.rowTitle}>{u.name}</Text>
                <Text style={styles.rowSub}>{u.meta}</Text>
              </View>
              {isChecked ? (
                <FigmaSvg name="icon_checkbox_checked" />
              ) : (
                <View style={styles.uncheckedCircle} />
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 2. ADD LOCATION SCREEN (607:12926)
 * ═══════════════════════════════════════════════════════════════════════════ */
export function AddLocationScreen({
  topPad,
  bottomPad,
  selectedLocation,
  onBack,
  onSelect,
}: {
  topPad: number;
  bottomPad: number;
  selectedLocation: string;
  onBack: () => void;
  onSelect: (locationName: string) => void;
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_LOCATIONS;
    return DEMO_LOCATIONS.filter((l) => l.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={onBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Add Location</Text>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchPill}>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search places or venues..."
            placeholderTextColor="rgba(255,255,255,0.4)"
          />
          <FigmaSvg name="icon_search_orange" />
        </View>
        <Text style={styles.helperText}>
          Nearby venues and popular LIT check-in spots.
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: Math.max(bottomPad + 24, 32) }}
        showsVerticalScrollIndicator={false}
      >
        {filtered.map((loc) => {
          const isSelected = selectedLocation === loc.name;
          return (
            <Pressable
              key={loc.id}
              style={styles.listRow}
              onPress={() => onSelect(loc.name)}
            >
              <View style={styles.locationIconCircle}>
                <FigmaSvg name="icon_pin_small" width={16} height={16} />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.rowTitle}>{loc.name}</Text>
                <Text style={styles.rowSub}>{loc.checkins}</Text>
              </View>
              {isSelected && <FigmaSvg name="icon_checkbox_checked" />}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 3. CROP PICTURE SCREEN (607:12617 & 283:1524)
 * ═══════════════════════════════════════════════════════════════════════════ */
export function CropPictureScreen({
  topPad,
  bottomPad,
  image,
  shape = "rect",
  onBack,
  onApply,
}: {
  topPad: number;
  bottomPad: number;
  image: ImageSourcePropType;
  shape?: "rect" | "circle";
  onBack: () => void;
  onApply: (aspect: string) => void;
}) {
  const [aspect, setAspect] = useState<"1:1" | "4:5" | "16:9">(
    shape === "circle" ? "1:1" : "4:5",
  );
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const frameHeight = aspect === "1:1" ? 315 : aspect === "4:5" ? 360 : 210;

  return (
    <View style={styles.root}>
      <GradientWave height={275} />
      <View style={[styles.headerRow, { marginTop: topPad }]}>
        <Pressable style={styles.roundIconBtn} onPress={onBack} hitSlop={10}>
          <FigmaSvg name="icon_back_chevron" />
        </Pressable>
        <Text style={styles.headerTitle}>Crop Picture</Text>
      </View>

      <View style={styles.cropStage}>
        <View
          style={[
            styles.cropFrame,
            {
              height: shape === "circle" ? 300 : frameHeight,
              width: shape === "circle" ? 300 : 335,
              borderRadius: shape === "circle" ? 150 : 20,
            },
          ]}
        >
          <Image
            source={image}
            style={[
              styles.cropImage,
              {
                transform: [{ scale: zoom }, { rotate: `${rotation}deg` }],
              },
            ]}
            resizeMode="cover"
          />
          {/* Rule-of-thirds overlay grid */}
          {shape === "rect" && (
            <View style={styles.cropGridOverlay} pointerEvents="none">
              <View style={[styles.gridLineH, { top: "33.3%" }]} />
              <View style={[styles.gridLineH, { top: "66.6%" }]} />
              <View style={[styles.gridLineV, { left: "33.3%" }]} />
              <View style={[styles.gridLineV, { left: "66.6%" }]} />
            </View>
          )}
        </View>

        {/* Aspect + Zoom + Rotate Controls */}
        <View style={styles.cropControlsRow}>
          {shape === "rect" &&
            (["1:1", "4:5", "16:9"] as const).map((ratio) => (
              <Pressable
                key={ratio}
                style={[
                  styles.cropControlPill,
                  aspect === ratio && styles.cropControlPillActive,
                ]}
                onPress={() => setAspect(ratio)}
              >
                <Text style={styles.cropControlText}>{ratio}</Text>
              </Pressable>
            ))}

          <Pressable
            style={styles.cropControlPill}
            onPress={() => setZoom((z) => (z >= 1.45 ? 1 : Number((z + 0.15).toFixed(2))))}
          >
            <Text style={styles.cropControlText}>Zoom {Math.round(zoom * 100)}%</Text>
          </Pressable>

          <Pressable
            style={styles.cropControlPill}
            onPress={() => setRotation((r) => (r + 90) % 360)}
          >
            <Text style={styles.cropControlText}>Rotate 90°</Text>
          </Pressable>
        </View>
      </View>

      <View
        style={[
          styles.cropFooter,
          { paddingBottom: Math.max(bottomPad + 16, 24) },
        ]}
      >
        <Pressable style={styles.primaryFullBtn} onPress={() => onApply(aspect)}>
          <Text style={styles.primaryFullBtnText}>Save Crop</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 4. CREATE STORY FLOW — 3 FIGMA SCREENS (607:13789, 607:13836, 607:13916)
 * ═══════════════════════════════════════════════════════════════════════════ */
const STORY_BACKGROUNDS: ImageSourcePropType[] = [
  FIGMA_IMAGES.post_1,
  FIGMA_IMAGES.event_hero,
  FIGMA_IMAGES.post_2,
  FIGMA_IMAGES.gallery_1,
  FIGMA_IMAGES.gallery_4,
];

const STORY_FONTS = [
  "Impact",
  "Arial",
  "Georgia",
  "Lucida Sans",
  "Verdana",
  "Courier New",
] as const;

const STORY_COLORS = [
  "#FFFFFF",
  "#07070E",
  "#ED4113",
  "#F09B1E",
  "#FFE042",
  "#22C55E",
  "#38BDF8",
  "#6780FF",
  "#A855F7",
  "#EC4899",
  "#EF4444",
];

export function CreateStoryScreen({
  topPad,
  bottomPad,
  onClose,
  onPublishStory,
}: {
  topPad: number;
  bottomPad: number;
  onClose: () => void;
  onPublishStory: (payload: {
    media: ImageSourcePropType;
    caption: string;
    overlayText: string;
  }) => void;
}) {
  // 0 = Media stage (607:13789), 1 = Font editor (607:13836), 2 = Color editor (607:13916)
  const [toolMode, setToolMode] = useState<"preview" | "font" | "color">(
    "preview",
  );
  const [mediaIdx, setMediaIdx] = useState(0);
  const [overlayText, setOverlayText] = useState("Tonight is LIT 🔥");
  const [selectedFont, setSelectedFont] =
    useState<(typeof STORY_FONTS)[number]>("Impact");
  const [selectedColor, setSelectedColor] = useState("#FFFFFF");
  const [textAlign, setTextAlign] = useState<"left" | "center" | "right">(
    "center",
  );

  const fontStyle = useMemo(() => {
    switch (selectedFont) {
      case "Impact":
        return { fontWeight: "900" as const, letterSpacing: 1.2 };
      case "Georgia":
        return {
          fontWeight: "600" as const,
          fontStyle: "italic" as const,
        };
      case "Courier New":
        return {
          fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
          fontWeight: "700" as const,
        };
      default:
        return { fontWeight: "600" as const };
    }
  }, [selectedFont]);

  return (
    <View style={styles.storyRoot}>
      {/* Full-bleed Story Canvas */}
      <Image
        source={STORY_BACKGROUNDS[mediaIdx % STORY_BACKGROUNDS.length]}
        style={styles.storyCanvasImg}
        resizeMode="cover"
      />
      <View style={styles.storyScrim} />

      {/* Top Bar */}
      <View style={[styles.storyTopRow, { paddingTop: Math.max(topPad, 16) }]}>
        <Pressable style={styles.storyGlassBtn} onPress={onClose} hitSlop={10}>
          <FigmaSvg name="icon_close" width={18} height={18} />
        </Pressable>

        <View style={styles.storyTopTools}>
          <Pressable
            style={styles.storyGlassPill}
            onPress={() =>
              setMediaIdx((i) => (i + 1) % STORY_BACKGROUNDS.length)
            }
          >
            <FigmaSvg name="icon_camera" width={14} height={14} />
            <Text style={styles.storyGlassPillText}>Change Photo</Text>
          </Pressable>
        </View>
      </View>

      {/* Center Editable Overlay Text */}
      <View style={styles.storyCenterEditor}>
        <TextInput
          style={[
            styles.storyOverlayInput,
            fontStyle,
            { color: selectedColor, textAlign },
          ]}
          value={overlayText}
          onChangeText={setOverlayText}
          placeholder="Tap to type..."
          placeholderTextColor="rgba(255,255,255,0.5)"
          multiline
        />
      </View>

      {/* Bottom Editor Toolbars (Figma 607:13836 Fonts / 607:13916 Colors / 607:13789 Publish) */}
      <View
        style={[
          styles.storyBottomPanel,
          { paddingBottom: Math.max(bottomPad + 14, 22) },
        ]}
      >
        {/* Font Picker Strip (607:13836) */}
        {toolMode === "font" && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storyFontRow}
          >
            {STORY_FONTS.map((f) => {
              const active = selectedFont === f;
              return (
                <Pressable
                  key={f}
                  style={[styles.fontChip, active && styles.fontChipActive]}
                  onPress={() => setSelectedFont(f)}
                >
                  <Text
                    style={[
                      styles.fontChipText,
                      active && styles.fontChipTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}

        {/* Color Swatches Strip (607:13916) */}
        {toolMode === "color" && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.storyColorRow}
          >
            {STORY_COLORS.map((hex) => {
              const active = selectedColor === hex;
              return (
                <Pressable
                  key={hex}
                  style={[
                    styles.colorDot,
                    { backgroundColor: hex },
                    active && styles.colorDotActive,
                  ]}
                  onPress={() => setSelectedColor(hex)}
                />
              );
            })}
          </ScrollView>
        )}

        {/* 4-Tool Floating Pill Bar (607:13965) */}
        <View style={styles.storyToolBarPill}>
          <Pressable
            style={[
              styles.storyToolBtn,
              toolMode === "font" && styles.storyToolBtnActive,
            ]}
            onPress={() =>
              setToolMode((m) => (m === "font" ? "preview" : "font"))
            }
          >
            <Text style={styles.storyToolBtnText}>Aa</Text>
          </Pressable>
          <Pressable
            style={[
              styles.storyToolBtn,
              toolMode === "color" && styles.storyToolBtnActive,
            ]}
            onPress={() =>
              setToolMode((m) => (m === "color" ? "preview" : "color"))
            }
          >
            <View
              style={[
                styles.storyColorIndicator,
                { backgroundColor: selectedColor },
              ]}
            />
          </Pressable>
          <Pressable
            style={styles.storyToolBtn}
            onPress={() =>
              setTextAlign((a) =>
                a === "center" ? "left" : a === "left" ? "right" : "center",
              )
            }
          >
            <Text style={styles.storyToolBtnText}>
              {textAlign === "left" ? "L" : textAlign === "right" ? "R" : "C"}
            </Text>
          </Pressable>
          <Pressable
            style={styles.storyToolBtn}
            onPress={() =>
              setMediaIdx((i) => (i + 1) % STORY_BACKGROUNDS.length)
            }
          >
            <FigmaSvg name="icon_camera" width={16} height={16} />
          </Pressable>
        </View>

        {/* Share to Story CTA */}
        <Pressable
          style={styles.primaryFullBtn}
          onPress={() =>
            onPublishStory({
              media: STORY_BACKGROUNDS[mediaIdx % STORY_BACKGROUNDS.length],
              caption: overlayText.trim() || "Live at LIT Social 🔥",
              overlayText: overlayText.trim(),
            })
          }
        >
          <Text style={styles.primaryFullBtnText}>Share to Your Story</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#07070E",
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
  headerDonePill: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  headerDoneText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 10,
  },
  searchPill: {
    height: 45,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    borderRadius: 88,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 14,
    padding: 0,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  helperText: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 12,
  },
  selectedLabel: {
    color: "#F2F2F8",
    fontSize: 12,
    fontWeight: "500",
  },
  selectedChipsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  selectedChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(237,65,19,0.18)",
    borderWidth: 1,
    borderColor: "#ED4113",
    borderRadius: 88,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  selectedChipText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  locationIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: {
    color: "#F2F2F8",
    fontSize: 14,
    fontWeight: "500",
  },
  rowSub: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
  },
  uncheckedCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.28)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  /* Crop Picture */
  cropStage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    paddingHorizontal: 20,
  },
  cropFrame: {
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#ED4113",
    backgroundColor: "#11111C",
    position: "relative",
  },
  cropImage: {
    width: "100%",
    height: "100%",
  },
  cropGridOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  gridLineH: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  gridLineV: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  cropControlsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  cropControlPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 88,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  cropControlPillActive: {
    backgroundColor: "rgba(237,65,19,0.22)",
    borderColor: "#ED4113",
  },
  cropControlText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  cropFooter: {
    paddingHorizontal: 20,
  },
  primaryFullBtn: {
    backgroundColor: "#ED4113",
    borderRadius: 88,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  primaryFullBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  /* Create Story */
  storyRoot: {
    flex: 1,
    backgroundColor: "#07070E",
    justifyContent: "space-between",
  },
  storyCanvasImg: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  storyScrim: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(7,7,14,0.34)",
  },
  storyTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    zIndex: 5,
  },
  storyGlassBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(7,7,14,0.62)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  storyTopTools: {
    flexDirection: "row",
    gap: 8,
  },
  storyGlassPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(7,7,14,0.62)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 88,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  storyGlassPillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  storyCenterEditor: {
    paddingHorizontal: 24,
    zIndex: 5,
  },
  storyOverlayInput: {
    fontSize: 28,
    lineHeight: 36,
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    padding: 8,
    ...(Platform.OS === "web" ? ({ outlineStyle: "none" } as any) : {}),
  },
  storyBottomPanel: {
    paddingHorizontal: 20,
    gap: 14,
    alignItems: "center",
    zIndex: 5,
  },
  storyFontRow: {
    gap: 8,
    paddingHorizontal: 4,
  },
  fontChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 88,
    backgroundColor: "rgba(7,7,14,0.72)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },
  fontChipActive: {
    backgroundColor: "#ED4113",
    borderColor: "#ED4113",
  },
  fontChipText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 12,
  },
  fontChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  storyColorRow: {
    gap: 12,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  colorDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.45)",
  },
  colorDotActive: {
    borderColor: "#FFFFFF",
    transform: [{ scale: 1.2 }],
  },
  storyToolBarPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(7,7,14,0.78)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 88,
    padding: 4,
  },
  storyToolBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  storyToolBtnActive: {
    backgroundColor: "#ED4113",
  },
  storyToolBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  storyColorIndicator: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
});
