const translations = {
 en: {
  subtitle:"Analysis workspace",demoMode:"DEMO MODE",overview:"MARKET OVERVIEW",dashboard:"Trading dashboard",
  intro:"Signals and analysis workspace. Live broker connection is not enabled yet.",connectionPending:"MT5 connection pending",
  accountBalance:"Account balance",floatingPnl:"Floating P/L",openPositions:"Open positions",notConnected:"Not connected",
  demoOnly:"Demo display only",signals:"SIGNALS",latestSignals:"Latest signals",sample:"SAMPLE",
  noSignals:"No verified signals yet",noSignalsDesc:"Signals will appear here after the analysis engine and reliable market data feed are connected.",
  watchlist:"WATCHLIST",markets:"Markets",awaitingFeed:"Awaiting data",risk:"RISK CONTROL",safetySettings:"Safety settings",
  riskPerTrade:"Risk per trade",dailyLossLimit:"Daily loss limit",maxPositions:"Maximum positions",martingale:"Martingale",
  disabled:"Disabled",riskNotice:"These are initial safeguards, not permission to trade. Real trading stays locked until demo testing is completed.",
  automation:"AUTOMATION",autoTrading:"Automatic trading",lockedDesc:"Execution is locked. This version is an interface prototype only.",
  executionLocked:"EXECUTION LOCKED",footerNote:"No live prices · No orders · Prototype"
 },
 fa: {
  subtitle:"محیط تحلیل بازار",demoMode:"حالت آزمایشی",overview:"نمای کلی بازار",dashboard:"داشبورد معاملات",
  intro:"محیط تحلیل و سیگنال؛ اتصال زنده به بروکر هنوز فعال نشده است.",connectionPending:"در انتظار اتصال MT5",
  accountBalance:"موجودی حساب",floatingPnl:"سود و زیان شناور",openPositions:"معاملات باز",notConnected:"متصل نیست",
  demoOnly:"صرفاً نمایش آزمایشی",signals:"سیگنال‌ها",latestSignals:"آخرین سیگنال‌ها",sample:"نمونه",
  noSignals:"هنوز سیگنال تأییدشده‌ای وجود ندارد",noSignalsDesc:"پس از اتصال موتور تحلیل و منبع معتبر داده بازار، سیگنال‌ها در این قسمت نمایش داده می‌شوند.",
  watchlist:"دیده‌بان",markets:"بازارها",awaitingFeed:"در انتظار داده",risk:"کنترل ریسک",safetySettings:"تنظیمات ایمنی",
  riskPerTrade:"ریسک هر معامله",dailyLossLimit:"حد ضرر روزانه",maxPositions:"حداکثر معاملات هم‌زمان",martingale:"مارتینگل",
  disabled:"غیرفعال",riskNotice:"این موارد محدودیت‌های اولیه هستند، نه مجوز معامله. تا پایان آزمایش حساب دمو، معاملات واقعی قفل می‌مانند.",
  automation:"معامله خودکار",autoTrading:"اجرای خودکار معاملات",lockedDesc:"اجرای سفارش قفل است. این نسخه فقط نمونه اولیه رابط کاربری است.",
  executionLocked:"اجرای معامله قفل است",footerNote:"بدون قیمت زنده · بدون سفارش · نسخه آزمایشی"
 }
};
let lang = localStorage.getItem("fat-lang") || "en";
function applyLanguage(){
 document.documentElement.lang = lang;
 document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.dataset.i18n; if(translations[lang][key]) el.textContent=translations[lang][key];
 });
 document.getElementById("langBtn").textContent = lang === "en" ? "فارسی" : "English";
 document.getElementById("subtitle").textContent = translations[lang].subtitle;
}
document.getElementById("langBtn").addEventListener("click",()=>{
 lang = lang === "en" ? "fa" : "en";
 localStorage.setItem("fat-lang",lang); applyLanguage();
});
applyLanguage();
if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
