/**
 * Replaces a clicked video link with the privacy-enhanced YouTube player.
 * On phones the player ignores `autoplay`, which would force a second tap, so
 * it is also told to play through its message interface until it does.
 */
const PLAYER = "https://www.youtube-nocookie.com";

document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-youtube]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();

  const player = document.createElement("iframe");
  const options = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0", enablejsapi: "1", origin: location.origin });
  player.src = `${PLAYER}/embed/${link.dataset.youtube}?${options}`;
  player.title = link.dataset.title ?? "";
  player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  player.allowFullscreen = true;
  // YouTube refuses to play when it cannot see which site embeds the video.
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.className = "absolute inset-0 h-full w-full";

  const send = (message: object) => player.contentWindow?.postMessage(JSON.stringify(message), PLAYER);
  let attempts = 0;
  const nudge = setInterval(() => {
    send({ event: "listening", id: 1 });
    send({ event: "command", func: "playVideo", args: [] });
    if (++attempts >= 20) clearInterval(nudge);
  }, 400);
  addEventListener("message", function onMessage({ origin, source, data }) {
    if (origin !== PLAYER || source !== player.contentWindow) return;
    // 1 = playing, 3 = buffering: from here on the visitor is in charge.
    if (!/"playerState":[13]\b/.test(String(data))) return;
    clearInterval(nudge);
    removeEventListener("message", onMessage);
  });

  link.replaceWith(player);
  player.focus();
});
