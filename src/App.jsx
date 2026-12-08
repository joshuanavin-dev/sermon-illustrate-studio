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
    accent: "#F97316",
    promptHint:
      "dark atmospheric navy blue background with warm glowing orange and cyan light flares, luminous glassmorphic header pills, and dramatic rim lighting",
  },
  {
    id: "cobalt-scripture",
    name: "Royal Cobalt & Scripture",
    bgTop: "#13316C",
    accent: "#93C5FD",
    promptHint:
      "deep cobalt and royal blue textured wash layered with translucent diagonal open Bible scripture pages, crisp white header pills, and soft light rays",
  },
  {
    id: "teal-rust",
    name: "Distressed Teal & Rust",
    bgTop: "#24434A",
    accent: "#D96B43",
    promptHint:
      "textured distressed teal-blue, burnt rust orange, and warm painted woodgrain background with ripped white paper banner headers",
  },
  {
    id: "parchment-olive",
    name: "Warm Parchment & Olive",
    bgTop: "#F5F2EB",
    accent: "#3F5E4D",
    promptHint:
      "warm textured cream parchment background with sage green header banners, terracotta rust accents, and warm editorial artwork",
  },
];

function extractSlideSwatches(imgElement) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 64;
  canvas.height = 64;
  ctx.drawImage(imgElement, 0, 0, 64, 64);
  const { data } = ctx.getImageData(0, 0, 64, 64);

  let rSum = 0,
    gSum = 0,
    bSum = 0,
    count = 0;
  let brightR = 249,
    brightG = 115,
    brightB = 22,
    maxSat = -1;

  for (let i = 0; i < data.length; i += 16) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    rSum += r;
    gSum += g;
    bSum += b;
    count++;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    if (sat > maxSat && max > 80) {
      maxSat = sat;
      brightR = r;
      brightG = g;
      brightB = b;
    }
  }

  const toHex = (c) => Math.max(0, Math.min(255, c)).toString(16).padStart(2, "0");
  return {
    bgTop: `#${toHex(Math.round(rSum / count))}${toHex(Math.round(gSum / count))}${toHex(
      Math.round(bSum / count)
    )}`,
    accent: `#${toHex(brightR)}${toHex(brightG)}${toHex(brightB)}`,
  };
}

function prepareSlideImage(imgElement) {
  const maxDim = 1920;
  let { width, height } = imgElement;
  if (width > maxDim || height > maxDim) {
    if (width >= height) {
      height = Math.round((height * maxDim) / width);
      width = maxDim;
    } else {
      width = Math.round((width * maxDim) / height);
      height = maxDim;
    }
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imgElement, 0, 0, width, height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.94);
  return {
    dataUrl,
    base64: dataUrl.split(",")[1],
    mimeType: "image/jpeg",
  };
}

export default function App() {
  const [sermonNotes, setSermonNotes] = useState(SAMPLE_SERMONS[0].text);
  const [slideImage, setSlideImage] = useState(null);
  const [usePresetPalette, setUsePresetPalette] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState(PRESET_THEMES[0].id);
  const [selectedLangCode, setSelectedLangCode] = useState("en");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("N/A");
  const [accessCode, setAccessCode] = useState("");
  const [showPasscodeInput, setShowPasscodeInput] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [structuredData, setStructuredData] = useState(null);
  const [page1AiImage, setPage1AiImage] = useState(null);
  const [page2AiImage, setPage2AiImage] = useState(null);

  const [activePageTab, setActivePageTab] = useState("page1");
  const [isEditingPoints, setIsEditingPoints] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const fileInputRef = useRef(null);

  const selectedLanguage = LANGUAGES.find((l) => l.code === selectedLangCode) || LANGUAGES[0];
  const selectedPreset = PRESET_THEMES.find((p) => p.id === selectedPresetId) || PRESET_THEMES[0];
  const hasDiscussionQuestions =
    structuredData?.discussionQuestions && structuredData.discussionQuestions.length > 0;

  useEffect(() => {
    document.title = "Sermon Illustrate Studio";
  }, []);

  function handleSlideFile(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const swatches = extractSlideSwatches(img);
        const prepared = prepareSlideImage(img);
        setSlideImage({
          ...prepared,
          swatches,
        });
        setUsePresetPalette(false);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function buildPage1ImagePrompt(data) {
    const themeInstruction =
      slideImage && !usePresetPalette
        ? "Match the exact color palette, background textures, lighting, and dramatic visual mood of the attached church title slide image (ignoring any auditorium, walls, or screen bezels)."
        : `Visual style: ${selectedPreset.promptHint}.`;

    const sectionsText = (data.sections || [])
      .slice(0, 4)
      .map(
        (s, i) =>
          `${i + 1}. Header Banner: "${s.heading.toUpperCase()}"${
            s.scripture ? ` (${s.scripture})` : ""
          } — Quotes & Points: ${s.quotes.map((q) => `"${q}"`).join(" • ")}`
      )
      .join("\n");

    return `A flat, front-facing full-bleed 2:3 vertical portrait church sermon infographic poster in ${selectedLanguage.name}.
${themeInstruction}
Typography style: clean modern geometric humanist sans-serif typography inspired by Plus Jakarta Sans, bold high-contrast uppercase headings inside luminous rounded pill banners, and crisp, legible medium-weight body text.
Top Header:
- Bold Display Title: "${(data.title || "").toUpperCase()}"
- Subtitle: "${[data.speaker, data.primaryScripture].filter(Boolean).join(" • ")}"
Structured into 4 clear, balanced horizontal sections. Each section must include a high-contrast rounded header banner, crisp legible body quotes, and a bespoke cinematic spot illustration on the right or left side depicting the biblical imagery or metaphor of that point, with subtle glowing light flares and deep depth-of-field:
${sectionsText}
Flat 2D graphic filling the entire 2:3 frame edge-to-edge without borders, frames, or mockups. Render only the exact text listed above with accurate spelling.`;
  }

  function buildPage2ImagePrompt(data) {
    const themeInstruction =
      slideImage && !usePresetPalette
        ? "Match the exact color palette, background textures, lighting, and dramatic visual mood of the attached church title slide image (ignoring any auditorium, walls, or screen bezels)."
        : `Visual style: ${selectedPreset.promptHint}.`;

    const questionsText = (data.discussionQuestions || [])
      .slice(0, 4)
      .map(
        (q, i) =>
          `Question ${i + 1}${q.scriptureHook ? ` (${q.scriptureHook})` : ""}: "${q.question}" — Follow-up: "${q.followUpPrompt}"`
      )
      .join("\n");

    return `A flat, front-facing full-bleed 2:3 vertical portrait Small Group Discussion Guide infographic poster (Page 2) in ${selectedLanguage.name}, tailored for ${selectedAgeGroup}.
${themeInstruction}
Typography style: clean modern geometric humanist sans-serif typography inspired by Plus Jakarta Sans, bold high-contrast headings, legible medium-weight body text.
Top Header:
- Top Pill Badge: "SMALL GROUP DISCUSSION • ${selectedAgeGroup.toUpperCase()}"
- Bold Display Title: "${(data.discussionTitle || data.title || "").toUpperCase()}"
- Subtitle: "${[data.speaker, data.primaryScripture].filter(Boolean).join(" • ")}"
Structured into 4 numbered discussion cards with luminous numbered badges, subtle thematic spot illustrations, and crisp high-contrast readable text:
${questionsText}
Flat 2D graphic filling the entire 2:3 frame edge-to-edge without borders, frames, or mockups. Render only the exact text listed above with accurate spelling.`;
  }

  async function callIllustrateApi(prompt) {
    const headers = { "Content-Type": "application/json" };
    if (accessCode.trim()) headers["x-access-code"] = accessCode.trim();

    const res = await fetch("/api/illustrate", {
      method: "POST",
      headers,
      body: JSON.stringify({
        prompt,
        slideBase64: slideImage && !usePresetPalette ? slideImage.base64 : null,
        slideMimeType: slideImage && !usePresetPalette ? slideImage.mimeType : null,
      }),
    });

    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "Image generation failed.");
    return `data:${json.mimeType || "image/png"};base64,${json.imageBase64}`;
  }

  async function handleGenerateAll() {
    if (!sermonNotes.trim()) {
      setErrorMessage("Please enter or paste sermon notes first.");
      return;
    }

    setIsGenerating(true);
    setErrorMessage("");
    setPage1AiImage(null);
    setPage2AiImage(null);
    setIsEditingPoints(false);

    try {
      setGenerationStep(
        selectedAgeGroup !== "N/A"
          ? `Extracting points & ${selectedAgeGroup} questions in ${selectedLanguage.name}...`
          : `Extracting & translating sermon points into ${selectedLanguage.name}...`
      );

      const headers = { "Content-Type": "application/json" };
      if (accessCode.trim()) headers["x-access-code"] = accessCode.trim();

      const extractRes = await fetch("/api/extract", {
        method: "POST",
        headers,
        body: JSON.stringify({
          sermonNotes,
          language: selectedLanguage.name,
          ageGroup: selectedAgeGroup,
        }),
      });

      const data = await extractRes.json();
      if (!extractRes.ok) {
        throw new Error(data.error || "Failed to extract sermon notes.");
      }

      setStructuredData(data);
      const hasQ = data.discussionQuestions && data.discussionQuestions.length > 0;
      setActivePageTab(hasQ ? "both" : "page1");

      setGenerationStep("Illustrating Page 1 (Sermon Summary)...");
      const p1Url = await callIllustrateApi(buildPage1ImagePrompt(data));
      setPage1AiImage(p1Url);

      if (hasQ) {
        setGenerationStep(`Illustrating Page 2 (${selectedAgeGroup} Discussion Guide)...`);
        const p2Url = await callIllustrateApi(buildPage2ImagePrompt(data));
        setPage2AiImage(p2Url);
      }
    } catch (err) {
      console.error(err);
      setErrorMessage(err.message || "Something went wrong generating the infographic.");
    } finally {
      setIsGenerating(false);
      setGenerationStep("");
    }
  }

  async function handleReIllustrate() {
    if (!structuredData) return;
    setIsGenerating(true);
    setErrorMessage("");
    setIsEditingPoints(false);

    try {
      setGenerationStep("Illustrating Page 1...");
      const p1Url = await callIllustrateApi(buildPage1ImagePrompt(structuredData));
      setPage1AiImage(p1Url);

      if (hasDiscussionQuestions) {
        setGenerationStep("Illustrating Page 2...");
        const p2Url = await callIllustrateApi(buildPage2ImagePrompt(structuredData));
        setPage2AiImage(p2Url);
      }
    } catch (err) {
      setErrorMessage(err.message || "Failed to generate infographic.");
    } finally {
      setIsGenerating(false);
      setGenerationStep("");
    }
  }

  async function dataUrlToFile(dataUrl, filename) {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: "image/png" });
  }

  async function triggerPngDownload(dataUrl, filename) {
    if (!dataUrl) return;

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile && navigator.canShare) {
      try {
        const file = await dataUrlToFile(dataUrl, filename);
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: filename,
          });
          setDownloadSuccess(true);
          setTimeout(() => setDownloadSuccess(false), 2200);
          return;
        }
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }

    const res = await fetch(dataUrl);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2200);
  }

  async function handleDownload(which) {
    if (!structuredData) return;
    const slug = (structuredData.title || "sermon")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (which === "both" && isMobile && page1AiImage && page2AiImage && navigator.canShare) {
      try {
        const f1 = await dataUrlToFile(page1AiImage, `sermon-illustrate-${slug}-${selectedLangCode}-p1.png`);
        const f2 = await dataUrlToFile(page2AiImage, `sermon-illustrate-${slug}-${selectedLangCode}-p2-discussion.png`);
        if (navigator.canShare({ files: [f1, f2] })) {
          await navigator.share({ files: [f1, f2], title: structuredData.title || "Sermon Infographic" });
          setDownloadSuccess(true);
          setTimeout(() => setDownloadSuccess(false), 2200);
          return;
        }
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }

    if ((which === "page1" || which === "both") && page1AiImage) {
      await triggerPngDownload(page1AiImage, `sermon-illustrate-${slug}-${selectedLangCode}-p1.png`);
    }
    if ((which === "page2" || which === "both") && page2AiImage) {
      setTimeout(() => {
        triggerPngDownload(page2AiImage, `sermon-illustrate-${slug}-${selectedLangCode}-p2-discussion.png`);
      }, 400);
    }
  }

  function handleCopyText() {
    if (!structuredData) return;
    const lines = [
      `${structuredData.title} — ${structuredData.speaker}`,
      structuredData.primaryScripture ? `Scripture: ${structuredData.primaryScripture}` : "",
      "",
      ...(structuredData.sections || []).flatMap((s, i) => [
        `${i + 1}. ${s.heading}${s.scripture ? ` (${s.scripture})` : ""}`,
        ...s.quotes.map((q) => `   • ${q}`),
        "",
      ]),
    ];

    if (hasDiscussionQuestions) {
      lines.push(`--- SMALL GROUP DISCUSSION (${selectedAgeGroup}) ---`, "");
      structuredData.discussionQuestions.forEach((q, i) => {
        lines.push(`${i + 1}. ${q.question}${q.scriptureHook ? ` (${q.scriptureHook})` : ""}`);
        if (q.followUpPrompt) lines.push(`   Follow-up: ${q.followUpPrompt}`);
        lines.push("");
      });
    }

    navigator.clipboard.writeText(lines.join("\n"));
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  }

  function updateSectionField(secIdx, field, value) {
    setStructuredData((prev) => {
      const next = { ...prev, sections: [...prev.sections] };
      next.sections[secIdx] = { ...next.sections[secIdx], [field]: value };
      return next;
    });
  }

  function updateSectionQuote(secIdx, quoteIdx, value) {
    setStructuredData((prev) => {
      const next = { ...prev, sections: [...prev.sections] };
      const quotes = [...next.sections[secIdx].quotes];
      quotes[quoteIdx] = value;
      next.sections[secIdx] = { ...next.sections[secIdx], quotes };
      return next;
    });
  }

  function updateDiscussionField(qIdx, field, value) {
    setStructuredData((prev) => {
      const next = { ...prev, discussionQuestions: [...prev.discussionQuestions] };
      next.discussionQuestions[qIdx] = { ...next.discussionQuestions[qIdx], [field]: value };
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                Sermon Illustrate Studio
              </h1>
              <p className="text-xs text-slate-500">
                Turn sermon notes & title slides into multilingual 2:3 infographics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {showPasscodeInput ? (
              <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <input
                  type="password"
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  placeholder="Church passcode..."
                  className="bg-transparent text-xs font-medium text-slate-800 focus:outline-none w-32"
                />
                <button
                  onClick={() => setShowPasscodeInput(false)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Done
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowPasscodeInput(true)}
                title="Enter church access code if required"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  accessCode
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                {accessCode ? "Passcode Set" : "Passcode"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: 4 Clean Inputs */}
        <div className="lg:col-span-5 space-y-5">
          {/* Sermon Notes */}
          <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">Sermon Notes</h2>
              </div>
              <div className="flex items-center gap-1.5">
                {SAMPLE_SERMONS.map((sample, idx) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => setSermonNotes(sample.text)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                      sermonNotes === sample.text
                        ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Sample {idx + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSermonNotes("")}
                  className="px-2 py-1 rounded-md text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                >
                  Clear
                </button>
              </div>
            </div>

            <textarea
              rows={9}
              value={sermonNotes}
              onChange={(e) => setSermonNotes(e.target.value)}
              placeholder="Paste your sermon title, speaker, scriptures, and key notes here..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition resize-y"
            />
          </section>

          {/* Title Slide Image */}
          <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">Title Slide Image</h2>
              </div>
              {slideImage && (
                <button
                  type="button"
                  onClick={() => setUsePresetPalette((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  <Palette className="w-3.5 h-3.5" />
                  {usePresetPalette ? "Use Slide Theme" : "Use Preset Theme"}
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                handleSlideFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />

            {!slideImage ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragOver(false);
                  handleSlideFile(e.dataTransfer.files?.[0]);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition ${
                  isDragOver
                    ? "border-indigo-500 bg-indigo-50/60"
                    : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
                }`}
              >
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">
                  Click or drag & drop sermon title slide
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Matches colors, textures & lighting automatically
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 aspect-video">
                  <img
                    src={slideImage.dataUrl}
                    alt="Uploaded title slide"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-white/60"
                        style={{ backgroundColor: slideImage.swatches.bgTop }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-white/60"
                        style={{ backgroundColor: slideImage.swatches.accent }}
                      />
                      <span className="text-[11px] font-semibold text-white ml-1">
                        {usePresetPalette ? "Preset Override Active" : "Slide Theme Active"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-2.5 py-1 rounded-md bg-white/90 text-slate-900 text-xs font-semibold hover:bg-white transition"
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideImage(null)}
                        className="p-1.5 rounded-md bg-rose-500/90 text-white hover:bg-rose-600 transition"
                        title="Remove slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {(!slideImage || usePresetPalette) && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500 mb-2">
                  {slideImage ? "Override with Built-In Theme:" : "Or choose a built-in theme:"}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PRESET_THEMES.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left text-xs font-semibold transition ${
                        selectedPresetId === preset.id
                          ? "border-indigo-500 bg-indigo-50/70 text-indigo-900"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                        style={{
                          background: `linear-gradient(135deg, ${preset.bgTop}, ${preset.accent})`,
                        }}
                      />
                      <span className="truncate">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Language + Discussion Questions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <Globe className="w-4 h-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">Infographic Language</h2>
              </div>
              <select
                value={selectedLangCode}
                onChange={(e) => setSelectedLangCode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <HelpCircle className="w-4 h-4 text-indigo-600" />
                <h2 className="text-sm font-bold text-slate-900">Discussion Questions</h2>
              </div>
              <select
                value={selectedAgeGroup}
                onChange={(e) => setSelectedAgeGroup(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-800 focus:bg-white focus:border-indigo-500 focus:outline-none"
              >
                {DISCUSSION_AUDIENCES.map((aud) => (
                  <option key={aud.value} value={aud.value}>
                    {aud.label}
                  </option>
                ))}
              </select>
            </section>
          </div>

          {/* Primary Generate Button */}
          <button
            type="button"
            disabled={isGenerating}
            onClick={handleGenerateAll}
            className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-sm shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{generationStep || "Generating Infographic..."}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  {selectedAgeGroup !== "N/A"
                    ? "Generate 2-Page Infographic"
                    : "Generate Infographic"}
                </span>
              </>
            )}
          </button>

          {errorMessage && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 flex items-start gap-2.5 text-rose-800 text-xs font-medium">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Infographic Preview */}
        <div className="lg:col-span-7 space-y-4">
          {/* Toolbar */}
          {structuredData && (
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-3.5 flex flex-wrap items-center justify-between gap-3">
              {hasDiscussionQuestions ? (
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setActivePageTab("page1")}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                      activePageTab === "page1"
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Page 1: Sermon
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePageTab("page2")}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition ${
                      activePageTab === "page2"
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Page 2: Discussion
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePageTab("both")}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 transition ${
                      activePageTab === "both"
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Columns className="w-3.5 h-3.5" />
                    Both
                  </button>
                </div>
              ) : (
                <span className="text-xs font-bold text-slate-600 px-1">
                  2:3 Vertical Portrait • {selectedLanguage.name}
                </span>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsEditingPoints((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    isEditingPoints
                      ? "bg-amber-50 text-amber-800 border-amber-300"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {isEditingPoints ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
                  {isEditingPoints ? "Close Editor" : "Edit Points"}
                </button>

                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition"
                >
                  {copiedSuccess ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedSuccess ? "Copied" : "Copy Text"}
                </button>

                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleReIllustrate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-50 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? "animate-spin" : ""}`} />
                  Re-Illustrate
                </button>

                <button
                  type="button"
                  disabled={!page1AiImage}
                  onClick={() => handleDownload(hasDiscussionQuestions ? "both" : "page1")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 transition"
                >
                  {downloadSuccess ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  {hasDiscussionQuestions ? "Save Both" : "Save Image"}
                </button>
              </div>
            </div>
          )}

          {/* Inline Points Editor Drawer */}
          {isEditingPoints && structuredData && (
            <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Edit Extracted Text & Re-Illustrate
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Tweak any wording or scripture below, then click Apply & Re-Illustrate.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleReIllustrate}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition shrink-0"
                >
                  Apply & Re-Illustrate
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Sermon Title
                  </label>
                  <input
                    type="text"
                    value={structuredData.title || ""}
                    onChange={(e) =>
                      setStructuredData((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">
                    Speaker
                  </label>
                  <input
                    type="text"
                    value={structuredData.speaker || ""}
                    onChange={(e) =>
                      setStructuredData((p) => ({ ...p, speaker: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {(structuredData.sections || []).map((sec, sIdx) => (
                  <div key={sIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => updateSectionField(sIdx, "heading", e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold"
                    />
                    {sec.quotes.map((q, qIdx) => (
                      <textarea
                        key={qIdx}
                        rows={2}
                        value={q}
                        onChange={(e) => updateSectionQuote(sIdx, qIdx, e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                      />
                    ))}
                  </div>
                ))}

                {hasDiscussionQuestions &&
                  structuredData.discussionQuestions.map((dq, qIdx) => (
                    <div
                      key={qIdx}
                      className="p-3 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-2"
                    >
                      <span className="text-[11px] font-bold text-indigo-700">
                        Page 2 — Question {qIdx + 1}
                      </span>
                      <textarea
                        rows={2}
                        value={dq.question}
                        onChange={(e) => updateDiscussionField(qIdx, "question", e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={dq.followUpPrompt || ""}
                        onChange={(e) =>
                          updateDiscussionField(qIdx, "followUpPrompt", e.target.value)
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs"
                      />
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Infographic Display Stage */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 min-h-[620px] flex flex-col items-center justify-center">
            {!structuredData && !isGenerating ? (
              <div className="text-center max-w-md py-12">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Ready to Illustrate Your Sermon
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Paste your sermon notes, optionally upload your church title slide to match its
                  colors and style, pick a language, and click{" "}
                  <span className="font-bold text-slate-700">Generate Infographic</span>.
                </p>
              </div>
            ) : (
              <div
                className={`w-full grid gap-6 ${
                  hasDiscussionQuestions && activePageTab === "both"
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 place-items-center"
                }`}
              >
                {/* PAGE 1 CARD */}
                {(!hasDiscussionQuestions ||
                  activePageTab === "page1" ||
                  activePageTab === "both") && (
                  <div
                    className={`w-full ${
                      activePageTab === "both" && hasDiscussionQuestions
                        ? "max-w-full"
                        : "max-w-[460px]"
                    } space-y-2.5`}
                  >
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-bold text-slate-600">
                        Page 1 • Sermon Summary ({selectedLanguage.name})
                      </span>
                      {page1AiImage && (
                        <button
                          type="button"
                          onClick={() => handleDownload("page1")}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Save PNG
                        </button>
                      )}
                    </div>

                    <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg">
                      {page1AiImage ? (
                        <img
                          src={page1AiImage}
                          alt="Sermon Summary Infographic"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-white/80 p-6 text-center">
                          <RefreshCw className="w-7 h-7 animate-spin mb-3 text-indigo-400" />
                          <p className="text-xs font-semibold">
                            {generationStep || "Illustrating Page 1..."}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* PAGE 2 CARD */}
                {hasDiscussionQuestions &&
                  (activePageTab === "page2" || activePageTab === "both") && (
                    <div
                      className={`w-full ${
                        activePageTab === "both" ? "max-w-full" : "max-w-[460px]"
                      } space-y-2.5`}
                    >
                      <div className="flex items-center justify-between px-1">
                        <span className="text-xs font-bold text-slate-600">
                          Page 2 • {selectedAgeGroup}
                        </span>
                        {page2AiImage && (
                          <button
                            type="button"
                            onClick={() => handleDownload("page2")}
                            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Save PNG
                          </button>
                        )}
                      </div>

                      <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg">
                        {page2AiImage ? (
                          <img
                            src={page2AiImage}
                            alt="Small Group Discussion Questions Infographic"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-white/80 p-6 text-center">
                            <RefreshCw className="w-7 h-7 animate-spin mb-3 text-indigo-400" />
                            <p className="text-xs font-semibold">
                              {generationStep || "Illustrating Discussion Guide..."}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
