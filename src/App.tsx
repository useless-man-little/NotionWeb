import { useState, useEffect, useRef } from "react";
import {
  Search,
  RotateCw,
  Settings,
  Plus,
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link2,
  Image as ImageIcon,
  Quote,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Star,
  Folder,
  Archive,
  Trash2,
  Sparkles,
  User,
  Copy,
  PlusCircle,
  X,
  FileCode,
  FileText,
  HelpCircle,
  Check,
  Tag,
  Edit2
} from "lucide-react";
import { Note, Notebook, ViewFilter, AuthorProfile } from "./types";

// Constant to seed dynamic content from HTML markup in high-fidelity
const SEED_NOTES: Note[] = [
  {
    id: "note-1",
    title: "极简主义在界面设计中的应用",
    content: `<h2>白空间的魔力</h2>
<p>极简主义不在于缺乏内容，而在于专注力的盈余。通过利用慷慨的边距和策略性的填充，我们创造了一个能显著减轻用户认知负荷的环境。这让核心功能得以呼吸，视觉信息能够精准传递。</p>
<h2>排版即建筑</h2>
<p>在单色界面中，排版承载了品牌身份的重量。在没有色彩辅助的情况下，必须通过粗细、字间距和比例来建立层级。醒目的标题与精心排列的正文字体形成一种韵律流感，自然地引导视线穿梭于信息之间。</p>
<blockquote><strong>核心原则：</strong>
<ul>
<li>消除所有非必要元素。</li>
<li>易读性优先于装饰性。</li>
<li>利用结构分层创造深度。</li>
<li>保持高对比度以确保无障碍访问。</li>
</ul>
</blockquote>
<h2>视觉层级</h2>
<p>每一个像素都必须赢得它存在的权利。极简主义要求对界面组件进行严苛的审计。如果一个边框不服务于结构目的，它就会被移除。如果一个阴影不传达深度，它就会被舍弃。剩下的就是纯粹的体验，尊重用户的时间和注意力。</p>`,
    notebookId: "nb-1",
    isStarred: true,
    isArchived: false,
    isTrashed: false,
    createdAt: Date.now() - 3600000 * 2,
    updatedAt: Date.now() - 120000,
    tags: ["设计", "极简", "排版", "无障碍"]
  },
  {
    id: "note-2",
    title: "极简笔记 AI 助手使用手册",
    content: `<h2>智能开启新篇章</h2>
<p>欢迎使用原生适配 Gemini-3.5-Flash 的服务器端 AI 写作引擎！在本应用的右侧侧边栏中切换至「<strong>AI 助手</strong>」标签，即可解锁强大的生产力工具。</p>
<h2>三大特色 AI 交互模式</h2>
<ul>
  <li><strong>自动生成大纲</strong>: 智能分析当前笔记正文结构，一键生成精美、逻辑清晰的内容大纲，您可以自由提取并在任何地方插入。</li>
  <li><strong>智慧段落润色</strong>: 选定想要改善的文本段落，或由 AI 自动读取整篇笔记，AI 可帮您完美胜任：错别字查杀、学术风改写、专业精简口吻，甚至输入自定义秘密指令！</li>
  <li><strong>语义标签提取</strong>: 自动为您推荐这篇笔记最匹配的一组小标签，点击一键应用于笔记元数据。</li>
</ul>
<h2>高级选中联动模式</h2>
<p>支持划词检测：在主文本编辑器里通过光标选中任意一行或一段话，右侧 AI 助手面板会智能提示当前已选择字数，并针对选中区域提供优先局部润色功能！</p>`,
    notebookId: "nb-2",
    isStarred: false,
    isArchived: false,
    isTrashed: false,
    createdAt: Date.now() - 3600000 * 24,
    updatedAt: Date.now() - 3600000 * 2,
    tags: ["效率", "智能", "手册"]
  },
  {
    id: "note-3",
    title: "设计周会随手记",
    content: `<h2>本周进度审查</h2>
<p>1. 完成「高对比度单色系统」的配色设计审计和可访问性测试 (WCAG AAA标准)。</p>
<p>2. 对导航菜单进行了彻底简化，移除了3处多余的非核心层级跳转，全面遵循「单视图单一聚焦」原则。</p>
<h2>下周核心要务</h2>
<ul>
  <li>彻底上线动态 markdown 和富文本原生渲染引擎。</li>
  <li>调试移动端自适应界面的侧导航抽屉与流畅点击效果。</li>
</ul>`,
    notebookId: "nb-1",
    isStarred: false,
    isArchived: true, // Seeding one archived note
    isTrashed: false,
    createdAt: Date.now() - 3600000 * 48,
    updatedAt: Date.now() - 3600000 * 24,
    tags: ["工作", "架构"]
  }
];

const SEED_NOTEBOOKS: Notebook[] = [
  { id: "nb-1", name: "设计方法论", createdAt: Date.now() - 3600000 * 48 },
  { id: "nb-2", name: "产品与日常手册", createdAt: Date.now() - 3600000 * 24 }
];

export default function App() {
  // --- Persistent States from Local Storage ---
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("min_notes_list");
    return saved ? JSON.parse(saved) : SEED_NOTES;
  });

  const [notebooks, setNotebooks] = useState<Notebook[]>(() => {
    const saved = localStorage.getItem("min_notebooks");
    return saved ? JSON.parse(saved) : SEED_NOTEBOOKS;
  });

  const [author, setAuthor] = useState<AuthorProfile>(() => {
    const saved = localStorage.getItem("min_author_profile");
    return saved ? JSON.parse(saved) : { name: "张小凡", title: "首席架构师" };
  });

  // --- Operational States ---
  const [activeNoteId, setActiveNoteId] = useState<string>(() => {
    const activeSeed = notes.find(n => !n.isTrashed);
    return activeSeed ? activeSeed.id : "";
  });

  const [filter, setFilter] = useState<ViewFilter>("all");
  const [selectedNotebookId, setSelectedNotebookId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);

  // Stats / Saving Indicators
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedTimeStr, setLastSavedTimeStr] = useState("刚刚已保存在本地");

  // Selection state for contextual operations
  const [selectedText, setSelectedText] = useState("");

  // AI Connection Status Indicator
  const [aiStatusOk, setAiStatusOk] = useState(false);

  // Editing UI states for lists, custom tags additions
  const [newTagInput, setNewTagInput] = useState("");

  // Tag management operational states
  const [selectedTag, setSelectedTag] = useState<string>("");
  const [editingTag, setEditingTag] = useState<string | null>(null);
  const [editingTagValue, setEditingTagValue] = useState<string>("");
  const [newGlobalTagInput, setNewGlobalTagInput] = useState<string>("");

  // Modals visibility toggles
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showNotebookModal, setShowNotebookModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // NEW: Rich Editor detailed modals states
  const [showHeadingModal, setShowHeadingModal] = useState(false);
  const [tempHeadingLevel, setTempHeadingLevel] = useState<"h1" | "h2" | "h3">("h2");
  const [tempHeadingText, setTempHeadingText] = useState("");
  const [tempHeadingSubtitle, setTempHeadingSubtitle] = useState("");
  const [tempHeadingStyle, setTempHeadingStyle] = useState("simple"); // "simple" | "underline" | "callout" | "subtitle"

  const [showItalicModal, setShowItalicModal] = useState(false);
  const [tempItalicText, setTempItalicText] = useState("");
  const [tempItalicStyle, setTempItalicStyle] = useState("classic"); // "classic" | "serif-editorial" | "dotted-high" | "callout-quote"

  const [showCodeModal, setShowCodeModal] = useState(false);
  const [tempCodeContent, setTempCodeContent] = useState("");
  const [tempCodeLang, setTempCodeLang] = useState("javascript");
  const [tempCodeCaption, setTempCodeCaption] = useState("");

  const [tempLinkStyle, setTempLinkStyle] = useState("underline"); // "underline" | "badge-btn" | "arrow-bubble"
  const [tempImageStyle, setTempImageStyle] = useState("thick-mono"); // "thick-mono" | "border-double" | "border-none"
  const [tempImageSize, setTempImageSize] = useState("medium"); // "medium" | "large"

  // Link / Image / Notebook creator form temp data
  const [tempLinkUrl, setTempLinkUrl] = useState("https://");
  const [tempLinkText, setTempLinkText] = useState("");
  const [tempImageUrl, setTempImageUrl] = useState("https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80");
  const [tempImageAlt, setTempImageAlt] = useState("极简白花插瓶摄影");
  const [tempNotebookName, setTempNotebookName] = useState("");
  const [tempAuthorName, setTempAuthorName] = useState("");
  const [tempAuthorTitle, setTempAuthorTitle] = useState("");

  // --- Refs ---
  const editorRef = useRef<HTMLDivElement>(null);
  const titleTextareaRef = useRef<HTMLTextAreaElement>(null);

  // Find the selected/active note object
  const activeNote = notes.find(n => n.id === activeNoteId);

  // Derive headings outline from activeNote content
  const headingsOutline: { id: string; text: string; level: number; domIndex: number }[] = (() => {
    if (!activeNote) return [];
    // Extract H1, H2, H3 headings from html content using regular expressions safely
    const regex = /<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi;
    const matches: { id: string; text: string; level: number; domIndex: number }[] = [];
    let match;
    let index = 0;
    while ((match = regex.exec(activeNote.content)) !== null) {
      const level = parseInt(match[1]);
      // Strip any inner html tags
      const text = match[2].replace(/<[^>]*>/g, "").trim();
      if (text) {
        matches.push({
          id: `heading-node-${index}`,
          text,
          level,
          domIndex: index
        });
        index++;
      }
    }
    return matches;
  })();

  // Derive all active tags dynamically from active notes (excluding trashed notes)
  const activeTags = Array.from(
    new Set(notes.filter(n => !n.isTrashed).flatMap(n => n.tags || []))
  ).filter(Boolean);

  const handleScrollToHeading = (domIndex: number) => {
    if (!editorRef.current) return;
    const headings = editorRef.current.querySelectorAll("h1, h2, h3");
    if (headings[domIndex]) {
      headings[domIndex].scrollIntoView({ behavior: "smooth", block: "center" });
      const target = headings[domIndex] as HTMLElement;
      target.style.transition = "background-color 0.4s";
      target.style.backgroundColor = "rgba(var(--primary-rgb), 0.15)";
      setTimeout(() => {
        target.style.backgroundColor = "";
      }, 800);
    }
  };

  // --- Synchronize & Save handlers to localStorage ---
  useEffect(() => {
    localStorage.setItem("min_notes_list", JSON.stringify(notes));
    setIsSaving(true);
    const timer = setTimeout(() => {
      setIsSaving(false);
      const now = new Date();
      setLastSavedTimeStr(`本地于 ${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")} 已自动保存`);
    }, 600);
    return () => clearTimeout(timer);
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("min_notebooks", JSON.stringify(notebooks));
  }, [notebooks]);

  useEffect(() => {
    localStorage.setItem("min_author_profile", JSON.stringify(author));
  }, [author]);

  // --- AI API Key Status Query on Boot ---
  useEffect(() => {
    fetch("/api/ai/status")
      .then(res => res.json())
      .then(data => {
        setAiStatusOk(!!data.aiConfigured);
      })
      .catch(() => setAiStatusOk(false));
  }, []);

  // Set up selection detection in editor
  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (selection && editorRef.current) {
        // Confirm selection is inside editor
        const isContained = editorRef.current.contains(selection.anchorNode);
        if (isContained) {
          const txt = selection.toString().trim();
          setSelectedText(txt);
        } else if (selection.toString() === "") {
          setSelectedText("");
        }
      }
    };

    document.addEventListener("selectionchange", handleSelectionChange);
    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, []);

  // Whenever activeNoteId changes, reset raw contenteditable HTML content explicitly to avoid sync cursor loops
  useEffect(() => {
    if (editorRef.current && activeNote) {
      if (editorRef.current.innerHTML !== activeNote.content) {
        editorRef.current.innerHTML = activeNote.content;
      }
    }
    // Set selection back to empty
    setSelectedText("");
  }, [activeNoteId]);

  // --- Document Event Helper Actions ---
  const handleEditorInput = (html: string) => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId
          ? { ...n, content: html, updatedAt: Date.now() }
          : n
      )
    );
  };

  const handleTitleChange = (val: string) => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId
          ? { ...n, title: val, updatedAt: Date.now() }
          : n
      )
    );
  };

  const toggleStarActiveNote = () => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId ? { ...n, isStarred: !n.isStarred } : n
      )
    );
  };

  const toggleArchiveActiveNote = () => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId ? { ...n, isArchived: !n.isArchived } : n
      )
    );
  };

  const moveActiveNoteToTrash = () => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId ? { ...n, isTrashed: true } : n
      )
    );
    // Auto shift active note to next available non-trashed note
    const nextAvailable = notes.find(n => n.id !== activeNoteId && !n.isTrashed);
    if (nextAvailable) {
      setActiveNoteId(nextAvailable.id);
    } else {
      setActiveNoteId("");
    }
  };

  const createNewNote = () => {
    const newId = `note-${Date.now()}`;
    const newNoteObj: Note = {
      id: newId,
      title: "新笔记",
      content: "<h2>我的新想法</h2><p>点击在此处开始书写或使用上方编辑工具条……</p>",
      notebookId: filter === "notebook" && selectedNotebookId ? selectedNotebookId : null,
      isStarred: filter === "starred",
      isArchived: filter === "archive",
      isTrashed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tags: []
    };

    setNotes(prev => [newNoteObj, ...prev]);
    setActiveNoteId(newId);
  };

  // --- Filtering Notes Logic to Display ---
  const filteredNotes = notes.filter(n => {
    // Trashed filter is exclusive
    if (filter === "trash") {
      return n.isTrashed;
    }
    if (n.isTrashed) return false;

    // Search query matches title or content
    const matchSearch =
      searchQuery === "" ||
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchSearch) return false;

    if (filter === "starred") return n.isStarred && !n.isArchived;
    if (filter === "archive") return n.isArchived;
    if (filter === "notebook") return n.notebookId === selectedNotebookId;
    if (filter === "tag") return n.tags.includes(selectedTag);
    
    // Default 'all' filter shows non-archived non-trashed notes
    return !n.isArchived;
  });

  // Highlight matches in list helper
  const textCountOfNote = (html: string) => {
    const plainText = html.replace(/<[^>]*>/g, "");
    return {
      words: plainText.trim() === "" ? 0 : plainText.split(/\s+/).length,
      chars: plainText.length,
      readTime: Math.max(1, Math.ceil(plainText.length / 500))
    };
  };

  const activeStats = activeNote ? textCountOfNote(activeNote.content) : { words: 0, chars: 0, readTime: 0 };

  // --- Format Execution Actions ---
  const execFormat = (command: string, value: string = "") => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      handleEditorInput(editorRef.current.innerHTML);
    }
  };

  const insertVisualHTMLAtCaret = (html: string) => {
    if (editorRef.current) {
      editorRef.current.focus();
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const wrapper = document.createElement("div");
        wrapper.innerHTML = html;
        const frag = document.createDocumentFragment();
        let node;
        while ((node = wrapper.firstChild)) {
          frag.appendChild(node);
        }
        range.insertNode(frag);
        // Put cursor after inserted element
        range.collapse(false);
      } else {
        editorRef.current.innerHTML += html;
      }
      handleEditorInput(editorRef.current.innerHTML);
    }
  };

  const triggerCustomHeadingInput = (level: "h1" | "h2" | "h3") => {
    setTempHeadingLevel(level);
    setTempHeadingText(selectedText || "");
    setTempHeadingSubtitle("");
    setTempHeadingStyle("simple");
    setShowHeadingModal(true);
  };

  const confirmInsertHeading = () => {
    setShowHeadingModal(false);
    const headerText = tempHeadingText.trim() || `${tempHeadingLevel.toUpperCase()} 标题`;
    let headingHTML = "";
    if (tempHeadingStyle === "underline") {
      headingHTML = `<${tempHeadingLevel} class="border-b-2 border-primary pb-1.5 mt-5 mb-2.5 font-bold text-primary tracking-tight" style="font-family: inherit;">${headerText}</${tempHeadingLevel}>`;
    } else if (tempHeadingStyle === "callout") {
      headingHTML = `<${tempHeadingLevel} class="border-l-4 border-primary pl-3.5 mt-5 mb-2.5 font-bold text-primary tracking-tight" style="font-family: inherit;">${headerText}</${tempHeadingLevel}>`;
    } else if (tempHeadingStyle === "subtitle") {
      headingHTML = `
        <div class="mt-5 mb-2.5" contenteditable="false">
          <${tempHeadingLevel} class="font-bold text-primary tracking-tight m-0 leading-tight" style="font-family: inherit;">${headerText}</${tempHeadingLevel}>
          ${tempHeadingSubtitle.trim() ? `<span class="text-[10px] font-mono text-secondary tracking-widest block uppercase mt-0.5">${tempHeadingSubtitle.trim()}</span>` : ""}
        </div>
      `;
    } else {
      headingHTML = `<${tempHeadingLevel} class="mt-5 mb-2.5 font-bold text-primary tracking-tight" style="font-family: inherit;">${headerText}</${tempHeadingLevel}>`;
    }
    insertVisualHTMLAtCaret(headingHTML);
  };

  const triggerCustomItalicInput = () => {
    setTempItalicText(selectedText || "");
    setTempItalicStyle("classic");
    setShowItalicModal(true);
  };

  const confirmInsertItalic = () => {
    setShowItalicModal(false);
    const txt = tempItalicText.trim() || "倾斜强调文字";
    let italicHTML = "";
    if (tempItalicStyle === "serif-editorial") {
      italicHTML = `<span class="font-serif italic text-base text-primary tracking-normal px-1 bg-surface-container/60">${txt}</span>`;
    } else if (tempItalicStyle === "dotted-high") {
      italicHTML = `<span class="italic underline decoration-dotted decoration-primary underline-offset-4">${txt}</span>`;
    } else if (tempItalicStyle === "callout-quote") {
      italicHTML = `<blockquote class="italic text-primary bg-surface-container py-3.5 px-4.5 border-l-2 border-primary/40 my-3">“${txt}”</blockquote>`;
    } else {
      italicHTML = `<em>${txt}</em>`;
    }
    insertVisualHTMLAtCaret(italicHTML);
  };

  const triggerCustomCodeInput = () => {
    setTempCodeContent(selectedText || "");
    setTempCodeLang("javascript");
    setTempCodeCaption("");
    setShowCodeModal(true);
  };

  const confirmInsertCode = () => {
    setShowCodeModal(false);
    const codeBody = tempCodeContent.trim() || `// 在此编写或粘贴代码...\nconsole.log("Hello, Minimalist Notes!");`;
    const escapedCode = codeBody
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    
    const codeHTML = `
      <div class="my-5 border border-primary bg-surface-container-low rounded-none overflow-hidden font-mono" contenteditable="false" style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
        <div class="bg-primary text-on-primary px-3 py-1 text-[10px] uppercase font-bold tracking-widest flex items-center justify-between">
          <span>${tempCodeLang}</span>
          <span class="opacity-70">CODE SNIPPET</span>
        </div>
        <pre class="p-4 overflow-x-auto text-xs leading-relaxed text-primary m-0 bg-transparent" style="font-family: inherit;"><code class="font-mono">${escapedCode}</code></pre>
        ${tempCodeCaption.trim() ? `<div class="bg-surface-container px-3 py-1 border-t border-primary/10 text-[10px] text-secondary italic">${tempCodeCaption.trim()}</div>` : ""}
      </div>
      <p><br></p>
    `;
    insertVisualHTMLAtCaret(codeHTML);
  };

  const triggerCustomLinkInput = () => {
    setTempLinkText(selectedText || "");
    setTempLinkUrl("https://");
    setTempLinkStyle("underline");
    setShowLinkModal(true);
  };

  const confirmInsertLocalLink = () => {
    setShowLinkModal(false);
    const linkText = tempLinkText.trim() || tempLinkUrl;
    let linkHTML = "";
    if (tempLinkStyle === "badge-btn") {
      linkHTML = `<a href="${tempLinkUrl}" target="_blank" rel="noopener noreferrer" class="inline-block bg-primary text-on-primary px-2.5 py-1 text-[11px] font-sans font-bold tracking-widest uppercase no-underline hover:opacity-90 m-0.5">${linkText}</a>`;
    } else if (tempLinkStyle === "arrow-bubble") {
      linkHTML = `<a href="${tempLinkUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 border border-primary bg-surface-container px-2.5 py-1 text-xs text-primary font-bold hover:bg-primary hover:text-on-primary transition-colors no-underline m-0.5">${linkText} ↗</a>`;
    } else {
      linkHTML = `<a href="${tempLinkUrl}" target="_blank" rel="noopener noreferrer" class="underline decoration-primary decoration-1 underline-offset-4 font-bold text-primary hover:opacity-80">${linkText}</a>`;
    }
    insertVisualHTMLAtCaret(linkHTML);
  };

  const triggerCustomImageInput = () => {
    setTempImageUrl("https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80");
    setTempImageAlt("极简白花插瓶静物");
    setTempImageStyle("thick-mono");
    setTempImageSize("medium");
    setShowImageModal(true);
  };

  const confirmInsertLocalImage = () => {
    setShowImageModal(false);
    let borderClass = "";
    if (tempImageStyle === "border-double") {
      borderClass = "border-4 border-double border-primary p-2";
    } else if (tempImageStyle === "thick-mono") {
      borderClass = "border-2 border-primary";
    } else {
      borderClass = "border border-primary/10";
    }

    let sizeClass = "max-w-md w-full";
    if (tempImageSize === "large") {
      sizeClass = "w-full";
    }

    const imageHTML = `
      <div class="my-6 text-center" contenteditable="false">
        <img src="${tempImageUrl}" alt="${tempImageAlt}" class="mx-auto ${borderClass} ${sizeClass} shadow-sm object-cover" />
        ${tempImageAlt.trim() ? `<p class="text-[11px] text-secondary mt-2.5 italic tracking-wide">摄影 : ${tempImageAlt.trim()}</p>` : ""}
      </div>
      <p><br></p>
    `;
    insertVisualHTMLAtCaret(imageHTML);
  };

  const insertQuoteBlock = () => {
    const quoteHTML = `<blockquote class="italic text-primary border-l-2 border-primary/40 pl-4 bg-surface-container/30 py-2.5 my-3">“在此处开始编辑您的重要引用文字...”</blockquote>`;
    insertVisualHTMLAtCaret(quoteHTML);
  };

  // --- Meta tags & editing actions ---
  const handleAddNewTag = () => {
    if (!activeNoteId || !newTagInput.trim()) return;
    const cleanTag = newTagInput.trim();
    setNotes(prev =>
      prev.map(n => {
        if (n.id === activeNoteId) {
          if (n.tags.includes(cleanTag)) return n;
          return { ...n, tags: [...n.tags, cleanTag] };
        }
        return n;
      })
    );
    setNewTagInput("");
  };

  const handleRemoveTag = (tagToRemove: string) => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId
          ? { ...n, tags: n.tags.filter(t => t !== tagToRemove) }
          : n
      )
    );
  };

  const handleRenameTagGlobally = (oldTag: string, newTag: string) => {
    const cleanNew = newTag.trim();
    if (!cleanNew || cleanNew === oldTag) {
      setEditingTag(null);
      return;
    }
    setNotes(prev =>
      prev.map(note => {
        if (note.tags.includes(oldTag)) {
          const filtered = note.tags.filter(t => t !== oldTag);
          const newTags = filtered.includes(cleanNew) ? filtered : [...filtered, cleanNew];
          return { ...note, tags: newTags };
        }
        return note;
      })
    );
    if (selectedTag === oldTag) {
      setSelectedTag(cleanNew);
    }
    setEditingTag(null);
  };

  const handleDeleteTagGlobally = (tagToDelete: string) => {
    setNotes(prev =>
      prev.map(note => ({
        ...note,
        tags: note.tags.filter(t => t !== tagToDelete)
      }))
    );
    if (selectedTag === tagToDelete) {
      setFilter("all");
      setSelectedTag("");
    }
  };

  const handleCreateGlobalTag = () => {
    const clean = newGlobalTagInput.trim();
    if (!clean) return;
    if (activeNoteId) {
      setNotes(prev =>
        prev.map(n => {
          if (n.id === activeNoteId) {
            if (n.tags.includes(clean)) return n;
            return { ...n, tags: [...n.tags, clean] };
          }
          return n;
        })
      );
    }
    setNewGlobalTagInput("");
  };

  // --- Notebook actions ---
  const handleCreateNewNotebook = () => {
    if (!tempNotebookName.trim()) return;
    const newBook: Notebook = {
      id: `nb-${Date.now()}`,
      name: tempNotebookName.trim(),
      createdAt: Date.now()
    };
    setNotebooks(prev => [...prev, newBook]);
    setTempNotebookName("");
    setShowNotebookModal(false);
  };

  const handleAssignActiveNoteBook = (bookId: string | null) => {
    if (!activeNoteId) return;
    setNotes(prev =>
      prev.map(n =>
        n.id === activeNoteId ? { ...n, notebookId: bookId } : n
      )
    );
  };

  const handleEmptyTrash = () => {
    setNotes(prev => prev.filter(n => !n.isTrashed));
    setActiveNoteId("");
  };

  const handleRecoverFromTrash = (noteId: string) => {
    setNotes(prev =>
      prev.map(n =>
        n.id === noteId ? { ...n, isTrashed: false } : n
      )
    );
    setActiveNoteId(noteId);
  };

  // Clean data reset
  const handleResetApplicationData = () => {
    localStorage.removeItem("min_notes_list");
    localStorage.removeItem("min_notebooks");
    setNotes(SEED_NOTES);
    setNotebooks(SEED_NOTEBOOKS);
    setActiveNoteId("note-1");
    setFilter("all");
    setSelectedTag("");
    setEditingTag(null);
    setNewGlobalTagInput("");
    setShowSettingsModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col font-sans select-text select-auto antialiased">
      
      {/* 1. TOP NAV BAR COMPONENT */}
      <header className="sticky top-0 z-50 w-full h-[64px] border-b border-primary bg-background flex justify-between items-center px-4 md:px-margin-desktop">
        <div className="flex items-center gap-3">
          <div className="p-1 max-w-[120px] md:max-w-none text-left tracking-tight">
            <span className="font-heading font-black text-lg md:text-xl text-primary font-sans">极简笔记</span>
            <span className="hidden sm:inline-block ml-2 text-xs font-mono font-bold tracking-widest px-1.5 py-0.2 bg-primary text-on-primary rounded-sm">ABS</span>
          </div>
        </div>

        {/* Global Live Search component */}
        <div className="flex-1 max-w-sm mx-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
          <input
            id="global-search-input"
            className="w-full pl-9 pr-4 py-1.5 monochrome-border focus:outline-none focus:thick-monochrome-border transition-all text-sm font-sans bg-transparent"
            placeholder="全文过滤和搜索笔记..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Status saving indicator */}
          <div className="hidden md:flex items-center gap-2 text-xs text-secondary font-mono mr-2 bg-surface-container px-2.5 py-1 monochrome-border">
            <div className={`w-2 h-2 rounded-full ${isSaving ? "bg-primary animate-pulse" : "bg-green-600"}`} />
            <span>{isSaving ? "云端自动同步中" : lastSavedTimeStr}</span>
          </div>

          <button
            id="top-sync-trigger"
            onClick={() => {
              setIsSaving(true);
              setTimeout(() => setIsSaving(false), 800);
            }}
            title="强制本地存储与服务器同步"
            className="p-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
          >
            <RotateCw className={`w-4 h-4 ${isSaving ? "animate-spin" : ""}`} />
          </button>
          <button
            id="top-settings-trigger"
            onClick={() => setShowSettingsModal(true)}
            title="系统设置"
            className="p-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. THREE-PANEL CORE LAYOUT */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        
        {/* LEFT NAV BAR PANEL */}
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-primary bg-background flex flex-col p-4 md:p-6 shrink-0 z-30">
          <div className="mb-6">
            <h2 id="brand-panel-heading" className="text-xl md:text-2xl font-black text-primary font-sans uppercase tracking-tight">笔记</h2>
            <p className="text-xs font-sans tracking-widest text-secondary mt-1">整理你的日常思绪</p>
          </div>

          <nav className="space-y-1" aria-label="Sidebar Navigation">
            <button
              id="filter-all-btn"
              onClick={() => { setFilter("all"); setSelectedNotebookId(""); }}
              className={`w-full flex items-center justify-between p-2.5 transition-colors font-sans text-xs uppercase tracking-wider ${
                filter === "all" ? "bg-primary text-on-primary" : "text-primary hover:bg-surface-container"
              }`}
            >
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4" />
                <span>所有笔记</span>
              </div>
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.1 bg-surface-container-high text-primary">
                {notes.filter(n => !n.isTrashed && !n.isArchived).length}
              </span>
            </button>

            <button
              id="filter-starred-btn"
              onClick={() => { setFilter("starred"); setSelectedNotebookId(""); }}
              className={`w-full flex items-center justify-between p-2.5 transition-colors font-sans text-xs uppercase tracking-wider ${
                filter === "starred" ? "bg-primary text-on-primary" : "text-primary hover:bg-surface-container"
              }`}
            >
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4" />
                <span>收藏推荐</span>
              </div>
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.1 bg-surface-container-high text-primary">
                {notes.filter(n => n.isStarred && !n.isTrashed && !n.isArchived).length}
              </span>
            </button>

            <button
              id="filter-archive-btn"
              onClick={() => { setFilter("archive"); setSelectedNotebookId(""); }}
              className={`w-full flex items-center justify-between p-2.5 transition-colors font-sans text-xs uppercase tracking-wider ${
                filter === "archive" ? "bg-primary text-on-primary" : "text-primary hover:bg-surface-container"
              }`}
            >
              <div className="flex items-center gap-3">
                <Archive className="w-4 h-4" />
                <span>归档整理</span>
              </div>
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.1 bg-surface-container-high text-primary">
                {notes.filter(n => n.isArchived && !n.isTrashed).length}
              </span>
            </button>

            <div className="pt-2 border-t border-primary/15 my-2">
              <div className="flex items-center justify-between px-2.5 py-1.5 text-secondary">
                <span className="text-[10px] uppercase tracking-widest font-bold">笔记本清单</span>
                <button
                  id="add-notebook-side-btn"
                  onClick={() => setShowNotebookModal(true)}
                  className="hover:text-primary transition-colors focus:outline-none"
                  title="新建笔记本"
                >
                  <PlusCircle className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-0.5 max-h-40 overflow-y-auto pl-1">
                {notebooks.map(nb => (
                  <button
                    key={nb.id}
                    onClick={() => {
                      setFilter("notebook");
                      setSelectedNotebookId(nb.id);
                    }}
                    className={`w-full flex items-center gap-2 p-1.5 text-xs text-left text-primary transition-colors ${
                      filter === "notebook" && selectedNotebookId === nb.id
                        ? "bg-primary text-on-primary font-bold"
                        : "hover:bg-surface-container"
                    }`}
                  >
                    <Folder className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate flex-1">{nb.name}</span>
                    <span className="font-mono text-[9px] px-1 bg-surface-container-high text-primary">
                      {notes.filter(n => n.notebookId === nb.id && !n.isTrashed && !n.isArchived).length}
                    </span>
                  </button>
                ))}
                {notebooks.length === 0 && (
                  <p className="text-[10px] text-secondary italic px-2 py-1 text-center">暂无笔记本</p>
                )}
              </div>
            </div>

            {/* TAB-TAGS: DYNAMICALLY MANAGED GLOBAL TAG INDEX */}
            <div className="pt-2 border-t border-primary/15 my-2">
              <div className="flex items-center justify-between px-2.5 py-1.5 text-secondary">
                <span className="text-[10px] uppercase tracking-widest font-bold">标签管理</span>
              </div>
              
              <div className="space-y-0.5 max-h-48 overflow-y-auto pl-1">
                {activeTags.map((tag: string) => {
                  const tagNotesCount = notes.filter(n => !n.isTrashed && n.tags.includes(tag)).length;
                  const isEditing = editingTag === tag;

                  return (
                    <div
                      key={tag}
                      className={`group w-full flex items-center justify-between p-1.5 text-xs font-sans text-primary transition-colors ${
                        filter === "tag" && selectedTag === tag
                          ? "bg-primary text-on-primary font-bold"
                          : "hover:bg-surface-container"
                      }`}
                    >
                      {isEditing ? (
                        <div className="flex items-center gap-1 w-full pl-1">
                          <input
                            type="text"
                            value={editingTagValue}
                            onChange={e => setEditingTagValue(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === "Enter") {
                                handleRenameTagGlobally(tag, editingTagValue);
                              } else if (e.key === "Escape") {
                                setEditingTag(null);
                              }
                            }}
                            className="w-full text-xs font-mono bg-background text-primary px-1.5 py-0.5 border border-primary outline-none"
                            autoFocus
                          />
                          <button
                            onClick={() => handleRenameTagGlobally(tag, editingTagValue)}
                            className="p-0.5 text-green-700 hover:text-green-900 transition-colors"
                            title="保存名称"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingTag(null)}
                            className="p-0.5 text-red-700 hover:text-red-900 transition-colors"
                            title="取消编辑"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setFilter("tag");
                              setSelectedTag(tag);
                              setSelectedNotebookId("");
                            }}
                            className="flex-1 text-left flex items-center gap-2 truncate"
                          >
                            <Tag className="w-3.5 h-3.5 shrink-0 opacity-75" />
                            <span className="truncate">{tag}</span>
                          </button>

                          <div className="flex items-center gap-1 mr-1">
                            <span className={`font-mono text-[9px] px-1 ${
                              filter === "tag" && selectedTag === tag 
                                ? "bg-on-primary/10 text-on-primary" 
                                : "bg-surface-container-high text-primary"
                            }`}>
                              {tagNotesCount}
                            </span>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingTag(tag);
                                setEditingTagValue(tag);
                              }}
                              className="opacity-0 group-hover:opacity-100 hover:text-primary transition-opacity p-0.5 ml-1"
                              title="重命名此标签"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm(`确认要将此标签「${tag}」从所有笔记中删除吗？`)) {
                                  handleDeleteTagGlobally(tag);
                                }
                              }}
                              className="opacity-0 group-hover:opacity-100 hover:text-red-700 transition-opacity p-0.5"
                              title="全局删除此标签"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}

                {activeTags.length === 0 && (
                  <p className="text-[10px] text-secondary italic px-2 py-1.5 text-center">暂无活动标签</p>
                )}
              </div>

              {activeNoteId && (
                <div className="mt-2.5 px-2.5">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={newGlobalTagInput}
                      onChange={(e) => setNewGlobalTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleCreateGlobalTag();
                        }
                      }}
                      placeholder="+ 新增标签到当前..."
                      className="w-full text-[10px] font-sans bg-transparent border-b border-primary/40 outline-none focus:border-primary py-1 pr-6"
                    />
                    {newGlobalTagInput.trim() && (
                      <button
                        onClick={handleCreateGlobalTag}
                        className="absolute right-1 text-primary hover:text-black transition-colors"
                        title="添加标签"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="mt-auto pt-4 space-y-2 border-t border-primary/20">
            {/* BIG NEW NOTE BUTTON */}
            <button
              id="new-note-trigger-btn"
              onClick={createNewNote}
              className="w-full bg-primary text-on-primary py-2.5 font-sans text-xs uppercase tracking-widest hard-shadow select-none block text-center"
            >
              新建笔记
            </button>

            <button
              id="filter-trash-btn"
              onClick={() => { setFilter("trash"); setSelectedNotebookId(""); }}
              className={`w-full flex items-center justify-between p-2.5 transition-colors font-sans text-xs uppercase tracking-wider ${
                filter === "trash" ? "bg-primary text-on-primary" : "text-primary hover:bg-surface-container"
              }`}
            >
              <div className="flex items-center gap-3">
                <Trash2 className="w-4 h-4" />
                <span>垃圾桶</span>
              </div>
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.1 bg-surface-container-high text-primary">
                {notes.filter(n => n.isTrashed).length}
              </span>
            </button>
          </div>
        </aside>

        {/* INTERMEDIATE NOTES LIST COLUMN */}
        <section className="w-full md:w-72 border-b md:border-b-0 md:border-r border-primary bg-surface-container-low flex flex-col shrink-0">
          <div className="p-4 border-b border-primary/15 flex items-center justify-between">
            <span className="text-xs font-sans font-black tracking-widest uppercase text-secondary">
              列表 ({filteredNotes.length})
            </span>
            <span className="text-[10px] text-secondary font-mono px-1.5 py-0.5 bg-surface-container truncate max-w-[120px]" title={filter === "tag" ? `标签: ${selectedTag}` : ""}>
              {filter === "all" && "所有有效"}
              {filter === "starred" && "收藏笔记"}
              {filter === "archive" && "已归档"}
              {filter === "trash" && "回收站"}
              {filter === "notebook" && "Notebook"}
              {filter === "tag" && `# ${selectedTag}`}
            </span>
          </div>

          <div id="notes-list-scrollable" className="flex-1 overflow-y-auto divide-y divide-primary/10">
            {filteredNotes.map(n => {
              const textStats = textCountOfNote(n.content);
              return (
                <div
                  key={n.id}
                  id={`note-item-${n.id}`}
                  onClick={() => setActiveNoteId(n.id)}
                  className={`p-4 text-left cursor-pointer transition-colors ${
                    activeNoteId === n.id
                      ? "bg-surface-container-highest border-l-4 border-primary"
                      : "hover:bg-surface-container"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <h3 className="font-sans font-bold text-sm text-primary line-clamp-1 flex-1 leading-tight">{n.title || "无标题笔记"}</h3>
                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      {n.isStarred && <Star className="w-3 h-3 text-primary fill-primary" />}
                    </div>
                  </div>
                  
                  <p className="font-sans text-xs text-secondary line-clamp-2 mt-1.5 leading-relaxed">
                    {n.content.replace(/<[^>]*>/g, "") || "无正文内容..."}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-3 text-[10px] text-secondary font-mono">
                    <div className="flex items-center gap-1.5">
                      <span>{textStats.chars} 字符</span>
                      <span>·</span>
                      <span>{textStats.readTime} 分钟</span>
                    </div>
                    <span>
                      {new Date(n.updatedAt).toLocaleDateString(undefined, {
                        month: "numeric",
                        day: "numeric"
                      })}
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredNotes.length === 0 && (
              <div className="p-8 text-center">
                <HelpCircle className="w-8 h-8 text-secondary/30 mx-auto" />
                <p className="text-xs text-secondary font-sans italic mt-2">暂无符合条件的简笔</p>
                {filter === "trash" ? (
                  <p className="text-[10px] text-secondary/70 mt-1">垃圾桶已经空空如也</p>
                ) : (
                  <button
                    onClick={createNewNote}
                    className="mt-3 inline-block text-[10px] underline hover:text-black font-sans uppercase font-bold tracking-wider"
                  >
                    在当前目录创建
                  </button>
                )}
              </div>
            )}
          </div>

          {filter === "trash" && filteredNotes.length > 0 && (
            <div className="p-3 bg-surface-container border-t border-primary/10">
              <button
                id="empty-trash-side-btn"
                onClick={handleEmptyTrash}
                className="w-full block text-center border border-primary hover:bg-black hover:text-white transition-colors text-[10px] font-sans font-bold tracking-widest uppercase py-2"
              >
                清空垃圾桶
              </button>
            </div>
          )}
        </section>

        {/* MAIN TEXT EDITOR COMPONENT COMPANION */}
        <main className="flex-1 flex overflow-hidden flex-col lg:flex-row min-w-0 bg-background">
          
          {/* CENTRAL WORKSPACE */}
          <section className="flex-1 flex flex-col justify-start min-w-0 h-full relative" aria-label="Editor Workspace">
            
            {activeNote ? (
              <>
                {/* 3. FORMATTING TOOLBAR ROW */}
                <div className="sticky top-0 z-10 w-full bg-background border-b border-primary py-2 px-4 flex flex-wrap gap-1.5 items-center justify-between">
                  <div className="flex items-center flex-wrap gap-1">
                    <button
                      id="format-bold-btn"
                      onClick={() => execFormat("bold")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="加粗"
                    >
                      <Bold className="w-4 h-4" />
                    </button>
                    <button
                      id="format-italic-btn"
                      onClick={triggerCustomItalicInput}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="斜体与艺术字"
                    >
                      <Italic className="w-4 h-4" />
                    </button>

                    <div className="h-4 w-[1px] bg-primary/15 mx-1" />

                    <button
                      id="format-h1-btn"
                      onClick={() => triggerCustomHeadingInput("h1")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="一级大标题"
                    >
                      <Heading1 className="w-4 h-4" />
                    </button>
                    <button
                      id="format-h2-btn"
                      onClick={() => triggerCustomHeadingInput("h2")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="二级主标题"
                    >
                      <Heading2 className="w-4 h-4" />
                    </button>
                    <button
                      id="format-h3-btn"
                      onClick={() => triggerCustomHeadingInput("h3")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="三级小标题"
                    >
                      <Heading3 className="w-4 h-4" />
                    </button>

                    <div className="h-4 w-[1px] bg-primary/15 mx-1" />

                    <button
                      id="format-ul-btn"
                      onClick={() => execFormat("insertUnorderedList")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="无序列表"
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      id="format-ol-btn"
                      onClick={() => execFormat("insertOrderedList")}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="有序列表"
                    >
                      <ListOrdered className="w-4 h-4" />
                    </button>

                    <div className="h-4 w-[1px] bg-primary/15 mx-1" />

                    <button
                      id="format-link-btn"
                      onClick={triggerCustomLinkInput}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="插入外部链接"
                    >
                      <Link2 className="w-4 h-4" />
                    </button>
                    <button
                      id="format-image-btn"
                      onClick={triggerCustomImageInput}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="插入演示图片"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>
                    <button
                      id="format-code-btn"
                      onClick={triggerCustomCodeInput}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="插入代码块"
                    >
                      <FileCode className="w-4 h-4" />
                    </button>
                    <button
                      id="format-quote-btn"
                      onClick={insertQuoteBlock}
                      className="p-1 px-1.5 hover:bg-primary hover:text-on-primary transition-colors focus:outline-none"
                      title="引用段落"
                    >
                      <Quote className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Active Notebook selector drop-down */}
                    <div className="mr-1">
                      <select
                        id="note-notebook-assign-select"
                        value={activeNote.notebookId || ""}
                        onChange={(e) => handleAssignActiveNoteBook(e.target.value || null)}
                        className="text-[10px] font-sans font-bold bg-transparent border-b border-primary outline-none py-0.5 focus:border-black text-primary px-1 hover:bg-surface-container"
                      >
                        <option value="">(未归类笔记本)</option>
                        {notebooks.map(nb => (
                          <option key={nb.id} value={nb.id}>{nb.name}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      id="note-star-toggle"
                      onClick={toggleStarActiveNote}
                      title="收藏状态切换"
                      className="p-1 hover:bg-surface-container text-primary"
                    >
                      <Star className={`w-4 h-4 ${activeNote.isStarred ? "fill-primary text-primary" : "text-secondary"}`} />
                    </button>

                    <button
                      id="note-archive-toggle"
                      onClick={toggleArchiveActiveNote}
                      title={activeNote.isArchived ? "取消归档" : "归档文本"}
                      className="p-1 hover:bg-surface-container text-primary"
                    >
                      <Archive className={`w-4 h-4 ${activeNote.isArchived ? "text-primary fill-primary/10" : "text-secondary"}`} />
                    </button>
                    
                    <button
                      id="note-trash-trigger"
                      onClick={() => {
                        if (activeNote.isTrashed) {
                          // Permanently delete
                          setNotes(prev => prev.filter(n => n.id !== activeNoteId));
                          setActiveNoteId("");
                        } else {
                          moveActiveNoteToTrash();
                        }
                      }}
                      title={activeNote.isTrashed ? "永久清除" : "移至回收站"}
                      className="p-1 hover:bg-red-50 text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {activeNote.isTrashed && (
                      <button
                        id="note-recover-trigger"
                        onClick={() => handleRecoverFromTrash(activeNote.id)}
                        className="text-[10px] font-sans font-bold uppercase tracking-wide px-2 py-0.5 bg-primary text-on-primary"
                      >
                        从回收恢复
                      </button>
                    )}
                  </div>
                </div>

                {/* 4. ACTUAL MAIN RICH EDITOR CANVAS AREA */}
                <article className="flex-1 overflow-y-auto px-6 md:px-xl py-6 flex flex-col items-center">
                  <div className="w-full max-w-3xl flex flex-col h-full min-h-[500px]">
                    
                    {/* Note Title Input with auto-adjust rows */}
                    <textarea
                      ref={titleTextareaRef}
                      id="active-note-title-input"
                      rows={1}
                      className="w-full font-sans font-extrabold text-3xl md:text-4xl text-primary bg-transparent border-none focus:outline-none resize-none p-0 mb-6 leading-tight select-text"
                      placeholder="输入未命名的简笔标题..."
                      value={activeNote.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                    />

                    {/* Metadata tags row */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-6 pb-4 border-b border-primary/10">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-secondary mr-2">标签分类 :</span>
                      {activeNote.tags.map(tag => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] bg-surface-container border border-primary px-2 py-0.5 rounded-none flex items-center gap-1 text-primary group"
                        >
                          <span>{tag}</span>
                          <button
                            onClick={() => handleRemoveTag(tag)}
                            className="hover:text-red-700 transition-colors focus:outline-none text-[8px] font-black"
                            title="移去当前标签"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <div className="relative inline-flex items-center pl-1">
                        <input
                          id="new-tag-inline-input"
                          type="text"
                          className="w-16 text-[10px] font-sans bg-transparent border-b border-primary outline-none focus:border-black py-0.5"
                          placeholder="+ 添加..."
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddNewTag();
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* Highly performing, caret-friendly Content Editable Wrapper */}
                    <div
                      ref={editorRef}
                      contentEditable={!activeNote.isTrashed}
                      className="editor-content flex-1 text-left min-h-[400px] pb-16 font-sans select-text cursor-text"
                      id="main-rich-editor-content"
                      onInput={(e) => handleEditorInput(e.currentTarget.innerHTML)}
                      onBlur={(e) => handleEditorInput(e.currentTarget.innerHTML)}
                      suppressContentEditableWarning
                    />
                  </div>
                </article>

                {/* 5. DOCUMENT STATS FOOTER ROW */}
                <div className="w-full h-10 border-t border-primary px-6 flex flex-wrap gap-4 items-center text-xs font-sans text-secondary bg-surface-container-low shrink-0 select-none">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold">{activeStats.chars}</span> 字符
                  </div>
                  <span className="text-primary/15">|</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold">{activeStats.words}</span> 词
                  </div>
                  <span className="text-primary/15">|</span>
                  <div className="flex items-center gap-1.5">
                    估算需要 <span className="font-bold">{activeStats.readTime}</span> 分钟阅读
                  </div>

                  <div className="ml-auto hidden sm:flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider">
                    <Check className="w-3.5 h-3.5 text-green-700 font-black" />
                    <span>自动同步已完成</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 bg-surface-container-lowest text-center">
                <div className="max-w-md p-8 border-2 border-dashed border-primary/20 rounded-md">
                  <Sparkles className="w-10 h-10 text-primary mx-auto animate-pulse" />
                  <h3 className="text-xl font-bold font-sans text-primary mt-4">在这里倾注您的绝对专注</h3>
                  <p className="text-xs text-secondary mt-1 max-w-sm mx-auto leading-relaxed">
                    选择或点击左下角「<strong>新建笔记</strong>」开启一段新的极简单色排版体验。
                  </p>
                  <button
                    onClick={createNewNote}
                    className="mt-6 bg-primary text-on-primary py-2 px-6 font-sans text-xs uppercase tracking-widest hard-shadow font-bold"
                  >
                    即刻写第一篇
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* RIGHT SIDE PANEL (OUTLINE ONLY) */}
          <aside
            id="right-sidebar-panel"
            className={`${
              rightSidebarOpen ? "w-full lg:w-72 border-t lg:border-t-0 lg:border-l" : "w-0 overflow-hidden lg:border-l-0"
            } border-primary bg-background p-4 flex flex-col shrink-0 transition-all duration-300 z-20 h-full max-h-[100vh] overflow-y-auto`}
          >
            {rightSidebarOpen && (
              <div className="flex flex-col h-full min-h-[500px]">
                {/* Header and Toggle Button */}
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-primary/10">
                  <span className="text-xs uppercase tracking-widest font-sans font-black text-primary">
                    笔记大纲脉络 (Outline)
                  </span>
                  <button
                    id="right-panel-collapse-trigger"
                    onClick={() => setRightSidebarOpen(false)}
                    title="收起右侧菜单"
                    className="p-1 text-secondary hover:bg-surface-container"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="flex-1 space-y-1.5">
                    {activeNote && headingsOutline.length > 0 ? (
                      <>
                        <div className="mb-4">
                          <span className="text-[10px] text-secondary tracking-widest uppercase font-bold">笔记主脉络</span>
                          <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); if (titleTextareaRef.current) titleTextareaRef.current.focus(); }}
                            className="block text-xs font-bold text-primary mt-1 hover:underline truncate"
                          >
                            # {activeNote.title || "无标题简笔"}
                          </a>
                        </div>
                        
                        {headingsOutline.map(head => (
                          <button
                            key={head.id}
                            onClick={() => handleScrollToHeading(head.domIndex)}
                            className={`w-full block text-left text-xs transition-all border-b border-black/[0.05] py-2 hover:bg-surface-container ${
                              head.level === 1
                                ? "font-bold text-primary pl-1 font-sans text-[13px]"
                                : head.level === 2
                                ? "text-secondary pl-4 font-sans text-xs"
                                : "text-secondary/70 pl-8 font-sans text-[11px]"
                            }`}
                          >
                            {head.text}
                          </button>
                        ))}
                      </>
                    ) : (
                      <div className="p-6 text-center py-12">
                        <FileText className="w-8 h-8 text-secondary/30 mx-auto" />
                        <p className="text-xs text-secondary italic mt-3 leading-relaxed">
                          大纲会随着您输入 &lt;H1&gt;、&lt;H2&gt; 或 &lt;H3&gt; 标题自动生成
                        </p>
                        <div className="mt-4 p-3 bg-surface-container text-[11px] text-left text-secondary leading-relaxed border border-primary/10">
                          提示：点击上方工具栏的 H1/H2/H3 标题，选择标题风格并插入，即可生成对应的层级目录导航。
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </aside>


          {/* Floating Collapsed Outline Open trigger */}
          {!rightSidebarOpen && (
            <button
              id="right-panel-expand-trigger"
              onClick={() => setRightSidebarOpen(true)}
              className="fixed right-0 top-1/2 -translate-y-1/2 bg-primary text-on-primary p-2.5 hard-shadow z-40 transition-transform flex items-center"
              title="打开大纲大盘"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

        </main>
      </div>

      {/* --- IN-APP DIALOG MODALS SECTION (To avoid iframe frame permissions block) --- */}

      {/* MODAL 1: LINK WRITER */}
      {showLinkModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">插入外部超链接</span>
              <button onClick={() => setShowLinkModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">超链接文本 (可选)</label>
                <input
                  id="link-text-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="展示名称 (如 : Google首页)"
                  type="text"
                  value={tempLinkText}
                  onChange={(e) => setTempLinkText(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">目标 URL</label>
                <input
                  id="link-url-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="以 https:// 开头"
                  type="text"
                  value={tempLinkUrl}
                  onChange={(e) => setTempLinkUrl(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">链接视觉渲染样式</label>
                <select
                  id="link-style-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempLinkStyle}
                  onChange={(e) => setTempLinkStyle(e.target.value as any)}
                >
                  <option value="underline">极简下划经典 (Standard Underlined)</option>
                  <option value="badge-btn">黑色徽标按钮 (Badge Block Button)</option>
                  <option value="arrow-bubble">带附标气泡板 (Arrow Bubble Border)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="link-insert-confirm-btn"
                  onClick={confirmInsertLocalLink}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  确认插入超链
                </button>
                <button
                  onClick={() => setShowLinkModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: PHOTO INJECTOR */}
      {showImageModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">在当前光标处追加图片</span>
              <button onClick={() => setShowImageModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">图片网络链接 URL</label>
                <input
                  id="img-url-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="https://..."
                  type="text"
                  value={tempImageUrl}
                  onChange={(e) => setTempImageUrl(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">图片名称/摄影说明</label>
                <input
                  id="img-alt-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="例如：极简白花插瓶静物"
                  type="text"
                  value={tempImageAlt}
                  onChange={(e) => setTempImageAlt(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">图片框架边线上色风格</label>
                <select
                  id="image-style-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempImageStyle}
                  onChange={(e) => setTempImageStyle(e.target.value as any)}
                >
                  <option value="thick-mono">单色重线画框 (Thick Solid Frame)</option>
                  <option value="border-double">尊享奢华双重线 (Double Border Frame)</option>
                  <option value="simple-thin">超细极简隐形框 (Simple Micro Border)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">图片展现尺寸</label>
                <select
                  id="image-size-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempImageSize}
                  onChange={(e) => setTempImageSize(e.target.value as any)}
                >
                  <option value="medium">居中主图 (Medium - Max 448px)</option>
                  <option value="large">满宽巨图 (Large Banner - 100% Width)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="img-insert-confirm-btn"
                  onClick={confirmInsertLocalImage}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  确认插入图片
                </button>
                <button
                  onClick={() => setShowImageModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 6: HEADING WRITER */}
      {showHeadingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">{tempHeadingLevel.toUpperCase()} Heading Details</span>
              <button onClick={() => setShowHeadingModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">标题名称文本</label>
                <input
                  id="heading-text-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="标题内容文本"
                  type="text"
                  value={tempHeadingText}
                  onChange={(e) => setTempHeadingText(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">标题视觉皮肤风格</label>
                <select
                  id="heading-style-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempHeadingStyle}
                  onChange={(e) => setTempHeadingStyle(e.target.value as any)}
                >
                  <option value="simple">经典简约 (Simple Standard)</option>
                  <option value="underline">下划隔线 (Bottom Underlined)</option>
                  <option value="callout">侧边重线 (Left Border Callout)</option>
                  <option value="subtitle">附带二级说明 (Subtitle Header Block)</option>
                </select>
              </div>

              {tempHeadingStyle === "subtitle" && (
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">二级说明/等宽副标题</label>
                  <input
                    id="heading-subtitle-modal-input"
                    className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                    placeholder="副标题, 等宽小字排版"
                    type="text"
                    value={tempHeadingSubtitle}
                    onChange={(e) => setTempHeadingSubtitle(e.target.value)}
                  />
                </div>
              )}

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="heading-insert-confirm-btn"
                  onClick={confirmInsertHeading}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  确认插入标题
                </button>
                <button
                  onClick={() => setShowHeadingModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 7: ITALIC WRITER */}
      {showItalicModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">斜体强调与艺术金句</span>
              <button onClick={() => setShowItalicModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">需强调的文本</label>
                <textarea
                  id="italic-text-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border h-20 resize-none"
                  placeholder="倾斜或排版成引用艺术字的文本"
                  value={tempItalicText}
                  onChange={(e) => setTempItalicText(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">强调风格</label>
                <select
                  id="italic-style-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempItalicStyle}
                  onChange={(e) => setTempItalicStyle(e.target.value as any)}
                >
                  <option value="classic">经典斜体 (Standard Italic)</option>
                  <option value="serif-editorial">社评温润衬线 (Serif Editorial Accent)</option>
                  <option value="dotted-high">底端虚线强调 (Dotted Underline)</option>
                  <option value="callout-quote">气泡金句引用 (Callout Blockquote Frame)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="italic-insert-confirm-btn"
                  onClick={confirmInsertItalic}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  确认插入偏斜
                </button>
                <button
                  onClick={() => setShowItalicModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 8: CODE BLOCK WRITER */}
      {showCodeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">插入代码沙盒</span>
              <button onClick={() => setShowCodeModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">代码语言类型</label>
                <select
                  id="code-lang-modal-select"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border text-primary"
                  value={tempCodeLang}
                  onChange={(e) => setTempCodeLang(e.target.value)}
                >
                  <option value="javascript">JavaScript / TypeScript</option>
                  <option value="html">HTML5 XML Markup</option>
                  <option value="css">CSS / Tailwind Theme</option>
                  <option value="python">Python Script</option>
                  <option value="json">JSON Document</option>
                  <option value="bash">Terminal Bash / Shell</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">代码内容主体</label>
                <textarea
                  id="code-content-modal-textarea"
                  className="w-full text-xs p-2 font-mono monochrome-border bg-surface-container-lowest outline-none focus:thick-monochrome-border h-32"
                  placeholder="// 在此输入或粘贴您的代码"
                  value={tempCodeContent}
                  onChange={(e) => setTempCodeContent(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">代码卡片附加脚注文字 (可选)</label>
                <input
                  id="code-caption-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border"
                  placeholder="例如：示例 1-2. 日历服务事件注册"
                  type="text"
                  value={tempCodeCaption}
                  onChange={(e) => setTempCodeCaption(e.target.value)}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="code-insert-confirm-btn"
                  onClick={confirmInsertCode}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  确认插入沙盒
                </button>
                <button
                  onClick={() => setShowCodeModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* MODAL 4: NOTEBOOK CREATOR */}
      {showNotebookModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-sm w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider">新建笔记本分类</span>
              <button onClick={() => setShowNotebookModal(false)} className="hover:text-red-700"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-secondary mb-1">笔记本专属名称</label>
                <input
                  id="notebook-name-modal-input"
                  className="w-full text-xs p-2 monochrome-border bg-transparent outline-none focus:thick-monochrome-border animate-none"
                  placeholder="例如：工作周报、私密日志"
                  type="text"
                  value={tempNotebookName}
                  onChange={(e) => setTempNotebookName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCreateNewNotebook();
                    }
                  }}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  id="notebook-confirm-btn"
                  onClick={handleCreateNewNotebook}
                  className="flex-1 bg-primary text-on-primary py-2 text-xs font-bold uppercase tracking-wider"
                >
                  极简快速创建
                </button>
                <button
                  onClick={() => setShowNotebookModal(false)}
                  className="flex-1 border border-primary py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: APP SYSTEM SETTINGS & PURGER */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs px-4" aria-modal="true" role="dialog">
          <div className="bg-background monochrome-border p-6 max-w-md w-full font-sans">
            <div className="flex items-center justify-between mb-4 border-b border-primary/10 pb-2">
              <span className="text-sm font-black uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="w-4 h-4" />
                <span>极简笔记设置大盘</span>
              </span>
              <button onClick={() => setShowSettingsModal(false)} className="hover:text-red-700 animate-none"><X className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-surface-container-lowest border border-primary/10 flex flex-col gap-1 text-xs">
                <p className="font-bold">🖥️ 后端 AI 连接指示器：</p>
                <p className="text-[11px] text-secondary">
                  在 Google AI Studio Build 平台中运行，Gemini API 密钥由 Secrets 面板自动注入与托管。
                </p>
                <p className={`text-[11px] font-bold mt-1 inline-flex items-center gap-1.5 ${aiStatusOk ? "text-green-700" : "text-amber-700"}`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${aiStatusOk ? "bg-green-600" : "bg-amber-600 animate-pulse"}`} />
                  <span>{aiStatusOk ? "Gemini-3.5-Flash 全功能就绪 (服务器节点在线)" : "本地备用离线模式激活 (尚未加载 API Key / API key 未就绪)"}</span>
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] uppercase font-bold tracking-widest text-secondary">系统危险操作</p>
                <p className="text-xs text-secondary leading-normal">
                  如果您需要清除在当前浏览器沙盒中写入的所有本地测试笔记、重置为预设的三篇高可访问性模版并恢复出厂默认名，请执行以下指令：
                </p>
                <button
                  id="clear-app-data-btn"
                  onClick={handleResetApplicationData}
                  className="w-full bg-red-700 text-white font-sans text-xs uppercase tracking-widest py-2 rounded-none hover:bg-red-800 transition-colors"
                >
                  清空本地数据缓存并重装经典笔记
                </button>
              </div>

              <div className="pt-2 border-t border-primary/10 flex justify-end">
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="border border-primary px-5 py-2 text-xs font-bold uppercase tracking-wider hover:bg-surface-container-high"
                >
                  关闭大盘窗口
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
