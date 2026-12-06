(() => {
  const get = (name) => document.querySelector(`#formatter-${name}`);
  const editor = get("editor");
  const controls = document.querySelector(".formatter-controls");
  const selection = document.getSelection();
  const status = get("status");
  const copy = get("copy");
  const clear = get("clear");
  const fix = get("fix");
  const storageKey = "linkedin-formatter-draft";
  const mainLimit = 3000;
  let savedRange;
  let post;
  let updatingLinks = false;

  const segmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;
  const graphemes = (text) => segmenter
    ? Array.from(segmenter.segment(text), ({ segment }) => segment)
    : text.match(/\P{Mark}\p{Mark}*|\p{Mark}+/gu) || [];

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const marks = { underline: "\u0332", strike: "\u0336" };
  const markers = { bullet: "•", check: "✓", dash: "–", square: "▪", circle: "◦", arrow: "→" };
  const fontNames = ["default", "serif", "mono", "script", "caps"];

  // Unicode mathematical alphabets, with the historical exception for italic h.
  function alphabet(uppercase, lowercase, digits, exceptions = {}) {
    return Array.from(letters, (letter, index) => {
      if (Object.hasOwn(exceptions, letter)) return exceptions[letter];
      if (index < 26) return String.fromCodePoint(uppercase + index);
      if (index < 52) return String.fromCodePoint(lowercase + index - 26);
      return digits ? String.fromCodePoint(digits + index - 52) : letter;
    });
  }

  const alphabets = {
    bold: alphabet(0x1d5d4, 0x1d5ee, 0x1d7ec),
    italic: alphabet(0x1d608, 0x1d622),
    boldItalic: alphabet(0x1d63c, 0x1d656, 0x1d7ec),
    serifBold: alphabet(0x1d400, 0x1d41a, 0x1d7ce),
    serifItalic: alphabet(0x1d434, 0x1d44e, 0, { h: "ℎ" }),
    serifBoldItalic: alphabet(0x1d468, 0x1d482, 0x1d7ce),
    mono: alphabet(0x1d670, 0x1d68a, 0x1d7f6),
    script: alphabet(0x1d4d0, 0x1d4ea),
    caps: Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ0123456789"),
  };

  function characterMap(bases, glyphs) {
    return new Map(Array.from(glyphs, (glyph, index) => [bases[index], glyph]));
  }

  const shiftedLetters = {
    sub: characterMap("0123456789+-=()aehijklmnoprstuvx", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ"),
    super: characterMap(
      "0123456789+-=()abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVW",
      "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖ𐞥ʳˢᵗᵘᵛʷˣʸᶻᴬᴮꟲᴰᴱꟳᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾꟴᴿ꟱ᵀᵁⱽᵂ",
    ),
  };

  const unstyled = new Map();
  for (const style of Object.values(alphabets)) {
    style.forEach((character, index) => {
      if (character !== letters[index]) unstyled.set(character, letters[index]);
    });
  }
  for (const style of Object.values(shiftedLetters)) {
    for (const [letter, glyph] of style) unstyled.set(glyph, letter);
  }

  function plainText(text) {
    const restored = Array.from(text, (character) => unstyled.get(character) ?? character)
      .join("").replace(/[\u0332\u0336]/gu, "");
    return restored === text ? text : restored.normalize("NFC");
  }

  function fontFor(family, bold, italic) {
    if (family === "mono" || family === "script" || family === "caps") return alphabets[family];
    if (family === "serif") {
      if (bold && italic) return alphabets.serifBoldItalic;
      return bold ? alphabets.serifBold : alphabets.serifItalic;
    }
    if (bold && italic) return alphabets.boldItalic;
    if (bold) return alphabets.bold;
    return italic ? alphabets.italic : null;
  }

  function formatText(text, { chosenAlphabet, shifted, underline, strike }) {
    if (!chosenAlphabet && !shifted && !underline && !strike) return text;
    return graphemes(text).map((grapheme) => {
      // Preserve whitespace and emoji sequences, including keycap digits.
      if (/^\s+$/u.test(grapheme) || /\p{Emoji_Presentation}|\uFE0F|\u20E3/u.test(grapheme)) return grapheme;

      let output = grapheme;
      const base = /^([A-Za-z0-9+−=()-])(\p{Mark}*)$/u.exec(grapheme.normalize("NFD"));
      if (base) {
        const [, letter, accents] = base;
        const styledLetter = shifted?.get(letter === "−" ? "-" : letter) ?? chosenAlphabet?.[letters.indexOf(letter)];
        if (styledLetter && styledLetter !== letter) output = styledLetter + accents;
      }
      if (strike && !output.includes(marks.strike)) output += marks.strike;
      if (underline && !output.includes(marks.underline)) output += marks.underline;
      return output;
    }).join("");
  }

  function fontName(element) {
    const name = element.getAttribute("face") || element.style.fontFamily.replace(/['"]/g, "");
    return name.startsWith("formatter-") ? name.slice("formatter-".length) : "";
  }

  function separator(text) {
    return { raw: text, styled: text, plain: text };
  }

  function postRuns(element, range = null, inherited = {}, endsBlock = true) {
    const style = window.getComputedStyle(element);
    const family = fontName(element) || inherited.family || "default";
    const decorations = (inherited.decorations || "") + " " + style.textDecorationLine;
    const shift = Object.hasOwn(shiftedLetters, style.verticalAlign) ? style.verticalAlign : inherited.shift;
    const context = { family, decorations, shift };
    const formatting = {
      chosenAlphabet: fontFor(family, Number(style.fontWeight) >= 600, /^(italic|oblique)/.test(style.fontStyle)),
      shifted: shiftedLetters[shift],
      underline: decorations.includes("underline"),
      strike: decorations.includes("line-through"),
    };
    const blocks = [];
    let inline = [];

    function addBlock(block) {
      if (inline.length) blocks.push(inline);
      blocks.push(block);
      inline = [];
    }

    for (const node of element.childNodes) {
      if (range && !range.intersectsNode(node)) continue;
      const lastInBlock = endsBlock && node === element.lastChild;
      if (node.nodeType === Node.TEXT_NODE) {
        // A trailing newline can be a caret placeholder in a pre-wrapped editor.
        const text = lastInBlock ? node.data.replace(/\n$/, "") : node.data;
        const start = node === range?.startContainer ? range.startOffset : 0;
        const end = node === range?.endContainer ? range.endOffset : text.length;
        const raw = text.slice(start, end);
        if (raw) inline.push({ node, raw, styled: formatText(raw, formatting), plain: plainText(raw) });
      } else if (node.nodeName === "BR") {
        if (!lastInBlock) inline.push(separator("\n"));
      } else if (node.nodeName === "UL" || node.nodeName === "OL") {
        const items = [];
        let number = node.start;
        for (const item of node.children) {
          if (item.nodeName !== "LI") continue;
          if (item.hasAttribute("value")) number = item.value;
          let marker = markers[node.dataset.marker] || markers.bullet;
          if (node.nodeName === "OL") marker = `${number++}.`;
          else if (node.dataset.marker === "check" && item.dataset.task === "open") marker = "☐";
          if (range && !range.intersectsNode(item)) continue;
          if (items.length) items.push(separator("\n"));
          if (!range || startsAtListItem(range, item)) items.push(separator(`${marker} `));
          items.push(...postRuns(item, range, context));
        }
        if (items.length) addBlock(items);
      } else if (node.nodeName === "DIV" || node.nodeName === "P") {
        addBlock(postRuns(node, range, context));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        inline.push(...postRuns(node, range, context, lastInBlock));
      }
    }

    if (inline.length) blocks.push(inline);
    return blocks.flatMap((block, index) => index ? [separator("\n"), ...block] : block);
  }

  function startsAtListItem(range, item) {
    if (!item.contains(range.startContainer)) return true;
    const beforeSelection = document.createRange();
    beforeSelection.selectNodeContents(item);
    beforeSelection.setEnd(range.startContainer, range.startOffset);
    return beforeSelection.toString() === "";
  }

  function styledLinks(runs, text) {
    const styledMatches = [];
    let runIndex = 0;
    let runOffset = 0;
    for (const match of text.matchAll(/(?:https?:\/\/|www\.)[^\s<>]+|(?<![\p{L}\p{N}\p{M}_])[#@][\p{L}\p{N}\p{M}_]+/giu)) {
      const start = match.index;
      const end = start + match[0].length;
      while (runIndex < runs.length && runOffset + runs[runIndex].plain.length <= start) {
        runOffset += runs[runIndex++].plain.length;
      }

      let offset = runOffset;
      let first;
      let last;
      let changed = false;
      for (let index = runIndex; index < runs.length && offset < end; index++) {
        const run = runs[index];
        const from = Math.max(0, start - offset);
        const to = Math.min(run.plain.length, end - offset);
        offset += run.plain.length;
        if (!run.node) continue;

        // Walk only the matching runs to recover DOM offsets through Unicode substitutions.
        let sourceOffset = 0;
        let plainOffset = 0;
        const rawClusters = graphemes(run.raw);
        const styledClusters = run.styled === run.raw ? rawClusters : graphemes(run.styled);
        rawClusters.forEach((cluster, clusterIndex) => {
          const plainCluster = plainText(cluster);
          const nextPlainOffset = plainOffset + plainCluster.length;
          if (nextPlainOffset > from && plainOffset < to) {
            first ??= { node: run.node, offset: sourceOffset };
            last = { node: run.node, offset: sourceOffset + cluster.length };
            changed ||= styledClusters[clusterIndex] !== plainCluster;
          }
          sourceOffset += cluster.length;
          plainOffset = nextPlainOffset;
        });
      }
      if (first && last && changed) styledMatches.push({ first, last, text: match[0] });
    }
    return styledMatches;
  }

  function getPost() {
    const runs = postRuns(editor);
    const plain = runs.map((run) => run.plain).join("");
    return { styled: runs.map((run) => run.styled).join(""), links: styledLinks(runs, plain) };
  }

  function selectionInEditor() {
    return selection.rangeCount > 0 && editor.contains(selection.getRangeAt(0).commonAncestorContainer);
  }

  function selectionElement() {
    const anchor = selection.anchorNode;
    return anchor?.nodeType === Node.ELEMENT_NODE ? anchor : anchor?.parentElement;
  }

  function focusEditor() {
    if (document.activeElement !== editor) {
      editor.focus();
      if (savedRange && editor.contains(savedRange.commonAncestorContainer)) {
        selection.removeAllRanges();
        selection.addRange(savedRange);
      }
    }
    if (!selectionInEditor()) selection.collapse(editor, 0);
  }

  function updateControls() {
    if (document.activeElement !== editor || !selectionInEditor()) return;
    savedRange = selection.getRangeAt(0).cloneRange();
    for (const button of controls.querySelectorAll("[data-command][aria-pressed]")) {
      button.setAttribute("aria-pressed", String(document.queryCommandState(button.dataset.command)));
    }
    for (const command of ["undo", "redo"]) {
      controls.querySelector(`[data-command="${command}"]`).disabled = !document.queryCommandEnabled(command);
    }
    const list = selectionElement()?.closest("ul, ol");
    const listType = list?.nodeName === "OL" ? "number" : list?.dataset.marker || (list ? "bullet" : "");
    for (const button of controls.querySelectorAll("[data-list]")) {
      button.setAttribute("aria-pressed", String(button.dataset.list === listType));
    }
  }

  function saveDraft() {
    try {
      if (post.styled.trim()) localStorage.setItem(storageKey, editor.innerHTML);
      else localStorage.removeItem(storageKey);
    } catch {
      // Private browsing or a full storage quota can prevent draft recovery.
    }
  }

  function updatePost() {
    post = getPost();
    const empty = !post.styled.trim();
    editor.dataset.empty = String(empty);
    copy.disabled = clear.disabled = empty;
    fix.hidden = !post.links.length;
    const count = get("count");
    const size = post.styled.length;
    const visible = graphemes(post.styled).length;
    const units = size === visible ? "characters" : "UTF-16 units";
    const visibleCount = size === visible ? "" : ` · ${visible.toLocaleString()} visible`;
    const over = size > mainLimit ? ` · ${(size - mainLimit).toLocaleString()} over` : "";
    count.textContent = `${size.toLocaleString()} / ${mainLimit.toLocaleString()} ${units}${visibleCount}${over}`;
    count.classList.toggle("formatter-count-over", size > mainLimit);
    updateControls();
    saveDraft();
  }

  function edit(command, value = null) {
    focusEditor();
    // Native editing commands preserve the browser's undo history.
    document.execCommand(command, false, value);
    updatePost();
    status.textContent = "";
  }

  function editList(marker) {
    focusEditor();
    const list = selectionElement()?.closest("ul, ol");
    if (list?.nodeName === "UL" && marker !== "number" && (list.dataset.marker || "bullet") !== marker) {
      list.dataset.marker = marker;
    } else {
      document.execCommand(marker === "number" ? "insertOrderedList" : "insertUnorderedList");
      const activeList = selectionElement()?.closest("ul");
      if (activeList && marker !== "number") activeList.dataset.marker = marker;
    }
    updatePost();
    status.textContent = "";
  }

  function fixLinks() {
    focusEditor();
    updatingLinks = true;
    let links = post.links;
    while (links.length) {
      const { first, last, text } = links.at(-1);
      const range = document.createRange();
      range.setStart(first.node, first.offset);
      range.setEnd(last.node, last.offset);
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("removeFormat");
      if (selection.toString() !== text) document.execCommand("insertText", false, text);
      const remaining = getPost().links;
      if (remaining.length >= links.length) break;
      links = remaining;
    }
    updatingLinks = false;
    updatePost();
    status.textContent = post.links.length ? "Select any remaining styled links or tags and use Clear style." : "Links and tags restored.";
  }

  function cleanMarkup(html) {
    const template = document.createElement("template");
    template.innerHTML = html;
    const result = document.createElement("div");
    const simpleTags = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "DEL", "SUB", "SUP", "BR", "DIV", "P", "UL", "OL", "LI"]);
    const excluded = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "SVG", "MATH", "TEMPLATE"]);

    function append(source, target) {
      for (const node of source.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          target.append(node.data);
          continue;
        }
        if (node.nodeType !== Node.ELEMENT_NODE || excluded.has(node.nodeName)) continue;
        let output = target;
        const family = fontName(node);
        if (fontNames.includes(family) || node.nodeName === "CODE") {
          output = document.createElement("font");
          output.setAttribute("face", "formatter-" + (family || "mono"));
        } else if (simpleTags.has(node.nodeName)) {
          output = document.createElement(node.nodeName);
        } else if (/^H[1-6]$/.test(node.nodeName)) {
          output = document.createElement("div");
        } else if (node.nodeName === "SPAN") {
          output = document.createElement("span");
          for (const property of ["fontWeight", "fontStyle", "textDecorationLine"]) {
            if (node.style[property]) output.style[property] = node.style[property];
          }
          if (Object.hasOwn(shiftedLetters, node.style.verticalAlign)) output.style.verticalAlign = node.style.verticalAlign;
        }
        if (output !== target) {
          if (node.nodeName === "UL" && Object.hasOwn(markers, node.dataset.marker)) output.dataset.marker = node.dataset.marker;
          if (node.nodeName === "OL" && node.hasAttribute("start")) output.start = node.start;
          if (node.nodeName === "LI" && node.hasAttribute("value")) output.value = node.value;
          if (node.nodeName === "LI" && node.dataset.task === "open") output.dataset.task = "open";
          target.append(output);
        }
        append(node, output);
      }
    }

    append(template.content, result);
    return result.innerHTML;
  }

  const inlineMarkdown = /\\([\\`*_~])|(`)([^`\n]+)`|(\*\*\*|___)(?=\S)(.+?)(?<=\S)\4|(\*\*|__|~~)(?=\S)(.+?)(?<=\S)\6|(?<![\p{L}\p{N}_])(\*|_)(?=\S)(.+?)(?<=\S)\8(?![\p{L}\p{N}_])/gu;

  function markdownInline(text, target, conversion, depth = 0) {
    if (depth >= 6) {
      target.append(text);
      return;
    }
    let position = 0;
    for (const match of text.matchAll(inlineMarkdown)) {
      target.append(text.slice(position, match.index));
      const [, escaped, code, codeText, combined, combinedText, strong, strongText, emphasis, emphasisText] = match;
      conversion.changed = true;
      if (escaped) {
        target.append(escaped);
      } else if (code) {
        const mono = document.createElement("font");
        mono.setAttribute("face", "formatter-mono");
        mono.textContent = codeText;
        target.append(mono);
      } else {
        const mark = document.createElement(emphasis ? "i" : strong === "~~" ? "s" : "b");
        target.append(mark);
        const inner = combined ? mark.appendChild(document.createElement("i")) : mark;
        markdownInline(combinedText || strongText || emphasisText, inner, conversion, depth + 1);
      }
      position = match.index + match[0].length;
    }
    target.append(text.slice(position));
  }

  function markdownMarkup(text) {
    const result = document.createElement("div");
    const conversion = { changed: false };
    let list;
    let listType;
    for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
      const item = /^\s*(?:(?:[-*+]\s+)(?:\[([ xX])\]\s+)?|(\d{1,9})[.)]\s+)(.+)$/u.exec(line);
      if (item) {
        const [, check, number, value] = item;
        const type = number ? "number" : check !== undefined ? "check" : "bullet";
        if (!list || listType !== type) {
          list = document.createElement(number ? "ol" : "ul");
          listType = type;
          if (number) list.start = Number(number);
          else list.dataset.marker = type;
          result.append(list);
        }
        const element = list.appendChild(document.createElement("li"));
        if (check === " ") element.dataset.task = "open";
        markdownInline(value, element, conversion);
        conversion.changed = true;
        continue;
      }

      list = null;
      const block = result.appendChild(document.createElement("div"));
      const heading = /^#{1,6}\s+(.+)$/u.exec(line);
      if (heading) {
        markdownInline(heading[1], block.appendChild(document.createElement("b")), conversion);
        conversion.changed = true;
      } else if (line) {
        markdownInline(line, block, conversion);
      } else {
        block.append(document.createElement("br"));
      }
    }
    return conversion.changed ? result.innerHTML : "";
  }

  async function copyPost() {
    const text = post.styled;
    const message = "Formatted post copied.";
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = message;
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      field.style.cssText = "position:fixed;inset:0 auto auto -100vw";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      status.textContent = copied ? message : "Clipboard access was blocked by the browser.";
    }
  }

  function setupSymbols() {
    const symbols = [
      ["😀", "smile happy"], ["😂", "laugh tears"], ["🙂", "smile"], ["🙌", "celebrate hands"],
      ["👏", "clap applause"], ["👍", "thumbs up"], ["💡", "idea light bulb"], ["💬", "comment speech"],
      ["🎉", "party celebrate"], ["🚀", "rocket launch"], ["🔥", "fire trending"], ["✨", "sparkles"],
      ["⭐", "star"], ["❤️", "heart love"], ["🤝", "handshake"], ["👋", "wave hello"],
      ["🧠", "brain thinking"], ["🎯", "target goal"], ["📣", "announcement megaphone"], ["📌", "pin"],
      ["📎", "attachment paperclip"], ["📈", "growth chart"], ["📊", "chart data"], ["🔗", "link"],
      ["👀", "look eyes"], ["👇", "point down"], ["🧑‍💻", "developer laptop"], ["☕", "coffee"],
      ["✅", "check complete"], ["❌", "cross wrong"], ["✓", "check tick"], ["☐", "checkbox empty"],
      ["•", "bullet dot"], ["▪", "bullet square"], ["◦", "bullet circle"], ["→", "arrow right"],
      ["↳", "arrow turn"], ["—", "em dash separator"], ["…", "ellipsis"], ["★", "star symbol"],
    ];
    const search = get("symbol-search");
    const grid = get("symbol-grid");
    const picker = controls.querySelector("details");
    for (const [symbol, label] of symbols) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = symbol;
      button.title = label;
      button.setAttribute("aria-label", `${symbol} ${label}`);
      button.dataset.keywords = `${symbol} ${label}`;
      grid.append(button);
    }
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      for (const button of grid.children) button.hidden = !button.dataset.keywords.includes(query);
      get("symbol-empty").hidden = Boolean(grid.querySelector("button:not([hidden])"));
    });
    grid.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      picker.open = false;
      edit("insertText", button.textContent);
    });
    picker.addEventListener("toggle", () => {
      if (picker.open) search.focus();
    });
    picker.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        picker.open = false;
        picker.querySelector("summary").focus();
      }
    });
  }

  controls.addEventListener("mousedown", (event) => {
    if (event.target.closest("button")) event.preventDefault();
  });
  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button?.dataset.command) edit(button.dataset.command);
    if (button?.dataset.list) editList(button.dataset.list);
  });
  document.addEventListener("selectionchange", updateControls);
  editor.addEventListener("input", () => {
    if (updatingLinks) return;
    status.textContent = "";
    updatePost();
  });
  editor.addEventListener("copy", (event) => {
    if (!event.clipboardData || selection.isCollapsed || !selectionInEditor()) return;
    const runs = postRuns(editor, selection.getRangeAt(0));
    event.clipboardData.setData("text/plain", runs.map((run) => run.styled).join(""));
    event.preventDefault();
  });
  editor.addEventListener("paste", (event) => {
    event.preventDefault();
    if (!event.clipboardData) return;
    const text = event.clipboardData.getData("text/plain");
    const html = event.clipboardData.getData("text/html");
    const markdown = markdownMarkup(text);
    if (markdown) edit("insertHTML", markdown);
    else if (html && /<(?:strong|b|i|em|s|u|sub|sup|code|ol|ul)(?:\s|>)/i.test(html)) edit("insertHTML", cleanMarkup(html));
    else edit("insertText", text);
  });
  editor.addEventListener("drop", (event) => event.preventDefault());
  copy.addEventListener("click", copyPost);
  fix.addEventListener("click", fixLinks);
  clear.addEventListener("click", () => {
    focusEditor();
    const range = document.createRange();
    range.selectNodeContents(editor);
    selection.removeAllRanges();
    selection.addRange(range);
    edit("delete");
    status.textContent = "Draft cleared. Undo to restore it.";
  });

  setupSymbols();
  try {
    editor.innerHTML = cleanMarkup(localStorage.getItem(storageKey) || "");
  } catch {
    // The editor remains usable when browser storage is unavailable.
  }
  updatePost();
})();
