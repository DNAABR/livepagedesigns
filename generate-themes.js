// Script to generate all 10 themed HTML pages for the live dashboard designs
// Run: node generate-themes.js

const fs = require("fs")
const path = require("path")

const themes = [
  {
    id: "glassmorphic",
    num: 1,
    name: "Glassmorphic",
    file: "01-glassmorphic.html",
    fonts: "Inter:wght@300;400;500;600;700;800",
    bodyStyle: `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); font-family: 'Inter', sans-serif; color: #ffffff;`,
    bgLayer: `background: radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(120,80,220,0.3) 0%, transparent 50%);`,
    nav: `background: rgba(255,255,255,0.1); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.15);`,
    navLogo: `color: #fff;`,
    navLink: `color: rgba(255,255,255,0.8);`,
    navLinkHover: `color: #fff;`,
    navSignin: `background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.25);`,
    navSigninHover: `background: rgba(255,255,255,0.25);`,
    navMobile: `color: #fff;`,
    footer: `background: rgba(0,0,0,0.2); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-top: 1px solid rgba(255,255,255,0.1);`,
    footerLogo: `color: #fff;`,
    footerTagline: `color: rgba(255,255,255,0.5);`,
    footerSocial: `color: rgba(255,255,255,0.5);`,
    footerSocialHover: `color: #fff;`,
    footerSectionTitle: `color: rgba(255,255,255,0.4);`,
    footerLink: `color: rgba(255,255,255,0.7);`,
    footerLinkHover: `color: #fff;`,
    footerBottom: `color: rgba(255,255,255,0.3); border-top: 1px solid rgba(255,255,255,0.08);`,
    card: `background: rgba(255,255,255,0.12); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.2); border-radius: 1rem; padding: 1.25rem; box-shadow: 0 8px 32px rgba(0,0,0,0.1);`,
    statIcon: `color: rgba(255,255,255,0.6);`,
    statValue: `color: #ffffff;`,
    statLabel: `color: rgba(255,255,255,0.6);`,
    sectionTitle: `color: rgba(255,255,255,0.6);`,
    eventTitle: `color: #ffffff;`,
    lastUpdated: `color: rgba(255,255,255,0.5);`,
    statusBadge: `background: rgba(74,222,128,0.2); color: #86efac; border: 1px solid rgba(74,222,128,0.3);`,
    shareBtn: `background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.25); color: #fff; backdrop-filter: blur(12px);`,
    shareBtnHover: `background: rgba(255,255,255,0.2);`,
    techPill: `background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #ffffff;`,
    techPillTop: `background: rgba(167,139,250,0.25); border-color: rgba(167,139,250,0.4); color: #e0d4fc;`,
    pillCount: `color: rgba(255,255,255,0.5);`,
    pillCountTop: `color: rgba(196,181,253,0.7);`,
    trackName: `color: #ffffff;`,
    trackCount: `color: rgba(255,255,255,0.5);`,
    trackBarBg: `background: rgba(255,255,255,0.1);`,
    trackBarFill: `background: rgba(167,139,250,0.6);`,
    subTitle: `color: #ffffff;`,
    subTitleHover: `color: #c4b5fd;`,
    subTeam: `color: rgba(255,255,255,0.5);`,
    subLikes: `color: rgba(255,255,255,0.5);`,
    subDivider: `border-color: rgba(255,255,255,0.1);`,
    rankGold: `background: rgba(250,204,21,0.3); color: #fde047; border: 1px solid rgba(250,204,21,0.4);`,
    rankSilver: `background: rgba(209,213,219,0.2); color: #e5e7eb; border: 1px solid rgba(209,213,219,0.3);`,
    rankBronze: `background: rgba(217,119,6,0.25); color: #fbbf24; border: 1px solid rgba(217,119,6,0.3);`,
    rankDefault: `background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.6); border: 1px solid rgba(255,255,255,0.15);`,
    countdownValue: `color: #ffffff;`,
    countdownLabel: `color: rgba(255,255,255,0.5);`,
    socialPost: `background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.1);`,
    socialName: `color: #ffffff;`,
    socialHandle: `color: rgba(255,255,255,0.4);`,
    socialText: `color: rgba(255,255,255,0.75);`,
    socialTime: `color: rgba(255,255,255,0.3);`,
    extraCss: "",
  },
  {
    id: "cyberpunk",
    num: 2,
    name: "Cyberpunk Neon",
    file: "02-cyberpunk.html",
    fonts:
      "Inter:wght@300;400;500;600;700;800&family=Orbitron:wght@400;700;900&family=Share+Tech+Mono",
    bodyStyle: `background: #0a0a1a; font-family: 'Share Tech Mono', monospace; color: #e0e0e0;`,
    bgLayer: `background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.015) 2px, rgba(0,255,255,0.015) 4px), radial-gradient(ellipse at 50% 0%, rgba(0,255,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(255,0,255,0.06) 0%, transparent 50%);`,
    nav: `background: rgba(10,10,26,0.9); border-bottom: 1px solid rgba(0,255,255,0.15); box-shadow: 0 0 20px rgba(0,255,255,0.05);`,
    navLogo: `color: #00ffff; font-family: 'Orbitron', sans-serif; text-shadow: 0 0 10px rgba(0,255,255,0.4);`,
    navLink: `color: #888;`,
    navLinkHover: `color: #00ffff; text-shadow: 0 0 6px rgba(0,255,255,0.3);`,
    navSignin: `background: transparent; color: #ff00ff; border: 1px solid rgba(255,0,255,0.4); text-shadow: 0 0 6px rgba(255,0,255,0.3);`,
    navSigninHover: `background: rgba(255,0,255,0.1);`,
    navMobile: `color: #00ffff;`,
    footer: `background: rgba(5,5,15,0.95); border-top: 1px solid rgba(0,255,255,0.1);`,
    footerLogo: `color: #00ffff; font-family: 'Orbitron', sans-serif; text-shadow: 0 0 10px rgba(0,255,255,0.3);`,
    footerTagline: `color: #555;`,
    footerSocial: `color: #555;`,
    footerSocialHover: `color: #00ffff;`,
    footerSectionTitle: `color: #ff00ff; font-family: 'Orbitron', sans-serif; text-shadow: 0 0 6px rgba(255,0,255,0.2);`,
    footerLink: `color: #777;`,
    footerLinkHover: `color: #00ffff;`,
    footerBottom: `color: #333; border-top: 1px solid rgba(0,255,255,0.08);`,
    card: `background: rgba(0,255,255,0.03); border: 1px solid rgba(0,255,255,0.15); border-radius: 0.5rem; padding: 1.25rem; box-shadow: 0 0 20px rgba(0,255,255,0.06), inset 0 1px 0 rgba(0,255,255,0.1);`,
    statIcon: `color: #00ffff;`,
    statValue: `color: #00ffff; font-family: 'Orbitron', sans-serif; text-shadow: 0 0 10px rgba(0,255,255,0.3);`,
    statLabel: `color: #888; text-transform: uppercase; letter-spacing: 0.15em;`,
    sectionTitle: `font-family: 'Orbitron', sans-serif; color: #ff00ff; text-shadow: 0 0 10px rgba(255,0,255,0.3); letter-spacing: 0.15em;`,
    eventTitle: `font-family: 'Orbitron', sans-serif; color: #00ffff; text-shadow: 0 0 20px rgba(0,255,255,0.4);`,
    lastUpdated: `color: #555;`,
    statusBadge: `background: rgba(0,255,0,0.1); color: #00ff00; border: 1px solid rgba(0,255,0,0.3); text-shadow: 0 0 6px rgba(0,255,0,0.4);`,
    shareBtn: `background: transparent; border: 1px solid rgba(255,0,255,0.4); color: #ff00ff; text-shadow: 0 0 6px rgba(255,0,255,0.3);`,
    shareBtnHover: `background: rgba(255,0,255,0.1); box-shadow: 0 0 20px rgba(255,0,255,0.2);`,
    techPill: `background: rgba(0,255,255,0.05); border: 1px solid rgba(0,255,255,0.2); color: #b0e0e0;`,
    techPillTop: `background: rgba(255,0,255,0.08); border-color: rgba(255,0,255,0.35); color: #ff80ff; text-shadow: 0 0 6px rgba(255,0,255,0.3);`,
    pillCount: `color: #557;`,
    pillCountTop: `color: rgba(255,0,255,0.5);`,
    trackName: `color: #d0d0d0;`,
    trackCount: `color: #666;`,
    trackBarBg: `background: rgba(0,255,255,0.08);`,
    trackBarFill: `background: linear-gradient(90deg, #00ffff, #ff00ff); box-shadow: 0 0 10px rgba(0,255,255,0.3);`,
    subTitle: `color: #e0e0e0;`,
    subTitleHover: `color: #00ffff; text-shadow: 0 0 8px rgba(0,255,255,0.3);`,
    subTeam: `color: #666;`,
    subLikes: `color: #ff00ff;`,
    subDivider: `border-color: rgba(0,255,255,0.08);`,
    rankGold: `background: rgba(255,255,0,0.15); color: #ffff00; border: 1px solid rgba(255,255,0,0.3); text-shadow: 0 0 8px rgba(255,255,0,0.4);`,
    rankSilver: `background: rgba(0,255,255,0.1); color: #00ffff; border: 1px solid rgba(0,255,255,0.3);`,
    rankBronze: `background: rgba(255,0,255,0.1); color: #ff00ff; border: 1px solid rgba(255,0,255,0.3);`,
    rankDefault: `background: rgba(255,255,255,0.03); color: #555; border: 1px solid rgba(255,255,255,0.08);`,
    countdownValue: `color: #00ffff; font-family: 'Orbitron', sans-serif; text-shadow: 0 0 10px rgba(0,255,255,0.3);`,
    countdownLabel: `color: #666;`,
    socialPost: `background: rgba(0,255,255,0.03); border: 1px solid rgba(0,255,255,0.1);`,
    socialName: `color: #00ffff;`,
    socialHandle: `color: #555;`,
    socialText: `color: #aaa;`,
    socialTime: `color: #444;`,
    extraCss: "",
  },
  {
    id: "gradient-luxe",
    num: 3,
    name: "Gradient Luxe",
    file: "03-gradient-luxe.html",
    fonts: "Playfair+Display:wght@400;700;900&family=Lato:wght@300;400;700",
    bodyStyle: `background: linear-gradient(160deg, #fdfcfb 0%, #e2d1c3 100%); font-family: 'Lato', sans-serif; color: #2d2d2d;`,
    bgLayer: `background: radial-gradient(circle at 30% 20%, rgba(102,126,234,0.06) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(118,75,162,0.06) 0%, transparent 50%);`,
    nav: `background: rgba(255,255,255,0.8); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-bottom: 1px solid rgba(0,0,0,0.06); box-shadow: 0 2px 16px rgba(0,0,0,0.04);`,
    navLogo: `font-family: 'Playfair Display', serif; background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`,
    navLink: `color: #666;`,
    navLinkHover: `color: #764ba2;`,
    navSignin: `background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border: none; box-shadow: 0 4px 14px rgba(102,126,234,0.3);`,
    navSigninHover: `box-shadow: 0 6px 20px rgba(102,126,234,0.45);`,
    navMobile: `color: #764ba2;`,
    footer: `background: linear-gradient(135deg, #2d2d2d, #1a1a2e);`,
    footerLogo: `font-family: 'Playfair Display', serif; color: #fff;`,
    footerTagline: `color: rgba(255,255,255,0.45);`,
    footerSocial: `color: rgba(255,255,255,0.4);`,
    footerSocialHover: `color: #c4b5fd;`,
    footerSectionTitle: `color: rgba(255,255,255,0.35);`,
    footerLink: `color: rgba(255,255,255,0.6);`,
    footerLinkHover: `color: #c4b5fd;`,
    footerBottom: `color: rgba(255,255,255,0.25); border-top: 1px solid rgba(255,255,255,0.08);`,
    card: `background: #ffffff; border: none; border-radius: 1.25rem; padding: 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.06), 0 20px 48px rgba(0,0,0,0.04);`,
    statIcon: `color: #667eea;`,
    statValue: `background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`,
    statLabel: `color: #999;`,
    sectionTitle: `font-family: 'Playfair Display', serif; color: #764ba2; letter-spacing: 0.05em;`,
    eventTitle: `font-family: 'Playfair Display', serif; font-weight: 700; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`,
    lastUpdated: `color: #bbb;`,
    statusBadge: `background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; border: none;`,
    shareBtn: `background: linear-gradient(135deg, #667eea, #764ba2); border: none; color: #fff; box-shadow: 0 4px 14px rgba(102,126,234,0.35);`,
    shareBtnHover: `box-shadow: 0 6px 20px rgba(102,126,234,0.5); transform: translateY(-1px);`,
    techPill: `background: #f8f6ff; border: 1px solid #e8e0f0; color: #555;`,
    techPillTop: `background: linear-gradient(135deg, rgba(102,126,234,0.12), rgba(118,75,162,0.12)); border-color: rgba(118,75,162,0.25); color: #5b3d8f; font-weight: 700;`,
    pillCount: `color: #bbb;`,
    pillCountTop: `color: #9b7fc4;`,
    trackName: `color: #444;`,
    trackCount: `color: #aaa;`,
    trackBarBg: `background: #f0ecf5;`,
    trackBarFill: `background: linear-gradient(90deg, #667eea, #764ba2);`,
    subTitle: `color: #333;`,
    subTitleHover: `color: #764ba2;`,
    subTeam: `color: #999;`,
    subLikes: `color: #c084fc;`,
    subDivider: `border-color: #f0ecf5;`,
    rankGold: `background: linear-gradient(135deg, #f7d94e, #e6a919); color: #7a5c00;`,
    rankSilver: `background: linear-gradient(135deg, #e0e0e0, #b0b0b0); color: #555;`,
    rankBronze: `background: linear-gradient(135deg, #d4915c, #b36c34); color: #fff;`,
    rankDefault: `background: #f5f0fa; color: #999;`,
    countdownValue: `background: linear-gradient(135deg, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`,
    countdownLabel: `color: #999;`,
    socialPost: `background: #faf8ff; border: 1px solid #ede8f5;`,
    socialName: `color: #333;`,
    socialHandle: `color: #bbb;`,
    socialText: `color: #666;`,
    socialTime: `color: #ccc;`,
    extraCss: "",
  },
  {
    id: "dark-elite",
    num: 4,
    name: "Dark Mode Elite",
    file: "04-dark-elite.html",
    fonts: "Montserrat:wght@300;400;500;600;700",
    bodyStyle: `background: #0f0f0f; font-family: 'Montserrat', sans-serif; color: #e5e5e5;`,
    bgLayer: `background: radial-gradient(circle at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%);`,
    nav: `background: #0f0f0f; border-bottom: 1px solid #1f1f1f; box-shadow: 0 1px 0 rgba(212,175,55,0.1);`,
    navLogo: `color: #d4af37;`,
    navLink: `color: #777;`,
    navLinkHover: `color: #d4af37;`,
    navSignin: `background: transparent; color: #d4af37; border: 1px solid #d4af37;`,
    navSigninHover: `background: rgba(212,175,55,0.1);`,
    navMobile: `color: #d4af37;`,
    footer: `background: #0a0a0a; border-top: 1px solid #1a1a1a;`,
    footerLogo: `color: #d4af37;`,
    footerTagline: `color: #555;`,
    footerSocial: `color: #444;`,
    footerSocialHover: `color: #d4af37;`,
    footerSectionTitle: `color: #d4af37;`,
    footerLink: `color: #666;`,
    footerLinkHover: `color: #d4af37;`,
    footerBottom: `color: #333; border-top: 1px solid #1a1a1a;`,
    card: `background: #1a1a1a; border: 1px solid #2a2a2a; border-top: 2px solid rgba(212,175,55,0.3); border-radius: 0.75rem; padding: 1.25rem; box-shadow: 0 4px 20px rgba(0,0,0,0.4);`,
    statIcon: `color: #d4af37;`,
    statValue: `color: #ffffff; font-weight: 300;`,
    statLabel: `color: #666;`,
    sectionTitle: `color: #d4af37; letter-spacing: 0.12em;`,
    eventTitle: `color: #ffffff; font-weight: 600;`,
    lastUpdated: `color: #444;`,
    statusBadge: `background: rgba(212,175,55,0.15); color: #d4af37; border: 1px solid rgba(212,175,55,0.3);`,
    shareBtn: `background: transparent; border: 1px solid #d4af37; color: #d4af37;`,
    shareBtnHover: `background: rgba(212,175,55,0.1);`,
    techPill: `background: #1f1f1f; border: 1px solid #333; color: #aaa;`,
    techPillTop: `background: rgba(212,175,55,0.08); border-color: rgba(212,175,55,0.3); color: #d4af37;`,
    pillCount: `color: #555;`,
    pillCountTop: `color: rgba(212,175,55,0.5);`,
    trackName: `color: #ccc;`,
    trackCount: `color: #555;`,
    trackBarBg: `background: #222;`,
    trackBarFill: `background: linear-gradient(90deg, #d4af37, #b8962d);`,
    subTitle: `color: #e0e0e0;`,
    subTitleHover: `color: #d4af37;`,
    subTeam: `color: #666;`,
    subLikes: `color: #d4af37;`,
    subDivider: `border-color: #222;`,
    rankGold: `background: #d4af37; color: #1a1200;`,
    rankSilver: `background: #888; color: #1a1a1a;`,
    rankBronze: `background: #8b6914; color: #fff;`,
    rankDefault: `background: #222; color: #666;`,
    countdownValue: `color: #d4af37;`,
    countdownLabel: `color: #555;`,
    socialPost: `background: #1f1f1f; border: 1px solid #2a2a2a;`,
    socialName: `color: #e0e0e0;`,
    socialHandle: `color: #555;`,
    socialText: `color: #999;`,
    socialTime: `color: #444;`,
    extraCss: "",
  },
  {
    id: "aurora",
    num: 5,
    name: "Aurora Borealis",
    file: "05-aurora.html",
    fonts: "Quicksand:wght@300;400;500;600;700",
    bodyStyle: `background: linear-gradient(-45deg, #0f0c29, #302b63, #1b4332, #0f0c29, #1a0533); background-size: 400% 400%; animation: auroraShift 20s ease infinite; font-family: 'Quicksand', sans-serif; color: #e0e0e0;`,
    bgLayer: `background: radial-gradient(ellipse at 20% 40%, rgba(56,189,248,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 60%, rgba(167,139,250,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(52,211,153,0.06) 0%, transparent 40%);`,
    nav: `background: rgba(15,12,41,0.6); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-bottom: 1px solid rgba(255,255,255,0.06);`,
    navLogo: `color: #6ee7b7;`,
    navLink: `color: rgba(255,255,255,0.5);`,
    navLinkHover: `color: #6ee7b7;`,
    navSignin: `background: rgba(52,211,153,0.15); color: #6ee7b7; border: 1px solid rgba(52,211,153,0.3);`,
    navSigninHover: `background: rgba(52,211,153,0.25);`,
    navMobile: `color: #6ee7b7;`,
    footer: `background: rgba(10,8,25,0.7); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-top: 1px solid rgba(255,255,255,0.05);`,
    footerLogo: `color: #6ee7b7;`,
    footerTagline: `color: rgba(255,255,255,0.3);`,
    footerSocial: `color: rgba(255,255,255,0.3);`,
    footerSocialHover: `color: #a78bfa;`,
    footerSectionTitle: `color: rgba(167,139,250,0.6);`,
    footerLink: `color: rgba(255,255,255,0.45);`,
    footerLinkHover: `color: #6ee7b7;`,
    footerBottom: `color: rgba(255,255,255,0.15); border-top: 1px solid rgba(255,255,255,0.05);`,
    card: `background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); border-radius: 1rem; padding: 1.25rem; box-shadow: 0 4px 24px rgba(0,0,0,0.2); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);`,
    statIcon: `color: #34d399;`,
    statValue: `color: #ffffff;`,
    statLabel: `color: rgba(255,255,255,0.4);`,
    sectionTitle: `color: rgba(167,139,250,0.8); font-weight: 600;`,
    eventTitle: `color: #ffffff; font-weight: 700;`,
    lastUpdated: `color: rgba(255,255,255,0.3);`,
    statusBadge: `background: rgba(52,211,153,0.15); color: #34d399; border: 1px solid rgba(52,211,153,0.25);`,
    shareBtn: `background: rgba(167,139,250,0.15); border: 1px solid rgba(167,139,250,0.3); color: #c4b5fd;`,
    shareBtnHover: `background: rgba(167,139,250,0.25);`,
    techPill: `background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.7);`,
    techPillTop: `background: rgba(52,211,153,0.12); border-color: rgba(52,211,153,0.25); color: #6ee7b7;`,
    pillCount: `color: rgba(255,255,255,0.3);`,
    pillCountTop: `color: rgba(52,211,153,0.5);`,
    trackName: `color: #d0d0d0;`,
    trackCount: `color: rgba(255,255,255,0.3);`,
    trackBarBg: `background: rgba(255,255,255,0.06);`,
    trackBarFill: `background: linear-gradient(90deg, #34d399, #a78bfa, #38bdf8);`,
    subTitle: `color: #e0e0e0;`,
    subTitleHover: `color: #6ee7b7;`,
    subTeam: `color: rgba(255,255,255,0.35);`,
    subLikes: `color: rgba(167,139,250,0.7);`,
    subDivider: `border-color: rgba(255,255,255,0.06);`,
    rankGold: `background: rgba(250,204,21,0.2); color: #fde047;`,
    rankSilver: `background: rgba(148,163,184,0.15); color: #94a3b8;`,
    rankBronze: `background: rgba(217,119,6,0.15); color: #fbbf24;`,
    rankDefault: `background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.35);`,
    countdownValue: `color: #6ee7b7;`,
    countdownLabel: `color: rgba(255,255,255,0.35);`,
    socialPost: `background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06);`,
    socialName: `color: #e0e0e0;`,
    socialHandle: `color: rgba(255,255,255,0.3);`,
    socialText: `color: rgba(255,255,255,0.6);`,
    socialTime: `color: rgba(255,255,255,0.2);`,
    extraCss: `@keyframes auroraShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }`,
  },
  {
    id: "retro",
    num: 6,
    name: "Retro Futurism",
    file: "06-retro.html",
    fonts: "Press+Start+2P&family=Space+Mono:wght@400;700",
    bodyStyle: `background: #1a0533; font-family: 'Space Mono', monospace; color: #e0d0f0;`,
    bgLayer: `background: repeating-linear-gradient(0deg, transparent 0px, transparent 39px, rgba(255,107,157,0.06) 39px, rgba(255,107,157,0.06) 40px), repeating-linear-gradient(90deg, transparent 0px, transparent 39px, rgba(255,107,157,0.06) 39px, rgba(255,107,157,0.06) 40px), linear-gradient(180deg, #1a0533 0%, #0d001a 100%);`,
    nav: `background: rgba(26,5,51,0.9); border-bottom: 1px solid rgba(255,107,157,0.2);`,
    navLogo: `font-family: 'Press Start 2P', cursive; font-size: 0.75rem; color: #ff6b9d; text-shadow: 0 0 10px rgba(255,107,157,0.5);`,
    navLink: `color: #8866aa; font-size: 0.75rem;`,
    navLinkHover: `color: #12c2e9; text-shadow: 0 0 6px rgba(18,194,233,0.3);`,
    navSignin: `background: transparent; color: #12c2e9; border: 1px solid rgba(18,194,233,0.4);`,
    navSigninHover: `background: rgba(18,194,233,0.1);`,
    navMobile: `color: #ff6b9d;`,
    footer: `background: rgba(13,0,26,0.95); border-top: 1px solid rgba(196,113,237,0.15);`,
    footerLogo: `font-family: 'Press Start 2P', cursive; font-size: 0.7rem; color: #ff6b9d; text-shadow: 0 0 10px rgba(255,107,157,0.4);`,
    footerTagline: `color: #553377; font-size: 0.8rem;`,
    footerSocial: `color: #664488;`,
    footerSocialHover: `color: #c471ed;`,
    footerSectionTitle: `font-family: 'Press Start 2P', cursive; font-size: 0.45rem; color: #12c2e9; text-shadow: 0 0 6px rgba(18,194,233,0.3);`,
    footerLink: `color: #8866aa;`,
    footerLinkHover: `color: #ff6b9d;`,
    footerBottom: `color: #442266; border-top: 1px solid rgba(196,113,237,0.1);`,
    card: `background: rgba(45,27,78,0.6); border: 1px solid rgba(255,107,157,0.2); border-radius: 0.25rem; padding: 1.25rem; box-shadow: 0 0 20px rgba(196,113,237,0.06);`,
    statIcon: `color: #c471ed;`,
    statValue: `color: #12c2e9; font-family: 'Press Start 2P', cursive; font-size: 1.1rem; text-shadow: 0 0 8px rgba(18,194,233,0.4);`,
    statLabel: `color: #8866aa; font-size: 0.65rem;`,
    sectionTitle: `font-family: 'Press Start 2P', cursive; font-size: 0.55rem; color: #12c2e9; text-shadow: 0 0 10px rgba(18,194,233,0.4); letter-spacing: 0.1em; line-height: 1.8;`,
    eventTitle: `font-family: 'Press Start 2P', cursive; font-size: 1.1rem; color: #ff6b9d; text-shadow: 0 0 20px rgba(255,107,157,0.5); line-height: 1.8;`,
    lastUpdated: `color: #553377;`,
    statusBadge: `background: rgba(255,107,157,0.15); color: #ff6b9d; border: 1px solid rgba(255,107,157,0.3); font-family: 'Press Start 2P', cursive; font-size: 0.5rem;`,
    shareBtn: `background: transparent; border: 1px solid #12c2e9; color: #12c2e9;`,
    shareBtnHover: `background: rgba(18,194,233,0.1); box-shadow: 0 0 15px rgba(18,194,233,0.2);`,
    techPill: `background: rgba(196,113,237,0.08); border: 1px solid rgba(196,113,237,0.2); color: #d0b0e8;`,
    techPillTop: `background: rgba(255,107,157,0.12); border-color: rgba(255,107,157,0.35); color: #ff6b9d;`,
    pillCount: `color: #664488;`,
    pillCountTop: `color: rgba(255,107,157,0.5);`,
    trackName: `color: #d0b0e8;`,
    trackCount: `color: #664488;`,
    trackBarBg: `background: rgba(196,113,237,0.1);`,
    trackBarFill: `background: linear-gradient(90deg, #ff6b9d, #c471ed, #12c2e9);`,
    subTitle: `color: #e0d0f0;`,
    subTitleHover: `color: #ff6b9d;`,
    subTeam: `color: #664488;`,
    subLikes: `color: #c471ed;`,
    subDivider: `border-color: rgba(196,113,237,0.1);`,
    rankGold: `background: #ff6b9d; color: #1a0533;`,
    rankSilver: `background: #c471ed; color: #1a0533;`,
    rankBronze: `background: #12c2e9; color: #1a0533;`,
    rankDefault: `background: rgba(196,113,237,0.15); color: #8866aa;`,
    countdownValue: `color: #ff6b9d; font-family: 'Press Start 2P', cursive; font-size: 0.8rem; text-shadow: 0 0 10px rgba(255,107,157,0.4);`,
    countdownLabel: `color: #664488;`,
    socialPost: `background: rgba(45,27,78,0.4); border: 1px solid rgba(196,113,237,0.15);`,
    socialName: `color: #ff6b9d;`,
    socialHandle: `color: #664488;`,
    socialText: `color: #b0a0c0;`,
    socialTime: `color: #553377;`,
    extraCss: "",
  },
  {
    id: "minimal",
    num: 7,
    name: "Minimalist Premium",
    file: "07-minimal.html",
    fonts: "DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700",
    bodyStyle: `background: #fafafa; font-family: 'DM Sans', sans-serif; color: #1a1a1a;`,
    bgLayer: ``,
    nav: `background: #fff; border-bottom: 1px solid #eee;`,
    navLogo: `color: #111; letter-spacing: -0.03em;`,
    navLink: `color: #999;`,
    navLinkHover: `color: #111;`,
    navSignin: `background: #111; color: #fff; border: none;`,
    navSigninHover: `background: #333;`,
    navMobile: `color: #111;`,
    footer: `background: #111;`,
    footerLogo: `color: #fff;`,
    footerTagline: `color: #666;`,
    footerSocial: `color: #555;`,
    footerSocialHover: `color: #fff;`,
    footerSectionTitle: `color: #555;`,
    footerLink: `color: #888;`,
    footerLinkHover: `color: #fff;`,
    footerBottom: `color: #444; border-top: 1px solid #222;`,
    card: `background: #ffffff; border: 1px solid #eee; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.03), 0 4px 12px rgba(0,0,0,0.04);`,
    statIcon: `color: #ccc;`,
    statValue: `color: #111; font-weight: 300; font-size: 2.5rem;`,
    statLabel: `color: #bbb; font-size: 0.6rem; letter-spacing: 0.15em;`,
    sectionTitle: `color: #999; letter-spacing: 0.2em; font-size: 0.65rem;`,
    eventTitle: `color: #111; font-weight: 700; font-size: 2rem; letter-spacing: -0.02em;`,
    lastUpdated: `color: #ccc;`,
    statusBadge: `background: #111; color: #fff; border: none;`,
    shareBtn: `background: #fff; border: 1px solid #ddd; color: #333;`,
    shareBtnHover: `background: #f5f5f5;`,
    techPill: `background: #f5f5f5; border: 1px solid #eee; color: #666;`,
    techPillTop: `background: #111; border-color: #111; color: #fff;`,
    pillCount: `color: #bbb;`,
    pillCountTop: `color: rgba(255,255,255,0.5);`,
    trackName: `color: #333;`,
    trackCount: `color: #bbb;`,
    trackBarBg: `background: #f0f0f0;`,
    trackBarFill: `background: #111;`,
    subTitle: `color: #1a1a1a;`,
    subTitleHover: `color: #666;`,
    subTeam: `color: #bbb;`,
    subLikes: `color: #ccc;`,
    subDivider: `border-color: #f5f5f5;`,
    rankGold: `background: #1a1a1a; color: #fff;`,
    rankSilver: `background: #555; color: #fff;`,
    rankBronze: `background: #999; color: #fff;`,
    rankDefault: `background: #f0f0f0; color: #bbb;`,
    countdownValue: `color: #111; font-weight: 300;`,
    countdownLabel: `color: #ccc;`,
    socialPost: `background: #f9f9f9; border: 1px solid #eee;`,
    socialName: `color: #1a1a1a;`,
    socialHandle: `color: #ccc;`,
    socialText: `color: #666;`,
    socialTime: `color: #ddd;`,
    extraCss: "",
  },
  {
    id: "holographic",
    num: 8,
    name: "Holographic",
    file: "08-holographic.html",
    fonts: "Sora:wght@300;400;500;600;700",
    bodyStyle: `background: #111; font-family: 'Sora', sans-serif; color: #e0e0e0;`,
    bgLayer: `background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%);`,
    nav: `background: rgba(17,17,17,0.95); border-bottom: 1px solid transparent; animation: holoBorder 6s linear infinite;`,
    navLogo: `background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff, #ff0000); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 4s linear infinite;`,
    navLink: `color: #777;`,
    navLinkHover: `color: #fff;`,
    navSignin: `background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #ccc; animation: holoBorder 6s linear infinite;`,
    navSigninHover: `background: rgba(255,255,255,0.05);`,
    navMobile: `color: #fff;`,
    footer: `background: #0a0a0a; border-top: 1px solid transparent; animation: holoBorder 8s linear infinite;`,
    footerLogo: `background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff, #ff0000); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 4s linear infinite;`,
    footerTagline: `color: #555;`,
    footerSocial: `color: #555;`,
    footerSocialHover: `color: #fff;`,
    footerSectionTitle: `background: linear-gradient(90deg, #ff7700, #ffff00, #00ff00); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 5s linear infinite;`,
    footerLink: `color: #666;`,
    footerLinkHover: `color: #fff;`,
    footerBottom: `color: #333; border-top: 1px solid rgba(255,255,255,0.05);`,
    card: `background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 1rem; padding: 1.25rem; box-shadow: 0 4px 20px rgba(0,0,0,0.3); animation: holoBorder 6s linear infinite;`,
    statIcon: `background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 3s linear infinite;`,
    statValue: `color: #fff;`,
    statLabel: `color: #666;`,
    sectionTitle: `background: linear-gradient(90deg, #ff7700, #ffff00, #00ff00, #0077ff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 5s linear infinite;`,
    eventTitle: `background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff, #ff0000); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: holoShimmer 4s linear infinite; font-weight: 700;`,
    lastUpdated: `color: #444;`,
    statusBadge: `background: rgba(0,255,0,0.1); color: #00ff00; border: 1px solid rgba(0,255,0,0.2);`,
    shareBtn: `background: transparent; border: 1px solid rgba(255,255,255,0.15); color: #ccc; animation: holoBorder 6s linear infinite;`,
    shareBtnHover: `background: rgba(255,255,255,0.05);`,
    techPill: `background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: #bbb;`,
    techPillTop: `border: 1px solid transparent; background: linear-gradient(#1a1a1a, #1a1a1a) padding-box, linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff) border-box; color: #fff;`,
    pillCount: `color: #555;`,
    pillCountTop: `color: #888;`,
    trackName: `color: #ccc;`,
    trackCount: `color: #555;`,
    trackBarBg: `background: rgba(255,255,255,0.06);`,
    trackBarFill: `background: linear-gradient(90deg, #ff0000, #ff7700, #ffff00, #00ff00, #0000ff, #8b00ff); background-size: 200% auto; animation: holoShimmer 3s linear infinite;`,
    subTitle: `color: #e0e0e0;`,
    subTitleHover: `color: #fff;`,
    subTeam: `color: #555;`,
    subLikes: `color: #ff7700;`,
    subDivider: `border-color: rgba(255,255,255,0.05);`,
    rankGold: `background: linear-gradient(135deg, #ff0000, #ff7700, #ffff00); color: #111;`,
    rankSilver: `background: linear-gradient(135deg, #0000ff, #00ff00, #ffff00); color: #111;`,
    rankBronze: `background: linear-gradient(135deg, #8b00ff, #ff0000, #ff7700); color: #111;`,
    rankDefault: `background: rgba(255,255,255,0.05); color: #555;`,
    countdownValue: `color: #fff;`,
    countdownLabel: `color: #555;`,
    socialPost: `background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); animation: holoBorder 8s linear infinite;`,
    socialName: `color: #e0e0e0;`,
    socialHandle: `color: #555;`,
    socialText: `color: #999;`,
    socialTime: `color: #444;`,
    extraCss: `@keyframes holoShimmer { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
    @keyframes holoBorder { 0% { border-color: rgba(255,0,0,0.3); } 16% { border-color: rgba(255,165,0,0.3); } 33% { border-color: rgba(255,255,0,0.3); } 50% { border-color: rgba(0,255,0,0.3); } 66% { border-color: rgba(0,0,255,0.3); } 83% { border-color: rgba(139,0,255,0.3); } 100% { border-color: rgba(255,0,0,0.3); } }`,
  },
  {
    id: "corporate",
    num: 9,
    name: "Corporate Sleek",
    file: "09-corporate.html",
    fonts: "IBM+Plex+Sans:wght@300;400;500;600",
    bodyStyle: `background: #f8fafc; font-family: 'IBM Plex Sans', sans-serif; color: #1e293b;`,
    bgLayer: ``,
    nav: `background: #fff; border-bottom: 1px solid #e2e8f0; box-shadow: 0 1px 4px rgba(0,0,0,0.04);`,
    navLogo: `color: #0f172a;`,
    navLink: `color: #64748b;`,
    navLinkHover: `color: #0ea5e9;`,
    navSignin: `background: #0ea5e9; color: #fff; border: none;`,
    navSigninHover: `background: #0284c7;`,
    navMobile: `color: #0f172a;`,
    footer: `background: #0f172a;`,
    footerLogo: `color: #fff;`,
    footerTagline: `color: #64748b;`,
    footerSocial: `color: #475569;`,
    footerSocialHover: `color: #0ea5e9;`,
    footerSectionTitle: `color: #94a3b8;`,
    footerLink: `color: #64748b;`,
    footerLinkHover: `color: #0ea5e9;`,
    footerBottom: `color: #475569; border-top: 1px solid #1e293b;`,
    card: `background: #ffffff; border: 1px solid #e2e8f0; border-left: 3px solid #0ea5e9; border-radius: 0.5rem; padding: 1.25rem; box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04);`,
    statIcon: `color: #0ea5e9;`,
    statValue: `color: #0f172a; font-weight: 600;`,
    statLabel: `color: #94a3b8;`,
    sectionTitle: `color: #64748b; letter-spacing: 0.08em; border-bottom: 2px solid #0ea5e9; display: inline-block; padding-bottom: 0.25rem;`,
    eventTitle: `color: #0f172a; font-weight: 600;`,
    lastUpdated: `color: #94a3b8;`,
    statusBadge: `background: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;`,
    shareBtn: `background: #0ea5e9; border: none; color: #fff;`,
    shareBtnHover: `background: #0284c7;`,
    techPill: `background: #f8fafc; border: 1px solid #e2e8f0; color: #475569;`,
    techPillTop: `background: #f0f9ff; border-color: #bae6fd; color: #0369a1; font-weight: 600;`,
    pillCount: `color: #94a3b8;`,
    pillCountTop: `color: #7dd3fc;`,
    trackName: `color: #334155;`,
    trackCount: `color: #94a3b8;`,
    trackBarBg: `background: #f1f5f9;`,
    trackBarFill: `background: linear-gradient(90deg, #0ea5e9, #0284c7);`,
    subTitle: `color: #1e293b;`,
    subTitleHover: `color: #0ea5e9;`,
    subTeam: `color: #94a3b8;`,
    subLikes: `color: #0ea5e9;`,
    subDivider: `border-color: #f1f5f9;`,
    rankGold: `background: #fbbf24; color: #78350f;`,
    rankSilver: `background: #cbd5e1; color: #334155;`,
    rankBronze: `background: #f97316; color: #fff;`,
    rankDefault: `background: #f1f5f9; color: #94a3b8;`,
    countdownValue: `color: #0f172a; font-weight: 600;`,
    countdownLabel: `color: #94a3b8;`,
    socialPost: `background: #f8fafc; border: 1px solid #e2e8f0;`,
    socialName: `color: #0f172a;`,
    socialHandle: `color: #94a3b8;`,
    socialText: `color: #475569;`,
    socialTime: `color: #cbd5e1;`,
    extraCss: `.stat-card { border-top: 3px solid #0ea5e9; border-left: none; }`,
  },
  {
    id: "sunset",
    num: 10,
    name: "Sunset Warmth",
    file: "10-sunset.html",
    fonts: "Nunito:wght@400;600;700;800",
    bodyStyle: `background: linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); font-family: 'Nunito', sans-serif; color: #f0e0d0;`,
    bgLayer: `background: radial-gradient(ellipse at 30% 20%, rgba(255,107,53,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(239,160,11,0.06) 0%, transparent 50%);`,
    nav: `background: rgba(26,26,46,0.85); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-bottom: 1px solid rgba(255,107,53,0.1);`,
    navLogo: `color: #ff6b35;`,
    navLink: `color: rgba(255,255,255,0.45);`,
    navLinkHover: `color: #ff6b35;`,
    navSignin: `background: rgba(255,107,53,0.15); color: #ff6b35; border: 1px solid rgba(255,107,53,0.3);`,
    navSigninHover: `background: rgba(255,107,53,0.25);`,
    navMobile: `color: #ff6b35;`,
    footer: `background: rgba(15,15,30,0.9); border-top: 1px solid rgba(255,107,53,0.08);`,
    footerLogo: `color: #ff6b35;`,
    footerTagline: `color: rgba(255,255,255,0.3);`,
    footerSocial: `color: rgba(255,255,255,0.25);`,
    footerSocialHover: `color: #efa00b;`,
    footerSectionTitle: `color: #ff6b35;`,
    footerLink: `color: rgba(255,255,255,0.45);`,
    footerLinkHover: `color: #efa00b;`,
    footerBottom: `color: rgba(255,255,255,0.2); border-top: 1px solid rgba(255,255,255,0.05);`,
    card: `background: rgba(255,255,255,0.06); border: 1px solid rgba(255,165,0,0.12); border-radius: 1rem; padding: 1.25rem; box-shadow: 0 4px 20px rgba(0,0,0,0.2);`,
    statIcon: `color: #ff6b35;`,
    statValue: `color: #ffffff;`,
    statLabel: `color: rgba(255,255,255,0.4);`,
    sectionTitle: `color: #ff6b35; letter-spacing: 0.1em;`,
    eventTitle: `color: #ffffff; font-weight: 800;`,
    lastUpdated: `color: rgba(255,255,255,0.25);`,
    statusBadge: `background: rgba(255,107,53,0.2); color: #ff6b35; border: 1px solid rgba(255,107,53,0.3);`,
    shareBtn: `background: rgba(255,107,53,0.15); border: 1px solid rgba(255,107,53,0.3); color: #ff6b35;`,
    shareBtnHover: `background: rgba(255,107,53,0.25);`,
    techPill: `background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); color: rgba(255,255,255,0.7);`,
    techPillTop: `background: rgba(255,107,53,0.15); border-color: rgba(255,107,53,0.3); color: #ff6b35;`,
    pillCount: `color: rgba(255,255,255,0.3);`,
    pillCountTop: `color: rgba(255,107,53,0.5);`,
    trackName: `color: #f0e0d0;`,
    trackCount: `color: rgba(255,255,255,0.35);`,
    trackBarBg: `background: rgba(255,255,255,0.06);`,
    trackBarFill: `background: linear-gradient(90deg, #ff6b35, #efa00b);`,
    subTitle: `color: #f0e0d0;`,
    subTitleHover: `color: #ff6b35;`,
    subTeam: `color: rgba(255,255,255,0.35);`,
    subLikes: `color: #efa00b;`,
    subDivider: `border-color: rgba(255,255,255,0.06);`,
    rankGold: `background: #efa00b; color: #1a1200;`,
    rankSilver: `background: #f7c59f; color: #5a3e1b;`,
    rankBronze: `background: #ff6b35; color: #fff;`,
    rankDefault: `background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.35);`,
    countdownValue: `color: #ff6b35;`,
    countdownLabel: `color: rgba(255,255,255,0.35);`,
    socialPost: `background: rgba(255,255,255,0.04); border: 1px solid rgba(255,165,0,0.08);`,
    socialName: `color: #f0e0d0;`,
    socialHandle: `color: rgba(255,255,255,0.3);`,
    socialText: `color: rgba(255,255,255,0.6);`,
    socialTime: `color: rgba(255,255,255,0.2);`,
    extraCss: "",
  },
]

function generateHTML(t) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>lablab.ai Live — ${t.name}</title>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=${t.fonts}&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; padding: 0; min-height: 100vh; ${t.bodyStyle} }
    #app { min-height: 100vh; display: flex; flex-direction: column; position: relative; overflow-x: hidden; }
    .bg-layer { position: fixed; inset: 0; z-index: 0; pointer-events: none; ${t.bgLayer} }
    .page-container { position: relative; z-index: 1; max-width: 48rem; margin: 0 auto; padding: 2rem 1rem; flex: 1; }
    @media (min-width: 640px) { .page-container { padding: 2rem 1.5rem; } }

    @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-in { animation: fadeSlideUp 0.5s ease forwards; opacity: 0; }
    .stagger-1 { animation-delay: 0ms; } .stagger-2 { animation-delay: 60ms; } .stagger-3 { animation-delay: 120ms; }
    .stagger-4 { animation-delay: 180ms; } .stagger-5 { animation-delay: 240ms; } .stagger-6 { animation-delay: 300ms; } .stagger-7 { animation-delay: 360ms; }
    @keyframes pulseDot { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
    .pulse-dot { animation: pulseDot 2s ease-in-out infinite; }
    @keyframes growBar { from { width: 0%; } }
    .track-bar-fill { animation: growBar 0.8s ease-out forwards; }
    .count-up { font-variant-numeric: tabular-nums; }
    ${t.extraCss}

    .site-nav { position: relative; z-index: 10; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.5rem 1.5rem; ${t.nav} }
    @media (min-width: 1024px) { .site-nav { padding: 1rem 2rem; } }
    .nav-logo-text { font-weight: 700; font-size: 1.25rem; letter-spacing: -0.02em; ${t.navLogo} }
    .nav-links { display: none; align-items: center; gap: 1.5rem; }
    @media (min-width: 768px) { .nav-links { display: flex; } }
    .nav-link { font-size: 0.875rem; font-weight: 600; text-decoration: none; cursor: pointer; ${t.navLink} }
    .nav-link:hover { ${t.navLinkHover} }
    .nav-right { display: flex; align-items: center; gap: 0.75rem; }
    .nav-signin { font-size: 0.875rem; font-weight: 600; padding: 0.375rem 1rem; border-radius: 0.5rem; cursor: pointer; text-decoration: none; ${t.navSignin} }
    .nav-signin:hover { ${t.navSigninHover} }
    .nav-mobile-btn { display: flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem; border-radius: 0.375rem; border: none; background: transparent; cursor: pointer; ${t.navMobile} }
    @media (min-width: 768px) { .nav-mobile-btn { display: none; } }

    .site-footer { position: relative; z-index: 1; padding: 3rem 1rem 1.5rem; margin-top: auto; ${t.footer} }
    @media (min-width: 640px) { .site-footer { padding: 3rem 1.5rem 1.5rem; } }
    @media (min-width: 1024px) { .site-footer { padding: 4rem 2rem 1.5rem; } }
    .footer-inner { max-width: 80rem; margin: 0 auto; }
    .footer-top { display: grid; gap: 2rem; }
    @media (min-width: 1024px) { .footer-top { grid-template-columns: 1fr 2fr; gap: 4rem; } }
    .footer-brand-tagline { font-size: 0.875rem; line-height: 1.6; margin-top: 0.75rem; max-width: 20rem; ${t.footerTagline} }
    .footer-socials { display: flex; gap: 1rem; margin-top: 1rem; }
    .footer-social-icon { width: 1.25rem; height: 1.25rem; cursor: pointer; ${t.footerSocial} }
    .footer-social-icon:hover { ${t.footerSocialHover} }
    .footer-links-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
    @media (max-width: 639px) { .footer-links-grid { grid-template-columns: 1fr; } }
    .footer-section-title { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.75rem; ${t.footerSectionTitle} }
    .footer-link { display: block; font-size: 0.875rem; text-decoration: none; cursor: pointer; margin-bottom: 0.5rem; ${t.footerLink} }
    .footer-link:hover { ${t.footerLinkHover} }
    .footer-bottom { margin-top: 2rem; padding-top: 1.5rem; font-size: 0.75rem; text-align: center; ${t.footerBottom} }
    .footer-logo-text { ${t.footerLogo} }

    .card, .stat-card { ${t.card} }
    .stat-icon { ${t.statIcon} }
    .stat-value { ${t.statValue} }
    .stat-label { ${t.statLabel} }
    .section-title { ${t.sectionTitle} }
    .event-title { ${t.eventTitle} }
    .last-updated { ${t.lastUpdated} }
    .status-badge { ${t.statusBadge} }
    .share-btn { ${t.shareBtn} }
    .share-btn:hover { ${t.shareBtnHover} }
    .tech-pill { ${t.techPill} }
    .tech-pill.top { ${t.techPillTop} }
    .tech-pill .pill-count { ${t.pillCount} }
    .tech-pill.top .pill-count { ${t.pillCountTop} }
    .track-name { ${t.trackName} }
    .track-count { ${t.trackCount} }
    .track-bar-bg { ${t.trackBarBg} }
    .track-bar-fill { ${t.trackBarFill} }
    .submission-title { ${t.subTitle} }
    .submission-title:hover { ${t.subTitleHover} }
    .submission-team { ${t.subTeam} }
    .submission-likes { ${t.subLikes} }
    .submission-divider { ${t.subDivider} }
    .rank-badge.gold { ${t.rankGold} }
    .rank-badge.silver { ${t.rankSilver} }
    .rank-badge.bronze { ${t.rankBronze} }
    .rank-badge.default { ${t.rankDefault} }
    .countdown-value { ${t.countdownValue} }
    .countdown-label { ${t.countdownLabel} }
    .social-post { ${t.socialPost} }
    .social-name { ${t.socialName} }
    .social-handle { ${t.socialHandle} }
    .social-text { ${t.socialText} }
    .social-time { ${t.socialTime} }

    .thumb-gradient-1 { background: linear-gradient(135deg, #667eea, #764ba2); }
    .thumb-gradient-2 { background: linear-gradient(135deg, #f093fb, #f5576c); }
    .thumb-gradient-3 { background: linear-gradient(135deg, #4facfe, #00f2fe); }
    .thumb-gradient-4 { background: linear-gradient(135deg, #43e97b, #38f9d7); }
    .thumb-gradient-5 { background: linear-gradient(135deg, #fa709a, #fee140); }
    .avatar-1 { background: linear-gradient(135deg, #667eea, #764ba2); }
    .avatar-2 { background: linear-gradient(135deg, #f5576c, #ff9a9e); }
    .avatar-3 { background: linear-gradient(135deg, #4facfe, #00f2fe); }
    .avatar-4 { background: linear-gradient(135deg, #43e97b, #38f9d7); }

    .theme-label { position: fixed; top: 1rem; right: 1rem; z-index: 100; background: rgba(0,0,0,0.6); backdrop-filter: blur(12px); color: #fff; padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.05em; font-family: 'Inter', sans-serif; }
  </style>
</head>
<body>
  <div id="app">
    <div class="bg-layer"></div>
    <div class="theme-label">${t.num} / 10 — ${t.name}</div>

    <!-- NAV -->
    <nav class="site-nav">
      <div class="flex items-center gap-8">
        <a href="#" class="flex items-center gap-2 no-underline">
          <svg class="h-8 w-8" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.15"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">L</text></svg>
          <span class="nav-logo-text">lablab.ai</span>
        </a>
        <div class="nav-links">
          <a class="nav-link">AI Hackathons</a>
          <a class="nav-link">AI Apps</a>
          <a class="nav-link">AI Tech</a>
          <a class="nav-link">AI Tutorials</a>
          <a class="nav-link">AI Articles</a>
          <a class="nav-link">Surge</a>
          <a class="nav-link" style="opacity:0.9">Sponsor</a>
        </div>
      </div>
      <div class="nav-right">
        <a class="nav-signin">Sign in</a>
        <button class="nav-mobile-btn" aria-label="Toggle menu">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
        </button>
      </div>
    </nav>

    <!-- MAIN CONTENT -->
    <div class="page-container">
      <div class="animate-in stagger-1">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-8">
          <div>
            <div class="mb-1.5 flex items-center gap-2">
              <span class="status-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"><span class="pulse-dot h-1.5 w-1.5 rounded-full bg-current"></span> Live</span>
            </div>
            <h1 class="event-title text-2xl font-bold">AI Agents Hackathon 2026</h1>
            <p class="last-updated mt-0.5 text-xs">Updated at 14:32</p>
          </div>
          <div class="flex flex-col items-start sm:items-end gap-3">
            <div class="text-right">
              <div class="countdown-value text-lg font-bold tracking-wide" style="font-variant-numeric:tabular-nums;">2d 14h 27m</div>
              <div class="countdown-label text-xs">Ends in</div>
            </div>
            <a class="share-btn inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer" style="text-decoration:none;">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935-2.186 2.25 2.25 0 0 0-3.935 2.186Zm0-12.814a2.25 2.25 0 1 0 3.933 2.185 2.25 2.25 0 0 0-3.933-2.185Z" /></svg>
              Share on X
            </a>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-8">
        <div class="stat-card flex flex-col items-center gap-1 animate-in stagger-2">
          <svg class="stat-icon h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></svg>
          <span class="stat-value text-3xl font-bold count-up">2,847</span>
          <span class="stat-label text-xs font-medium uppercase tracking-wider">Participants</span>
        </div>
        <div class="stat-card flex flex-col items-center gap-1 animate-in stagger-2">
          <svg class="stat-icon h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" /></svg>
          <span class="stat-value text-3xl font-bold count-up">412</span>
          <span class="stat-label text-xs font-medium uppercase tracking-wider">Teams</span>
        </div>
        <div class="stat-card flex flex-col items-center gap-1 animate-in stagger-3">
          <svg class="stat-icon h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
          <span class="stat-value text-3xl font-bold count-up">89</span>
          <span class="stat-label text-xs font-medium uppercase tracking-wider">Submissions</span>
        </div>
        <div class="stat-card flex flex-col items-center gap-1 animate-in stagger-3">
          <svg class="stat-icon h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
          <span class="stat-value text-3xl font-bold count-up">156</span>
          <span class="stat-label text-xs font-medium uppercase tracking-wider">Drafts in Progress</span>
        </div>
      </div>

      <div class="card mb-8 animate-in stagger-4">
        <h2 class="section-title mb-4 text-sm font-semibold uppercase tracking-wider">Social Wall</h2>
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="social-post rounded-lg p-3 flex gap-3"><div class="avatar-1 h-8 w-8 rounded-full flex-shrink-0"></div><div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="social-name text-sm font-semibold">Sarah Chen</span><span class="social-handle text-xs">@sarahcodes</span></div><p class="social-text text-sm mt-1">Just submitted our AI agent for the hackathon! So excited to see how it performs against the competition</p><span class="social-time text-xs mt-1 block">2 min ago</span></div></div>
          <div class="social-post rounded-lg p-3 flex gap-3"><div class="avatar-2 h-8 w-8 rounded-full flex-shrink-0"></div><div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="social-name text-sm font-semibold">Alex Rivera</span><span class="social-handle text-xs">@alexdev_ai</span></div><p class="social-text text-sm mt-1">Our team is pulling an all-nighter to get our autonomous workflow builder ready. Coffee count: 7</p><span class="social-time text-xs mt-1 block">8 min ago</span></div></div>
          <div class="social-post rounded-lg p-3 flex gap-3"><div class="avatar-3 h-8 w-8 rounded-full flex-shrink-0"></div><div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="social-name text-sm font-semibold">Maria Gonzalez</span><span class="social-handle text-xs">@maria_ml</span></div><p class="social-text text-sm mt-1">Amazing what people are building at #AIAgentsHackathon! The future of autonomous AI is here</p><span class="social-time text-xs mt-1 block">15 min ago</span></div></div>
          <div class="social-post rounded-lg p-3 flex gap-3"><div class="avatar-4 h-8 w-8 rounded-full flex-shrink-0"></div><div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="social-name text-sm font-semibold">James Park</span><span class="social-handle text-xs">@jparkdev</span></div><p class="social-text text-sm mt-1">Just integrated CrewAI with our project — multi-agent coordination is insane! Demo video coming soon</p><span class="social-time text-xs mt-1 block">23 min ago</span></div></div>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 mb-8">
        <div class="card animate-in stagger-5">
          <h2 class="section-title mb-4 text-sm font-semibold uppercase tracking-wider">Technologies Being Used</h2>
          <div class="flex flex-wrap gap-2">
            <span class="tech-pill top inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold">Python <span class="pill-count text-xs">71</span></span>
            <span class="tech-pill top inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold">GPT-4o <span class="pill-count text-xs">67</span></span>
            <span class="tech-pill top inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold">LangChain <span class="pill-count text-xs">54</span></span>
            <span class="tech-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm" style="opacity:0.9">Claude <span class="pill-count text-xs">48</span></span>
            <span class="tech-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm" style="opacity:0.75">Pinecone <span class="pill-count text-xs">31</span></span>
            <span class="tech-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm" style="opacity:0.7">Next.js <span class="pill-count text-xs">28</span></span>
            <span class="tech-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm" style="opacity:0.6">Gemini <span class="pill-count text-xs">22</span></span>
            <span class="tech-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm" style="opacity:0.5">Supabase <span class="pill-count text-xs">17</span></span>
          </div>
        </div>
        <div class="card animate-in stagger-5">
          <h2 class="section-title mb-4 text-sm font-semibold uppercase tracking-wider">Submissions by Track</h2>
          <ul class="space-y-2.5">
            <li><div class="mb-1 flex items-center justify-between text-sm"><span class="track-name font-medium">Best AI Agent</span><span class="track-count">34 submissions</span></div><div class="track-bar-bg h-1.5 w-full overflow-hidden rounded-full"><div class="track-bar-fill h-full rounded-full" style="width:100%"></div></div></li>
            <li><div class="mb-1 flex items-center justify-between text-sm"><span class="track-name font-medium">Most Creative Use Case</span><span class="track-count">28 submissions</span></div><div class="track-bar-bg h-1.5 w-full overflow-hidden rounded-full"><div class="track-bar-fill h-full rounded-full" style="width:82%"></div></div></li>
            <li><div class="mb-1 flex items-center justify-between text-sm"><span class="track-name font-medium">Best Use of Sponsor API</span><span class="track-count">18 submissions</span></div><div class="track-bar-bg h-1.5 w-full overflow-hidden rounded-full"><div class="track-bar-fill h-full rounded-full" style="width:53%"></div></div></li>
            <li><div class="mb-1 flex items-center justify-between text-sm"><span class="track-name font-medium">Social Impact</span><span class="track-count">9 submissions</span></div><div class="track-bar-bg h-1.5 w-full overflow-hidden rounded-full"><div class="track-bar-fill h-full rounded-full" style="width:26%"></div></div></li>
          </ul>
        </div>
      </div>

      <div class="card mb-8 animate-in stagger-6">
        <h2 class="section-title mb-4 text-sm font-semibold uppercase tracking-wider">Top Submissions by Community Vote</h2>
        <ol>
          <li class="flex items-center gap-3 py-3"><span class="rank-badge gold flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">1</span><div class="thumb-gradient-1 h-10 w-10 flex-shrink-0 rounded-md"></div><div class="min-w-0 flex-1"><span class="submission-title block truncate text-sm font-medium cursor-pointer">AgentFlow — Autonomous Workflow Builder</span><span class="submission-team truncate text-xs">Neural Nomads</span></div><div class="submission-likes flex flex-shrink-0 items-center gap-1 text-xs"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg><span>142</span></div></li>
          <li class="flex items-center gap-3 py-3 submission-divider border-t"><span class="rank-badge silver flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">2</span><div class="thumb-gradient-2 h-10 w-10 flex-shrink-0 rounded-md"></div><div class="min-w-0 flex-1"><span class="submission-title block truncate text-sm font-medium cursor-pointer">MediAgent — AI Health Assistant</span><span class="submission-team truncate text-xs">HealthHackers</span></div><div class="submission-likes flex flex-shrink-0 items-center gap-1 text-xs"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg><span>118</span></div></li>
          <li class="flex items-center gap-3 py-3 submission-divider border-t"><span class="rank-badge bronze flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">3</span><div class="thumb-gradient-3 h-10 w-10 flex-shrink-0 rounded-md"></div><div class="min-w-0 flex-1"><span class="submission-title block truncate text-sm font-medium cursor-pointer">CodePilot — Pair Programming Agent</span><span class="submission-team truncate text-xs">Syntax Surfers</span></div><div class="submission-likes flex flex-shrink-0 items-center gap-1 text-xs"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg><span>97</span></div></li>
          <li class="flex items-center gap-3 py-3 submission-divider border-t"><span class="rank-badge default flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">4</span><div class="thumb-gradient-4 h-10 w-10 flex-shrink-0 rounded-md"></div><div class="min-w-0 flex-1"><span class="submission-title block truncate text-sm font-medium cursor-pointer">EcoTrack — Sustainability Monitor</span><span class="submission-team truncate text-xs">Green Machines</span></div><div class="submission-likes flex flex-shrink-0 items-center gap-1 text-xs"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg><span>84</span></div></li>
          <li class="flex items-center gap-3 py-3 submission-divider border-t"><span class="rank-badge default flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">5</span><div class="thumb-gradient-5 h-10 w-10 flex-shrink-0 rounded-md"></div><div class="min-w-0 flex-1"><span class="submission-title block truncate text-sm font-medium cursor-pointer">TutorBot — Adaptive Learning Agent</span><span class="submission-team truncate text-xs">EduTech Wizards</span></div><div class="submission-likes flex flex-shrink-0 items-center gap-1 text-xs"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg><span>71</span></div></li>
        </ol>
      </div>
    </div>

    <!-- FOOTER -->
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <div>
            <a href="#" class="flex items-center gap-2 no-underline">
              <svg class="h-8 w-8" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="8" fill="currentColor" fill-opacity="0.15"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">L</text></svg>
              <span class="footer-logo-text font-bold text-xl">lablab.ai</span>
            </a>
            <p class="footer-brand-tagline">Unlocking state-of-the-art artificial intelligence and building with the world's talent</p>
            <div class="footer-socials">
              <svg class="footer-social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              <svg class="footer-social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              <svg class="footer-social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              <svg class="footer-social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg>
              <svg class="footer-social-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 0-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/></svg>
            </div>
          </div>
          <div class="footer-links-grid">
            <div><h3 class="footer-section-title">Links</h3><a class="footer-link">AI Tech</a><a class="footer-link">AI Hackathons</a><a class="footer-link">AI Tutorials</a><a class="footer-link">AI Applications</a><a class="footer-link">Surge</a><a class="footer-link">AI Articles</a><a class="footer-link">Writers</a></div>
            <div><h3 class="footer-section-title">lablab</h3><a class="footer-link">About</a><a class="footer-link">Brand</a><a class="footer-link">Hackathon Guidelines</a><a class="footer-link">Terms of Use</a><a class="footer-link">Code of Conduct</a><a class="footer-link">Privacy Policy</a></div>
            <div><h3 class="footer-section-title">Get in touch</h3><a class="footer-link">Discord</a><a class="footer-link">Sponsor</a><a class="footer-link">Cooperation</a><a class="footer-link">Contribute</a><a class="footer-link">community@lablab.ai</a></div>
          </div>
        </div>
        <div class="footer-bottom">&copy; 2026 NativelyAI Inc. All rights reserved.</div>
      </div>
    </footer>
  </div>
</body>
</html>`
}

const outDir = path.join(__dirname, "themes")
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

// Skip glassmorphic (already created manually), generate the rest
themes.forEach((t) => {
  const filePath = path.join(outDir, t.file)
  fs.writeFileSync(filePath, generateHTML(t), "utf8")
  console.log(`Created: ${t.file}`)
})

// Also create an index page that links to all 10
const indexHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>lablab.ai Live Page — All 10 Theme Designs</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; background: #0f0f0f; color: #e0e0e0; min-height: 100vh; padding: 3rem 1.5rem; }
    h1 { text-align: center; font-size: 1.75rem; font-weight: 700; margin-bottom: 0.5rem; }
    .subtitle { text-align: center; color: #888; margin-bottom: 2.5rem; font-size: 0.875rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; max-width: 72rem; margin: 0 auto; }
    .card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: 0.75rem; padding: 1.25rem; transition: all 0.2s; text-decoration: none; color: inherit; }
    .card:hover { border-color: #555; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.4); }
    .card-num { font-size: 0.7rem; color: #666; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
    .card-name { font-size: 1.125rem; font-weight: 600; margin-bottom: 0.25rem; }
    .card-desc { font-size: 0.8rem; color: #888; }
  </style>
</head>
<body>
  <h1>Live Page Design Showcase</h1>
  <p class="subtitle">Click any design to view the full page with lablab.ai header & footer</p>
  <div class="grid">
${themes
  .map(
    (t) => `    <a href="${t.file}" class="card" target="_blank">
      <div class="card-num">Design ${t.num} / 10</div>
      <div class="card-name">${t.name}</div>
      <div class="card-desc">Full page with nav, live dashboard, and footer</div>
    </a>`,
  )
  .join("\n")}
  </div>
</body>
</html>`

fs.writeFileSync(path.join(outDir, "index.html"), indexHTML, "utf8")
console.log("Created: index.html (gallery)")
console.log("Done! Open themes/index.html to browse all designs.")
