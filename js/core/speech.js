/* ==========================================================================
   Mandarin Audio Pronunciation Engine (Web Speech API — iPadOS / Desktop)
   ========================================================================== */

let cachedVoices = [];

function refreshVoices() {
  if (!('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices() || [];
}

if ('speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function pickMandarinVoice(script = 'simplified') {
  if (!cachedVoices.length) refreshVoices();
  const preferredLang = script === 'traditional' ? 'zh-TW' : 'zh-CN';
  const fallbackLang = script === 'traditional' ? 'zh-CN' : 'zh-TW';

  return (
    cachedVoices.find((v) => v.lang.replace('_', '-').toLowerCase() === preferredLang.toLowerCase()) ||
    cachedVoices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(preferredLang.toLowerCase())) ||
    cachedVoices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(fallbackLang.toLowerCase())) ||
    cachedVoices.find((v) => v.lang.toLowerCase().startsWith('zh')) ||
    null
  );
}

export function speakMandarin(text, { rate = 0.9, script = 'simplified', slow = false } = {}) {
  if (!text || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickMandarinVoice(script);
    if (voice) utter.voice = voice;
    utter.lang = script === 'traditional' ? 'zh-TW' : 'zh-CN';
    utter.rate = slow ? Math.max(0.45, rate * 0.62) : rate;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
    return true;
  } catch (err) {
    console.warn('TTS error:', err);
    return false;
  }
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
