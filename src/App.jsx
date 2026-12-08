import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Upload,
  Globe,
  HelpCircle,
  Download,
  Copy,
  Check,
  RefreshCw,
  Edit3,
  Eye,
  Columns,
  Trash2,
  Image as ImageIcon,
  Lock,
  AlertCircle,
  BookOpen,
  Palette,
} from "lucide-react";

const SAMPLE_SERMONS = [
  {
    label: "Sample 1: The Power of a Touch",
    text: `# The Power of a Touch
Rev. Joe Ellis

Luke 8:43-46
“Now a woman, having a flow of blood for twelve years, who had spent all her livelihood on physicians and could not be healed by any, came from behind and touched the border of His garment. And immediately her flow of blood stopped. And Jesus said, “Who touched Me?” When all denied it, Peter and those with him said, “Master, the multitudes throng and press You, and You say, ‘Who touched Me?’ ” But Jesus said, “Somebody touched Me, for I perceived power going out from Me.””

True faith will always have some type of intentional action behind it. 

Multitudes of people were touching Jesus. But He still felt the woman’s touch. There is a touch, and there is a TOUCH. 

Don’t minimise the importance of desperation. Don’t minimise the importance of hunger. Don’t minimise the importance of fervency.

Yes, everyone is given a measure of faith. But there is a faith that releases a measure of God. There is an ability for us to touch God the way the woman did, if we were desperate enough. 

Luke 11:1
“Now it came to pass, as He was praying in a certain place, when He ceased, that one of His disciples said to Him, “Lord, teach us to pray, as John also taught his disciples.””

There is prayer and then there is the PRAYER that will loose the supernatural.`,
  },
  {
    label: "Sample 2: Move It or Climb It",
    text: `# Move it or Climb it
Rev. Troy Wickett 

Some believers are climbing mountains that God asked you to speak to. Likewise, some of us are speaking to mountains that God asked us to climb. 

Some mountains become appointments with God. They are classrooms where God can teach us. Some are altars. 

Genesis 22:1
Sensitivity always precedes assignment. 
God won’t give you the challenge until He has done the heart test. Where is your heart at? 
God will give you a direction but He will not give you the details. 
If we obey God’s voice, there will be a fresh word. Not a word from 10 years ago. 

Joshua 14:12
“Now therefore, give me this mountain of which the LORD spoke in that day...”
Some mountains stand between you and your promise. Others are part of your promise. 
Every mountain God brings you to, it reveals something about you. Climb your mountain! 

Matthew 17:1-5
Don’t despise the valleys, because you’ll never get to the top of the mountain without them. Also note, mountains are invitation-only. Only those Jesus invited could come. 
Valleys are where we serve. Mountains are where God reveals Himself to us.
“The mountain was never the destination. The experience with God is.”`,
  },
];

const LANGUAGES = [
  { code: "en", name: "English", native: "English (Original)" },
  { code: "ta", name: "Tamil", native: "தமிழ் (Tamil)" },
  { code: "my", name: "Burmese", native: "မြန်မာဘာသာ (Burmese)" },
  { code: "zh-CN", name: "Mandarin (Simplified)", native: "简体中文 (Mandarin Simplified)" },
  { code: "zh-TW", name: "Mandarin (Traditional)", native: "繁體中文 (Mandarin Traditional)" },
  { code: "ms", name: "Malay", native: "Bahasa Melayu (Malay)" },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia (Indonesian)" },
  { code: "tl", name: "Tagalog", native: "Tagalog (Filipino)" },
  { code: "hi", name: "Hindi", native: "हिन्दी (Hindi)" },
  { code: "ko", name: "Korean", native: "한국어 (Korean)" },
  { code: "ja", name: "Japanese", native: "日本語 (Japanese)" },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt (Vietnamese)" },
  { code: "th", name: "Thai", native: "ภาษาไทย (Thai)" },
  { code: "km", name: "Khmer", native: "ភាសាខ្មែរ (Khmer)" },
  { code: "si", name: "Sinhala", native: "සිංහල (Sinhala)" },
  { code: "te", name: "Telugu", native: "తెలుగు (Telugu)" },
  { code: "ml", name: "Malayalam", native: "മലയാളം (Malayalam)" },
];

const DISCUSSION_AUDIENCES = [
  { value: "N/A", label: "N/A (No discussion questions)" },
  { value: "Kids (Ages 6–11)", label: "Kids (Ages 6–11)" },
  { value: "Youth / Teens (Ages 12–17)", label: "Youth / Teens (Ages 12–17)" },
  { value: "Young Adults (Ages 18–30)", label: "Young Adults (Ages 18–30)" },
  { value: "Married Couples", label: "Married Couples" },
  { value: "Older Couples / Seniors", label: "Older Couples / Seniors" },
];

const PRESET_THEMES = [
  {
    id: "midnight-ember",
    name: "Midnight Ember & Glow",
    bgTop: "#0B1320",
    bgBottom: "#17253B",
    cardBg: "rgba(255, 255, 255, 0.08)",
    headerBg: "rgba(249, 115, 22, 0.22)",
    accent: "#F97316",
    textPrimary: "#FFFFFF",
    textSecondary: "#CBD5E1",
    isDark: true,
    promptHint:
      "dark atmospheric navy blue background with warm glowing orange and cyan light flares, clean luminous borders",
  },
  {
    id: "cobalt-scripture",
    name: "Royal Cobalt & Scripture",
    bgTop: "#13316C",
    bgBottom: "#1E4B9E",
    cardBg: "rgba(255, 255, 255, 0.12)",
    headerBg: "#FFFFFF",
    headerText: "#13316C",
    accent: "#93C5FD",
    textPrimary: "#FFFFFF",
    textSecondary: "#E2E8F0",
    isDark: true,
    promptHint:
      "deep cobalt and royal blue textured wash layered with translucent diagonal open Bible scripture pages and soft white light rays",
  },
  {
    id: "teal-rust",
    name: "Distressed Teal & Rust",
    bgTop: "#24434A",
    bgBottom: "#1A2F35",
    cardBg: "rgba(15, 23, 42, 0.45)",
    headerBg: "#F8FAFC",
    headerText: "#2A5A63",
    accent: "#D96B43",
    textPrimary: "#FFFFFF",
    textSecondary: "#E2E8F0",
    isDark: true,
    promptHint:
      "textured distressed teal-blue, burnt rust orange, and warm white painted woodgrain background with ripped white paper banner headers",
  },
  {
    id: "parchment-olive",
    name: "Warm Parchment & Olive",
    bgTop: "#F5F2EB",
    bgBottom: "#EAE