(() => {
  "use strict";

  const languages = {
    en: {
      appName: "SMS Filter+",
      title: "SMS Filter+ — Custom SMS filtering for iPhone",
      description: "Sort SMS from unknown senders with your own rules. SMS Filter+ filters on your iPhone, even offline.",
      features: [
        ["Classify Your Messages", "Allow SMS from unknown senders or sort them into Transactions, Promotions, or Junk."],
        ["Customize Your Filters", "Match phone numbers and keywords, or use regular expressions for more precise rules."],
        ["Privacy Matters", "All filters run offline. We don’t collect any information from you."]
      ],
      language: "Language",
      badge: "../wallpaper-daily/assets/app-store-en-us.svg",
      download: "Download on the App Store",
      preview: "App previews",
      choose: "Choose a preview",
      previous: "Previous preview",
      next: "Next preview",
      pausePreviews: "Pause automatic previews",
      playPreviews: "Resume automatic previews",
      previews: [
        ["Filter list", "SMS Filter+ list of custom filters on iPhone Air"],
        ["Order messages", "A filter that categorizes order messages as transactions"],
        ["Financial messages", "A filter that categorizes financial messages as transactions"],
        ["Junk messages", "A custom rule that sends matching messages to Junk"],
        ["Test a filter", "The simulator shows which rules match a sample message"]
      ]
    },
    "zh-Hans": {
      appName: "短信过滤+",
      title: "短信过滤+ — iPhone 自定义短信过滤",
      description: "通过自定义规则分类陌生发件人的短信。短信过滤+ 在 iPhone 上离线运行。",
      features: [
        ["分类短信", "放行陌生发件人的短信，或将其归为交易信息、推广信息或垃圾短信。"],
        ["自定义过滤器", "按发件人号码或正文中的关键词匹配短信，也可以使用正则表达式。"],
        ["保护隐私", "所有过滤器都在设备上运行。App 不会收集你的任何信息。"]
      ],
      language: "语言",
      badge: "../wallpaper-daily/assets/app-store-zh-cn.svg",
      download: "在 App Store 下载",
      preview: "App 预览",
      choose: "选择预览",
      previous: "上一张预览",
      next: "下一张预览",
      pausePreviews: "暂停自动切换",
      playPreviews: "继续自动切换",
      previews: [
        ["过滤器列表", "短信过滤+ 在 iPhone Air 上展示自定义过滤器列表"],
        ["订单短信", "将订单短信归为交易信息的过滤器"],
        ["财务短信", "将财务短信归为交易信息的过滤器"],
        ["垃圾短信", "将符合自定义规则的短信归为垃圾短信"],
        ["测试过滤器", "模拟测试展示哪些规则匹配示例短信"]
      ]
    },
    "zh-Hant": {
      appName: "訊息過濾+",
      title: "訊息過濾+ — iPhone 自訂訊息過濾",
      description: "使用自訂規則分類陌生寄件人的簡訊。訊息過濾+ 在 iPhone 上離線運作。",
      features: [
        ["分類訊息", "放行陌生寄件人的簡訊，或將簡訊歸為交易訊息、推廣訊息或垃圾簡訊。"],
        ["自訂過濾器", "可依寄件人號碼或內文中的關鍵字比對簡訊，也可以使用正規表示式。"],
        ["保護隱私", "所有過濾器都在裝置上執行。App 不會收集你的任何資訊。"]
      ],
      language: "語言",
      badge: "../wallpaper-daily/assets/app-store-zh-tw.svg",
      download: "在 App Store 下載",
      preview: "App 預覽",
      choose: "選擇預覽",
      previous: "上一張預覽",
      next: "下一張預覽",
      pausePreviews: "暫停自動切換",
      playPreviews: "繼續自動切換",
      previews: [
        ["過濾器列表", "訊息過濾+ 在 iPhone Air 上顯示自訂過濾器列表"],
        ["訂單簡訊", "將訂單簡訊歸為交易訊息的過濾器"],
        ["財務簡訊", "將財務簡訊歸為交易訊息的過濾器"],
        ["垃圾簡訊", "將符合自訂規則的簡訊歸為垃圾簡訊"],
        ["測試過濾器", "模擬測試顯示哪些規則符合範例簡訊"]
      ]
    },
    ja: {
      appName: "SMSフィルタ+",
      title: "SMSフィルタ+ — iPhone用のカスタムSMSフィルタ",
      description: "不明な送信者からのSMSを、自分で設定したルールで分類できます。iPhone上でオフラインでも動作します。",
      features: [
        ["メッセージを分類", "不明な送信者からのSMSを「許可」「トランザクション」「プロモーション」「迷惑メッセージ」に分類できます。"],
        ["フィルタをカスタマイズ", "電話番号やキーワードの照合、正規表現などの高度な機能を利用できます。"],
        ["プライバシーを保護", "すべてのフィルタはオフラインで動作し、利用者の情報は一切収集しません。"]
      ],
      language: "言語",
      badge: "./assets/app-store-ja-jp.svg",
      download: "App Storeからダウンロード",
      preview: "アプリのプレビュー",
      choose: "プレビューを選択",
      previous: "前のプレビュー",
      next: "次のプレビュー",
      pausePreviews: "自動切り替えを一時停止",
      playPreviews: "自動切り替えを再開",
      previews: [
        ["フィルタ一覧", "iPhone Airで表示したSMSフィルタ+のカスタムフィルタ一覧"],
        ["注文メッセージ", "注文に関するSMSをトランザクションに分類するフィルタ"],
        ["金融メッセージ", "金融に関するSMSをトランザクションに分類するフィルタ"],
        ["迷惑メッセージ", "条件に一致するSMSを迷惑メッセージに分類するカスタムルール"],
        ["フィルタをテスト", "サンプルメッセージに一致するルールを示すシミュレーション結果"]
      ]
    },
    th: {
      appName: "ตัวกรอง SMS+",
      title: "ตัวกรอง SMS+ — กรอง SMS บน iPhone ด้วยกฎของคุณ",
      description: "จัดหมวดหมู่ SMS จากผู้ส่งที่ไม่รู้จักด้วยกฎของคุณเอง ตัวกรอง SMS+ ทำงานแบบออฟไลน์บน iPhone",
      features: [
        ["จัดหมวดหมู่ข้อความ", "จัด SMS จากผู้ส่งที่ไม่รู้จักไว้ในหมวดอนุญาต ธุรกรรม โปรโมชั่น หรือสแปม"],
        ["ปรับแต่งฟิลเตอร์ของคุณ", "ตรวจสอบหมายเลขโทรศัพท์และคำสำคัญ จับคู่ด้วยนิพจน์ปกติ และใช้ตัวเลือกขั้นสูงอื่นๆ"],
        ["ความเป็นส่วนตัวของคุณ", "ฟิลเตอร์ทั้งหมดทำงานแบบออฟไลน์ และเราไม่เก็บข้อมูลใดๆ จากคุณ"]
      ],
      language: "ภาษา",
      badge: "./assets/app-store-th-th.svg",
      download: "ดาวน์โหลดบน App Store",
      preview: "ตัวอย่างแอป",
      choose: "เลือกตัวอย่าง",
      previous: "ตัวอย่างก่อนหน้า",
      next: "ตัวอย่างถัดไป",
      pausePreviews: "หยุดการสลับตัวอย่างอัตโนมัติชั่วคราว",
      playPreviews: "สลับตัวอย่างอัตโนมัติต่อ",
      previews: [
        ["รายการฟิลเตอร์", "รายการฟิลเตอร์ที่กำหนดเองในตัวกรอง SMS+ บน iPhone Air"],
        ["ข้อความเกี่ยวกับคำสั่งซื้อ", "ฟิลเตอร์ที่จัดข้อความเกี่ยวกับคำสั่งซื้อเป็นข้อความธุรกรรม"],
        ["ข้อความเกี่ยวกับการเงิน", "ฟิลเตอร์ที่จัดข้อความเกี่ยวกับการเงินเป็นข้อความธุรกรรม"],
        ["ข้อความสแปม", "กฎที่กำหนดเองสำหรับจัดข้อความที่ตรงเงื่อนไขเป็นสแปม"],
        ["ทดสอบฟิลเตอร์", "ผลการจำลองที่แสดงว่ากฎใดตรงกับข้อความตัวอย่าง"]
      ]
    }
  };

  const previewFiles = ["filters", "order", "finance", "junk", "simulation"];
  const previewHoldDuration = 5000;
  const previewTransitionDuration = 680;
  const minimumPreviewScale = 0.9;
  // SwiftUI Spring(duration: 0.42, bounce: 0.18), sampled every 20 ms at zero initial velocity.
  const springDuration = 560;
  const springProgress = [
    0, 0.03798, 0.12879, 0.24556, 0.37003, 0.49047, 0.59999, 0.69513,
    0.77478, 0.83936, 0.89018, 0.92900, 0.95775, 0.97832, 0.99244, 1.00161,
    1.00711, 1.00998, 1.01104, 1.01091, 1.01006, 1.00884, 1.00747, 1.00611,
    1.00484, 1.00373, 1.00279, 1.00201, 1
  ];
  const languageKey = "sms-filter-language";
  const siteHeader = document.querySelector(".site-header");
  const languageNav = document.getElementById("languages");
  const languageHighlight = document.getElementById("language-highlight");
  const languageButtons = Array.from(languageNav.querySelectorAll("button"));
  const features = Array.from(document.querySelectorAll("#features li"));
  const downloadBadge = document.getElementById("download-badge");
  const preview = document.getElementById("preview");
  const product = preview.parentElement;
  const intro = product.querySelector(".intro");
  const previewTrack = document.getElementById("preview-track");
  const previewStatus = document.getElementById("preview-status");
  const picker = document.getElementById("preview-picker");
  const choices = Array.from(picker.querySelectorAll(".preview-dot"));
  const progressBars = choices.map(choice => choice.querySelector(".preview-fill"));
  const previousButton = document.getElementById("preview-previous");
  const nextButton = document.getElementById("preview-next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portraitLayout = window.matchMedia("(max-width: 760px) and (orientation: portrait)");

  let language;
  let languageAnimation;
  let selectedIndex = 0;
  let displayedIndex = 0;
  let image = previewTrack.querySelector("img");
  let pendingImage;
  let finishSlide;
  let autoplay = !reducedMotion.matches;
  let previewProgress;

  function updateHeaderSurface() {
    siteHeader.toggleAttribute("data-scrolled", window.scrollY > 0);
  }

  function updateProductOrder() {
    const next = portraitLayout.matches ? null : preview;
    if (intro.nextElementSibling === next) return;

    const focused = document.activeElement;
    const restoreFocus = intro.contains(focused);
    product.insertBefore(intro, next);
    if (restoreFocus) focused.focus({ preventScroll: true });
  }

  function preferredLanguage() {
    const parameter = new URLSearchParams(location.search).get("lang");
    if (Object.hasOwn(languages, parameter)) return parameter;

    try {
      const saved = localStorage.getItem(languageKey);
      if (Object.hasOwn(languages, saved)) return saved;
    } catch {
      // The page also works with storage disabled.
    }

    for (const locale of navigator.languages || [navigator.language]) {
      if (/^en(?:-|$)/i.test(locale)) return "en";
      if (/^ja(?:-|$)/i.test(locale)) return "ja";
      if (/^th(?:-|$)/i.test(locale)) return "th";
      if (/^zh(?:-|$)/i.test(locale)) {
        if (/(?:^|-)hans(?:-|$)/i.test(locale)) return "zh-Hans";
        return /(?:hant|tw|hk|mo)(?:-|$)/i.test(locale) ? "zh-Hant" : "zh-Hans";
      }
    }
    return "en";
  }

  function selectPreview(index) {
    selectedIndex = index;
    const copy = languages[language];
    const action = autoplay ? copy.pausePreviews : copy.playPreviews;
    choices.forEach((choice, choiceIndex) => {
      const selected = index === choiceIndex;
      const [label] = copy.previews[choiceIndex];
      choice.setAttribute("aria-pressed", String(selected));
      choice.setAttribute("aria-label", selected ? `${label} — ${action}` : label);
      choice.title = selected ? action : "";
    });
  }

  function advancePreview() {
    showPreview(adjacentIndex(selectedIndex, 1), 1, false);
  }

  function syncPreviewProgress() {
    if (!previewProgress) return;

    if (!autoplay || document.hidden) {
      if (previewProgress.playState !== "finished") previewProgress.pause();
    } else if (previewProgress.playState === "finished") {
      advancePreview();
    } else {
      previewProgress.play();
    }
  }

  function setPreviewAutoplay(enabled) {
    autoplay = enabled;
    selectPreview(selectedIndex);
    syncPreviewProgress();
  }

  function startPreviewProgress() {
    if (pendingImage || finishSlide || previewProgress) return;

    const bar = progressBars[selectedIndex];
    if (typeof bar.animate !== "function") return;
    const animation = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: previewHoldDuration,
      fill: "both"
    });
    previewProgress = animation;
    animation.onfinish = () => {
      if (previewProgress === animation && autoplay && !document.hidden) advancePreview();
    };
    syncPreviewProgress();
  }

  function animateSpring(element, keyframe, duration = springDuration) {
    return element.animate(springProgress.map(keyframe), { duration, fill: "both" });
  }

  function animatePreviewVisibility(element, entering) {
    return animateSpring(element, progress => {
      const visible = Math.min(1, Math.max(0, progress));
      const opacity = entering ? visible : 1 - visible;
      const scale = minimumPreviewScale + (1 - minimumPreviewScale) * opacity;
      return { opacity, transform: `scale(${scale})` };
    }, previewTransitionDuration);
  }

  function updateLanguageHighlight(animate = false) {
    const button = languageButtons.find(option => option.dataset.language === language);
    const target = button.getBoundingClientRect();
    const origin = languageNav.getBoundingClientRect().left + languageNav.clientLeft;
    const x = target.left - origin;
    const current = animate && !reducedMotion.matches && typeof languageHighlight.animate === "function"
      ? languageHighlight.getBoundingClientRect()
      : null;

    languageAnimation?.cancel();
    languageAnimation = undefined;
    languageHighlight.style.transform = `translateX(${x}px)`;
    languageHighlight.style.width = `${target.width}px`;
    languageNav.dataset.highlight = "";

    if (current) {
      const start = current.left - origin;
      languageAnimation = animateSpring(languageHighlight, progress => ({
        transform: `translateX(${start + (x - start) * progress}px)`,
        width: `${current.width + (target.width - current.width) * progress}px`
      }));
    }
  }

  function replacePreview(incoming, direction) {
    finishSlide?.();
    const outgoing = image;
    image = incoming;

    if (!direction || reducedMotion.matches || typeof previewTrack.animate !== "function") {
      outgoing.replaceWith(incoming);
      return;
    }

    outgoing.setAttribute("aria-hidden", "true");
    previewTrack.insertBefore(incoming, direction < 0 ? outgoing : null);
    const animation = animateSpring(previewTrack, progress => {
      const position = direction < 0 ? progress - 1 : -progress;
      return { transform: `translateX(calc((100% + var(--preview-gap)) * ${position}))` };
    }, previewTransitionDuration);
    const outgoingAnimation = animatePreviewVisibility(outgoing, false);
    const incomingAnimation = animatePreviewVisibility(incoming, true);
    const finish = () => {
      if (finishSlide !== finish) return;
      finishSlide = undefined;
      outgoing.remove();
      animation.cancel();
      outgoingAnimation.cancel();
      incomingAnimation.cancel();
    };
    finishSlide = finish;
    animation.onfinish = () => {
      if (finishSlide !== finish) return;
      finish();
      startPreviewProgress();
    };
  }

  async function showPreview(index, direction = 0, announce = true) {
    previewProgress?.cancel();
    previewProgress = undefined;
    selectPreview(index);
    pendingImage = undefined;
    const [label, alt] = languages[language].previews[index];
    const path = `./assets/${language}/${previewFiles[index]}.webp`;
    if (image.getAttribute("src") === path) {
      previewStatus.textContent = announce ? label : "";
      startPreviewProgress();
      return;
    }

    const incoming = new Image();
    incoming.alt = alt;
    pendingImage = incoming;
    incoming.src = path;
    try {
      await incoming.decode();
    } catch {
      if (pendingImage === incoming) {
        pendingImage = undefined;
        selectPreview(displayedIndex);
        previewStatus.textContent = announce ? languages[language].previews[displayedIndex][0] : "";
        startPreviewProgress();
      }
      return;
    }

    if (pendingImage !== incoming) return;
    pendingImage = undefined;
    displayedIndex = index;
    replacePreview(incoming, direction);
    previewStatus.textContent = announce ? label : "";
    startPreviewProgress();
  }

  function adjacentIndex(index, direction) {
    return (index + direction + choices.length) % choices.length;
  }

  function applyLanguage(nextLanguage) {
    language = nextLanguage;
    const copy = languages[language];
    document.documentElement.lang = language;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelector('meta[property="og:title"]').content = copy.title;
    document.querySelector('meta[property="og:description"]').content = copy.description;
    document.getElementById("app-name").textContent = copy.appName;
    features.forEach((feature, index) => {
      const [title, description] = copy.features[index];
      feature.querySelector("strong").textContent = title;
      feature.querySelector("p").textContent = description;
    });

    if (downloadBadge.getAttribute("src") !== copy.badge) downloadBadge.src = copy.badge;
    downloadBadge.alt = copy.download;
    languageNav.setAttribute("aria-label", copy.language);
    languageButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    preview.setAttribute("aria-label", copy.preview);
    picker.setAttribute("aria-label", copy.choose);
    previousButton.setAttribute("aria-label", copy.previous);
    nextButton.setAttribute("aria-label", copy.next);
    showPreview(selectedIndex);
  }

  languageButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.language === language) return;
      applyLanguage(button.dataset.language);
      updateLanguageHighlight(true);
      try {
        localStorage.setItem(languageKey, language);
      } catch {
        // The active language still works for this visit.
      }
      try {
        const url = new URL(location.href);
        url.searchParams.set("lang", language);
        history.replaceState(null, "", url);
      } catch {
        // A file preview can disallow changing the URL.
      }
    });
  });

  choices.forEach((choice, index) => {
    choice.addEventListener("click", () => {
      if (index === selectedIndex) setPreviewAutoplay(!autoplay);
      else showPreview(index, Math.sign(index - selectedIndex));
    });
  });

  previousButton.addEventListener("click", () => showPreview(adjacentIndex(selectedIndex, -1), -1));
  nextButton.addEventListener("click", () => showPreview(adjacentIndex(selectedIndex, 1), 1));
  picker.addEventListener("keydown", event => {
    const focusedIndex = choices.indexOf(event.target);
    const index = focusedIndex < 0 ? selectedIndex : focusedIndex;
    let next;
    let direction;
    switch (event.key) {
      case "ArrowLeft":
        next = adjacentIndex(index, -1);
        direction = -1;
        break;
      case "ArrowRight":
        next = adjacentIndex(index, 1);
        direction = 1;
        break;
      case "Home":
        next = 0;
        direction = Math.sign(next - selectedIndex);
        break;
      case "End":
        next = choices.length - 1;
        direction = Math.sign(next - selectedIndex);
        break;
      default:
        return;
    }
    event.preventDefault();
    if (next !== selectedIndex) showPreview(next, direction);
    if (focusedIndex >= 0) choices[next].focus();
  });

  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) return;
    setPreviewAutoplay(false);
    finishSlide?.();
    startPreviewProgress();
    updateLanguageHighlight();
  });
  document.addEventListener("visibilitychange", syncPreviewProgress);
  window.addEventListener("scroll", updateHeaderSurface, { passive: true });
  window.addEventListener("pageshow", updateHeaderSurface);
  updateHeaderSurface();
  portraitLayout.addEventListener("change", updateProductOrder);
  updateProductOrder();
  applyLanguage(preferredLanguage());
  languageNav.hidden = false;
  picker.hidden = false;
  updateLanguageHighlight();

  if (typeof ResizeObserver === "function") {
    const languageResizeObserver = new ResizeObserver(() => updateLanguageHighlight());
    languageButtons.forEach(button => languageResizeObserver.observe(button));
  }
})();
