import { useState, useRef } from "react";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700;1,900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Space Grotesk',sans-serif;background:#f5f0e8;color:#111;overflow-x:hidden}

/* ─── NAV ─── */
.nav1{
  position:fixed;top:0;left:0;right:0;z-index:200;
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 52px;background:#1e3d2e;
}
.nav-brand{
  font-family:'Playfair Display',serif;font-size:17px;font-weight:700;
  display:flex;align-items:center;gap:6px;text-decoration:none;color:#f5f0e8;
}
.nav-star{color:#e8622a}
.nav-links{display:flex;align-items:center;gap:26px}
.nav-links a{font-size:13px;color:rgba(245,240,232,.82);text-decoration:none;letter-spacing:.04em;transition:opacity .15s}
.nav-links a:hover{opacity:.5}
.btn-cta{
  background:#f5a623;color:#111;font-size:11.5px;font-weight:700;
  padding:8px 18px;border-radius:999px;text-decoration:none;white-space:nowrap;
  transition:transform .15s;
}
.btn-cta:hover{transform:scale(1.04)}

/* ─── HERO ─── */
.hero{
  min-height:100vh;background:#1e3d2e;
  display:grid;grid-template-columns:42% 58%;
  padding-top:52px;overflow:hidden;position:relative;
}
.hero-left{
  display:flex;align-items:flex-end;padding:56px 0 0 52px;
}
.hero-photo-outer{
  width:270px;height:350px;flex-shrink:0;z-index:3;overflow:hidden;position:relative;
}
.hero-photo-bg{
  width:100%;height:100%;
  background-size:cover;background-position:center top;background-repeat:no-repeat;
  background-color:#c8622a;
}
.hero-right{
  display:flex;flex-direction:column;justify-content:center;
  padding:80px 52px 80px 24px;position:relative;z-index:2;
}
.hero-word{
  font-family:'Playfair Display',serif;
  font-size:clamp(70px,10vw,100px);
  font-weight:900;color:#f5f0e8;line-height:.86;letter-spacing:-.025em;
}
.hero-echo{
  font-family:'Playfair Display',serif;font-weight:900;
  color:transparent;-webkit-text-stroke:1px rgba(245,166,35,.2);
  display:block;white-space:nowrap;line-height:.88;letter-spacing:-.025em;
}
.he1{font-size:clamp(44px,6.5vw,90px);margin-top:4px}
.he2{font-size:clamp(36px,5.2vw,72px);margin-top:2px}
.he3{font-size:clamp(30px,4.8vw,68px);margin-top:2px}
.hero-social{
  margin-top:auto;padding-top:32px;
  display:flex;flex-direction:column;gap:1px;
}
.hero-social p{font-size:12px;color:#f5f0e8;opacity:.6;line-height:2.1;letter-spacing:.05em}

/* hero bottom strip */
.hero-strip{
  grid-column:1/-1;background:#111;
  padding:18px 52px;
  display:grid;grid-template-columns:1fr auto 1fr;
  align-items:center;gap:20px;position:relative;
}
.hero-desc{font-size:11px;color:#f5f0e8;line-height:1.9;opacity:.62;max-width:240px}

.scroll-pill{
  position:absolute;top:-40px;left:50%;transform:translateX(-50%);
  width:80px;height:80px;border-radius:50%;
  background:#f5a623;color:#111;border:none;cursor:pointer;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  font-size:9.5px;font-weight:700;letter-spacing:.07em;line-height:1.4;text-align:center;
  box-shadow:0 4px 16px rgba(0,0,0,.3);transition:transform .2s;z-index:10;
}
.scroll-pill:hover{transform:translateX(-50%) scale(1.06)}

/* ═══════════════════════════
   CV BLOCK  (2-col like screenshot)
   Left = cream  |  Right = dark green
   ═══════════════════════════ */
.cv-wrap{
  display:grid;
  grid-template-columns:1fr 1fr;
}

/* LEFT */
.cv-left{
  background:#f5f0e8;
  padding:48px 44px 52px 52px;
}
.cv-name{
  font-family:'Playfair Display',serif;
  font-size:clamp(38px,4.8vw,64px);font-weight:900;color:#111;
  line-height:.92;margin-bottom:8px;
}
.cv-role{
  font-size:12px;font-weight:700;color:#e8622a;
  letter-spacing:.14em;text-transform:uppercase;margin-bottom:14px;
}
.cv-bio{font-size:12px;line-height:1.78;color:#555;margin-bottom:18px}
.cv-link{
  display:inline-flex;align-items:center;gap:7px;
  background:#e8622a;color:#fff;font-size:11.5px;font-weight:600;
  padding:8px 18px;border-radius:999px;text-decoration:none;
  margin-bottom:32px;transition:transform .15s;
}
.cv-link:hover{transform:scale(1.03)}

/* section titles */
.sec-y{
  font-family:'Playfair Display',serif;
  font-size:clamp(19px,2.1vw,26px);font-weight:700;
  color:#f5a623;margin-bottom:12px;
}
.sec-b{
  font-family:'Playfair Display',serif;
  font-size:clamp(19px,2.1vw,26px);font-weight:700;
  color:#111;margin-bottom:12px;
}

/* timeline rows */
.tl{display:flex;flex-direction:column;gap:12px;margin-bottom:24px}
.tl-row{display:flex;gap:11px;align-items:flex-start}
.dia{width:9px;height:9px;flex-shrink:0;transform:rotate(45deg);margin-top:4px}
.dia-r{background:#e8622a}
.tl-yr{font-size:11.5px;font-weight:700;color:#111;min-width:72px;line-height:1.5}
.tl-h{font-size:12.5px;font-weight:700;color:#111;line-height:1.35}
.tl-p{font-size:11px;color:#777;line-height:1.5;margin-top:2px}

/* yellow experience box */
.exp-box{background:#f5a623;padding:22px 24px;border-radius:4px;margin-bottom:24px}
.exp-box-title{
  font-family:'Playfair Display',serif;
  font-size:clamp(19px,2.1vw,24px);font-weight:700;color:#111;margin-bottom:6px;
}
.exp-date{font-size:11px;font-weight:600;color:rgba(0,0,0,.55);font-style:italic;margin-bottom:12px}
.exp-bullets{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.exp-bullet{display:flex;gap:6px;align-items:flex-start;font-size:11px;color:rgba(0,0,0,.6);line-height:1.5}
.exp-bullet b{flex-shrink:0;margin-top:1px;font-weight:700;color:#111}
.htags{display:flex;flex-wrap:wrap;gap:5px}
.htag{background:#111;color:#f5f0e8;font-size:10.5px;font-weight:600;padding:4px 11px;border-radius:999px}

/* RIGHT */
.cv-right{
  background:#1e3d2e;
  display:flex;flex-direction:column;
  position:relative;
}
/* photo zone */
.photo-zone{
  position:relative;height:310px;overflow:visible;flex-shrink:0;
}
.photo-img{
  position:absolute;right:44px;top:0;
  width:190px;height:270px;
  object-fit:cover;object-position:center top;
  z-index:3;display:block;
}
.photo-placeholder{
  position:absolute;right:44px;top:0;width:190px;height:270px;
  background:#2d5a40;z-index:3;
  display:flex;align-items:center;justify-content:center;
  font-size:11px;color:rgba(245,240,232,.3);letter-spacing:.1em;
}
.badge{
  position:absolute;border-radius:999px;
  background:#f5a623;color:#111;
  font-size:11px;font-weight:700;padding:7px 14px;
  white-space:nowrap;z-index:6;box-shadow:0 2px 8px rgba(0,0,0,.2);
}
.b-dob{top:24px;left:24px}
.b-nat{top:160px;right:12px}

/* contact card */
.contact-card{
  position:absolute;bottom:-24px;left:24px;z-index:5;
  background:#111;color:#f5f0e8;
  padding:16px 20px;border-radius:4px;min-width:180px;
  box-shadow:0 6px 20px rgba(0,0,0,.35);
}
.contact-card h4{
  font-family:'Playfair Display',serif;
  font-size:18px;font-weight:700;color:#f5a623;margin-bottom:10px;
}
.contact-card p{font-size:11px;line-height:2;opacity:.82}

/* right content */
.cv-rc{
  padding:52px 32px 48px 24px;
  margin-top:32px;
}
/* watermark */
.wm{overflow:hidden;margin-bottom:6px}
.wm-line{
  font-family:'Playfair Display',serif;
  font-size:clamp(46px,6vw,80px);font-weight:900;
  color:transparent;-webkit-text-stroke:1px rgba(245,240,232,.1);
  display:block;line-height:.86;letter-spacing:.04em;white-space:nowrap;user-select:none;
}

/* skills */
.sk-title{
  font-family:'Playfair Display',serif;
  font-size:clamp(17px,1.9vw,23px);font-weight:700;
  color:#f5a623;margin-bottom:12px;
}
.sk-label{
  font-size:10.5px;font-weight:700;color:rgba(245,240,232,.5);
  letter-spacing:.08em;text-transform:uppercase;margin-bottom:7px;
}
.sw-row{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px}
.sw-box{
  width:38px;height:38px;border-radius:7px;
  display:flex;align-items:center;justify-content:center;
  font-size:10px;font-weight:800;color:#fff;
}
.sw-note{font-size:10px;color:rgba(245,240,232,.38);margin-bottom:14px}
.code-note{font-size:10px;color:rgba(245,240,232,.38);margin-bottom:5px}
.code-list{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px}
.code-list span{font-size:11.5px;color:rgba(245,240,232,.75)}
.pills{display:flex;flex-direction:column;flex-wrap:wrap;gap:20px;margin-bottom:20px}
.pill{
  background:rgba(245,240,232,.1);color:#f5f0e8;
  font-size:11px;font-weight:500;padding:5px 13px;border-radius:999px;
  border:1px solid rgba(245,240,232,.15);
}
.g-title{
  font-family:'Playfair Display',serif;
  font-size:clamp(17px,1.9vw,23px);font-weight:700;
  color:#f5f0e8;margin-bottom:10px;
}
.lang-row{display:flex;gap:24px;flex-wrap:wrap;margin-bottom:20px}
.lang-n{font-size:13.5px;font-weight:700;color:#f5f0e8}
.lang-l{font-size:11px;color:rgba(245,240,232,.5);margin-top:2px}
.hob-row{display:flex;gap:16px;flex-wrap:wrap}
.hob-item{display:flex;flex-direction:column;align-items:center;gap:5px}
.hob-circle{
  width:48px;height:48px;border-radius:50%;
  background:#f5a623;display:flex;align-items:center;justify-content:center;font-size:20px;
}
.hob-txt{font-size:9.5px;text-align:center;color:rgba(245,240,232,.58);max-width:52px;line-height:1.3}

/* ─── CONTENTS SECTION ─── */
.contents{
  background:#1e3d2e;
  padding:52px 52px 60px;
}
.contents-title{
  font-family:'Playfair Display',serif;
  font-size:clamp(28px,3.5vw,48px);font-weight:700;
  color:#f5a623;margin-bottom:36px;
  display:flex;align-items:center;gap:12px;
}
.contents-title::before{content:"✦";color:#f5a623;font-size:0.7em}
.contents-grid{
  display:grid;grid-template-columns:repeat(4,1fr);gap:0;
}
.content-item{
  display:flex;flex-direction:column;align-items:center;
  padding:32px 16px;
  border-right:1px solid rgba(245,240,232,.1);
  text-align:center;cursor:pointer;
  transition:background .2s;
}
.content-item:last-child{border-right:none}
.content-item:hover{background:rgba(245,240,232,.04)}
.content-num{
  font-family:'Playfair Display',serif;
  font-size:clamp(36px,5vw,64px);font-weight:900;
  color:rgba(245,240,232,.06);line-height:1;margin-bottom:8px;
}
.content-icon{font-size:28px;margin-bottom:8px}
.content-name{
  font-family:'Playfair Display',serif;
  font-size:clamp(14px,1.6vw,18px);font-weight:700;
  color:#f5f0e8;line-height:1.2;margin-bottom:4px;
}
.content-sub{font-size:10.5px;color:rgba(245,240,232,.45);line-height:1.4}

/* ─── WORK ─── */
.work{background:#1e3d2e;padding:68px 0 80px;overflow:hidden}
.marquee-wrap{overflow:hidden;white-space:nowrap;margin-bottom:40px}
.marquee-inner{
  display:inline-block;animation:ticker 24s linear infinite;
  font-family:'Playfair Display',serif;
  font-size:clamp(38px,5.5vw,76px);font-weight:700;
  color:transparent;-webkit-text-stroke:1px rgba(245,166,35,.26);letter-spacing:.06em;
}
@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.work-inner{padding:0 52px}
.work-heading{
  font-family:'Playfair Display',serif;
  font-size:clamp(24px,2.8vw,36px);font-weight:700;
  color:#f5f0e8;margin-bottom:32px;
}
.proj-card{background:#f5f0e8;border-radius:4px;overflow:hidden;margin-bottom:36px;box-shadow:0 8px 36px rgba(0,0,0,.2)}
.proj-head{display:flex;justify-content:space-between;align-items:flex-start;padding:32px 44px 20px}
.proj-cat{font-size:10.5px;font-weight:700;color:#e8622a;letter-spacing:.16em;text-transform:uppercase;margin-bottom:6px}
.proj-title{font-family:'Playfair Display',serif;font-size:clamp(22px,2.8vw,34px);font-weight:700;color:#111;line-height:1.1}
.proj-num{font-family:'Playfair Display',serif;font-size:64px;font-weight:900;color:rgba(0,0,0,.05);line-height:1;flex-shrink:0}
.proj-strip{overflow:hidden;white-space:nowrap;background:#ede8e0;padding:8px 44px;margin-bottom:20px}
.proj-strip-inner{
  display:inline-block;animation:ticker 18s linear infinite;
  font-family:'Playfair Display',serif;font-size:clamp(12px,1.5vw,16px);
  font-weight:700;color:rgba(0,0,0,.1);letter-spacing:.2em;text-transform:uppercase;
}

/* 4 poster cards */
.posters-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:0 44px;margin-bottom:24px}
.poster-card{aspect-ratio:2/3;overflow:hidden;border-radius:3px;position:relative}
.poster-inner{width:100%;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:13px;position:relative;z-index:2}
.p-circle{position:absolute;border-radius:50%;z-index:1}
.p-tag{font-size:8px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;line-height:1.3}
.p-eng{font-family:'Playfair Display',serif;font-size:clamp(12px,1.5vw,17px);font-weight:900;line-height:.88;text-transform:uppercase;letter-spacing:-.01em;margin-top:6px;white-space:pre-line}
.p-num{font-family:'Playfair Display',serif;font-size:clamp(32px,4vw,50px);font-weight:900;line-height:1}
.p-viet{font-family:'Playfair Display',serif;font-size:clamp(12px,1.5vw,17px);font-weight:900;line-height:1.05;text-transform:uppercase;white-space:pre-line}
.p-body{font-size:8px;line-height:1.5;margin-top:4px}

.tools-row{display:flex;align-items:flex-start;padding:16px 44px 20px;border-top:1px solid rgba(0,0,0,.06);gap:40px;flex-wrap:wrap}
.tools-lbl{font-size:10.5px;font-weight:700;color:#aaa;letter-spacing:.1em;text-transform:uppercase;margin-bottom:7px}
.ps-chip{width:36px;height:36px;border-radius:7px;background:#001e36;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#fff}
.pal-dots{display:flex;gap:6px}
.pal-item{display:flex;flex-direction:column;align-items:center;gap:3px}
.pal-dot{width:24px;height:24px;border-radius:50%}
.pal-hex{font-size:8.5px;color:#aaa}
.desc-3col{display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px;padding:4px 44px 28px}
.desc-txt{font-size:11.5px;line-height:1.8;color:#555}

/* billboard row */
.bb-row{
  display:grid;grid-template-columns:1fr 260px;
  gap:24px;padding:0 44px 36px;align-items:center;
}
.bb-lbl{font-size:10px;color:#aaa;letter-spacing:.08em;line-height:1.7}
.bb-mockup{background:#1e1e1e;border-radius:7px;padding:12px}
.bb-screen{background:#2a2a2a;border-radius:4px;height:164px;display:flex;align-items:center;justify-content:center;margin-bottom:7px;overflow:hidden}
.bb-mini{width:44%;background:#f5f0e8;border-radius:3px;padding:7px}
.bb-green{background:#1e3d2e;width:100%;aspect-ratio:2/3;border-radius:2px;padding:7px;display:flex;flex-direction:column;justify-content:space-between}
.bb-cap{font-size:9px;color:rgba(255,255,255,.28);text-align:center}

/* ─── FOOTER ─── */
.footer{background:#111;display:flex;justify-content:space-between;align-items:center;padding:32px 52px;flex-wrap:wrap;gap:16px}
.footer-brand{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:#f5f0e8;display:flex;align-items:center;gap:6px}
.footer-links{display:flex;gap:22px;flex-wrap:wrap}
.footer-links span{font-size:11.5px;color:rgba(245,240,232,.35)}

/* ─── HAMBURGER ─── */
.hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;padding:4px;cursor:pointer}
.hamburger span{display:block;width:22px;height:2px;border-radius:2px;background:#f5f0e8}
.mob-menu{display:none;position:fixed;inset:0;z-index:999;background:#1e3d2e;flex-direction:column;align-items:center;justify-content:center;gap:28px}
.mob-menu.open{display:flex}
.mob-close{position:absolute;top:20px;right:22px;background:none;border:none;color:#f5f0e8;font-size:28px;cursor:pointer;line-height:1}
.mob-menu a{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#f5f0e8;text-decoration:none}

/* ═══════════════════════════════════════════
   RESPONSIVE
   Desktop: 2-col side by side (like screenshot)
   Mobile:  single column stack
   ═══════════════════════════════════════════ */

/* ── Large desktop 1280px+ ── */
@media(min-width:1280px){
  .cv-wrap{grid-template-columns:56% 44%}
  .photo-zone{height:340px}
  .photo-img{right:60px;width:215px;height:295px}
  .b-dob{top:30px;left:28px}
  .b-nat{top:172px;right:16px}
  .contact-card{left:28px;bottom:-28px}
}

/* ── Medium desktop 960–1279px ── */
@media(max-width:1279px) and (min-width:960px){
  .cv-wrap{grid-template-columns:54% 46%}
  .nav1{padding:13px 32px}
  .hero-left{padding:48px 0 0 32px}
  .hero-photo-outer{width:230px;height:310px}
  .hero-right{padding:68px 32px 68px 20px}
  .hero-strip{padding:16px 32px}
  .cv-left{padding:40px 32px 44px 32px}
  .cv-rc{padding:44px 24px 44px 20px}
  .photo-zone{height:310px}
  .photo-img{right:32px;width:185px;height:265px}
  .b-dob{top:24px;left:20px}
  .b-nat{top:162px;right:10px}
  .contact-card{left:20px;bottom:-24px}
  .contents{padding:44px 32px 52px}
  .work-inner,.footer{padding-left:32px;padding-right:32px}
  .proj-head{padding:28px 32px 16px}
  .proj-strip,.tools-row,.desc-3col,.bb-row{padding-left:32px;padding-right:32px}
  .posters-grid{padding:0 32px}
}

/* ── Small desktop / large tablet 768–959px ── */
@media(max-width:959px) and (min-width:768px){
  .nav1{padding:13px 24px}
  .hero-left{padding:44px 0 0 24px}
  .hero-photo-outer{width:200px;height:270px}
  .hero-right{padding:60px 24px 60px 18px}
  .hero-strip{padding:14px 24px}
  .cv-wrap{grid-template-columns:1fr 1fr}
  .cv-left{padding:36px 24px 40px 24px}
  .cv-rc{padding:40px 18px 40px 16px}
  .photo-zone{height:280px}
  .photo-img{right:20px;width:160px;height:230px}
  .b-dob{top:20px;left:16px;font-size:10.5px;padding:6px 12px}
  .b-nat{top:152px;right:8px;font-size:10.5px;padding:6px 12px}
  .contact-card{left:16px;bottom:-20px;padding:14px 17px;min-width:170px}
  .contact-card h4{font-size:16px}
  .contents{padding:36px 24px 44px}
  .work-inner{padding:0 24px}
  .proj-head{padding:24px 24px 14px}
  .proj-strip,.tools-row,.desc-3col,.bb-row{padding-left:24px;padding-right:24px}
  .posters-grid{padding:0 24px}
  .footer{padding:24px 24px}
}

/* ── Mobile below 768px ── */
@media(max-width:767px){
  /* nav */
  .nav1{padding:12px 16px}
  .nav-links{display:none}
  .hamburger{display:flex}

  /* hero — single col */
  .hero{grid-template-columns:1fr;min-height:auto}
  .hero-left{padding:28px 16px 0;justify-content:center}
  .hero-photo-outer{width:170px;height:240px}
  .hero-right{padding:22px 16px 44px;align-items:center;text-align:center}
  .hero-social{align-items:center}
  .hero-strip{grid-template-columns:1fr;padding:16px;gap:10px;text-align:center}
  .hero-desc{max-width:100%}
  .scroll-pill{display:none}

  /* cv — single col stack */
  .cv-wrap{grid-template-columns:1fr}
  .cv-left{padding:32px 16px 36px}
  .cv-right{min-height:auto}

  /* right photo area */
  .photo-zone{height:250px}
  .photo-img,.photo-placeholder{right:16px;width:150px;height:210px}
  .b-dob{top:16px;left:12px;font-size:10px;padding:5px 11px}
  .b-nat{top:140px;right:6px;font-size:10px;padding:5px 11px}
  .contact-card{left:12px;bottom:-16px;padding:12px 15px;min-width:155px}
  .contact-card h4{font-size:15px;margin-bottom:8px}
  .contact-card p{font-size:10px;line-height:1.9}
  .cv-rc{padding:32px 16px 32px;margin-top:22px}
  .wm-line{font-size:clamp(36px,11vw,56px)}

  /* contents */
  .contents{padding:32px 16px 40px}
  .contents-grid{grid-template-columns:1fr 1fr}
  .content-item{padding:20px 10px}
  .content-item:nth-child(2){border-right:none}
  .content-item:nth-child(3){border-right:1px solid rgba(245,240,232,.1)}
  .content-item:nth-child(3),.content-item:nth-child(4){border-top:1px solid rgba(245,240,232,.1)}

  /* work */
  .work-inner{padding:0 16px}
  .proj-head{padding:20px 16px 12px}
  .proj-strip,.tools-row{padding-left:16px;padding-right:16px}
  .posters-grid{grid-template-columns:1fr 1fr;padding:0 16px}
  .desc-3col{grid-template-columns:1fr;padding:4px 16px 20px}
  .bb-row{grid-template-columns:1fr;padding:0 16px 24px}
  .footer{padding:22px 16px;flex-direction:column;align-items:flex-start;gap:12px}
}

/* ── Very small phones 375px and below ── */
@media(max-width:375px){
  .hero-photo-outer{width:145px;height:210px}
  .cv-name{font-size:clamp(32px,9vw,48px)}
  .posters-grid{grid-template-columns:1fr 1fr}
}
`;

function Star({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#f5a623" style={{display:"block"}}>
      <path d="M12 1L13.8 9.2L22 12L13.8 14.8L12 23L10.2 14.8L2 12L10.2 9.2Z"/>
    </svg>
  );
}

const POSTERS = [
  {
    bg:"#111",circleBg:"#f5a623",
    cs:{top:"22%",left:"50%",transform:"translateX(-50%)",width:"70%",paddingTop:"70%"},
    tag:"KHIẾM KHUYẾT CỐT LÕI",tagC:"#f5a623",
    num:"01",numC:"rgba(245,166,35,.1)",
    viet:"TƯƠNG\nTÁC\nXÃ HỘI",vietC:"#f5a623",
    eng:"SOCIAL\nINTER\nACTION",engC:"rgba(245,166,35,.38)",
    body:"Suy yếu trong việc thiếu liên kết, duy trì quan hệ, khó khăn trong giao tiếp...",bodyC:"rgba(245,166,35,.5)",
  },
  {
    bg:"#f5f0e8",circleBg:"#e8622a",
    cs:{top:"18%",left:"50%",transform:"translateX(-50%)",width:"68%",paddingTop:"68%"},
    tag:"KHIẾM KHUYẾT CỐT LÕI",tagC:"#e8622a",
    num:"02",numC:"rgba(232,98,42,.08)",
    viet:"HÀNH VI\nBẤT\nTHƯỜNG",vietC:"#111",
    eng:"UNUSUAL\nBEHAV\nIORS",engC:"rgba(232,98,42,.35)",
    body:"Hành vi bất thường là những gì trẻ tự kỷ thực hiện lặp đi lặp lại...",bodyC:"#999",
  },
  {
    bg:"#f5f0e8",circleBg:"#1e3d2e",
    cs:{top:"16%",left:"50%",transform:"translateX(-50%)",width:"72%",paddingTop:"72%"},
    tag:"KHIẾM KHUYẾT CỐT LÕI",tagC:"#1e3d2e",
    num:"03",numC:"rgba(30,61,46,.07)",
    viet:"RỐI LOẠN\nGIÁC\nQUAN",vietC:"#111",
    eng:"SENSORY\nDIS\nORDERS",engC:"rgba(30,61,46,.28)",
    body:"Một số có thể nhạy cảm tới mức gây đau đớn và khó chịu...",bodyC:"#999",
  },
  {
    bg:"#1e3d2e",circleBg:"#5dc8a5",
    cs:{top:"16%",left:"50%",transform:"translateX(-50%)",width:"68%",paddingTop:"68%"},
    tag:"KHIẾM KHUYẾT CỐT LÕI",tagC:"#5dc8a5",
    num:"04",numC:"rgba(93,200,165,.09)",
    viet:"NGÔN NGỮ\n& GIAO\nTIẾP",vietC:"#f5f0e8",
    eng:"SPOKE\nLANG\nUAGE",engC:"rgba(93,200,165,.32)",
    body:"Giao tiếp không đáng tin cậy, thiếu khả năng thích ứng...",bodyC:"rgba(245,240,232,.48)",
  },
];

const CONTENTS = [
  {num:"01", icon:"🖨️", name:"Bi Ethic",     sub:"Social media content creation\nMarketing intern 2022"},
  {num:"02", icon:"🎨", name:"Posters",       sub:"JCI Danang · Your Dream\nExhibition campaign"},
  {num:"03", icon:"📊", name:"Presentation",  sub:"Professional slide decks\nand visual storytelling"},
  {num:"04", icon:"📚", name:"Book & Cover",   sub:"Publication design\nand editorial layout"},
];

const EXP_BULLETS = [
  "Designed creative assets for digital and print media — social media posts, banners, posters, standees, brochures, flyers, presentations, certificates, invitations, and promotional materials.",
  "Created visually engaging marketing campaigns for healthcare, education, and corporate clients while maintaining brand consistency.",
  "Designed social media creatives for awareness campaigns, promotional events, festive occasions, and product or service advertisements.",
  "Produced engaging Instagram and Facebook reels using Canva and Adobe Express.",
  "Collaborated with marketing and content teams to develop creative concepts aligned with campaign objectives.",
  "Managed multiple design projects simultaneously ensuring timely delivery and high-quality standards.",
  "Maintained consistency in typography, color palettes, layouts, and branding across all deliverables.",
  "Worked closely with clients and internal teams to understand requirements and deliver effective solutions.",
  "Applied basic UI/UX design principles while creating digital visuals to improve usability and visual appeal.",
];

export default function Portfolio() {
  const [mob, setMob] = useState(false);
  const cvRef    = useRef(null);
  const workRef  = useRef(null);

  const goto = (ref) => {
    setMob(false);
    setTimeout(() => ref?.current?.scrollIntoView({ behavior:"smooth" }), 50);
  };

  const WTICKER = "WORK  ✦  GRAPHIC DESIGN  ✦  BRANDING  ✦  SOCIAL MEDIA  ✦  PRINT DESIGN  ✦  ";
  const STICKER = "SOCIAL MEDIA  ✦  PRINT DESIGN  ✦  SOCIAL MEDIA  ✦  PRINT DESIGN  ✦  ";

  return (
    <>
      <style>{G}</style>

      {/* mobile menu */}
      <div className={`mob-menu${mob?" open":""}`}>
        <button className="mob-close" onClick={()=>setMob(false)}>✕</button>
        <a href="#" onClick={e=>{e.preventDefault();goto(cvRef)}}>About me</a>
        <a href="#" onClick={e=>{e.preventDefault();goto(cvRef)}}>Resume</a>
        <a href="#" onClick={e=>{e.preventDefault();goto(workRef)}}>Work</a>
        <a href="mailto:lipsakhuntia27@gmail.com" className="btn-cta" style={{marginTop:8}}>Get in touch!</a>
      </div>

      {/* nav */}
      <nav className="nav1">
        <a href="#" className="nav-brand"><span className="nav-star">✦</span> Lipsa Khuntia</a>
        <div className="nav-links">
          <a href="#" onClick={e=>{e.preventDefault();goto(cvRef)}}>About me</a>
          <a href="#" onClick={e=>{e.preventDefault();goto(cvRef)}}>Resume</a>
          <a href="#" onClick={e=>{e.preventDefault();goto(workRef)}}>Work</a>
          <a href="mailto:lipsakhuntia27@gmail.com" className="btn-cta">Get in touch!</a>
        </div>
        <button className="hamburger" onClick={()=>setMob(true)}><span/><span/><span/></button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <div style={{position:"relative"}}>
            <div className="hero-photo-outer">
              <div className="hero-photo-bg" style={{
                backgroundImage:"url('/image/kitti1.jpeg')",
              }}/>
            </div>
            <div style={{position:"absolute",top:50,left:-48,display:"flex",flexDirection:"column",gap:13,pointerEvents:"none"}}>
              <Star size={26}/><Star size={15}/>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div>
            <div className="hero-word">PORTFOLIO</div>
            <span className="hero-echo he1">TFOLIO</span>
            <span className="hero-echo he2">TFC</span>
            <span className="hero-echo he3">TFOLIO</span>
          </div>
          <div className="hero-social">
            <p>📞 +91 7978848671</p>
            <p>✉ lipsakhuntia27@gmail.com</p>
            <p>📍 Bhubaneswar, Odisha</p>
          </div>
          <div style={{position:"absolute",bottom:100,right:52,pointerEvents:"none"}}><Star size={19}/></div>
        </div>

        <div className="hero-strip">
          <p className="hero-desc">
            Creative and detail-oriented Graphic Designer<br/>
            with 2 years of professional experience<br/>
            creating impactful digital and print<br/>
            marketing materials.
          </p>
          <button className="scroll-pill" onClick={()=>goto(cvRef)}>Scroll<br/>down</button>
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end"}}>
            <p style={{fontSize:11.5,color:"#f5f0e8",opacity:.6,lineHeight:2.1,letterSpacing:".04em"}}>📞 +91 7978848671</p>
            <p style={{fontSize:11.5,color:"#f5f0e8",opacity:.6,lineHeight:2.1,letterSpacing:".04em"}}>✉ lipsakhuntia27@gmail.com</p>
            <p style={{fontSize:11.5,color:"#f5f0e8",opacity:.6,lineHeight:2.1,letterSpacing:".04em"}}>📍 Naharakanta, Bhubaneswar, Odisha</p>
          </div>
        </div>
      </section>

      {/* ══ CV BLOCK ══ */}
      <div className="cv-wrap" ref={cvRef} id="about">

        {/* LEFT */}
        <div className="cv-left">
          <h1 className="cv-name">Lipsa<br/>Khuntia</h1>
          <p className="cv-role">Graphic Designer</p>
          <p className="cv-bio">
            Creative and detail-oriented Graphic Designer with 2 years of professional experience creating
            impactful digital and print marketing materials for healthcare, education, and corporate
            clients. Proficient in Canva and Adobe Express, with expertise in designing social media
            creatives, banners, posters, standees, brochures, flyers, presentations, and promotional reels.
            Passionate about visual storytelling, branding, and delivering creative solutions that enhance
            brand identity and audience engagement. Possess a basic understanding of UI/UX design
            principles to create visually appealing and user-friendly designs.
          </p>
          <a href="mailto:lipsakhuntia27@gmail.com" className="cv-link">
            ✉ lipsakhuntia27@gmail.com
          </a>

          {/* Experience */}
          <div className="exp-box">
            <div className="exp-box-title">Experience</div>
            <div style={{fontSize:12,fontWeight:700,color:"#111",marginBottom:2}}>Graphic Designer</div>
            <div className="exp-date">Ikontel Solutions Pvt. Ltd &nbsp;|&nbsp; May 2024 – present</div>
            <div className="exp-bullets">
              {[
                "Designed creative assets for digital and print media, including social media posts, banners, posters, standees, brochures, flyers, presentations, certificates, invitations, and promotional materials.",
                "Created visually engaging marketing campaigns for clients in the healthcare, education, and corporate sectors while maintaining brand consistency.",
                "Designed social media creatives for awareness campaigns, promotional events, festive occasions, and product or service advertisements.",
                "Produced engaging Instagram and Facebook reels using Canva and Adobe Express, optimizing content for better audience engagement.",
                "Collaborated with marketing and content teams to develop creative concepts that aligned with campaign objectives and client requirements.",
                "Managed multiple design projects simultaneously while ensuring timely delivery and maintaining high-quality design standards.",
                "Maintained consistency in typography, color palettes, layouts, and branding across all creative deliverables.",
                "Worked closely with clients and internal teams to understand design requirements and deliver creative solutions that effectively communicated their message.",
                "Applied basic UI/UX design principles while creating digital visuals to improve usability and visual appeal.",
              ].map((b,i)=>(
                <div key={i} className="exp-bullet"><b>•</b><span>{b}</span></div>
              ))}
            </div>
          </div>

          {/* Education */}
          <h2 className="sec-y">Education</h2>
          <div className="tl">
            {[
              {yr:"2023–2024", h:"PJ College of Management and Technology, BBSR", p:"MCA — under BPUT"},
              {yr:"2022",      h:"Sri Jayadev College of Education & Technology, BBSR", p:"Graduation — Utkal University, 75.70%"},
              {yr:"2019",      h:"Maharshi H S College of Natural Law, BBSR", p:"+2 Science — 63%"},
            ].map((e,i)=>(
              <div key={i} className="tl-row">
                <div className="dia dia-r"/>
                <div>
                  <div className="tl-yr">{e.yr}</div>
                  <div className="tl-h">{e.h}</div>
                  <div className="tl-p">{e.p}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Personal Details */}
          <div style={{marginTop:4}}>
            <h2 className="sec-b">Personal Details</h2>
            <div className="tl">
              {[
                {yr:"DOB",    h:"27 / 08 / 2001", p:""},
                {yr:"Status", h:"Unmarried",       p:""},
              ].map((a,i)=>(
                <div key={i} className="tl-row">
                  <div className="dia dia-r"/>
                  <div>
                    <div className="tl-yr">{a.yr}</div>
                    <div className="tl-h">{a.h}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="cv-right">
          <div className="photo-zone">
            <img src="/image/kitti1.jpeg" alt="Lipsa Khuntia" className="photo-img"/>
            <div className="badge b-dob">27 Aug 2001</div>
            <div className="badge b-nat">Graphic Designer</div>
            <div className="contact-card">
              <h4>Contact</h4>
              <p>📍 Naharakanta, Bhubaneswar, Odisha</p>
              <p>✉ lipsakhuntia27@gmail.com</p>
              <p>📞 +91 7978848671</p>
            </div>
          </div>

          <div className="cv-rc">
            {/* watermark */}
            <div className="wm">
              <span className="wm-line">RESUME</span>
              <span className="wm-line">RESUME</span>
            </div>

            {/* Expertise */}
            <div className="sk-title">Expertise</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:14}}>
              <div>
                <div className="sk-label">Software Tools</div>
                <div className="sw-row">
                  {[{l:"Ca",bg:"#7B2D8B"},{l:"Ae",bg:"#00005b"},{l:"Ps",bg:"#001e36"}].map((s,i)=>(
                    <div key={i} className="sw-box" style={{background:s.bg}}>{s.l}</div>
                  ))}
                </div>
                <div className="sw-note" style={{marginTop:6}}>Canva · Adobe Express · Photoshop</div>
              </div>
              <div>
                <div className="sk-label">Basic Knowledge</div>
                <div className="code-note">Web skills:</div>
                <div className="code-list">
                  {["HTML","CSS"].map(c=><span key={c}>{c}</span>)}
                </div>
              </div>
            </div>
            <div className="pills">
              {[
                "Social Media Creatives","Posters","Banners","Standee",
                "Brochures & Flyers","Reels & Short Video Editing",
                "Print & Digital Design","Branding & Visual Identity",
                "Typography","Layout Design","Color Theory","Basic UI Design",
              ].map(s=>(
                <span key={s} className="pill">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ CONTENTS SECTION ══ */}
      <section className="contents">
        <div className="contents-title">Contents</div>
        <div className="contents-grid">
          {CONTENTS.map((c,i)=>(
            <div key={i} className="content-item">
              <div className="content-num">{c.num}</div>
              <div className="content-icon">{c.icon}</div>
              <div className="content-name">{c.name}</div>
              <div className="content-sub" style={{whiteSpace:"pre-line"}}>{c.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ WORK ══ */}
      <section className="work" ref={workRef} id="work">
        <div className="marquee-wrap">
          <div className="marquee-inner">{(WTICKER+" ").repeat(6)}</div>
        </div>
        <div className="work-inner">
          <h2 className="work-heading">Selected Work</h2>

          {/* PROJECT 01 — Social Media Creatives */}
          <div className="proj-card">
            <div className="proj-head">
              <div>
                <div className="proj-cat">Social Media Design · Ikontel Solutions</div>
                <div className="proj-title">Digital Marketing<br/>Creatives & Campaigns</div>
              </div>
              <div className="proj-num">01</div>
            </div>
            <div className="proj-strip">
              <div className="proj-strip-inner">{("SOCIAL MEDIA  ✦  BRAND DESIGN  ✦  DIGITAL CAMPAIGNS  ✦  ").repeat(4)}</div>
            </div>

            {/* 4 placeholder creative cards */}
            <div className="posters-grid">
              {[
                {bg:"#1e3d2e", accent:"#f5a623", label:"Healthcare", type:"AWARENESS\nCAMPAIGN", num:"01"},
                {bg:"#111",    accent:"#e8622a", label:"Education",  type:"PROMOTIONAL\nCREATIVE",  num:"02"},
                {bg:"#f5f0e8", accent:"#1e3d2e", label:"Corporate",  type:"BRAND\nIDENTITY",  num:"03"},
                {bg:"#f5a623", accent:"#111",    label:"Events",     type:"FESTIVE\nDESIGN",  num:"04"},
              ].map((p,i)=>(
                <div key={i} className="poster-card" style={{background:p.bg,display:"flex",flexDirection:"column",justifyContent:"space-between",padding:16}}>
                  <div>
                    <div style={{fontSize:8,fontWeight:700,color:p.accent,letterSpacing:".12em",textTransform:"uppercase",marginBottom:8}}>{p.label}</div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(13px,1.6vw,18px)",fontWeight:900,color:p.accent,lineHeight:.9,textTransform:"uppercase",whiteSpace:"pre-line",opacity:.5}}>{p.type}</div>
                  </div>
                  <div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,52px)",fontWeight:900,color:p.accent,opacity:.1,lineHeight:1}}>{p.num}</div>
                    <div style={{fontSize:9,color:p.accent,opacity:.65,lineHeight:1.5,marginTop:4}}>Canva · Adobe Express<br/>Social Media Post</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="tools-row">
              <div>
                <div className="tools-lbl">Tools Used</div>
                <div style={{display:"flex",gap:6}}>
                  {[{l:"Ca",bg:"#7B2D8B"},{l:"Ae",bg:"#00005b"},{l:"Ps",bg:"#001e36"}].map((s,i)=>(
                    <div key={i} className="ps-chip" style={{background:s.bg}}>{s.l}</div>
                  ))}
                </div>
              </div>
              <div>
                <div className="tools-lbl">Deliverables</div>
                <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                  {["Posts","Banners","Reels","Stories"].map(d=>(
                    <span key={d} style={{background:"#111",color:"#f5f0e8",fontSize:10,fontWeight:600,padding:"4px 10px",borderRadius:999}}>{d}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="desc-3col">
              <p className="desc-txt">Designed creative assets for digital and print media at Ikontel Solutions Pvt. Ltd — including social media posts, banners, posters, standees, brochures, flyers, presentations, certificates, invitations, and promotional materials.</p>
              <p className="desc-txt">Created visually engaging marketing campaigns for clients in the healthcare, education, and corporate sectors. Produced engaging Instagram and Facebook reels using Canva and Adobe Express, optimizing content for better audience engagement.</p>
              <p className="desc-txt">Collaborated with marketing and content teams to develop creative concepts aligned with campaign objectives. Maintained consistency in typography, color palettes, layouts, and branding across all creative deliverables.</p>
            </div>

            <div className="bb-row">
              <div className="bb-lbl">Project 01 | Ikontel Solutions Pvt. Ltd<br/>Social Media · Brand Design · Digital Campaigns<br/>May 2024 – Present</div>
              <div className="bb-mockup">
                <div className="bb-screen">
                  <div style={{display:"flex",gap:6,padding:8}}>
                    <div style={{flex:1,background:"#1e3d2e",borderRadius:4,padding:8,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                      <div style={{fontSize:6,color:"#f5a623",fontWeight:700,letterSpacing:".08em"}}>HEALTHCARE</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:10,fontWeight:900,color:"#f5f0e8",lineHeight:1.1}}>AWARE<br/>NESS</div>
                      <div style={{fontSize:7,color:"rgba(245,240,232,.5)"}}>Campaign</div>
                    </div>
                    <div style={{flex:1,background:"#f5a623",borderRadius:4,padding:8,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                      <div style={{fontSize:6,color:"#111",fontWeight:700,letterSpacing:".08em"}}>CORPORATE</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:10,fontWeight:900,color:"#111",lineHeight:1.1}}>BRAND<br/>KIT</div>
                      <div style={{fontSize:7,color:"rgba(0,0,0,.5)"}}>Identity</div>
                    </div>
                  </div>
                </div>
                <div className="bb-cap">Project 01 | Ikontel Solutions · Digital Creatives</div>
              </div>
            </div>
          </div>

          {/* PROJECT 02 — Standees & Print */}
          <div className="proj-card" style={{marginTop:20}}>
            <div className="proj-head">
              <div>
                <div className="proj-cat">Print Design · Branding</div>
                <div className="proj-title">Standees, Brochures<br/>&amp; Promotional Materials</div>
              </div>
              <div className="proj-num">02</div>
            </div>
            <div className="proj-strip">
              <div className="proj-strip-inner">{("PRINT DESIGN  ✦  BRANDING  ✦  BROCHURES  ✦  STANDEES  ✦  ").repeat(4)}</div>
            </div>

            <div className="posters-grid">
              {[
                {bg:"#111",    accent:"#f5a623", label:"Standee",    type:"EVENT\nBRANDING",     num:"A"},
                {bg:"#1e3d2e", accent:"#5dc8a5", label:"Brochure",   type:"PRODUCT\nINFO",        num:"B"},
                {bg:"#f5f0e8", accent:"#e8622a", label:"Certificate",type:"OFFICIAL\nDESIGN",     num:"C"},
                {bg:"#e8622a", accent:"#f5f0e8", label:"Invitation", type:"EVENT\nCARD",           num:"D"},
              ].map((p,i)=>(
                <div key={i} className="poster-card" style={{background:p.bg,display:"flex",flexDirection:"column",justifyContent:"space-between",padding:16}}>
                  <div>
                    <div style={{fontSize:8,fontWeight:700,color:p.accent,letterSpacing:".12em",textTransform:"uppercase",marginBottom:8}}>{p.label}</div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(13px,1.6vw,18px)",fontWeight:900,color:p.accent,lineHeight:.9,textTransform:"uppercase",whiteSpace:"pre-line",opacity:.45}}>{p.type}</div>
                  </div>
                  <div>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,52px)",fontWeight:900,color:p.accent,opacity:.1,lineHeight:1}}>{p.num}</div>
                    <div style={{fontSize:9,color:p.accent,opacity:.65,lineHeight:1.5,marginTop:4}}>Print Ready<br/>High Resolution</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="tools-row">
              <div>
                <div className="tools-lbl">Tools Used</div>
                <div style={{display:"flex",gap:6}}>
                  {[{l:"Ca",bg:"#7B2D8B"},{l:"Ps",bg:"#001e36"}].map((s,i)=>(
                    <div key={i} className="ps-chip" style={{background:s.bg}}>{s.l}</div>
                  ))}
                </div>
              </div>
              <div>
                <div className="tools-lbl">Color Palette</div>
                <div className="pal-dots">
                  {[{c:"#1e3d2e"},{c:"#f5a623"},{c:"#e8622a"},{c:"#f5f0e8"}].map(col=>(
                    <div key={col.c} className="pal-item">
                      <div className="pal-dot" style={{background:col.c,border:"1px solid rgba(0,0,0,.1)"}}/>
                      <div className="pal-hex">{col.c}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="desc-3col">
              <p className="desc-txt">Designed a wide range of print materials including standees, brochures, and flyers for promotional events, product launches, and awareness campaigns across multiple sectors.</p>
              <p className="desc-txt">Created certificates, invitations, and official documents with strong typographic hierarchy and brand-aligned visual identity. All materials delivered print-ready at high resolution.</p>
              <p className="desc-txt">Applied branding guidelines consistently across all print deliverables — ensuring color accuracy, layout balance, and visual impact that effectively communicates the client's message.</p>
            </div>

            <div className="bb-row">
              <div className="bb-lbl">Project 02 | Ikontel Solutions Pvt. Ltd<br/>Print Design · Branding & Visual Identity<br/>May 2024 – Present</div>
              <div className="bb-mockup">
                <div className="bb-screen">
                  <div style={{display:"flex",gap:6,padding:8,alignItems:"stretch"}}>
                    <div style={{width:48,background:"#1e3d2e",borderRadius:3,padding:6,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                      <div style={{fontSize:5,color:"#5dc8a5",fontWeight:700,letterSpacing:".06em"}}>STANDEE</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:8,fontWeight:900,color:"#f5f0e8",lineHeight:1.1}}>EVENT</div>
                    </div>
                    <div style={{flex:1,background:"#f5a623",borderRadius:3,padding:6,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
                      <div style={{fontSize:5,color:"#111",fontWeight:700,letterSpacing:".06em"}}>BROCHURE</div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:8,fontWeight:900,color:"#111",lineHeight:1.1}}>TRI-FOLD<br/>DESIGN</div>
                    </div>
                  </div>
                </div>
                <div className="bb-cap">Project 02 | Print & Branding Materials</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand"><span style={{color:"#e8622a"}}>✦</span> Lipsa Khuntia</div>
        <div className="footer-links">
          {["📞 +91 7978848671","✉ lipsakhuntia27@gmail.com","📍 Bhubaneswar, Odisha"].map(s=><span key={s}>{s}</span>)}
        </div>
      </footer>
    </>
  );
}