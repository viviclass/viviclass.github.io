import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";

// 品牌名稱：只要改這一行，整頁同步更新
const BRAND = "薇光自動化";
const TITLE = `${BRAND} AI 行銷自動化`;
const DESCRIPTION =
  "薇光自動化幫講師、業務與行銷人員搭建 AI 行銷自動化漏斗：線上課程自動開通、EDM 電子報、AI 行銷機器人、線上預約、電子名片與形象官網。立即報名免費說明會。";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const year = new Date().getFullYear();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = (key: string) => String(data.get(key) ?? "").trim();
    let msg = "";
    if (!v("name")) msg = "請填寫姓名";
    else if (!/^09\d{2}-?\d{3}-?\d{3}$/.test(v("phone").replace(/\s/g, "")))
      msg = "請填寫正確的手機號碼（例如 0912345678）";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("email"))) msg = "請填寫正確的 Email";
    else if (!v("slot")) msg = "請選擇報名場次";
    else if (!v("role")) msg = "請選擇你的身分";
    else if (!data.get("agree")) msg = "請勾選同意接收通知";
    setError(msg);
    if (msg) return;
    setSent(true);
    formRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  return (
    <div className="vg">
      <nav>
        <div className="wrap">
          <a className="logo" href="#top"><span className="brand">{BRAND}</span><small className="sub">viviclass</small></a>
          <div className="links">
            <a href="#course">課程系統</a>
            <a href="#modules">全套功能</a>
            <a href="#service">代建流程</a>
            <a href="#about">關於 ViVi</a>
            <a href="#faq">常見問題</a>
          </div>
          <a className="btn" href="#signup">報名說明會</a>
        </div>
      </nav>

      <header className="band hero" id="top">
        <div className="wrap top">
          <h1><span>你專心教課，</span><span>招生、開課、追蹤</span><span>交給自動化。</span></h1>
          <div className="side">
            <p className="lead"><span className="brand">{BRAND}</span> 用一套系統，把廣告、官網、預約、報名付款、課程開通、EDM 與 AI 機器人全部串起來。我們幫你從頭搭建好，你只要負責把課教好。</p>
            <div className="ctas">
              <a className="btn" href="#signup">免費報名說明會</a>
              <a className="btn ghost" href="#course">看課程系統怎麼運作</a>
            </div>
            <p className="who">ViVi 老師｜薇光AI課堂創辦人</p>
          </div>
        </div>
        <div className="flowband">
          <div className="wrap">
            <div className="cap"><span>一位學員從看到廣告到開始上課，全程自動接住</span><span>你不用半夜手動開通</span></div>
            <ol className="flow">
              <span className="dot" aria-hidden="true"></span>
              <li><div className="ic"><svg viewBox="0 0 24 24"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg></div><b>廣告曝光</b><small>精準觸及想學的人</small></li>
              <li><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h6M7 16h4"/></svg></div><b>形象官網</b><small>建立專業信任</small></li>
              <li><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/></svg></div><b>線上預約</b><small>說明會、諮詢自動排程</small></li>
              <li><div className="ic"><svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/></svg></div><b>報名付款</b><small>線上收款不用對帳</small></li>
              <li className="hot"><div className="ic"><svg viewBox="0 0 24 24"><path d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3z"/><path d="M18 8h2v11M8 10h6M8 13h4"/></svg></div><b>課程自動開通</b><small>付款完成，帳號立即開好</small></li>
              <li><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></div><b>EDM 追蹤</b><small>提醒上課、推下一堂課</small></li>
              <li><div className="ic"><svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg></div><b>AI 行銷機器人</b><small>24 小時回覆提問</small></li>
            </ol>
          </div>
        </div>
      </header>

      <section className="band">
        <div className="wrap pains">
          <div>
            <h2>想當講師，卻被行政雜事綁住？</h2>
            <p className="lead" style={{ marginTop: "16px" }}>很多老師的專業沒問題，卡住的是招生和後台。這些事情，其實都可以交給系統。</p>
          </div>
          <ul className="plist">
            <li><span className="x">✕</span><span>學員付完款，還要一個一個手動開帳號、寄連結</span></li>
            <li><span className="x">✕</span><span>私訊問課程的人很多，回不完，回慢了就流失</span></li>
            <li><span className="x">✕</span><span>上完一堂課就斷了聯繫，不知道怎麼推下一堂</span></li>
            <li><span className="x">✕</span><span>官網、報名表、收款、Email 各用一套工具，資料散落各處</span></li>
            <li><span className="x ok">✓</span><span><b><span className="brand">{BRAND}</span> 幫你用一套系統全部串起來，學員自動被接住，你把時間留給教學。</b></span></li>
          </ul>
        </div>
      </section>

      <section className="band course" id="course">
        <div className="wrap grid">
          <div>
            <h2>線上課程管理系統：付款完成，課程就自動開通</h2>
            <p className="lead" style={{ marginTop: "16px" }}>這是講師最需要的核心。課程內容放上去，報名、收款、開通、通知整條自動跑完。</p>
            <div className="feats">
              <div className="feat"><div className="n"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></div><div><h3>自動開通課程</h3><p>學員付款後，系統立即建立帳號、開放對應課程，並寄出登入資訊。</p></div></div>
              <div className="feat"><div className="n"><svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6"/></svg></div><div><h3>學習進度一目了然</h3><p>章節、影片、講義集中管理，看得到每位學員的上課進度。</p></div></div>
              <div className="feat"><div className="n"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></div><div><h3>自動追蹤與再行銷</h3><p>沒登入的學員自動提醒；上完課的學員，自動收到下一堂課的邀請。</p></div></div>
              <div className="feat"><div className="n"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg></div><div><h3>課程銷售頁一起做好</h3><p>課程介紹頁、報名表與收款頁同一套系統，不用東拼西湊。</p></div></div>
            </div>
          </div>
          <div className="mock" aria-label="課程自動開通流程示意畫面">
            <div className="bar"><i></i><i></i><i></i><span>新學員報名通知</span></div>
            <ol>
              <li className="done"><time>21:03</time><span className="pip"></span><div><b>王小姐完成付款</b><small>「講師入門班」線上刷卡</small></div></li>
              <li className="done"><time>21:03</time><span className="pip"></span><div><b>課程帳號已自動開通</b><small>開放 12 堂課程與講義下載</small></div></li>
              <li className="done"><time>21:04</time><span className="pip"></span><div><b>歡迎信已寄出</b><small>附登入連結與上課指南</small></div></li>
              <li><time>3 天後</time><span className="pip"></span><div><b>學習提醒 EDM</b><small>若尚未登入，自動再提醒一次</small></div></li>
              <li><time>完課後</time><span className="pip"></span><div><b>進階班邀請</b><small>依學習進度推薦下一堂課</small></div></li>
            </ol>
            <div className="foot">畫面為流程示意，人名與課程皆為範例</div>
          </div>
        </div>
      </section>

      <section className="band" id="modules">
        <div className="wrap">
          <h2>一套系統，行銷需要的都在這裡</h2>
          <p className="lead" style={{ marginTop: "14px" }}>不用再每個月付好幾套軟體的錢。依你的身分與目標，挑選需要的模組組合。</p>
          <div className="mods">
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><path d="M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3z"/><path d="M18 8h2v11"/></svg></div><h3>線上課程系統</h3><p>上架課程、自動開通、管理學員與進度。</p><span className="for">適合：講師、顧問、教練</span></div>
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></div><h3>EDM 電子行銷</h3><p>名單分眾、自動化信件序列，讓每封信在對的時間送到對的人。</p><span className="for">適合：所有需要經營名單的人</span></div>
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/></svg></div><h3>AI 行銷機器人</h3><p>自動回覆常見問題、收集名單、引導預約，下班時間也不漏接詢問。</p><span className="for">適合：私訊量大的品牌與講師</span></div>
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4"/></svg></div><h3>線上預約系統</h3><p>諮詢、說明會、一對一課程，讓客戶自己選時段，自動寄確認與提醒。</p><span className="for">適合：顧問、教練、服務業</span></div>
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="8.5" cy="12" r="2"/><path d="M13 10h5M13 14h3"/></svg></div><h3>業務電子名片</h3><p>一張連結就能展示服務、聯絡方式與預約按鈕，見完客戶馬上留下名單。</p><span className="for">適合：業務、保險、房仲</span></div>
            <div className="mod"><div className="ic"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h6M7 16h4"/></svg></div><h3>個人形象官網</h3><p>專業、好更新的個人品牌網站，結合表單與自動化，訪客直接變名單。</p><span className="for">適合：行銷人員、個人品牌</span></div>
          </div>
        </div>
      </section>

      <section className="band aud">
        <div className="wrap">
          <h2>不同角色，各自的自動化漏斗</h2>
          <p className="lead" style={{ marginTop: "14px" }}>我們依照你的工作型態設計流程，而不是把一套範本硬套給每個人。</p>
          <div className="roles">
            <div className="role main"><span className="tag">首波重點對象</span><h3>想成為講師的老師</h3><ul><li>課程銷售頁與報名收款</li><li>付款後課程自動開通</li><li>EDM 學習提醒與進階課推薦</li><li>AI 機器人回覆課程問題</li></ul></div>
            <div className="role"><span className="tag">業務工作者</span><h3>需要快速建立信任</h3><ul><li>個人電子名片</li><li>線上預約洽談時段</li><li>見面後自動跟進訊息</li><li>名單集中管理</li></ul></div>
            <div className="role"><span className="tag">行銷人員</span><h3>需要專業門面</h3><ul><li>個人形象官網</li><li>名單收集表單</li><li>EDM 自動化序列</li><li>AI 行銷機器人</li></ul></div>
          </div>
        </div>
      </section>

      <section className="band" id="service">
        <div className="wrap">
          <h2>全程代建，整條流程幫你接好</h2>
          <p className="lead" style={{ marginTop: "14px" }}>不用自己研究系統、看教學影片摸索。從規劃到上線，我們陪你走完。</p>
          <ol className="steps">
            <li><div className="k"><i></i><s></s></div><h3>需求諮詢</h3><p>了解你的課程、服務與目標客群。</p></li>
            <li><div className="k"><i></i><s></s></div><h3>規劃漏斗</h3><p>畫出學員從認識你到成交的完整路徑。</p></li>
            <li><div className="k"><i></i><s></s></div><h3>系統搭建</h3><p>官網、課程、預約、名片等頁面一次建好。</p></li>
            <li><div className="k"><i></i><s></s></div><h3>自動化串接</h3><p>付款、開通、EDM、AI 機器人全部接上。</p></li>
            <li><div className="k"><i></i><s></s></div><h3>上線陪跑</h3><p>測試流程、教你使用，上線後持續調整。</p></li>
          </ol>
        </div>
      </section>

      <section className="band sess" id="signup">
        <div className="wrap grid">
          <div className="info">
            <h2>免費線上說明會</h2>
            <p className="lead">一場說明會，帶你看懂講師的自動化招生流程，現場示範課程自動開通怎麼運作。</p>
            <dl className="facts">
              <dt>場次</dt><dd><span className="nw">12/30（三）</span>、<span className="nw">1/13（三）</span>，兩場內容相同，擇一參加</dd>
              <dt>時間</dt><dd><span className="nw">下午 2:00</span>（兩場相同）</dd>
              <dt>形式</dt><dd><span className="tbd">線上／實體待確認</span></dd>
              <dt>費用</dt><dd><span className="tbd">待確認</span></dd>
              <dt>講者</dt><dd>ViVi 老師｜薇光AI課堂創辦人</dd>
            </dl>
            <div>
              <h3 style={{ marginBottom: "10px" }}>說明會你會了解</h3>
              <ul className="learn">
                <li>講師從廣告到開課的完整自動化漏斗長什麼樣子</li>
                <li>現場示範：學員付款後，課程如何自動開通</li>
                <li>EDM 與 AI 行銷機器人如何幫你持續成交</li>
                <li>業務電子名片、形象官網與線上預約的應用</li>
                <li>全程代建服務的合作方式</li>
              </ul>
            </div>
          </div>
          <form ref={formRef} className={sent ? "sent" : undefined} noValidate onSubmit={handleSubmit}>
            <div className="fields">
              <h3>立即報名說明會</h3>
              <div className="two">
                <label htmlFor="name">姓名 <em>*</em><input id="name" name="name" autoComplete="name" required /></label>
                <label htmlFor="phone">手機 <em>*</em><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></label>
              </div>
              <div className="two">
                <label htmlFor="email">Email <em>*</em><input id="email" name="email" type="email" autoComplete="email" required /></label>
                <label htmlFor="line">LINE ID<input id="line" name="line" /></label>
              </div>
              <label htmlFor="slot">報名場次 <em>*</em>
                <select id="slot" name="slot" required defaultValue="">
                  <option value="">請選擇場次</option>
                  <option>12/30（三）下午 2:00</option>
                  <option>1/13（三）下午 2:00</option>
                </select>
              </label>
              <label htmlFor="role">你的身分 <em>*</em>
                <select id="role" name="role" required defaultValue="">
                  <option value="">請選擇</option>
                  <option>想成為講師／已是講師</option>
                  <option>業務工作者</option>
                  <option>行銷人員</option>
                  <option>品牌／企業主</option>
                  <option>其他</option>
                </select>
              </label>
              <label htmlFor="need">最想用自動化解決什麼？<textarea id="need" name="need" placeholder="例如：學員付款後還要手動開課、私訊回不完" /></label>
              <label className="check" htmlFor="agree"><input id="agree" name="agree" type="checkbox" required /><span>我同意接收說明會通知與相關資訊</span></label>
              <p className="err" role="alert">{error}</p>
              <button className="btn" type="submit">送出報名</button>
              <p className="note">此表單為版型示意，正式上線前會串接系統表單與自動回覆流程。</p>
            </div>
            <div className="thanks" aria-live="polite">
              <h3>收到你的報名了！</h3>
              <p>說明會前我們會寄送通知與上課連結，請留意 Email 與簡訊。</p>
            </div>
          </form>
        </div>
      </section>

      <section className="band" id="about">
        <div className="wrap about">
          <div className="avatar" aria-hidden="true">ViVi</div>
          <div className="bio">
            <h2>關於 ViVi 老師</h2>
            <p className="role2">薇光AI課堂創辦人｜AI生活導演</p>
            <p className="hl">從三寶媽到AI講師，用68天開啟人生新的可能。</p>
            <p>我是ViVi，曾經從事科技業務，後來將八年時光投入家庭，陪伴三個孩子成長。</p>
            <p>我曾經努力學習短影音拍攝與剪輯，卻常因照顧孩子，無法穩定創作。</p>
            <p>直到2026年2月28日，我開始接觸生成式AI，才發現原來不用具備程式背景，也能透過AI將自己的創意變成作品。</p>
            <p>開始學習的第68天，我迎來人生第一次線上AI課程分享；同年6月14日，我正式站上實體講台，實現成為講師的夢想。</p>
            <p>從AI圖像、影片創作，到職場應用、AI自動化與親子教育，我持續累積實戰經驗，並創立「薇光AI課堂」。</p>
            <p>目前線上與實體課程累積超過3,000學習人次。</p>
            <p className="hl">現在，我希望把這段從零開始的經驗，轉化成簡單、好理解、真正能操作的AI課程。</p>
            <p>無論你是完全沒有基礎的初學者、想提升工作效率的上班族，或希望重新培養一項能力的媽媽，都能從自己的需求開始學習。</p>
            <p className="hl">我從零開始，也想陪更多人從零開始。</p>
            <p className="sign">用AI，替生活留一點光。</p>
          </div>
        </div>
      </section>

      <section className="band" id="faq" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <h2>常見問題</h2>
          <div className="faq">
            <details><summary>我完全不懂技術，也能用嗎？</summary><p>可以。我們提供全程代建，系統搭建與自動化串接都由我們完成，上線前會教你日常操作。</p></details>
            <details><summary>我還沒有課程，可以先參加說明會嗎？</summary><p>可以。說明會會從講師的招生流程講起，正在規劃課程的老師也很適合先來了解。</p></details>
            <details><summary>只需要電子名片或形象官網，可以單獨做嗎？</summary><p>可以依需求挑選模組，詳細方案會在說明會中說明。</p></details>
            <details><summary>費用怎麼計算？</summary><p>依你需要的模組與流程複雜度而定，說明會中會完整介紹合作方式。</p></details>
          </div>
        </div>
      </section>

      <section className="band final">
        <div className="wrap">
          <h2>讓系統替你招生，你專心當個好講師</h2>
          <p>名額有限，先報名說明會，看看自動化能為你省下多少時間。</p>
          <a className="btn" href="#signup">免費報名說明會</a>
        </div>
      </section>

      <footer className="band" style={{ paddingBlock: "36px" }}>
        <div className="wrap">
          <div><span className="brand">{BRAND}</span><br />viviclass｜AI 行銷自動化｜Vivi</div>
          <div>聯絡方式：<span className="tbd">LINE／Email 待補</span><br />© {year} <span className="brand">{BRAND}</span></div>
        </div>
      </footer>
    </div>
  );
}
