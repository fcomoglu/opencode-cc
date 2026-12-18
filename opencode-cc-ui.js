// opencode-cc: kendi mesajin ve arac bloklari icin Claude Code tarzi gorunum.
// Degistirmek icin yeniden yama gerekmez, opencode-cc'yi yeniden acmak yeter.

// kendi mesajin: Claude Code'daki gibi gri serit + "❯" (renkler claude.exe ekranindan olculdu)
exports.user = (box, { A, H, p }) => {
  // yama bunu her yeniden cizimde cagiriyor; isaret yalnizca bir kez eklenmeli
  if (box.__ccMarked) return;
  box.__ccMarked = true;
  H(box, "backgroundColor", "#323232");
  H(box, "paddingLeft", 3);
  H(box, "paddingRight", 1);
  const mark = A("text");
  p(box, mark);
  H(mark, "position", "absolute");
  H(mark, "left", 1);
  H(mark, "top", 0);
  H(mark, "selectable", false);
  H(mark, "content", "❯");
  H(mark, "fg", "#A8A8A8");
};

// blok halinde gosterilen araclar (shell, edit, write...)
exports.block = (box, { A, H, p, theme, part }) => {
  H(box, "flexShrink", 0);
  H(box, "marginTop", 1);
  if (!part || !/shell|bash/.test(part.name)) {
    H(box, "paddingLeft", 3);
    return;
  }
  H(box, "paddingLeft", 7);

  const head = A("text");
  p(box, head);
  H(head, "marginLeft", -4);
  H(head, "wrapMode", "none");
  H(head, "truncate", true);

  const corner = A("text");
  p(box, corner);
  H(corner, "position", "absolute");
  H(corner, "left", 4);
  H(corner, "top", 1);
  H(corner, "content", "⎿");
  H(corner, "fg", theme.text.muted);

  const draw = () => {
    const state = part.state || {};
    const input = typeof state.input === "object" && state.input ? state.input : {};
    const running = state.status === "running" || state.status === "streaming";
    let title = input.description || "Shell";
    const start = part.time && (part.time.ran || part.time.created);
    if (running && start) title += ` · ${Math.max(0, Math.floor((Date.now() - start) / 1000))}s`;
    H(head, "content", title);
    H(head, "fg", running ? "#D77757" : state.status === "error" ? "#FF6B80" : "#4EBA65");
    return running;
  };

  if (!draw()) return;
  const timer = setInterval(() => {
    if (box.isDestroyed || !draw()) clearInterval(timer);
  }, 500);
};

// verbosity "low" iken calisan aracin ozet satiri
exports.label = (part) => {
  if (part.type === "reasoning") return "Thinking…";
  const state = part.state || {};
  const input = typeof state.input === "object" && state.input ? state.input : {};
  if (/shell|bash/.test(part.name)) {
    const title = input.description || "Running command…";
    if (!input.command) return title;
    const lines = String(input.command).split("\n");
    const shown = lines.slice(0, 3).join("\n     ") + (lines.length > 3 ? " …" : "");
    return `${title}\n⎿  $ ${shown}`;
  }
  const target = input.path || input.pattern || input.url || input.query;
  return `${state.status === "streaming" ? "Preparing" : "Running"} ${part.name}…${target ? `\n⎿  ${target}` : ""}`;
};

// "2 commands, 1 read" yerine Claude Code'daki gibi "Read 1 file, ran 2 shell commands"
const PHRASES = {
  read: ["read", "file", "files"],
  shell: ["ran", "shell command", "shell commands"],
  edit: ["edited", "file", "files"],
  write: ["wrote", "file", "files"],
  search: ["searched for", "pattern", "patterns"],
  list: ["listed", "directory", "directories"],
  webfetch: ["fetched", "URL", "URLs"],
  websearch: ["ran", "web search", "web searches"],
  subagent: ["ran", "agent", "agents"],
  skill: ["loaded", "skill", "skills"],
  tool: ["used", "tool", "tools"],
};
const ALIAS = { bash: "shell", patch: "edit", apply_patch: "edit", grep: "search", glob: "search", task: "subagent" };

exports.summary = (counts, entries) => {
  const found = new Map();
  const add = (name, n = 1) => {
    const key = ALIAS[name] || (PHRASES[name] ? name : "tool");
    found.set(key, (found.get(key) || 0) + n);
  };
  for (const { part } of entries) {
    if (part.type !== "tool") continue;
    const state = part.state || {};
    const calls = state.metadata && state.metadata.toolCalls;
    if (part.name === "execute" && calls && calls.length) {
      for (const call of calls) if (call.status !== "running") add(call.tool);
    } else if (state.status !== "running" && state.status !== "streaming") add(part.name);
  }
  const phrase = (verb, one, many, n) => `${verb} ${n} ${n === 1 ? one : many}`;
  const out = [...found].map(([key, n]) => phrase(...PHRASES[key], n));
  if (counts.thought) out.push(phrase("thought", "time", "times", counts.thought));
  if (counts.instruction) out.push(phrase("loaded", "instruction", "instructions", counts.instruction));
  const text = out.join(", ");
  return text ? text[0].toUpperCase() + text.slice(1) : "";
};

// kendi mesajina eklenen dosya/gorseller: seridin altinda "⎿  [Image 1]"
exports.file = (file, index, { A, H }) => {
  const line = A("text");
  const mention = file.mention && file.mention.text;
  const image = String(file.mime || "").startsWith("image/");
  const label = mention || (image ? `[Image ${index() + 1}]` : file.name || "attachment");
  H(line, "paddingLeft", 3);
  H(line, "content", `⎿  ${label}`);
  H(line, "fg", "#A8A8A8");
  return line;
};

// cevap metninin basindaki sabit nokta
exports.dot = (box, { A, H, p }) => {
  const mark = A("text");
  p(box, mark);
  H(mark, "position", "absolute");
  H(mark, "left", 1);
  H(mark, "top", 0);
  H(mark, "selectable", false);
  H(mark, "content", "●");
  H(mark, "fg", "#FFFFFF");
};

// giris kutusunun altindaki mod satiri: "⏵⏵ build mode on (shift+tab to cycle)"
exports.mode = (node, agent, props, { A, H, p, l, g, tn }) => {
  const label = A("span");
  const hint = A("span");
  p(node, label);
  p(node, hint);
  const shell = () => props.mode === "shell";
  const name = () => String(agent() || "").toLowerCase();
  const plan = () => name() === "plan";
  const auto = () => props.auto && !plan();
  l(label, () => (shell() ? agent() : `  ${plan() ? "⏸" : "⏵⏵"} ${auto() ? "auto" : name()} mode on`));
  l(hint, () => (shell() || (process.stdout.columns || 100) < 70 ? "" : " (shift+tab to cycle)"));
  g(() => {
    const fg = auto() ? "#FFC107" : plan() ? "#48968C" : tn(props.highlight, props.agentAlpha);
    H(label, "style", { fg });
    H(hint, "style", { fg: "#999999" });
  });
};

// izin penceresi
const TITLES = { shell: "Bash command", edit: "Edit file", read: "Read file", external_directory: "Access outside project" };
exports.title = (action) => TITLES[action] || String(action);
const CHOICES = { "Allow once": "Yes", "Always allow": "Yes, and don't ask again for this project", Reject: "No (esc)" };
exports.option = (key, e, state, keys) => {
  const label = e.options[key];
  return `${state.selected === key ? "❯" : " "} ${keys.indexOf(key) + 1}. ${CHOICES[label] || label}`;
};
// rakam tusu yalnizca secer; onay icin enter gerekir (yanlislikla izin vermemek icin)
exports.keys = (keys, set) =>
  keys.map((key, i) => ({ bind: String(i + 1), title: `Option ${i + 1}`, group: "Permission", run: () => set("selected", key) }));
exports.ask = (footer, hints, { A, H, p }) => {
  const text = A("text");
  p(footer, text);
  H(text, "content", "Do you want to proceed?");
  H(hints, "marginTop", 1);
};

// sag paneldeki "spent" altina: DeepSeek'te kalan bakiye, Meta'da toplam harcama
const money = {}; // saglayici -> { text, at }
const run = (args) =>
  new Promise((done, fail) =>
    process.getBuiltinModule("child_process").execFile(
      process.execPath, args, { maxBuffer: 1e7, windowsHide: true, timeout: 20000 },
      (error, out) => (error ? fail(error) : done(JSON.parse(out))),
    ),
  );

const SOURCES = {
  // DeepSeek bakiyeyi kendisi veriyor; anahtar opencode'da kayitli olan
  deepseek: async () => {
    const accounts = await run(["auth", "export"]);
    const account = accounts.find((a) => a.integrationID === "deepseek" && a.active);
    const response = await fetch("https://api.deepseek.com/user/balance", {
      headers: { Authorization: `Bearer ${account.value.key}` },
      signal: AbortSignal.timeout(10000),
    });
    const all = (await response.json()).balance_infos;
    const info = all.find((b) => b.currency === "USD") || all[0];
    return `${info.currency === "USD" ? "$" : info.currency + " "}${info.total_balance} left`;
  },
  // Meta'nin bakiye API'si yok: opencode'un hesapladigi + claude-muse'un biriktirdigi (muse-total.json)
  meta: async () => {
    const stats = await run(["stats", "--all", "--cost", "--models", "--json"]);
    let total = stats.models.reduce((n, m) => n + (m.model.providerID === "meta" ? m.cost : 0), 0);
    try {
      const file = process.getBuiltinModule("path").join(process.execPath, "..", "muse-total.json");
      const text = process.getBuiltinModule("fs").readFileSync(file, "utf8");
      total += JSON.parse(text.slice(text.indexOf("{"))).total || 0;
    } catch {}
    return `$${total.toFixed(2)} total`;
  },
};

// satiri yama cizim sirasinda olusturuyor (sonradan createElement "No renderer found" veriyor)
exports.balance = (line, session, H, theme) => {
  H(line, "fg", theme.text.muted);
  H(line, "visible", false);
  const draw = () => {
    const provider = session()?.model?.providerID;
    const source = SOURCES[provider];
    if (!source) return H(line, "visible", false);
    const state = (money[provider] ??= { text: "", at: 0 });
    if (Date.now() - state.at > 30000) {
      state.at = Date.now();
      source().then(
        (text) => (state.text = text),
        () => (state.text = "balance unavailable"),
      );
    }
    H(line, "content", state.text);
    H(line, "visible", !!state.text);
  };
  draw();
  const timer = setInterval(() => (line.isDestroyed ? clearInterval(timer) : draw()), 1000);
};
