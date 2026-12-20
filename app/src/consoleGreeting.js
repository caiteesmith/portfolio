// Console greeting for curious devs who open devtools.
const ART = "   ______      _ __               _____           _ __  __  \n  / ____/___ _(_) /____  ___     / ___/____ ___  (_) /_/ /_ \n / /   / __ `/ / __/ _ \\/ _ \\    \\__ \\/ __ `__ \\/ / __/ __ \\\n/ /___/ /_/ / / /_/  __/  __/   ___/ / / / / / / / /_/ / / /\n\\____/\\__,_/_/\\__/\\___/\\___/   /____/_/ /_/ /_/_/\\__/_/ /_/\n\n            /\\\n           /  \\    /\\        *\n      /\\  /    \\  /  \\  /\\\n     /  \\/  /\\  \\/    \\/  \\\n    /   /  /  \\  \\     \\   \\";

export default function consoleGreeting() {
  if (typeof window === "undefined" || window.__csGreeted) return;
  window.__csGreeted = true;
  const pink = "color:#ff6aa3;font-weight:700";
  const muted = "color:#a1a1aa";
  console.log("%c" + ART, "color:#ff6aa3;font-family:monospace;line-height:1.15");
  console.log(
    "%cHi fellow dev! 👋%c\nPoking around? The whole site is open source:\nhttps://github.com/caiteesmith/portfolio\n\nLike what you see? Let's talk: caiteecodes@gmail.com",
    pink,
    muted
  );
}
