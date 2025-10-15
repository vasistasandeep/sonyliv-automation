# 📋 SonyLIV Test Scenarios - Quick Reference Card

## 🎯 Test Suites Overview

| Suite | Tests | Time | Priority | Command |
|-------|-------|------|----------|---------|
| ⚡ **Smoke** | 5 | 10s | 🔴 Critical | `npm run test:smoke -- --project=chromium` |
| 🏠 **Core** | 7 | 2min | 🔴 Critical | `npm run test:core` |
| 🔐 **Auth** | 10 | 3min | 🔴 Critical | `npm run test:login` |
| 🎬 **Content** | 11 | 4min | 🟡 High | `npm run test:content` |
| 📺 **Video** | 11 | 5min | 🔴 Critical | `npm run test:video` |
| 💳 **Subscription** | 10 | 3min | 🟡 High | `npm run test:subscription` |
| 📱 **Mobile** | 15 | 4min | 🟡 High | `npm run test:mobile-responsive` |
| ⚡ **Performance** | 11 | 4min | 🟢 Medium | `npm run test:performance` |
| **TOTAL** | **80** | **15min** | - | `npm test` |

---

## 🚀 Quick Commands

```powershell
# Fastest - Daily Dev
npm run test:smoke -- --project=chromium     # 10 seconds, 5 tests

# Quick Validation - Before Commit
npm run test:core -- --project=chromium      # 30 seconds, 7 tests

# Full Regression - Before Release
npm test                                     # 15 minutes, 560 tests

# View Results
npm run report                               # HTML report with screenshots
```

---

## 📊 What Each Suite Tests

### ⚡ Smoke (5 tests - 10s)
✅ Homepage loads  
✅ Logo visible  
✅ Navigation present  
✅ Search available  
✅ Content displays  

### 🏠 Core (7 tests - 2min)
✅ Homepage  
✅ Navigation menu  
✅ Search functionality  
✅ Login modal  
✅ Trending content  
✅ Content playback  
✅ Footer links  

### 🔐 Auth (10 tests - 3min)
✅ Login modal  
✅ Email validation  
✅ Password validation  
✅ Error handling  
✅ Sign up flow  
✅ Forgot password  
✅ Social login  
✅ Remember me  
✅ Accessibility  

### 🎬 Content (11 tests - 4min)
✅ Content sections  
✅ Search  
✅ Categories  
✅ Interactions  
✅ Infinite scroll  
✅ Filters/sorting  
✅ Trending  
✅ Auto-suggestions  
✅ Watch history  
✅ Metadata  
✅ Carousels  

### 📺 Video (11 tests - 5min)
✅ Player init  
✅ Play/pause  
✅ Quality settings  
✅ Seeking  
✅ Subtitles  
✅ Fullscreen  
✅ Keyboard shortcuts  
✅ Error handling  
✅ Autoplay  
✅ Loading states  
✅ Responsive player  

### 💳 Subscription (10 tests - 3min)
✅ Premium identification  
✅ Access control  
✅ Plan display  
✅ Plan selection  
✅ Free trial  
✅ Payment methods  
✅ Benefits  
✅ Comparison  
✅ Cancellation  
✅ Previews  

### 📱 Mobile (15 tests - 4min)
✅ Mobile navigation  
✅ Mobile search  
✅ Touch gestures  
✅ Orientation  
✅ Accessibility  
✅ iOS compatibility  
✅ Android compatibility  
✅ Tablet optimization  

### ⚡ Performance (11 tests - 4min)
✅ Page load speed  
✅ Core Web Vitals  
✅ Navigation speed  
✅ Search performance  
✅ Image optimization  
✅ Player performance  
✅ Memory management  
✅ Network efficiency  
✅ Scroll performance  

---

## 🎯 User Journeys Covered

| Journey | Suites Involved |
|---------|----------------|
| **New Visitor** | Smoke → Core → Content |
| **Registration** | Auth |
| **Content Discovery** | Content → Search |
| **Watch Content** | Video → Player Controls |
| **Premium Upgrade** | Subscription → Payment |
| **Mobile User** | Mobile → Touch → Gestures |
| **Performance** | All Suites (monitored) |

---

## 🌐 Browser Coverage

| Browser | Desktop | Mobile | Total Tests |
|---------|---------|--------|-------------|
| Chromium | ✅ | ✅ | 80 |
| Firefox | ✅ | - | 80 |
| Safari | ✅ | ✅ | 80 |
| Edge | ✅ | - | 80 |
| Chrome | ✅ | - | 80 |
| **Total** | - | - | **560** |

---

## 📈 Test Metrics

- **Total Scenarios**: 80
- **Total Executions**: 560 (80 × 7 browsers)
- **Pass Rate**: 100% ✅
- **Coverage**: 85% functional
- **Execution Time**: 10s (smoke) to 15min (full)

---

## 🔍 When to Run What

| Situation | Run This | Time |
|-----------|----------|------|
| **Every save** | Nothing (too often) | - |
| **Before commit** | Smoke tests | 10s |
| **Before PR** | Core + Auth | 5min |
| **Before merge** | Full suite (single browser) | 3min |
| **Before deploy** | Full suite (all browsers) | 15min |
| **Nightly CI/CD** | Full suite + Performance | 15min |
| **Quick check** | Smoke only | 10s |

---

## 📁 File Locations

```
tests/
├── sonyliv-smoke.spec.ts              ⚡ Smoke (5)
├── sonyliv-core-functionality.spec.ts 🏠 Core (7)
├── sonyliv-authentication.spec.ts     🔐 Auth (10)
├── sonyliv-content-browsing.spec.ts   🎬 Content (11)
├── sonyliv-video-playback.spec.ts     📺 Video (11)
├── sonyliv-subscription.spec.ts       💳 Subscription (10)
├── sonyliv-mobile-responsive.spec.ts  📱 Mobile (15)
└── sonyliv-performance.spec.ts        ⚡ Performance (11)
```

---

## 🎨 View Results

```powershell
# HTML Report (Beautiful)
npm run report

# Dashboard (Interactive)
npm run dashboard
# Then open: http://localhost:3000

# CI/CD Reports
# - JSON: results.json
# - JUnit: results.xml
# - HTML: playwright-report/index.html
```

---

## 🚨 Priority Legend

- 🔴 **Critical (P0)**: Must pass before release
- 🟡 **High (P1)**: Should pass before release  
- 🟢 **Medium (P2)**: Nice to have

---

## 📞 Quick Help

**Full Documentation**: `TEST-SCENARIOS.md`  
**How to Run**: `HOW-TO-RUN.md`  
**Quick Start**: `QUICK-START-GUIDE.md`  
**Smoke Tests**: `SMOKE-TESTS-SUCCESS.md`

---

*Print this card for quick reference! 📋*  
*Last Updated: October 15, 2025*