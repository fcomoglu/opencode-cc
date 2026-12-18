// opencode-cc: calisirken giris cizgisinin ustunde Claude Code tarzi durum satiri.
// Bu dosyayi degistirmek icin yeniden yama gerekmez, opencode-cc'yi yeniden acmak yeter.
const FRAMES = ["·", "✢", "*", "✶", "✻", "✽", "✻", "✶", "*", "✢"];
const VERBS = [
  "Meandering", "Baking", "Brewing", "Cooking", "Churning", "Crunching", "Simmering",
  "Pondering", "Noodling", "Percolating", "Conjuring", "Tinkering", "Mulling",
  "Ruminating", "Whisking", "Forging", "Wrangling", "Musing", "Puzzling", "Vibing",
];

const time = (ms) => {
  const s = Math.floor(ms / 1000);
  return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
};

function describe(messages) {
  let from = messages.length - 1;
  while (from >= 0 && messages[from].type !== "user" && messages[from].type !== "synthetic") from--;
  const user = messages[from];
  let tokens = 0;
  let last;
  for (const m of messages.slice(from + 1)) {
    if (m.type !== "assistant") continue;
    const content = m.content || [];
    last = content[content.length - 1];
    if (m.tokens && m.tokens.output) {
      tokens += m.tokens.output + (m.tokens.reasoning || 0);
    } else {
      // adim bitmeden gercek sayi gelmiyor: ~4 karakter = 1 token tahmini
      tokens += Math.round(content.reduce((n, c) => n + (c.text ? c.text.length : 0), 0) / 4);
    }
  }
  const id = user ? user.id : "";
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;

  const parts = [];
  if (user) parts.push(time(Date.now() - user.time.created));
  if (tokens) parts.push(`↓ ${tokens < 1000 ? tokens : (tokens / 1000).toFixed(1) + "k"} tokens`);
  if (last && last.type === "reasoning" && !(last.time && last.time.completed)) parts.push("thinking");

  const frame = FRAMES[Math.floor(Date.now() / 120) % FRAMES.length];
  return [`${frame} ${VERBS[hash % VERBS.length]}…`, parts.length ? `(${parts.join(" · ")})` : ""];
}

module.exports = ({ A, H, p, box: input, foot, on, list, theme }) => {
  // giris satirinin basindaki "❯"
  const caret = A("text");
  p(input, caret);
  H(caret, "position", "absolute");
  H(caret, "left", 0);
  H(caret, "top", 0);
  H(caret, "selectable", false);
  H(caret, "content", "❯");
  H(caret, "fg", "#A8A8A8");
  // alt bilgi satiri Claude'daki gibi iki sutun iceride
  H(foot, "paddingLeft", 2);
  H(foot, "paddingRight", 2);

  const box = A("box");
  const head = A("text");
  const tail = A("text");
  p(box, head);
  p(box, tail);
  H(box, "flexDirection", "row");
  H(box, "flexShrink", 0);
  H(box, "gap", 1);
  H(box, "paddingBottom", 1);
  H(box, "visible", false);

  const timer = setInterval(() => {
    if (box.isDestroyed) return clearInterval(timer);
    try {
      const busy = on();
      H(box, "visible", busy);
      if (!busy) return;
      const [a, b] = describe(list() || []);
      H(head, "fg", "#D77757");
      H(tail, "fg", theme.text.muted);
      H(head, "content", a);
      H(tail, "content", b);
    } catch (error) {
      H(head, "content", `status: ${error.message}`);
      H(box, "visible", true);
    }
  }, 120);

  return box;
};
