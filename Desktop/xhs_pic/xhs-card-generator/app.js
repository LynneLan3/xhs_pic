const STORAGE_KEY = "xhs-card-gen-settings";
const HISTORY_KEY = "xhs-card-gen-history";
const MAX_HISTORY = 30;

const STYLE_LIBRARY = [
  { id: "minimalist", name: "极简主义", tags: ["克制", "留白", "专业"], promptHint: "minimalist editorial layout, white background, black text, strict grid, subtle divider lines" },
  { id: "bold-modern", name: "大胆现代", tags: ["视觉冲击", "年轻", "高能"], promptHint: "bold modern layout, vivid color blocks, oversized title, asymmetric composition" },
  { id: "elegant-vintage", name: "优雅复古", tags: ["复古", "温暖", "叙事"], promptHint: "elegant vintage print style, warm paper texture, serif typography, ornamental border" },
  { id: "futuristic-tech", name: "未来科技", tags: ["科技", "数字感", "前沿"], promptHint: "futuristic tech interface, dark blue black background, neon accents, HUD lines" },
  { id: "scandinavian", name: "斯堪的纳维亚", tags: ["北欧", "清新", "生活方式"], promptHint: "scandinavian airy layout, soft pastel tones, geometric sans-serif, warm minimal decor" },
  { id: "art-deco", name: "艺术装饰", tags: ["奢华", "几何", "黑金"], promptHint: "art deco black and gold, symmetrical geometry, fan motifs, elegant decorative lines" },
  { id: "japanese-minimal", name: "日式极简", tags: ["禅意", "侘寂", "留白"], promptHint: "japanese wabi sabi minimalism, huge whitespace, ink accent, asymmetric calm composition" },
  { id: "postmodern-deconstruct", name: "后现代解构", tags: ["实验", "解构", "拼贴"], promptHint: "postmodern deconstruction, broken grid, layered typography, fragmented geometric collage" },
  { id: "punk", name: "朋克", tags: ["反叛", "DIY", "粗粝"], promptHint: "punk zine collage, ripped paper edges, photocopy texture, black white red with neon accents" },
  { id: "british-rock", name: "英伦摇滚", tags: ["英伦", "复古摇滚", "叛逆"], promptHint: "british rock poster feel, vintage film grain, union-jack inspired color hints, rebellious typography" },
  { id: "black-metal", name: "黑金属", tags: ["暗黑", "神秘", "极致对比"], promptHint: "black metal monochrome aesthetic, deep black background, sharp gothic details, rough scratches" },
  { id: "memphis", name: "孟菲斯", tags: ["活泼", "几何", "潮流"], promptHint: "memphis design, playful geometry, zigzags dots squiggles, bright clashing colors" },
  { id: "cyberpunk", name: "赛博朋克", tags: ["夜景", "霓虹", "科技反乌托邦"], promptHint: "cyberpunk neon aesthetic, magenta cyan green glow, glitch effects, dense urban digital vibe" },
  { id: "pop-art", name: "波普艺术", tags: ["漫画", "原色", "夸张"], promptHint: "pop art comic card, primary colors, halftone dots, bold black outlines, speech bubble cues" },
  { id: "deconstructed-swiss", name: "瑞士解构", tags: ["网格", "理性", "实验"], promptHint: "deconstructed swiss typography, grid-based yet intentionally broken, controlled color with one bright accent" },
  { id: "vaporwave", name: "蒸汽波", tags: ["复古未来", "梦幻", "亚文化"], promptHint: "vaporwave style, purple cyan gradients, retro computer motifs, scanline and glow effects" },
  { id: "neo-expressionism", name: "新表现主义", tags: ["情绪", "笔触", "强烈"], promptHint: "neo-expressionist visual, rough brush strokes, emotional color clashes, hand-drawn energetic marks" },
  { id: "extreme-minimalism", name: "极简主义极端版", tags: ["极致克制", "高留白", "冷静"], promptHint: "extreme minimalism, over 90 percent whitespace, tiny typography, monochrome with tiny accent" },
  { id: "neo-futurism", name: "新未来主义", tags: ["流线", "参数化", "材料感"], promptHint: "neo-futurism, smooth organic curves, metallic and frosted textures, high-tech product visual language" },
  { id: "surreal-collage", name: "超现实拼贴", tags: ["梦境", "拼贴", "超现实"], promptHint: "surreal digital collage, impossible composition, floating elements, dreamlike color harmony" },
  { id: "neo-baroque", name: "新巴洛克数字", tags: ["华丽", "戏剧性", "宫廷"], promptHint: "neo-baroque digital style, ornate flourishes, dramatic chiaroscuro, gold red royal blue accents" },
  { id: "liquid-digital", name: "液态数字形态主义", tags: ["流体", "渐变", "数字艺术"], promptHint: "liquid digital morphism, fluid blobs, translucent waves, vivid gradient transitions with motion feel" },
  { id: "hypersensory-minimal", name: "超感官极简", tags: ["微质感", "精密", "高级"], promptHint: "hypersensory minimalism, near-white palette, subtle micro textures, ultra-precise typography rhythm" },
  { id: "neo-exp-data-viz", name: "新表现主义数据可视化", tags: ["数据", "情绪化", "艺术图表"], promptHint: "expressive data-viz art, hand-drawn chart cues, emotional color coding, abstract information layout" },
  { id: "victorian", name: "维多利亚", tags: ["古典", "繁复", "印刷"], promptHint: "victorian print aesthetics, ornate floral border, old paper texture, decorative serif typography" },
  { id: "bauhaus", name: "包豪斯", tags: ["功能主义", "几何", "红黄蓝"], promptHint: "bauhaus poster, primary geometric shapes, strict functional hierarchy, no unnecessary ornament" },
  { id: "constructivism", name: "构成主义", tags: ["对角线", "革命感", "红黑"], promptHint: "constructivist poster, dynamic diagonal composition, red black palette, typographic propaganda energy" },
  { id: "german-expressionism", name: "德国表现主义", tags: ["戏剧化", "暗色", "扭曲"], promptHint: "german expressionist mood, sharp distorted shadows, dark blue black red contrast, dramatic angular forms" }
];

const STYLE_BLUEPRINTS = {
  minimalist: "大量留白、细分隔线、黑白灰克制排版",
  "bold-modern": "超大标题、不对称构图、色块冲突",
  "elegant-vintage": "米色纸张纹理、衬线字体、古典边框",
  "futuristic-tech": "暗底霓虹线条、HUD框架、科技网格",
  scandinavian: "柔和浅色、几何无衬线、温暖极简",
  "art-deco": "黑金对比、对称几何、装饰放射纹",
  "japanese-minimal": "侘寂留白、非对称、墨色点睛",
  "postmodern-deconstruct": "破网格、多方向文字、拼贴碎片",
  punk: "DIY剪贴、撕裂感、黑白红高对比",
  "british-rock": "英伦复古、胶片质感、摇滚排版",
  "black-metal": "极暗背景、尖锐字体、神秘符号感",
  memphis: "亮色几何、锯齿波浪、80s趣味图案",
  cyberpunk: "霓虹故障、RGB错位、夜城科技感",
  "pop-art": "漫画网点、原色块、粗黑轮廓",
  "deconstructed-swiss": "瑞士网格打破、克制色+强调色",
  vaporwave: "紫青渐变、复古数字元素、扫描线",
  "neo-expressionism": "粗粝笔触、情绪化原色、手写感",
  "extreme-minimalism": "超高留白、微小文字、近乎无装饰",
  "neo-futurism": "流体曲线、金属/玻璃质感、参数化形态",
  "surreal-collage": "超现实拼贴、比例错置、梦境叙事",
  "neo-baroque": "华丽卷饰、金红蓝、戏剧明暗",
  "liquid-digital": "液态渐变、半透明气泡、动态流体",
  "hypersensory-minimal": "近白底微纹理、像素级精确排版",
  "neo-exp-data-viz": "手绘感图表、数据驱动抽象笔触",
  victorian: "维多利亚花纹边框、古典衬线、做旧纸感",
  bauhaus: "红黄蓝几何、功能主义、严格层级",
  constructivism: "对角线张力、红黑宣言式排版",
  "german-expressionism": "扭曲投影、暗色戏剧、尖锐轮廓"
};

const els = {
  apiKey: document.getElementById("apiKey"),
  textModel: document.getElementById("textModel"),
  cardCount: document.getElementById("cardCount"),
  exportScale: document.getElementById("exportScale"),
  copyLength: document.getElementById("copyLength"),
  localServiceUrl: document.getElementById("localServiceUrl"),
  persona: document.getElementById("persona"),
  topic: document.getElementById("topic"),
  selectedStyle: document.getElementById("selectedStyle"),
  generateBtn: document.getElementById("generateBtn"),
  clearBtn: document.getElementById("clearBtn"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),
  copyRunCmdBtn: document.getElementById("copyRunCmdBtn"),
  runLocalBtn: document.getElementById("runLocalBtn"),
  status: document.getElementById("status"),
  runCmdHint: document.getElementById("runCmdHint"),
  styleGallery: document.getElementById("styleGallery"),
  resultList: document.getElementById("resultList"),
  templatePreview: document.getElementById("templatePreview"),
  pythonScriptOutput: document.getElementById("pythonScriptOutput"),
  historyList: document.getElementById("historyList"),
  resultCardTpl: document.getElementById("resultCardTpl"),
  historyItemTpl: document.getElementById("historyItemTpl"),
  styleCardTpl: document.getElementById("styleCardTpl")
};

let latestRun = null;
let selectedStyleId = "minimalist";
let latestRunCommand = "";

boot();

function boot() {
  restoreSettings();
  renderStyleGallery();
  renderHistory();

  els.generateBtn.addEventListener("click", handleGenerate);
  els.clearBtn.addEventListener("click", clearForm);
  els.clearHistoryBtn.addEventListener("click", clearHistory);
  els.copyRunCmdBtn.addEventListener("click", copyRunCommand);
  els.runLocalBtn.addEventListener("click", runPythonThroughLocalService);

  ["apiKey", "textModel", "cardCount", "exportScale", "copyLength", "localServiceUrl", "persona", "topic"].forEach((key) => {
    els[key].addEventListener("change", persistSettings);
  });
}

function setStatus(text, isError = false) {
  els.status.textContent = text;
  els.status.style.color = isError ? "#b42318" : "#065f46";
}

function restoreSettings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    els.apiKey.value = data.apiKey || "";
    els.textModel.value = data.textModel || "MiniMax-Text-01";
    els.cardCount.value = data.cardCount || 4;
    els.exportScale.value = data.exportScale || 2;
    els.copyLength.value = data.copyLength || 30;
    els.localServiceUrl.value = data.localServiceUrl || "http://127.0.0.1:8787";
    els.persona.value = data.persona || "";
    els.topic.value = data.topic || "";
    selectedStyleId = data.selectedStyleId || "minimalist";
    syncSelectedStyleLabel();
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function persistSettings() {
  const data = {
    apiKey: els.apiKey.value.trim(),
    textModel: els.textModel.value.trim() || "MiniMax-Text-01",
    cardCount: clampCardCount(els.cardCount.value),
    exportScale: clampExportScale(els.exportScale.value),
    copyLength: clampCopyLength(els.copyLength.value),
    localServiceUrl: els.localServiceUrl.value.trim() || "http://127.0.0.1:8787",
    selectedStyleId,
    persona: els.persona.value.trim(),
    topic: els.topic.value.trim()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function clearForm() {
  els.persona.value = "";
  els.topic.value = "";
  persistSettings();
  setStatus("已清空输入");
}

function clampCardCount(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return 4;
  return Math.max(3, Math.min(6, n));
}

function clampExportScale(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return 2;
  return Math.max(1, Math.min(4, n));
}

function clampCopyLength(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return 30;
  return Math.max(10, Math.min(120, n));
}

function syncSelectedStyleLabel() {
  const style = STYLE_LIBRARY.find((s) => s.id === selectedStyleId) || STYLE_LIBRARY[0];
  els.selectedStyle.value = `${style.id}（${style.name}）`;
}

function renderStyleGallery() {
  els.styleGallery.innerHTML = "";
  STYLE_LIBRARY.forEach((style, idx) => {
    const node = els.styleCardTpl.content.firstElementChild.cloneNode(true);
    node.dataset.style = style.id;
    node.querySelector(".style-head").textContent = `${style.name} · ${style.id}`;
    const previewWrap = node.querySelector(".style-preview");
    const previewCard = createTemplateCard({
      card: {
        styleId: style.id,
        title: "模板示意标题",
        subtitle: style.tags.join(" · "),
        quote: "这是风格预览，不是最终文案。",
        bullets: ["层级结构", "视觉语言", "信息节奏"],
        note: style.promptHint
      },
      topic: "预览主题",
      index: idx + 1
    });
    previewCard.style.transformOrigin = "top center";
    previewCard.style.transform = "scale(0.45)";
    previewCard.style.marginTop = "6px";
    previewWrap.appendChild(previewCard);
    const caption = document.createElement("p");
    caption.className = "style-caption";
    caption.textContent = STYLE_BLUEPRINTS[style.id] || style.promptHint;
    node.insertBefore(caption, node.querySelector(".style-select-btn"));

    const btn = node.querySelector(".style-select-btn");
    btn.addEventListener("click", () => {
      selectedStyleId = style.id;
      syncSelectedStyleLabel();
      persistSettings();
      renderStyleGallery();
      setStatus(`已选择风格：${style.name}`);
    });
    if (selectedStyleId === style.id) {
      node.classList.add("active");
      btn.textContent = "已选中";
    }

    els.styleGallery.appendChild(node);
  });
  syncSelectedStyleLabel();
}

async function handleGenerate() {
  const apiKey = els.apiKey.value.trim();
  const textModel = els.textModel.value.trim() || "MiniMax-Text-01";
  const persona = els.persona.value.trim();
  const topic = els.topic.value.trim();
  const cardCount = clampCardCount(els.cardCount.value);
  const exportScale = clampExportScale(els.exportScale.value);
  const copyLength = clampCopyLength(els.copyLength.value);
  const selectedStyle = STYLE_LIBRARY.find((s) => s.id === selectedStyleId) || STYLE_LIBRARY[0];

  els.cardCount.value = String(cardCount);
  els.exportScale.value = String(exportScale);
  els.copyLength.value = String(copyLength);
  persistSettings();

  if (!apiKey) return setStatus("请先输入 MiniMax API Key", true);
  if (!persona || !topic) return setStatus("请填写账号人设和主题", true);

  els.generateBtn.disabled = true;
  setStatus("1/3 正在生成系列文案与风格匹配...");
  els.resultList.innerHTML = "";

  try {
    const plan = await generateSeriesPlan({ apiKey, textModel, persona, topic, cardCount, selectedStyle, copyLength });
    if (!plan.cards?.length) {
      throw new Error("未返回卡片内容");
    }

    setStatus(`2/3 正在渲染 ${plan.cards.length} 张模板卡片...`);
    els.templatePreview.innerHTML = "";
    const generated = [];
    for (let i = 0; i < plan.cards.length; i += 1) {
      const card = plan.cards[i];
      const node = createTemplateCard({ card, topic, index: i + 1 });
      els.templatePreview.appendChild(node);
      const imageDataUrl = await exportCardNodeToDataUrl(node, exportScale);
      generated.push({ ...card, imageDataUrl });
      setStatus(`2/3 导出中：${i + 1}/${plan.cards.length}`);
    }

    setStatus("3/4 正在生成 Python 图片脚本...");
    const pyCode = await generatePythonScript({
      apiKey,
      textModel,
      persona,
      topic,
      selectedStyle,
      cards: generated
    });
    els.pythonScriptOutput.textContent = pyCode;
    latestRunCommand = `python3 ${sanitizeFile(plan.seriesTitle || topic || "xhs_cards")}.py`;
    els.runCmdHint.textContent = `运行命令（先将脚本保存到本地）: ${latestRunCommand}`;

    latestRun = {
      id: `run_${Date.now()}`,
      createdAt: new Date().toISOString(),
      topic,
      persona,
      selectedStyleId: selectedStyle.id,
      cardCount: generated.length,
      seriesTitle: plan.seriesTitle || topic,
      cards: generated,
      pythonScript: pyCode,
      runCommand: latestRunCommand
    };

    renderResult(latestRun);
    saveHistory(latestRun);
    renderHistory();

    setStatus("4/4 已完成（模板导图 + Python 脚本），结果已保存到本地历史记录");
  } catch (err) {
    console.error(err);
    const msg = err instanceof Error ? err.message : "生成失败";
    setStatus(`生成失败：${msg}`, true);
  } finally {
    els.generateBtn.disabled = false;
  }
}

async function generateSeriesPlan({ apiKey, textModel, persona, topic, cardCount, selectedStyle, copyLength }) {
  const styleBrief = `- ${selectedStyle.id} | ${selectedStyle.name} | ${selectedStyle.tags.join("/")} | ${selectedStyle.promptHint} | 模板蓝图: ${STYLE_BLUEPRINTS[selectedStyle.id] || ""}`;
  const titleLen = Math.max(8, Math.floor(copyLength * 0.6));

  const prompt = [
    "你是小红书爆款内容策划师和视觉总监。",
    "用户已经手动选定模板风格，请严格基于该模板蓝图生成整组卡片文案。",
    `需要输出 ${cardCount} 张卡片。`,
    "每张卡片必须包含：title, subtitle, quote, bullets(3-5条), note。",
    `文案长度约束：title <= ${titleLen} 字；subtitle/quote/note 每项 <= ${copyLength} 字；每条 bullet <= ${copyLength} 字。`,
    "输出中固定 selectedStyleId 为用户给定值，不要修改。",
    "文案要适合小红书知识卡片，语言有记忆点，简短直接。",
    "只返回 JSON，不要 markdown 代码块。",
    "JSON 格式：",
    '{"seriesTitle":"","selectedStyleId":"","styleRationale":"","cards":[{"title":"","subtitle":"","quote":"","bullets":[""],"note":""}]}'
  ].join("\n");

  const content = `用户人设：${persona}\n主题：${topic}\n\n用户选择模板：\n${styleBrief}\nselectedStyleId=${selectedStyle.id}`;

  const data = await callMiniMaxText({
    apiKey,
    model: textModel,
    systemPrompt: prompt,
    userPrompt: content
  });

  const jsonText = tryExtractJson(data);
  const parsed = JSON.parse(jsonText);
  parsed.cards = Array.isArray(parsed.cards) ? parsed.cards.slice(0, cardCount) : [];
  const fixedStyle = selectedStyle;
  const fixedStyleRationale = safeText(parsed.styleRationale, "");

  parsed.cards = parsed.cards.map((card, i) => {
    const style = fixedStyle;
    return {
      title: safeText(card.title, `第${i + 1}张`),
      subtitle: safeText(card.subtitle, ""),
      quote: safeText(card.quote, ""),
      bullets: Array.isArray(card.bullets) && card.bullets.length ? card.bullets.slice(0, 5).map((x) => safeText(x, "")) : [],
      note: safeText(card.note, ""),
      styleId: style.id,
      styleName: style.name,
      styleRationale: fixedStyleRationale
    };
  });

  return parsed;
}

async function generatePythonScript({ apiKey, textModel, persona, topic, selectedStyle, cards }) {
  const prompt = [
    "你是 Python 可视化工程师。",
    "请输出一个可直接运行的 .py 脚本，参考用户提供的示例风格：",
    "1) 先生成 SVG 文件（每条卡片文案一张）",
    "2) 再把 SVG 转换为 PNG",
    "3) 优先使用标准库拼接 SVG 字符串，可使用 cairosvg 做 svg->png",
    "2) 画布适配小红书竖图（如 1242x1660）",
    "3) 生成多张卡片图片（每条卡片文案一张）",
    "4) 结构清晰：常量、基础画布函数、每页渲染函数、main",
    "5) 把用户选中模板风格蓝图转成对应视觉（颜色、装饰、排版、构图）",
    "6) 把卡片内容写死进脚本，不要留 TODO",
    "7) 在脚本末尾打印每个输出 PNG 的路径",
    "8) 仅输出 Python 代码，不要 Markdown 代码块"
  ].join("\n");

  const minimalCards = cards.map((c, i) => ({
    index: i + 1,
    title: c.title,
    subtitle: c.subtitle,
    quote: c.quote,
    bullets: c.bullets,
    note: c.note
  }));

  const userPrompt = JSON.stringify(
    {
      persona,
      topic,
      selectedStyle: {
        id: selectedStyle.id,
        name: selectedStyle.name,
        tags: selectedStyle.tags,
        promptHint: selectedStyle.promptHint,
        blueprint: STYLE_BLUEPRINTS[selectedStyle.id] || ""
      },
      cards: minimalCards
    },
    null,
    2
  );

  const code = await callMiniMaxText({
    apiKey,
    model: textModel,
    systemPrompt: prompt,
    userPrompt
  });

  return stripCodeFence(code);
}

function stripCodeFence(text) {
  const trimmed = String(text || "").trim();
  const block = trimmed.match(/```(?:python)?\s*([\s\S]*?)```/i);
  if (block && block[1]) return block[1].trim();
  return trimmed;
}

async function copyRunCommand() {
  if (!latestRunCommand) {
    setStatus("请先生成一次内容再复制运行命令", true);
    return;
  }
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(latestRunCommand);
  } else {
    const ta = document.createElement("textarea");
    ta.value = latestRunCommand;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  setStatus("已复制运行命令");
}

async function runPythonThroughLocalService() {
  const script = els.pythonScriptOutput.textContent || "";
  const base = (els.localServiceUrl.value || "").trim().replace(/\/+$/, "");
  if (!script || script.startsWith("# 生成后会显示")) {
    setStatus("请先生成 Python 脚本", true);
    return;
  }
  if (!base) {
    setStatus("请填写本地服务地址", true);
    return;
  }
  try {
    setStatus("正在调用本地服务执行 Python 脚本...");
    const jobName = sanitizeFile((latestRun?.seriesTitle || latestRun?.topic || "xhs_cards").toLowerCase());
    const res = await fetch(`${base}/run-python`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ script, jobName })
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      const detail = data?.stderr || data?.error || "本地执行失败";
      throw new Error(detail.slice(0, 280));
    }

    const pngs = (data.images || []).filter((x) => x.mime === "image/png");
    if (!pngs.length) {
      throw new Error("脚本执行成功，但未产出 PNG。请检查脚本依赖（如 cairosvg）");
    }

    if (latestRun) {
      latestRun.cards = latestRun.cards.map((card, idx) => ({
        ...card,
        imageDataUrl: pngs[idx]?.dataUrl || card.imageDataUrl
      }));
      latestRun.localRun = {
        returnCode: data.returnCode,
        scriptPath: data.scriptPath,
        jobDir: data.jobDir,
        stdout: data.stdout,
        stderr: data.stderr
      };
      renderResult(latestRun);
      saveHistory(latestRun);
      renderHistory();
    }

    setStatus(`本地执行完成，已导入 ${pngs.length} 张 PNG`);
  } catch (err) {
    console.error(err);
    setStatus(`本地执行失败：${err instanceof Error ? err.message : "未知错误"}`, true);
  }
}

async function callMiniMaxText({ apiKey, model, systemPrompt, userPrompt }) {
  const res = await fetch("https://api.minimaxi.com/v1/text/chatcompletion_v2", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7,
      stream: false
    })
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`文本接口错误(${res.status}): ${text.slice(0, 200)}`);
  }

  const json = await res.json();
  const content =
    json?.choices?.[0]?.message?.content ||
    json?.data?.choices?.[0]?.message?.content ||
    json?.output_text ||
    "";

  if (!content) {
    throw new Error("文本接口未返回内容");
  }
  return content;
}

function createTemplateCard({ card, topic, index }) {
  const styleId = card.styleId || "minimalist";
  const now = new Date();
  const dateText = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;

  const quote = safeText(card.quote, "把复杂事情讲清楚，才是内容的价值。");
  const bullets = Array.isArray(card.bullets) ? card.bullets.slice(0, 5) : [];
  const markup = renderTemplateByStyle({
    styleId: card.styleId,
    dateText,
    index,
    title: card.title,
    subtitle: card.subtitle,
    quote,
    bullets,
    note: safeText(card.note, `主题：${topic}`)
  });
  const wrap = document.createElement("div");
  wrap.innerHTML = markup.trim();
  const parsedRoot = wrap.firstElementChild;
  if (!parsedRoot) throw new Error("模板渲染失败：无根节点");

  const uniqueTag = `xhs-${styleId.replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "")}-root`;
  const root = document.createElement(uniqueTag);
  root.className = `root-${styleId.replace(/[^a-z0-9_-]/gi, "_")}`;
  root.innerHTML = parsedRoot.innerHTML;
  root.style.cssText = parsedRoot.style.cssText || "";
  root.dataset.style = styleId;
  root.style.width = "440px";
  root.style.minWidth = "440px";
  root.style.aspectRatio = "3 / 4";
  root.style.borderRadius = root.style.borderRadius || "18px";
  root.style.border = root.style.border || "1px solid #dbe1ea";
  root.style.overflow = root.style.overflow || "hidden";
  root.style.position = root.style.position || "relative";
  return root;
}

function renderTemplateByStyle(input) {
  const renderers = {
    minimalist: renderMinimalistDom,
    "bold-modern": renderBoldModernDom,
    "elegant-vintage": renderElegantVintageDom,
    "futuristic-tech": renderFuturisticTechDom,
    scandinavian: renderScandinavianDom,
    "art-deco": renderArtDecoDom,
    "japanese-minimal": renderJapaneseMinimalDom,
    "postmodern-deconstruct": renderPostmodernDom,
    punk: renderPunkDom,
    "british-rock": renderBritishRockDom,
    "black-metal": renderBlackMetalDom,
    memphis: renderMemphisDom,
    cyberpunk: renderCyberpunkDom,
    "pop-art": renderPopArtDom,
    "deconstructed-swiss": renderSwissDom,
    vaporwave: renderVaporwaveDom,
    "neo-expressionism": renderNeoExpressionismDom,
    "extreme-minimalism": renderExtremeMinimalDom,
    "neo-futurism": renderNeoFuturismDom,
    "surreal-collage": renderSurrealDom,
    "neo-baroque": renderNeoBaroqueDom,
    "liquid-digital": renderLiquidDom,
    "hypersensory-minimal": renderHypersensoryDom,
    "neo-exp-data-viz": renderNeoDataVizDom,
    victorian: renderVictorianDom,
    bauhaus: renderBauhausDom,
    constructivism: renderConstructivismDom,
    "german-expressionism": renderGermanExpressionismDom
  };
  const fn = renderers[input.styleId] || renderMinimalistDom;
  return fn(input);
}

function uDate(dateText, index) {
  return `<div style="display:flex;justify-content:space-between;font-size:12px;opacity:.8;"><span>${dateText}</span><span>#${index}</span></div>`;
}

function uList(bullets, marker = "•") {
  return `<div>${bullets.map((b) => `<div style="margin:0 0 6px 0;">${marker} ${escapeHtml(b)}</div>`).join("")}</div>`;
}

function renderMinimalistDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-minimalist" style="height:100%;padding:26px;background:#fff;color:#111;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:12px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;">${escapeHtml(title)}</h3><p style="margin:0;color:#555;">${escapeHtml(subtitle)}</p><hr style="border:none;border-top:1px solid #ddd;" /><blockquote style="margin:0;padding-left:10px;border-left:3px solid #111;">${escapeHtml(quote)}</blockquote>${uList(bullets)}<small style="color:#666;border-top:1px dashed #bbb;padding-top:8px;">${escapeHtml(note)}</small></article>`;
}
function renderBoldModernDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<section class="root-bold-modern" style="height:100%;padding:18px;background:linear-gradient(145deg,#0f172a,#2563eb);color:#fff;display:flex;flex-direction:column;gap:10px;"><div style="display:flex;justify-content:space-between;font-weight:700;"><span>BOLD</span><span>${dateText}</span></div><h3 style="margin:0;font-size:46px;line-height:1;transform:rotate(-2deg);">${escapeHtml(title)}</h3><div style="background:#f43f5e;color:#fff;padding:6px 10px;display:inline-block;">${escapeHtml(subtitle)}</div><div style="font-size:15px;border:2px solid #fff;padding:8px;">${escapeHtml(quote)}</div><div style="margin-top:auto;background:#fff;color:#111;padding:10px;">${uList(bullets, "→")}</div><small style="opacity:.85;">${index} · ${escapeHtml(note)}</small></section>`;
}
function renderElegantVintageDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<figure class="root-elegant-vintage" style="height:100%;padding:22px;background:#f7efe1;color:#3f2a1d;border:2px double #8b6b4d;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:10px;">${uDate(dateText, index)}<div style="text-align:center;border-top:1px solid #b89d7f;border-bottom:1px solid #b89d7f;padding:8px 0;"><h3 style="margin:0;font-size:32px;font-family:serif;">${escapeHtml(title)}</h3></div><p style="margin:0;font-style:italic;">${escapeHtml(subtitle)}</p><blockquote style="margin:0;padding:8px;background:#efe2cd;">“${escapeHtml(quote)}”</blockquote>${uList(bullets, "✦")}<small style="border-top:1px dashed #9c7f61;padding-top:8px;">${escapeHtml(note)}</small></figure>`;
}
function renderFuturisticTechDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-futuristic-tech" style="height:100%;padding:18px;background:#040b1c;color:#b6f0ff;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:10px;border:1px solid #22d3ee;">${uDate(dateText, index)}<div style="height:8px;background:repeating-linear-gradient(90deg,#0ea5e9 0 10px,transparent 10px 16px);"></div><h3 style="margin:0;font-size:34px;letter-spacing:1px;">${escapeHtml(title)}</h3><p style="margin:0;color:#67e8f9;">${escapeHtml(subtitle)}</p><div style="padding:8px;border:1px solid #22d3ee;background:rgba(34,211,238,.08);">${escapeHtml(quote)}</div>${uList(bullets, "▸")}<small style="opacity:.9;">SYS_NOTE: ${escapeHtml(note)}</small></main>`;
}
function renderScandinavianDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<aside class="root-scandinavian" style="height:100%;padding:24px;background:#f8fbff;color:#1f2937;border-radius:26px;display:flex;flex-direction:column;gap:10px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:30px;font-weight:600;">${escapeHtml(title)}</h3><p style="margin:0;color:#64748b;">${escapeHtml(subtitle)}</p><div style="padding:10px;background:#e9f2fb;border-left:3px solid #60a5fa;">${escapeHtml(quote)}</div><div style="margin-top:auto;">${uList(bullets, "·")}</div><small style="color:#64748b;">${escapeHtml(note)}</small></aside>`;
}
function renderArtDecoDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<header class="root-art-deco" style="height:100%;padding:20px;background:#0b0b0b;color:#d4af37;border:2px solid #d4af37;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:10px;">${uDate(dateText, index)}<div style="text-align:center;font-size:12px;letter-spacing:2px;">◇◇◇</div><h3 style="margin:0;text-align:center;font-size:34px;">${escapeHtml(title)}</h3><p style="margin:0;text-align:center;">${escapeHtml(subtitle)}</p><div style="border:1px solid #d4af37;padding:8px;text-align:center;">${escapeHtml(quote)}</div>${uList(bullets, "◆")}<small style="text-align:center;">${escapeHtml(note)}</small></header>`;
}
function renderJapaneseMinimalDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<figure class="root-japanese-minimal" style="height:100%;padding:28px;background:#fff;color:#111;display:flex;flex-direction:column;gap:14px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:32px;writing-mode:vertical-rl;align-self:flex-end;height:180px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="width:28px;height:28px;border-radius:50%;background:#111;opacity:.15;"></div><blockquote style="margin:0;">${escapeHtml(quote)}</blockquote>${uList(bullets, "・")}<small>${escapeHtml(note)}</small></figure>`;
}
function renderPostmodernDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-postmodern-deconstruct" style="height:100%;padding:14px;background:#fef08a;color:#111;position:relative;overflow:hidden;">${uDate(dateText, index)}<h3 style="margin:0;font-size:40px;transform:rotate(-4deg);position:relative;z-index:2;">${escapeHtml(title)}</h3><p style="margin:6px 0;transform:rotate(2deg);">${escapeHtml(subtitle)}</p><div style="position:absolute;right:-20px;top:80px;width:120px;height:120px;background:#f43f5e;"></div><div style="position:absolute;left:16px;bottom:120px;width:160px;height:40px;background:#0ea5e9;transform:skewX(-20deg);"></div><div style="position:relative;z-index:2;border:2px dashed #111;padding:8px;">${escapeHtml(quote)}</div><div style="position:relative;z-index:2;margin-top:10px;">${uList(bullets, "✶")}</div><small style="position:absolute;bottom:14px;right:14px;z-index:2;">${index} / ${escapeHtml(note)}</small></main>`;
}
function renderPunkDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-punk" style="height:100%;padding:16px;background:#111;color:#fff;display:flex;flex-direction:column;gap:8px;border:2px dashed #f43f5e;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;background:#fff;color:#111;display:inline-block;padding:4px 8px;">${escapeHtml(title)}</h3><p style="margin:0;background:#ef4444;padding:4px 8px;display:inline-block;">${escapeHtml(subtitle)}</p><div style="background:#fff;color:#111;padding:8px;transform:rotate(-1deg);">${escapeHtml(quote)}</div><div style="margin-top:auto;background:#1f2937;padding:8px;">${uList(bullets, "✸")}</div><small style="opacity:.8;">${escapeHtml(note)}</small></article>`;
}
function renderBritishRockDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<aside class="root-british-rock" style="height:100%;padding:18px;background:linear-gradient(135deg,#1e3a8a 0 33%,#fff 33% 66%,#b91c1c 66%);color:#111;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.5);">${escapeHtml(title)}</h3><p style="margin:0;background:rgba(255,255,255,.85);padding:6px;">${escapeHtml(subtitle)}</p><div style="background:#111;color:#fff;padding:8px;">${escapeHtml(quote)}</div>${uList(bullets, "♬")}<small style="background:rgba(255,255,255,.8);padding:4px;">${escapeHtml(note)}</small></aside>`;
}
function renderBlackMetalDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<section class="root-black-metal" style="height:100%;padding:16px;background:#000;color:#e5e7eb;border:1px solid #444;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:32px;letter-spacing:2px;">${escapeHtml(title)}</h3><p style="margin:0;color:#9ca3af;">${escapeHtml(subtitle)}</p><div style="border:1px solid #666;padding:8px;font-style:italic;">${escapeHtml(quote)}</div><div style="margin-top:auto;">${uList(bullets, "†")}</div><small style="color:#9ca3af;">${escapeHtml(note)}</small></section>`;
}
function renderMemphisDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<figure class="root-memphis" style="height:100%;padding:16px;background:#fdf2f8;color:#111;position:relative;overflow:hidden;"><div style="position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,#22d3ee 0 12%,transparent 12%),radial-gradient(circle at 80% 80%,#f97316 0 10%,transparent 10%);opacity:.35;"></div><div style="position:relative;z-index:2;">${uDate(dateText, index)}<h3 style="margin:0;font-size:36px;">${escapeHtml(title)}</h3><p style="margin:4px 0;">${escapeHtml(subtitle)}</p><div style="background:#fff;padding:8px;border:2px solid #111;">${escapeHtml(quote)}</div>${uList(bullets, "▧")}<small>${escapeHtml(note)}</small></div></figure>`;
}
function renderCyberpunkDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-cyberpunk" style="height:100%;padding:14px;background:#09090b;color:#67e8f9;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;color:#f0abfc;text-shadow:2px 0 #22d3ee;">${escapeHtml(title)}</h3><p style="margin:0;color:#22d3ee;">${escapeHtml(subtitle)}</p><div style="padding:8px;border:1px solid #f0abfc;background:rgba(240,171,252,.08);">${escapeHtml(quote)}</div><div style="font-family:monospace;">${uList(bullets, ">>")}</div><small style="color:#f0abfc;">${escapeHtml(note)}</small></main>`;
}
function renderPopArtDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-pop-art" style="height:100%;padding:14px;background:#fde047;color:#111;display:flex;flex-direction:column;gap:8px;border:3px solid #111;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;background:#ef4444;color:#fff;display:inline-block;padding:4px 8px;border:2px solid #111;">${escapeHtml(title)}</h3><p style="margin:0;background:#3b82f6;color:#fff;display:inline-block;padding:4px 8px;border:2px solid #111;">${escapeHtml(subtitle)}</p><div style="background:#fff;border:2px solid #111;padding:8px;">${escapeHtml(quote)}</div>${uList(bullets, "💥")}<small>${escapeHtml(note)}</small></article>`;
}
function renderSwissDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<section class="root-swiss" style="height:100%;padding:18px;background:#fff;color:#111;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto;gap:8px;"><div style="grid-column:1/3;">${uDate(dateText, index)}</div><h3 style="grid-column:1/2;margin:0;font-size:28px;">${escapeHtml(title)}</h3><p style="grid-column:2/3;margin:0;text-align:right;">${escapeHtml(subtitle)}</p><div style="grid-column:1/2;border-left:4px solid #ef4444;padding-left:8px;">${escapeHtml(quote)}</div><div style="grid-column:2/3;">${uList(bullets, "—")}</div><small style="grid-column:1/3;border-top:1px solid #ddd;padding-top:6px;">${escapeHtml(note)}</small></section>`;
}
function renderVaporwaveDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<figure class="root-vaporwave" style="height:100%;padding:14px;background:linear-gradient(180deg,#f5d0fe,#93c5fd);color:#111;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;color:#7c3aed;">${escapeHtml(title)}</h3><p style="margin:0;color:#0f172a;">${escapeHtml(subtitle)}</p><div style="padding:8px;background:rgba(255,255,255,.55);border:1px solid #7c3aed;">${escapeHtml(quote)}</div><div style="margin-top:auto;">${uList(bullets, "◈")}</div><small style="font-family:monospace;">${escapeHtml(note)}</small></figure>`;
}
function renderNeoExpressionismDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-neo-expressionism" style="height:100%;padding:16px;background:#fff1f2;color:#111;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;letter-spacing:1px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="background:linear-gradient(90deg,#fb7185,#f59e0b,#3b82f6);height:10px;"></div><div style="padding:8px;background:#fff;border-left:5px solid #ef4444;">${escapeHtml(quote)}</div>${uList(bullets, "▣")}<small>${escapeHtml(note)}</small></article>`;
}
function renderExtremeMinimalDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<section class="root-extreme-minimalism" style="height:100%;padding:34px;background:#fff;color:#111;display:grid;grid-template-rows:auto auto 1fr auto;gap:16px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:24px;font-weight:500;">${escapeHtml(title)}</h3><div style="align-self:center;"><p style="margin:0 0 10px 0;font-size:12px;color:#6b7280;">${escapeHtml(subtitle)}</p><p style="margin:0 0 14px 0;font-size:13px;">${escapeHtml(quote)}</p><div style="font-size:12px;color:#4b5563;">${uList(bullets, "·")}</div></div><small style="font-size:11px;color:#9ca3af;">${escapeHtml(note)}</small></section>`;
}
function renderNeoFuturismDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-neo-futurism" style="height:100%;padding:16px;background:linear-gradient(135deg,#e2e8f0,#94a3b8);color:#0f172a;border-radius:24px 8px 24px 8px;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="padding:8px;background:rgba(255,255,255,.55);backdrop-filter:blur(2px);">${escapeHtml(quote)}</div>${uList(bullets, "▹")}<small>${escapeHtml(note)}</small></main>`;
}
function renderSurrealDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<figure class="root-surreal-collage" style="height:100%;padding:14px;background:linear-gradient(160deg,#bae6fd,#fde68a,#fbcfe8);color:#1f2937;position:relative;overflow:hidden;"><div style="position:absolute;right:-20px;top:20px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.4);"></div><div style="position:relative;z-index:2;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:33px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="padding:8px;background:rgba(255,255,255,.6);">${escapeHtml(quote)}</div>${uList(bullets, "☁")}<small>${escapeHtml(note)}</small></div></figure>`;
}
function renderNeoBaroqueDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<header class="root-neo-baroque" style="height:100%;padding:18px;background:#1e1b4b;color:#f8e08e;border:2px solid #fbbf24;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<div style="text-align:center;">✦ ✦ ✦</div><h3 style="margin:0;text-align:center;font-size:32px;">${escapeHtml(title)}</h3><p style="margin:0;text-align:center;color:#e9d5ff;">${escapeHtml(subtitle)}</p><div style="padding:8px;border:1px solid #fbbf24;">${escapeHtml(quote)}</div>${uList(bullets, "✶")}<small style="text-align:center;">${escapeHtml(note)}</small></header>`;
}
function renderLiquidDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<aside class="root-liquid-digital" style="height:100%;padding:16px;background:radial-gradient(circle at 20% 20%,#c4b5fd,#60a5fa,#0f172a);color:#e0f2fe;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="padding:8px;background:rgba(255,255,255,.15);border-radius:14px;">${escapeHtml(quote)}</div>${uList(bullets, "◌")}<small>${escapeHtml(note)}</small></aside>`;
}
function renderHypersensoryDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-hypersensory-minimal" style="height:100%;padding:26px;background:#f8fafc;color:#0f172a;display:grid;grid-template-rows:auto auto auto 1fr auto;gap:12px;border:1px solid #e2e8f0;">${uDate(dateText, index)}<h3 style="margin:0;font-size:28px;letter-spacing:.3px;">${escapeHtml(title)}</h3><p style="margin:0;color:#64748b;">${escapeHtml(subtitle)}</p><div style="padding:8px;border-left:2px solid #cbd5e1;">${escapeHtml(quote)}</div>${uList(bullets, "∙")}<small style="color:#94a3b8;">${escapeHtml(note)}</small></article>`;
}
function renderNeoDataVizDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-neo-exp-data-viz" style="height:100%;padding:14px;background:#fff;color:#111;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:30px;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="display:flex;gap:6px;height:14px;"><span style="flex:3;background:#ef4444;"></span><span style="flex:2;background:#f59e0b;"></span><span style="flex:4;background:#3b82f6;"></span></div><div style="padding:8px;background:#f8fafc;border:1px solid #cbd5e1;">${escapeHtml(quote)}</div>${uList(bullets, "▤")}<small>${escapeHtml(note)}</small></main>`;
}
function renderVictorianDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<article class="root-victorian" style="height:100%;padding:18px;background:#f5efe1;color:#3f2b1d;border:3px double #8b5e3c;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:32px;font-family:serif;">${escapeHtml(title)}</h3><p style="margin:0;font-style:italic;">${escapeHtml(subtitle)}</p><div style="padding:8px;border:1px solid #8b5e3c;background:#fffaf0;">“${escapeHtml(quote)}”</div>${uList(bullets, "❧")}<small>${escapeHtml(note)}</small></article>`;
}
function renderBauhausDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<section class="root-bauhaus" style="height:100%;padding:16px;background:#fff;color:#111;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<div style="display:flex;gap:8px;"><span style="width:18px;height:18px;background:#ef4444;"></span><span style="width:18px;height:18px;background:#f59e0b;"></span><span style="width:18px;height:18px;background:#3b82f6;"></span></div><h3 style="margin:0;font-size:34px;text-transform:uppercase;">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="padding:8px;border-left:4px solid #111;">${escapeHtml(quote)}</div>${uList(bullets, "■")}<small>${escapeHtml(note)}</small></section>`;
}
function renderConstructivismDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<main class="root-constructivism" style="height:100%;padding:14px;background:#fff;color:#111;position:relative;overflow:hidden;"><div style="position:absolute;inset:-40px auto auto -70px;width:260px;height:60px;background:#ef4444;transform:rotate(-28deg);"></div><div style="position:relative;z-index:2;display:flex;flex-direction:column;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;transform:skewX(-8deg);">${escapeHtml(title)}</h3><p style="margin:0;">${escapeHtml(subtitle)}</p><div style="padding:8px;border-left:6px solid #ef4444;background:#f8fafc;">${escapeHtml(quote)}</div>${uList(bullets, "▲")}<small>${escapeHtml(note)}</small></div></main>`;
}
function renderGermanExpressionismDom({ dateText, index, title, subtitle, quote, bullets, note }) {
  return `<aside class="root-german-expressionism" style="height:100%;padding:16px;background:linear-gradient(160deg,#0f172a,#1f2937,#7f1d1d);color:#f3f4f6;display:grid;grid-template-rows:auto auto auto auto 1fr auto;gap:8px;">${uDate(dateText, index)}<h3 style="margin:0;font-size:34px;text-shadow:3px 3px 0 rgba(0,0,0,.35);">${escapeHtml(title)}</h3><p style="margin:0;color:#d1d5db;">${escapeHtml(subtitle)}</p><div style="padding:8px;border:1px solid #fca5a5;transform:skewX(-3deg);">${escapeHtml(quote)}</div>${uList(bullets, "✢")}<small>${escapeHtml(note)}</small></aside>`;
}

async function exportCardNodeToDataUrl(node, scale) {
  if (!window.html2canvas) {
    throw new Error("html2canvas 未加载，请检查网络或刷新页面");
  }
  const canvas = await window.html2canvas(node, {
    scale,
    useCORS: true,
    backgroundColor: null
  });
  return canvas.toDataURL("image/png");
}

function tryExtractJson(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) return trimmed;

  const block = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (block && block[1]) return block[1].trim();

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) return trimmed.slice(start, end + 1);

  throw new Error("未能解析模型返回 JSON");
}

function safeText(value, fallback = "") {
  if (typeof value !== "string") return fallback;
  const v = value.trim();
  return v || fallback;
}

function renderResult(run) {
  els.resultList.innerHTML = "";
  run.cards.forEach((card, idx) => {
    const node = els.resultCardTpl.content.firstElementChild.cloneNode(true);

    node.querySelector(".meta").textContent = `#${idx + 1} · ${card.styleName}(${card.styleId})`;
    node.querySelector("h3").textContent = card.title;
    node.querySelector(".subtitle").textContent = card.subtitle;
    node.querySelector(".quote").textContent = card.quote;

    const ul = node.querySelector(".bullets");
    card.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    const img = node.querySelector("img");
    img.src = card.imageDataUrl;

    const download = document.createElement("a");
    download.href = card.imageDataUrl;
    download.download = `${sanitizeFile(run.seriesTitle || run.topic || "xhs")}_${idx + 1}.png`;
    download.textContent = "下载图片";
    node.querySelector(".card-actions").appendChild(download);

    els.resultList.appendChild(node);
  });
}

function renderHistory() {
  const history = readHistory();
  els.historyList.innerHTML = "";

  if (!history.length) {
    const p = document.createElement("p");
    p.textContent = "暂无历史记录";
    p.className = "subtitle";
    els.historyList.appendChild(p);
    return;
  }

  history.forEach((run) => {
    const node = els.historyItemTpl.content.firstElementChild.cloneNode(true);
    const row = node.querySelector(".row");

    const left = document.createElement("div");
    left.innerHTML = `<strong>${escapeHtml(run.seriesTitle || run.topic)}</strong><br><span class="subtitle">${new Date(run.createdAt).toLocaleString()} · ${run.cardCount} 张 · ${escapeHtml(run.selectedStyleId || "-")}</span>`;

    const right = document.createElement("div");
    const loadBtn = document.createElement("button");
    loadBtn.className = "ghost";
    loadBtn.textContent = "查看";
    loadBtn.addEventListener("click", () => {
      latestRun = run;
      renderResult(run);
      els.pythonScriptOutput.textContent = run.pythonScript || "# 该历史记录无 Python 脚本";
      latestRunCommand = run.runCommand || "";
      els.runCmdHint.textContent = latestRunCommand ? `运行命令（先将脚本保存到本地）: ${latestRunCommand}` : "# 该历史记录无运行命令";
      setStatus("已加载历史记录");
    });

    const delBtn = document.createElement("button");
    delBtn.className = "ghost danger";
    delBtn.textContent = "删除";
    delBtn.addEventListener("click", () => {
      deleteHistory(run.id);
      renderHistory();
      setStatus("已删除该条历史记录");
    });

    right.appendChild(loadBtn);
    right.appendChild(delBtn);
    row.appendChild(left);
    row.appendChild(right);

    const mini = node.querySelector(".mini-cards");
    (run.cards || []).slice(0, 6).forEach((c) => {
      const img = document.createElement("img");
      img.src = c.imageDataUrl;
      img.alt = c.title || "历史卡片";
      mini.appendChild(img);
    });

    els.historyList.appendChild(node);
  });
}

function saveHistory(run) {
  const history = readHistory();
  const next = [run, ...history.filter((x) => x.id !== run.id)].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}

function readHistory() {
  const raw = localStorage.getItem(HISTORY_KEY);
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function deleteHistory(id) {
  const history = readHistory().filter((x) => x.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
  setStatus("已清空全部历史记录");
}

function sanitizeFile(name) {
  return String(name)
    .replace(/[\\/:*?"<>|\s]+/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 40);
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
