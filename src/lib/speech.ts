import { useEffect, useState } from "react";

/** Ngôn ngữ đọc: tiếng Phổ thông (đại lục) hoặc tiếng Quảng Đông (Hồng Kông). */
export type SpeechLang = "zh-CN" | "zh-HK";

const norm = (lang: string) => lang.toLowerCase().replace("_", "-");
const MATCHERS: Record<SpeechLang, (lang: string) => boolean> = {
  "zh-CN": (l) => l === "zh-cn" || l.startsWith("cmn") || l === "zh",
  "zh-HK": (l) => l === "zh-hk" || l.startsWith("yue"),
};

const voicesFor = (lang: SpeechLang): SpeechSynthesisVoice[] => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices().filter((v) => MATCHERS[lang](norm(v.lang)));
};

/** Đọc một chữ Hán bằng giọng đọc của trình duyệt, chọn đúng giọng theo ngôn ngữ nếu máy có. */
export const speakHanzi = (text: string, lang: SpeechLang, rate = 0.75) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = rate;
  const voice = voicesFor(lang)[0];
  if (voice) utt.voice = voice;
  synth.speak(utt);
};

/**
 * Máy có giọng đọc cho ngôn ngữ này không.
 * "unknown": trình duyệt không liệt kê giọng (một số máy Android vẫn đọc được), "none": chắc chắn không có.
 */
export const useVoiceStatus = (lang: SpeechLang): "ok" | "none" | "unknown" | "unsupported" => {
  const [status, setStatus] = useState<"ok" | "none" | "unknown" | "unsupported">("unknown");
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setStatus("unsupported");
      return;
    }
    const synth = window.speechSynthesis;
    const check = () => {
      const all = synth.getVoices();
      if (all.length === 0) setStatus("unknown");
      else setStatus(voicesFor(lang).length > 0 ? "ok" : "none");
    };
    check();
    synth.addEventListener("voiceschanged", check);
    return () => synth.removeEventListener("voiceschanged", check);
  }, [lang]);
  return status;
};
