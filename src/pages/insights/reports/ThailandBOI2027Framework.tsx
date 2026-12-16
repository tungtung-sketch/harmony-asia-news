import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import SEO from '@/components/SEO';
import { useI18n } from '@/i18n/I18nProvider';
import { useAuth } from '@/contexts/AuthContext';
import { usePaywall } from '@/hooks/usePaywall';
import { usePremiumActionLogger } from '@/hooks/usePremiumActionLogger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  FileText, TrendingUp, AlertTriangle, CheckCircle, BookOpen, Lock, Lightbulb, Eye,
  ChevronRight, Crown, Database, Sparkles, Globe, Clock, Calculator, Info, Target
} from 'lucide-react';
import { AuthModals } from '@/components/AuthModals';
import { BookmarkButton } from '@/components/BookmarkButton';
import { useInsightReadingHistoryTracker } from '@/hooks/useInsightReadingHistoryTracker';
import { FloatingNavButton } from '@/components/insights/FloatingNavButton';
import { FurtherInquiryNotice } from '@/components/insights/FurtherInquiryNotice';
import heroImage from '@/assets/hero-sea-automotive-aftermarket.jpg';

// JP translation drafted by Claude — to be reviewed before marketing push

type Bi<T> = { en: T; ja: T };
type Urgency = 'High' | 'Medium' | 'Low';

const ThailandBOI2027Framework = () => {
  const { lang } = useI18n();
  const { user } = useAuth();
  const { canViewArticle } = usePaywall();
  const { logView, logDataAccess } = usePremiumActionLogger();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [hasLoggedView, setHasLoggedView] = useState(false);

  const access = canViewArticle('premium');
  const hasFullAccess = access.canViewFull;
  const isJapanese = lang === 'ja';

  const slug = 'thailand-boi-2027-framework-2026';
  const titleEn = 'Thailand BOI 2027 Reset: A 20x Entry Floor, and Tax Holidays Earned Through Local Sourcing and Thai Payroll';
  const titleJa = 'BOI 2027年投資恩典の再設計：製造業の参入下限が20倍に、税恩典は「現地調達」と「タイ人給与」で稼ぐ時代へ';
  const publishedDate = '2026-12-04';
  const canonicalPath = '/insights/investment/thailand-boi-2027-framework-2026';
  const canonicalUrl = `https://walensnews.com${canonicalPath}`;

  const metaDescEn = 'On 27 Nov 2026 the BOI raised the manufacturing entry floor from THB 1m to THB 20m and tied extra tax years to local sourcing and Thai payroll. What it means for Japanese plants, small entrants and expatriate-heavy operations, and what to file before year-end.';
  const metaDescJa = '2026年11月27日、BOIは製造業の最低投資額を100万バーツから2,000万バーツへ引き上げ、追加の税恩典を現地調達とタイ人給与比率に連動させた。日系工場・小規模進出・駐在員比率の高い拠点への影響と、年内に申請すべき事項を整理する。';

  useEffect(() => {
    if (hasFullAccess && !hasLoggedView) {
      logView(slug, isJapanese ? titleJa : titleEn, 'investment', lang);
      setHasLoggedView(true);
    }
  }, [hasFullAccess, hasLoggedView, logView, isJapanese, lang]);

  useInsightReadingHistoryTracker(slug, titleEn, titleJa, 'Investment', hasFullAccess);

  const handleDataAppendixAccess = () => {
    if (hasFullAccess) {
      logDataAccess(slug, isJapanese ? titleJa : titleEn, 'investment', lang);
    }
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTOC = () => {
    document.getElementById('table-of-contents')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderBold = (text: string): React.ReactNode => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    if (parts.length === 1) return text;
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="font-semibold text-foreground">{part}</strong> : part
    );
  };

  const L = isJapanese ? 'ja' : 'en';
  const colon = isJapanese ? '：' : ': ';
  const cellStyle = { wordBreak: 'keep-all' as const, overflowWrap: 'anywhere' as const };

  const tocSections = [
    { id: 'executive-summary', label: isJapanese ? 'エグゼクティブブリーフ' : 'Executive Brief' },
    { id: 'overview', label: isJapanese ? '政策概要と主要数値' : 'Policy Overview & Key Numbers' },
    { id: 'timeline', label: isJapanese ? '時系列' : 'Timeline' },
    { id: 'signals', label: isJapanese ? '主要インテリジェンスシグナル' : 'Key Intelligence Signals' },
    { id: 'analysis', label: isJapanese ? '定量分析' : 'Quantitative Analysis' },
    { id: 'competitive', label: isJapanese ? '競争・戦略環境' : 'Competitive Dynamics' },
    { id: 'sector-guide', label: isJapanese ? 'セクター別戦略判断' : 'Sector Decision Guide' },
    { id: 'next-actions', label: isJapanese ? '次のアクション' : 'Next Action Insights' },
    { id: 'watchpoints', label: isJapanese ? '戦略的ウォッチポイント' : 'Strategic Watchpoints' },
    { id: 'sources', label: isJapanese ? '出典' : 'Sources' },
  ];

  const content = {
    headline: { en: titleEn, ja: titleJa },
    subheadline: {
      en: "The BOI's 27 November 2026 decision does not close the door on Japanese manufacturers, but it changes what a BOI application is for. From the first working day of 2027, a manufacturing project needs at least THB 20 million of qualifying investment, and the extra tax years go to projects that source locally and pay Thai staff. Japanese plants that are already large and already localised gain; small Japanese entrants and expatriate-heavy plants lose. The only hard deadline is the filing window that closes at the end of December 2026.",
      ja: 'BOIの2026年11月27日の決定は、日系製造業への門戸を閉ざすものではないが、BOI申請の意味を変える。2027年最初の営業日から、製造業の案件には少なくとも2,000万バーツの対象投資が必要となり、追加の税恩典年数は、現地で調達し、タイ人従業員に給与を支払う案件に与えられる。すでに規模が大きく現地化の進んだ日系工場は得をし、小規模な日系の新規進出と駐在員比率の高い工場は不利になる。唯一の明確な期限は、2026年12月末に閉じる申請の窓口である。'
    },
    category: { en: 'Investment / Economic Policy', ja: '投資 / 投資政策' },
    lastUpdated: publishedDate,

    reportMeta: {
      rows: {
        en: [
          ['Audience', 'Japanese executives, factory GMs, country heads in Thailand'],
          ['Published', 'December 2026 (research cut-off: 4 Dec 2026)'],
          ['Primary sources', 'BOI Press Release No. 216/2569 (27 Nov 2026); BOI PR 178/2569, 117/2569, 158/2568; BOI Notification Por. 8/2568 (via KPMG, Rajah & Tann)'],
        ],
        ja: [
          ['対象読者', '在タイ日系企業の経営層、工場長、国・地域統括責任者'],
          ['公開', '2026年12月（調査時点：2026年12月4日）'],
          ['主な一次資料', 'タイ投資委員会（BOI）プレスリリース第216/2569号（2026年11月27日）、BOI PR 178/2569、117/2569、158/2568、BOI告示Por. 8/2568（KPMG、Rajah & Tann経由）'],
        ],
      },
      verification: {
        title: { en: 'Verification note', ja: '検証に関する注記' },
        en: 'The headline figures in the brief were checked against BOI Press Release 216/2569. The THB 20 million threshold, the local-sourcing and Thai-payroll incentives, the fast-track extension and the FastPass figures are confirmed in the primary document. The Smart SME package (THB 500,000 minimum, nine industry groups) and the term "three urgent measures" appear in Nation Thailand and Thai press reports of the board briefing, but the English press release text we could read does not mention them. We could not locate the formal BOI notification (ประกาศ) numbers. **Treat this as a board decision with announced effect from January 2027 applications, not as published implementing rules.**',
        ja: '概要の主要な数値は、BOIプレスリリース216/2569と照合した。2,000万バーツの基準、現地調達とタイ人給与に関する恩典、ファストトラックの延長、FastPassの数値は一次資料で確認できた。Smart SMEパッケージ（最低投資額50万バーツ、9業種グループ）と「3つの緊急措置」という表現は、理事会の説明を伝えたNation Thailandとタイの報道に登場するが、我々が読めた英語のプレスリリース本文には記載がない。BOIの正式な告示（ประกาศ）の番号は確認できなかった。**本件は、2027年1月以降の申請に適用すると発表された理事会決定として扱うべきであり、公表済みの施行規則として扱うべきではない。**'
      },
    },

    executiveSummary: {
      en: [
        '**What is decided.** Minimum investment for manufacturing projects applying for BOI promotion rises from THB 1 million to THB 20 million (about USD 585,000, excluding land and working capital) for applications from the first working day of 2027. A pilot for EV, electrical-appliance and parts makers adds one extra year of corporate income tax (CIT) exemption for 40–45% local sourcing (15% for key electronic parts) with Made in Thailand (MiT) certification, and another year if Thai workers receive at least 70% of total payroll. The fast-track incentive is extended through 2027.',
        '**Exposure.** Japanese small entrants and sub-THB-20m expansion projects lose BOI access after year-end. Expatriate-heavy and import-heavy plants in EV and appliances will find the extra tax years harder to earn. For in-scope multinationals, the value of any extra exemption year depends on Pillar Two top-up tax, which this announcement does not address.',
        '**Strategic stance.** File anything below THB 20 million before the end of December 2026. For larger projects, treat local sourcing and Thai payroll share as design parameters now, not as a 2028 compliance task.',
      ],
      ja: [
        '**決定事項。** BOI奨励を申請する製造業案件の最低投資額は、2027年最初の営業日以降の申請から、100万バーツから2,000万バーツ（約58.5万米ドル、土地と運転資金を除く）に引き上げられる。EV、電気製品、部品メーカーを対象とする試行措置では、メイド・イン・タイランド（MiT）認証を伴う40～45%の現地調達（主要電子部品は15%）で法人所得税（CIT）の免除が1年追加され、タイ人労働者への給与が総給与の70%以上であれば、さらに1年追加される。ファストトラック恩典は2027年末まで延長される。',
        '**エクスポージャー。** 日系の小規模な新規進出と2,000万バーツ未満の拡張案件は、年明け以降BOIの恩典を受けられなくなる。EVと家電で駐在員比率や輸入比率の高い工場は、追加の税恩典年数を得にくくなる。対象となる多国籍企業にとって、追加の免除年数の価値はピラー2の上乗せ税（トップアップ税）に左右されるが、今回の発表はこの点に触れていない。',
        '**戦略的スタンス。** 2,000万バーツ未満の案件は、すべて2026年12月末までに申請すべきである。より大きな案件では、現地調達とタイ人給与比率を、2028年のコンプライアンス課題ではなく、今の段階から設計上のパラメーターとして扱うべきである。',
      ]
    },
    executiveBrief: {
      title: { en: 'Executive Brief', ja: 'エグゼクティブブリーフ' },
      en: [
        'On 27 November 2026 the BOI board raised the manufacturing minimum investment from THB 1 million to THB 20 million (about USD 585,000).',
        'The rule applies to applications from the first working day of 2027, so December 2026 is the only practical filing window.',
        'For EV, appliances and parts, 40–45% local sourcing (15% for key electronic parts) and a 70% Thai payroll share each earn one more CIT-exemption year.',
        'Japanese firms should model both ratios and decide on filing before year-end.',
      ],
      ja: [
        '2026年11月27日のBOI理事会は、製造業の最低投資額を100万バーツから2,000万バーツ（約58.5万米ドル）へ引き上げた。',
        '適用は2027年最初の営業日以降の申請であり、2026年12月中の駆け込み申請が現実的な唯一の期限である。',
        'EV・家電・部品では、現地調達率（40～45%、主要電子部品は15%）とタイ人給与比率70%が、それぞれ追加1年のCIT免除条件となる。',
        '日系企業は、現地調達率とタイ人給与比率を試算し、2026年内に申請可否を決めるべきである。',
      ]
    },

    overview: {
      keyNumbers: {
        title: { en: 'Key Numbers', ja: '主要数値' },
        headers: {
          en: ['Metric', 'Figure', 'Source / status'],
          ja: ['指標', '数値', '出典・ステータス'],
        },
        rows: {
          en: [
            ['Manufacturing minimum investment', 'THB 1m (since 1993) → **THB 20m** (≈ USD 585,000), excluding land and working capital', 'BOI PR 216/2569; verified'],
            ['Effective date', 'First working day of 2027 (applications)', 'BOI PR 216/2569; Nation Thailand; verified'],
            ['Service businesses and IBC thresholds', 'Unchanged', 'BOI PR 216/2569; verified'],
            ['Historic share of sub-THB-20m projects (10 years)', 'About 13% of applications, 0.38% of investment value', 'Nation Thailand, Thai trade press citing BOI; secondary'],
            ['Local-sourcing incentive (EV, appliances, parts)', '+1 CIT-exemption year at 40–45% local value of raw materials and components (15% for key electronic parts) plus MiT certification', 'BOI PR 216/2569; verified. One English wire reports "15% to 45%", which is the same range expressed loosely'],
            ['Thai-employment incentive', '+1 CIT-exemption year if Thai workers receive at least 70% of total payroll, met within 3 years of first revenue', 'BOI PR 216/2569; verified'],
            ['Fast-track incentive', 'Extended through 2027. Projects with total CIT exemption of 8 years or less may get an extra 50% CIT cut for 3 years if they invest at least 40% of approved capital, and at least THB 2bn, within 12 months of the certificate; evidence within 18 months. Excludes data centres, power generation, no-fixed-location activities, southern border and border SEZ projects', 'BOI PR 216/2569; verified'],
            ['Thailand FastPass', 'Partner agencies 8 → 12; target 20–50% shorter approval times; 42 projects, about USD 10.1bn (THB 344.9bn), USD 1.49bn (THB 51bn) deployed', 'BOI PR 216/2569; verified. Nation: 13 projects have all approvals'],
            ['Smart SME package', 'Minimum THB 500,000; nine industry groups; Thai natural persons hold at least 51%; SME One ID; +2 CIT years; eased D/E and second-hand machinery rules', 'Nation Thailand and Thai press; **not in the English press release we read**'],
            ['Projects approved at the meeting', 'Thai Kali potash plant THB 7.64bn (Nakhon Ratchasima); COFCO Biochemical erythritol plant THB 3.08bn (Rayong)', 'BOI PR 216/2569; verified'],
          ],
          ja: [
            ['製造業の最低投資額', '100万バーツ（1993年以来）→ **2,000万バーツ**（約58.5万米ドル）。土地と運転資金を除く', 'BOI PR 216/2569。確認済み'],
            ['適用開始', '2027年最初の営業日（申請ベース）', 'BOI PR 216/2569、Nation Thailand。確認済み'],
            ['サービス業と国際ビジネスセンター（IBC）の基準', '変更なし', 'BOI PR 216/2569。確認済み'],
            ['2,000万バーツ未満の案件の過去の比率（10年間）', '申請件数の約13%、投資額の0.38%', 'BOIを引用したNation Thailand、タイの業界紙。二次情報'],
            ['現地調達の恩典（EV、家電、部品）', '原材料・部品の現地付加価値40～45%（主要電子部品は15%）とMiT認証で、CIT免除が1年追加', 'BOI PR 216/2569。確認済み。英語の通信社1社は「15%～45%」と報じているが、同じ範囲を大まかに表したもの'],
            ['タイ人雇用の恩典', 'タイ人労働者への給与が総給与の70%以上で、CIT免除が1年追加。最初の収入から3年以内に達成', 'BOI PR 216/2569。確認済み'],
            ['ファストトラック恩典', '2027年末まで延長。CIT免除が合計8年以下の案件は、証書の取得から12カ月以内に承認資本の40%以上かつ20億バーツ以上を投資すれば、3年間CITがさらに50%減免される場合がある。証拠の提出は18カ月以内。データセンター、発電、固定拠点のない事業、南部国境地域と国境経済特区の案件は対象外', 'BOI PR 216/2569。確認済み'],
            ['タイランド・ファストパス（FastPass）', '協力機関を8から12に拡大。承認期間の20～50%短縮を目標。42案件、約101億米ドル（3,449億バーツ）、うち14.9億米ドル（510億バーツ）が実行済み', 'BOI PR 216/2569。確認済み。Nationによれば13案件がすべての承認を取得'],
            ['Smart SMEパッケージ', '最低50万バーツ。9業種グループ。タイ国籍の個人が51%以上を保有。SME One ID。CIT免除2年追加。負債資本比率（D/E）と中古機械に関する規則を緩和', 'Nation Thailandとタイの報道。**我々が読んだ英語のプレスリリースには記載なし**'],
            ['同会合で承認された案件', 'Thai Kaliのカリ工場 76.4億バーツ（ナコンラチャシマ県）、COFCO Biochemicalのエリスリトール工場 30.8億バーツ（ラヨーン県）', 'BOI PR 216/2569。確認済み'],
          ],
        },
        fx: {
          en: 'Exchange rate used by BOI: THB 34.2015 per USD (BOT average selling rate, 26 Nov 2026).',
          ja: 'BOIが用いた為替レート：1米ドル＝34.2015バーツ（タイ中央銀行〈BOT〉の平均売りレート、2026年11月26日）。'
        },
      },
      interpretation: {
        en: '**Interpretation of what it is.** Legal commentary notes the new threshold is an eligibility requirement for promotion, not a general minimum capital rule for running a factory. A foreign investor below THB 20m can still operate; it just loses BOI privileges, which for foreign firms include ownership, land and foreign-personnel privileges.',
        ja: '**位置づけの解釈。** 法律専門家の解説によれば、新たな基準はBOI奨励を受けるための適格要件であり、工場を運営するための一般的な最低資本規則ではない。2,000万バーツ未満の外国投資家も事業は継続できるが、BOIの恩典を失う。外国企業にとってその恩典には、外資による保有、土地の所有、外国人人材に関する特権が含まれる。'
      },
    },

    timeline: {
      headers: { en: ['Date', 'Event', 'Source'], ja: ['日付', '出来事', '出典'] },
      rows: {
        en: [
          ['5 Jun 2025', "BOI Notification Por. 8/2568: manufacturers with over 100 employees need at least 70% Thai staff; minimum salaries for foreign staff (THB 150,000 executives; 75,000 managers and specialists, 50,000 with a bachelor's degree; 50,000 others). Applies from 1 Oct 2025 to new certificates and from 1 Jan 2026 to older ones", 'KPMG Global Japanese Practice, Sep 2025; Rajah & Tann, Sep 2025'],
          ['27 Jun 2025', 'Local-content incentive for BEV, PHEV and electrical appliances: extra 50% CIT cut for 2 years with MiT (BEV 40%, PHEV 45%)', 'JETRO Biznews, 2 Jul 2025'],
          ['12 Nov 2025', 'BOI reaffirms tax incentives and previews Qualified Refundable Tax Credit for Pillar Two', 'BOI PR 158/2568'],
          ['11 Dec 2025', 'USD 7.5bn approvals; FastPass first 16 projects; measures extended for 2026–2027', 'BOI PR 179/2568; Kaohoon'],
          ['15 Jan 2026', 'Refreshed 2026 measures; most open to applications from Jan 2026 to the end of 2027', 'Alvarez & Marsal'],
          ['31 Mar 2026', 'BOI Notification 4/2569 (automotive automation); applications until end of 2027', 'Tilleke & Gibbins'],
          ['11 Sep 2026', 'FastPass adds 17 projects (THB 121bn); BOI-to-IPO launched', 'Nation Thailand; Media OutReach'],
          ['7 Oct 2026', 'Thailand–Japan Investment Forum; Japan 1,380 BOI applications worth about THB 396.5bn in 2021–mid-2026', 'BOI PR 178/2569'],
          ['17–20 Nov 2026', 'Finance Minister Ekniti leads "Team Thailand" roadshow in Tokyo; on 20 Nov Toyota, Honda, Isuzu, Mitsubishi, Mazda and Nissan indicate over THB 134bn of investment in 2026–2030', 'Nation Thailand'],
          ['**27 Nov 2026**', '**BOI board decision on 2027 framework**', 'BOI PR 216/2569'],
          ['1 Jan 2027', 'New threshold applies; EV import excise rate of 35% starts (separate measure)', 'BOI PR 216/2569; Nation Thailand'],
        ],
        ja: [
          ['2025年6月5日', 'BOI告示Por. 8/2568：従業員100人超の製造業はタイ人従業員70%以上が必要。外国人従業員の最低給与（役員15万バーツ、管理職・専門職7万5,000バーツ、学士号保有者5万バーツ、その他5万バーツ）。2025年10月1日から新規の証書に、2026年1月1日から既存の証書に適用', 'KPMGグローバル・ジャパニーズ・プラクティス（2025年9月）、Rajah & Tann（2025年9月）'],
          ['2025年6月27日', 'BEV、PHEV、電気製品向けの現地調達恩典：MiT認証（BEV 40%、PHEV 45%）でCITを2年間さらに50%減免', 'JETROビジネス短信（2025年7月2日）'],
          ['2025年11月12日', 'BOIが税恩典を再確認し、ピラー2に対応する適格還付型税額控除（QRTC）を予告', 'BOI PR 158/2568'],
          ['2025年12月11日', '75億米ドルの承認。FastPassの最初の16案件。措置を2026～2027年に延長', 'BOI PR 179/2568、Kaohoon'],
          ['2026年1月15日', '2026年の措置を刷新。大半は2026年1月から2027年末まで申請可能', 'Alvarez & Marsal'],
          ['2026年3月31日', 'BOI告示4/2569（自動車の自動化）。申請は2027年末まで', 'Tilleke & Gibbins'],
          ['2026年9月11日', 'FastPassに17案件（1,210億バーツ）を追加。BOI-to-IPOを開始', 'Nation Thailand、Media OutReach'],
          ['2026年10月7日', 'タイ・日本投資フォーラム。日本は2021年～2026年半ばに1,380件、約3,965億バーツのBOI申請', 'BOI PR 178/2569'],
          ['2026年11月17～20日', 'エークニティ財務相が東京で「チーム・タイランド」のロードショーを率いる。11月20日、トヨタ、ホンダ、いすゞ、三菱自動車、マツダ、日産が2026～2030年に1,340億バーツ超の投資を表明', 'Nation Thailand'],
          ['**2026年11月27日**', '**BOI理事会が2027年の枠組みを決定**', 'BOI PR 216/2569'],
          ['2027年1月1日', '新基準の適用開始。EV輸入の物品税35%も開始（別の措置）', 'BOI PR 216/2569、Nation Thailand'],
        ],
      },
      connect: {
        title: { en: 'How the pieces connect', ja: '各要素のつながり' },
        en: 'The 2025 local-content incentive and the Thai-employment notification are the direct predecessors: the 2027 decision turns the former into an extra-years pilot and ties the latter to a payroll test. The two ratios measure different things. Por. 8/2568 caps foreign headcount at 30% in plants of over 100 staff; the new incentive tests Thai share of the wage bill, which expatriate pay can drag down even when headcount passes. The Tokyo roadshow and the six-carmaker pledge came one week before the decision, but we found no evidence that either shaped it. A Thai press headline linked the local-content change to US pressure over Chinese transshipment; the article body only says BOI will brief US counterparts and does not state a causal link. We treat the link as unproven.',
        ja: '2025年の現地調達恩典とタイ人雇用に関する告示が、直接の前身である。2027年の決定は、前者を追加年数の試行措置に変え、後者を給与基準に結び付けた。2つの比率は異なるものを測っている。Por. 8/2568は従業員100人超の工場で外国人の人数を30%に制限するものであり、新たな恩典は給与総額に占めるタイ人の比率を問う。人数基準を満たしていても、駐在員の給与によってこの比率は押し下げられうる。東京でのロードショーと自動車メーカー6社の表明は決定の1週間前であったが、それらが決定に影響したという証拠は見つからなかった。タイのある報道の見出しは、現地調達の変更を中国からの迂回輸出をめぐる米国の圧力と結び付けたが、記事本文はBOIが米国側に説明すると述べているだけで、因果関係には触れていない。我々はこの関連を未証明として扱う。'
      },
    },

    signals: {
      headers: {
        en: ['Signal', 'Current reading', 'Trigger for escalation', 'Why it matters'],
        ja: ['シグナル', '現状', 'エスカレーションのトリガー', 'なぜ重要か'],
      },
      rows: {
        en: [
          ['Filing window', 'Applications from the first working day of 2027 face the THB 20m floor', 'Evidence BOI will refuse or defer pre-2027 filings, or a grace period announced', 'Sub-THB-20m projects lose BOI promotion'],
          ['Second-phase rules', 'Described as the "first phase" of changes', 'Notifications published, or incentives for further sectors', 'The pilot is limited to EV, appliances and parts; scope may widen'],
          ['Existing promoted projects', 'Treatment of expansions of already-promoted projects not found', 'BOI Q&A or notification clarifying', 'Determines whether Japanese expansions are affected'],
          ['Base-incentive level', 'Nation reports base incentives for the pilot sectors are reduced; BOI PR text we read says only that extra years can be earned', 'Notification text', 'Decides whether the extra years are net positive'],
          ['Japanese application flow', '2025: 311 projects, THB 119bn, +146%; 1H 2026: USD 970.1m (about THB 32.8bn), 123 projects', 'A fall in Japanese filings in Q1 2027', 'Gauge of whether the threshold deters small Japanese entrants'],
          ['Pillar Two interaction', 'BOI planned a refundable tax credit; operating status not confirmed', 'QRTC notification or top-up tax guidance', 'Extra exemption years are worth less to in-scope MNEs'],
          ['Input costs', 'Industrial power tariff THB 4.73/unit for Jan–Apr 2027', 'Further tariff or gas allocation changes', 'Raises the cost side of the same investment decision'],
        ],
        ja: [
          ['申請の窓口', '2027年最初の営業日以降の申請は2,000万バーツの下限の対象', 'BOIが2027年前の申請を拒否・先送りする兆候、または猶予期間の発表', '2,000万バーツ未満の案件はBOI奨励を失う'],
          ['第2段階の規則', '変更の「第1段階」と説明されている', '告示の公表、または他業種への恩典の拡大', '試行措置はEV、家電、部品に限られるが、対象が広がる可能性'],
          ['既存の奨励案件', 'すでに奨励を受けている案件の拡張の扱いは確認できず', 'BOIのQ&Aや告示による明確化', '日系の拡張案件が影響を受けるかを決める'],
          ['基本恩典の水準', 'Nationは試行業種の基本恩典が縮小されると報道。我々が読んだBOI PRの本文は、追加年数を得られるとのみ記載', '告示の本文', '追加年数が差し引きでプラスになるかを決める'],
          ['日系の申請動向', '2025年：311件、1,190億バーツ、+146%。2026年上半期：9.701億米ドル（約328億バーツ）、123件', '2027年第1四半期の日系申請の減少', '基準が日系の小規模進出を抑制するかの目安'],
          ['ピラー2との関係', 'BOIは還付型税額控除を計画。運用開始は未確認', 'QRTCの告示、または上乗せ税の指針', '対象の多国籍企業にとって、追加の免除年数の価値は低下'],
          ['投入コスト', '2027年1～4月の産業用電力料金は1単位4.73バーツ', '料金やガス配分のさらなる変更', '同じ投資判断のコスト面を押し上げる'],
        ],
      },
    },

    analysis: {
      label: {
        en: 'Estimates, not BOI figures.',
        ja: '以下はWaLensによる推計であり、BOIの数値ではない。'
      },
      blocks: {
        en: [
          { title: '5.1 The threshold', paras: ['THB 20m ÷ 34.2015 ≈ USD 584,800. The old THB 1m ≈ USD 29,200. The rise is 20x in baht. Historic evidence is that projects under THB 20m were 13% of applications but 0.38% of value, so the policy removes many filings but very little investment value.'] },
          { title: '5.2 What an extra CIT year is worth (illustrative)', paras: ['At the standard 20% Thai CIT rate, a plant earning THB 100m of taxable profit saves about THB 20m for each extra exempt year (100m × 20%). At THB 300m profit the saving is THB 60m. These figures assume flat profit and that the extra year falls when profit is taxable. For an in-scope multinational the saving may be partly offset by top-up tax, so the realised value is lower.'] },
          { title: '5.3 Local-sourcing hurdle', paras: ['For a plant buying THB 1bn of raw materials and components a year, a 40% requirement means THB 400m must be Thai-sourced and MiT-certified. At 15% (key electronic parts) the figure is THB 150m per THB 1bn of inputs.'] },
          {
            title: '5.4 Thai payroll test versus headcount',
            paras: ['Illustration with 500 staff:'],
            bullets: [
              'Plant A: 20 expatriates at THB 150,000 a month, 480 Thai staff at THB 30,000. Expatriate payroll 20 × 150,000 × 12 = THB 36m; Thai payroll 480 × 30,000 × 12 = THB 172.8m. Thai share = 172.8 ÷ 208.8 = 82.8%. **Passes.**',
              'Plant B: 60 expatriates at THB 120,000, 440 Thai staff at THB 30,000. Expatriate payroll THB 86.4m; Thai payroll THB 158.4m. Thai share = 158.4 ÷ 244.8 = 64.7%. **Fails the 70% payroll test**, although expatriates are only 12% of headcount and pass the headcount rule.',
            ],
          },
          { title: '5.5 Fast-track break-even', paras: ['The investment test is the higher of 40% of approved capital and THB 2bn. Break-even is THB 5bn: at THB 5bn, 40% equals THB 2bn. For a THB 3bn project the THB 2bn floor binds (67% of capital in 12 months); for THB 10bn the 40% test binds (THB 4bn).'] },
        ],
        ja: [
          { title: '5.1 基準', paras: ['2,000万バーツ ÷ 34.2015 ≈ 58万4,800米ドル。旧基準の100万バーツは約2万9,200米ドルである。バーツ建てで20倍の引き上げとなる。過去の実績では、2,000万バーツ未満の案件は申請件数の13%を占める一方、投資額では0.38%にすぎない。この政策は多くの申請を除外するが、除外される投資額はごくわずかである。'] },
          { title: '5.2 CIT免除1年の価値（例示）', paras: ['タイの標準CIT税率20%のもとで、課税所得1億バーツの工場は、追加の免除1年につき約2,000万バーツを節税できる（1億 × 20%）。利益が3億バーツなら節税額は6,000万バーツである。これらは利益が一定で、追加年が課税所得の生じる年に当たることを前提とする。対象となる多国籍企業では、節税額の一部が上乗せ税で相殺されうるため、実現する価値はこれより小さくなる。'] },
          { title: '5.3 現地調達のハードル', paras: ['原材料・部品を年10億バーツ購入する工場の場合、40%の要件では4億バーツをタイで調達し、MiT認証を受ける必要がある。15%（主要電子部品）なら、投入10億バーツ当たり1億5,000万バーツである。'] },
          {
            title: '5.4 タイ人給与基準と人数基準の違い',
            paras: ['従業員500人の例：'],
            bullets: [
              '工場A：駐在員20人（月15万バーツ）、タイ人従業員480人（月3万バーツ）。駐在員の給与 20 × 150,000 × 12 = 3,600万バーツ、タイ人の給与 480 × 30,000 × 12 = 1億7,280万バーツ。タイ人比率 = 172.8 ÷ 208.8 = 82.8%。**基準を満たす。**',
              '工場B：駐在員60人（月12万バーツ）、タイ人従業員440人（月3万バーツ）。駐在員の給与8,640万バーツ、タイ人の給与1億5,840万バーツ。タイ人比率 = 158.4 ÷ 244.8 = 64.7%。駐在員は人数の12%にすぎず人数基準は満たすが、**70%の給与基準は満たさない。**',
            ],
          },
          { title: '5.5 ファストトラックの分岐点', paras: ['投資基準は、承認資本の40%と20億バーツのいずれか高い方である。分岐点は50億バーツで、50億バーツでは40%がちょうど20億バーツとなる。30億バーツの案件では20億バーツの下限が効き（12カ月以内に資本の67%）、100億バーツの案件では40%の基準が効く（40億バーツ）。'] },
        ],
      } as Bi<{ title: string; paras: string[]; bullets?: string[] }[]>,
    },

    competitive: {
      blocks: {
        en: [
          { title: 'Who gains', body: 'Large, already-localised Japanese manufacturers, especially in automotive and appliances. Japan is a leading BOI applicant (1,380 applications, about USD 11.7bn, 2021–mid-2026), and six Japanese carmakers have signalled over THB 134bn in 2026–2030. Thai Tier-2 and Tier-3 suppliers with MiT certification gain a stronger commercial case with Japanese customers. Thai SMEs are favoured by the Smart SME package.' },
          { title: 'Who is squeezed', body: 'Small Japanese entrants and subcontractors planning projects under THB 20m, plants whose payroll is expatriate-heavy, and assembly operations with high imported-parts ratios.' },
          { title: 'Japan versus other investors', body: "Data from different datasets should not be mixed. In 1H 2026 BOI applications, Japan stood at USD 970.1m across 123 projects; in the Department of Business Development's foreign-business approvals for the same half, Japan led by value at THB 44.66bn from 87 businesses, with China ahead by count. Both are in the record; they measure different things. We found no Japanese figure for 9M 2026, when total BOI applications were 1,954 projects worth THB 1.71tn and foreign applications THB 1.55tn (+62%)." },
          { title: 'Regional comparison', body: "We found no evidence of directly comparable minimum-investment or local-content tests in Vietnam, Malaysia or Indonesia. Secondary summaries describe Malaysia's pioneer status as up to 100% exemption for 5–10 years and Indonesia's tax holidays at 50–100% for 5–20 years, against BOI's exemptions of up to 8–13 years. **Treat this as context, not a like-for-like comparison.**" },
        ],
        ja: [
          { title: '得をする側', body: 'すでに規模が大きく現地化の進んだ日系製造業、特に自動車と家電である。日本はBOIの主要な申請国であり（2021年～2026年半ばに1,380件、約117億米ドル）、日系自動車メーカー6社は2026～2030年に1,340億バーツ超の投資を表明している。MiT認証を持つタイのTier-2・Tier-3サプライヤーは、日系顧客に対する商業的な訴求力が高まる。タイの中小企業はSmart SMEパッケージで優遇される。' },
          { title: '圧迫される側', body: '2,000万バーツ未満の案件を計画する日系の小規模な新規進出企業や下請け企業、給与に占める駐在員の比率が高い工場、輸入部品比率の高い組立事業である。' },
          { title: '日本と他の投資国', body: '異なるデータセットの数値を混ぜるべきではない。2026年上半期のBOI申請では、日本は123件、9.701億米ドルであった。同じ半期の事業開発局（DBD）による外国人事業許可では、日本は87社、446.6億バーツで金額では首位、件数では中国が上回った。どちらも記録上の数値であり、測っているものが異なる。2026年1～9月の日本単独の数値は見つからなかった。この期間のBOI申請全体は1,954件、1.71兆バーツ、うち外国企業の申請は1.55兆バーツ（+62%）であった。' },
          { title: '地域比較', body: 'ベトナム、マレーシア、インドネシアに、直接比較できる最低投資額や現地調達の基準がある証拠は見つからなかった。二次的な要約によれば、マレーシアのパイオニア・ステータスは5～10年間最大100%の免税、インドネシアのタックスホリデーは5～20年間50～100%であり、BOIの免除は最長8～13年である。**これは背景情報として扱うべきであり、同一条件での比較とみなすべきではない。**' },
        ],
      } as Bi<{ title: string; body: string }[]>,
    },

    sectorGuide: {
      labels: {
        relevance: { en: 'Direct relevance', ja: '直接的な関連性' },
        exposure: { en: 'Exposure', ja: 'エクスポージャー' },
        urgency: { en: 'Urgency', ja: '緊急度' },
      },
      urgencyLabel: {
        High: { en: 'High', ja: '高' },
        Medium: { en: 'Medium', ja: '中' },
        Low: { en: 'Low', ja: '低' },
      } as Record<Urgency, Bi<string>>,
      items: [
        {
          urgency: 'High' as Urgency,
          en: { sector: 'Automotive and EV parts (OEM, Tier-1)', relevance: 'Pilot incentives apply directly', exposure: 'Medium: need MiT data and payroll modelling; 6 OEM investment pledges raise competition for incentives', stance: 'Model both ratios in Q1 2027 before filing' },
          ja: { sector: '自動車・EV部品（OEM、Tier-1）', relevance: '試行恩典が直接適用', exposure: '中：MiTデータと給与のモデル化が必要。OEM 6社の投資表明で恩典をめぐる競争が激化', stance: '申請前の2027年第1四半期に、両方の比率をモデル化する' },
        },
        {
          urgency: 'High' as Urgency,
          en: { sector: 'Electrical appliances and electronics', relevance: 'Pilot applies; key e-parts at 15%', exposure: 'Medium: import-heavy supply chains', stance: '' },
          ja: { sector: '電気製品・電子', relevance: '試行措置が適用。主要電子部品は15%', exposure: '中：輸入依存のサプライチェーン', stance: '' },
        },
        {
          urgency: 'High' as Urgency,
          en: { sector: 'Machinery, metals, plastics Tier-2/3 (Japanese SME-owned)', relevance: 'THB 20m floor; Smart SME package applies only to Thai-controlled firms', exposure: 'High for Japanese-owned small projects', stance: 'File before year-end or restructure with a Thai partner' },
          ja: { sector: '機械・金属・樹脂のTier-2/3（日系中小企業）', relevance: '2,000万バーツの下限。Smart SMEパッケージはタイ側が支配する企業のみ対象', exposure: '日系の小規模案件では高', stance: '年内に申請するか、タイ側パートナーとの体制に組み替える' },
        },
        {
          urgency: 'Medium' as Urgency,
          en: { sector: 'Food and chemicals', relevance: 'Floor applies; no pilot incentive', exposure: 'Low–medium', stance: '' },
          ja: { sector: '食品・化学', relevance: '下限が適用。試行恩典はなし', exposure: '低～中', stance: '' },
        },
        {
          urgency: 'Low' as Urgency,
          en: { sector: 'Regional HQ, shared services, IBC', relevance: 'Thresholds for services and IBCs unchanged', exposure: 'Low', stance: '' },
          ja: { sector: '地域統括拠点、シェアードサービス、IBC', relevance: 'サービス業とIBCの基準は変更なし', exposure: '低', stance: '' },
        },
        {
          urgency: 'Low' as Urgency,
          en: { sector: 'Data centres and power generation', relevance: 'Excluded from the fast-track incentive', exposure: 'Low for this measure', stance: '' },
          ja: { sector: 'データセンター・発電', relevance: 'ファストトラック恩典の対象外', exposure: '本措置では低', stance: '' },
        },
      ],
    },

    nextActions: {
      horizons: {
        en: [
          {
            label: 'Today',
            actions: [
              'List every pending or planned Thai manufacturing project below THB 20m and tag it file-now or drop.',
              'Ask Thai legal counsel to confirm in writing how the floor applies to expansions of existing promoted projects.',
              'Obtain the BOI notification text (not just press coverage) before relying on any ratio.',
            ],
          },
          {
            label: 'This week',
            actions: [
              'Calculate local-content ratio on a MiT basis for each EV, appliance and parts product line.',
              'Calculate Thai share of the wage bill under the new test, separately from the 70% headcount rule.',
              "Brief the parent company's tax team on Pillar Two exposure before counting on extra exemption years.",
            ],
          },
          {
            label: 'This month',
            actions: [
              'File all qualifying sub-THB-20m applications before the last working day of December 2026.',
              'Start MiT certification with the Federation of Thai Industries for the highest-volume parts.',
              'Identify which expatriate roles can be nationalised or relocated to reduce expatriate payroll.',
            ],
          },
          {
            label: 'This quarter',
            actions: [
              'For projects above THB 2bn, test the fast-track deployment plan (40% of approved capital within 12 months).',
              'Open supplier development with MiT-capable Thai Tier-2/3 firms.',
              'Re-baseline the investment case with the January–April 2027 power tariff of THB 4.73/unit.',
            ],
          },
        ],
        ja: [
          {
            label: '今日',
            actions: [
              '2,000万バーツ未満のタイでの製造業案件（申請中・計画中）をすべて洗い出し、「今すぐ申請」か「見送り」かに分類する。',
              '既に奨励を受けている案件の拡張に下限がどう適用されるか、タイの法律顧問に書面で確認する。',
              'いずれかの比率に依拠する前に、報道ではなくBOI告示の本文を入手する。',
            ],
          },
          {
            label: '今週',
            actions: [
              'EV、家電、部品の製品ラインごとに、MiTベースの現地調達率を算出する。',
              '70%の人数基準とは別に、新基準による給与総額に占めるタイ人の比率を算出する。',
              '追加の免除年数を当てにする前に、親会社の税務チームにピラー2のエクスポージャーを説明する。',
            ],
          },
          {
            label: '今月',
            actions: [
              '対象となる2,000万バーツ未満の申請は、2026年12月の最終営業日までにすべて提出する。',
              '数量の多い部品から、タイ工業連盟（FTI）でのMiT認証の取得を始める。',
              '駐在員の給与を減らすため、現地化または移管が可能な駐在員ポストを特定する。',
            ],
          },
          {
            label: '今四半期',
            actions: [
              '20億バーツを超える案件について、ファストトラックの投資実行計画（12カ月以内に承認資本の40%）を検証する。',
              'MiTに対応できるタイのTier-2/3企業とのサプライヤー育成を始める。',
              '2027年1～4月の電力料金1単位4.73バーツを前提に、投資案件の採算を見直す。',
            ],
          },
        ],
      },
    },

    watchpoints: {
      headers: {
        en: ['Signal', 'If it happens', 'Implication'],
        ja: ['シグナル', '起きた場合', '示唆'],
      },
      rows: {
        en: [
          ['BOI publishes the formal notification', 'Wording differs from the press release', 'Update ratios and eligibility immediately'],
          ['Pilot extended beyond EV, appliances and parts', 'Local-sourcing tests spread to other sectors', 'Broader supplier localisation pressure'],
          ['Grace period or case-by-case exemption for the THB 20m floor', 'Softer landing for Japanese SMEs', 'Reduce year-end rush'],
          ['QRTC operational', 'Refundable credits replace exemptions for in-scope MNEs', 'Re-evaluate the value of extra exemption years'],
          ['Q1 2027 Japanese application volume falls', 'Threshold deters small entrants', 'Case for JETRO and JCC advocacy'],
          ['Further EV tax or tariff change', 'Interacts with local-content tests', 'Re-run auto business cases'],
        ],
        ja: [
          ['BOIが正式な告示を公表', '文言がプレスリリースと異なる', '比率と適格性を直ちに更新する'],
          ['試行措置がEV、家電、部品以外に拡大', '現地調達の基準が他業種に広がる', 'サプライヤー現地化の圧力が広範に及ぶ'],
          ['2,000万バーツの下限に猶予期間や個別の例外', '日系中小企業への影響が和らぐ', '年末の駆け込みを抑える'],
          ['QRTCの運用開始', '対象の多国籍企業では還付型控除が免除に置き換わる', '追加の免除年数の価値を再評価する'],
          ['2027年第1四半期の日系申請件数が減少', '基準が小規模進出を抑制している', '日本貿易振興機構（JETRO）と在タイ日本人商工会議所（JCC）による働きかけの根拠となる'],
          ['EV税制や関税のさらなる変更', '現地調達の基準と相互に作用する', '自動車事業の採算を再計算する'],
        ],
      },
    },

    caveats: {
      title: { en: 'Source Notes and Caveats', ja: '出典メモと留意点' },
      groups: {
        en: [
          { title: 'Verified from primary', tone: 'verified', items: ['BOI PR 216/2569 (threshold, pilot incentives, fast-track, FastPass, approvals).', 'BOI PR 178/2569, 117/2569 and 158/2568 (Japan and QRTC context).'] },
          { title: 'Secondary only', tone: 'secondary', items: ['Smart SME package and "three urgent measures" (Nation Thailand, Thai press).', 'The 13% and 0.38% statistic (Nation Thailand, Thai trade press).', 'Legal analysis (Lexology alerts; the Lexology pages could not be opened, so we relied on their summaries).', 'Regional incentive summaries.'] },
          { title: 'Not found', tone: 'notfound', items: ['The BOI notification numbers.', 'Treatment of expansions of already-promoted projects.', 'Any Japan-specific 9M 2026 BOI figure.', 'Comparable regional thresholds.', 'Reaction statements by JETRO or the Japanese Chamber of Commerce.'] },
          { title: 'Conflicts', tone: 'conflicting', items: ['One wire gives the sourcing range as 15–45% while BOI gives 40–45% (15% for key electronic parts).', 'Nation reports that base incentives for the pilot sectors are reduced; the press release text we read does not say so.', "Japan's 1H 2026 position differs by dataset (BOI applications versus DBD approvals)."] },
        ],
        ja: [
          { title: '一次資料で確認済み', tone: 'verified', items: ['BOI PR 216/2569（基準、試行恩典、ファストトラック、FastPass、承認案件）。', 'BOI PR 178/2569、117/2569、158/2568（日本とQRTCに関する背景）。'] },
          { title: '二次情報のみ', tone: 'secondary', items: ['Smart SMEパッケージと「3つの緊急措置」（Nation Thailand、タイの報道）。', '13%と0.38%の統計（Nation Thailand、タイの業界紙）。', '法律面の分析（Lexologyのアラート。Lexologyのページは開けなかったため、要約に依拠した）。', '地域の恩典に関する要約。'] },
          { title: '確認できなかった事項', tone: 'notfound', items: ['BOI告示の番号。', 'すでに奨励を受けている案件の拡張の扱い。', '2026年1～9月の日本単独のBOI数値。', '比較可能な地域の基準。', 'JETROや日本人商工会議所による反応の声明。'] },
          { title: '矛盾する情報', tone: 'conflicting', items: ['通信社1社は調達率の範囲を15～45%とするが、BOIは40～45%（主要電子部品は15%）としている。', 'Nationは試行業種の基本恩典が縮小されると報じているが、我々が読んだプレスリリースの本文にはその記載がない。', '2026年上半期の日本の位置づけは、データセット（BOI申請とDBDの許可）によって異なる。'] },
        ],
      },
      forward: {
        en: '**Forward-looking:** Smart SME rules, the second phase, QRTC and any grace period are announced intentions, not enacted measures.',
        ja: '**将来に関する事項：** Smart SMEの規則、第2段階、QRTC、猶予期間は表明された意向であり、制定された措置ではない。'
      },
    },

    sources: [
      { label: 'BOI Press Release 216/2569', url: 'https://www.boi.go.th/upload/content/PR216_2569EN.pdf' },
      { label: 'Nation Thailand: BOI approves changes to incentives for 2027', url: 'https://www.nationthailand.com/business/investment/40074010' },
      { label: 'Thailand Business News: BOI raises thresholds and expands FastPass', url: 'https://www.thailand-business-news.com/investment/342657-thailand-boi-raises-investment-thresholds-and-expands-fastpass-for-2027' },
      { label: 'Techsauce: บีโอไอปรับเกณฑ์ปี 2570', url: 'https://techsauce.co/news/boi-2570-investment-promotion-reform' },
      { label: 'Kaohoon: บอร์ดบีโอไอเคาะเกณฑ์ลงทุนปี 70', url: 'https://www.kaohoon.com/news/local/885148' },
      { label: 'Posttoday: บีโอไอปรับเกมลงทุนปี 70', url: 'https://www.posttoday.com/smart-sme/752621' },
      { label: 'Lexology: BOI Reshapes Investment Incentives for 2027', url: 'https://www.lexology.com/library/detail.aspx?g=8270934d-1168-4b22-9220-984a168d3daf' },
      { label: 'Lexology: BOI Resets Investment Promotion Criteria for 2027', url: 'https://www.lexology.com/library/detail.aspx?g=86a43b93-a08e-44fe-9404-deeb1b179832' },
      { label: 'The Standard: BOI and USTR headline', url: 'https://th.headtopics.com/news/667973323611361113931-90277808' },
      { label: 'BOI PR 178/2569: Thailand and Japan', url: 'https://www.boi.go.th/upload/content/PR178_2569EN.pdf' },
      { label: 'BOI PR 117/2569: 1H 2026 investment', url: 'https://www.boi.go.th/upload/content/PR117_2569EN.pdf' },
      { label: 'Nation Thailand: Japanese applications up 146% in 2025', url: 'https://www.nationthailand.com/business/investment/40061992' },
      { label: 'Nation Thailand: 1H 2026 FDI approvals', url: 'https://www.nationthailand.com/business/investment/40068735' },
      { label: 'Nation Thailand: BOI applications 9M 2026 (The Star)', url: 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/27/thailand039s-investment-pledges-jump-28-in-first-nine-months' },
      { label: 'Nation Thailand: six Japanese carmakers THB 134bn', url: 'https://www.nationthailand.com/business/40073733' },
      { label: 'Nation Thailand: EV excise 35% from 2027', url: 'https://www.nationthailand.com/business/automobile/40073079' },
      { label: 'Nation Thailand: power tariff Jan–Apr 2027', url: 'https://www.nationthailand.com/business/economy/40074088' },
      { label: 'JETRO Biznews: 現地調達条件の税優遇 (2025年7月)', url: 'https://www.jetro.go.jp/biznews/2025/07/bcfeab63b17d5efc.html' },
      { label: 'KPMG Global Japanese Practice: BOI Por. 8/2568 (Sep 2025)', url: 'https://assets.kpmg.com/content/dam/kpmg/th/pdf/2025/09/gjp-newsletter-202509.pdf' },
      { label: 'Rajah & Tann: BOI Notification Por. 8/2568 (Sep 2025)', url: 'https://www.rajahtannasia.com/wp-content/uploads/2025/10/2025-09-【JP】Client-Update_新BOI通知No.Por_.-82568v2.pdf' },
      { label: 'BOI PR 158/2568: QRTC', url: 'https://www.boi.go.th/upload/content/PR158_2568EN.pdf' },
      { label: 'Alvarez & Marsal: renewed BOI incentives 2026–2027', url: 'https://www.alvarezandmarsal.com/thought-leadership/thailand-s-renewed-boi-incentives-a-strategic-window-for-growth-expansion-and-investment-2026-2027' },
      { label: 'Tilleke & Gibbins: BOI Notification 4/2569', url: 'https://www.tilleke.com/resource-category/pro-bono/page/5/' },
    ]
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: isJapanese ? titleJa : titleEn,
    description: isJapanese ? metaDescJa : metaDescEn,
    datePublished: publishedDate,
    dateModified: publishedDate,
    inLanguage: isJapanese ? 'ja' : 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
    author: { '@type': 'Organization', name: 'WaLens', url: 'https://walensnews.com' },
    publisher: {
      '@type': 'Organization',
      name: 'WaLens',
      url: 'https://walensnews.com',
      logo: { '@type': 'ImageObject', url: 'https://walensnews.com/favicon.ico' }
    },
    image: `https://walensnews.com${heroImage}`,
    isAccessibleForFree: false,
    hasPart: {
      '@type': 'WebPageElement',
      isAccessibleForFree: false,
      cssSelector: '.premium-content'
    },
  };

  // minWidth keeps multi-column tables readable on phones: they scroll sideways instead of squashing
  const renderTable = (headers: string[], rows: string[][], firstColClass = 'font-medium', minWidth = 'min-w-[640px]') => (
    <div className="overflow-x-auto -mx-2 px-2">
      <table className={`w-full text-sm ${minWidth}`}>
        <thead>
          <tr className="border-b">
            {headers.map((h, i) => (
              <th key={i} className={`text-left py-2 font-semibold ${i < headers.length - 1 ? 'pr-4' : ''}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="border-b last:border-0">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`py-3 align-top ${cIdx < row.length - 1 ? 'pr-4' : ''} ${cIdx === 0 ? firstColClass : 'text-muted-foreground'}`}
                  style={cellStyle}
                >
                  {renderBold(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderList = (items: string[], icon: React.ReactNode) => (
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-2 text-sm">
          {icon}
          <span className="text-muted-foreground leading-relaxed" style={cellStyle}>{renderBold(item)}</span>
        </li>
      ))}
    </ul>
  );

  const renderNumbered = (items: string[]) => (
    <ol className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-2 text-sm">
          <span className="text-primary font-mono text-xs mt-0.5 w-4 flex-shrink-0">{idx + 1}.</span>
          <span className="text-muted-foreground leading-relaxed" style={cellStyle}>{renderBold(item)}</span>
        </li>
      ))}
    </ol>
  );

  const renderParas = (paras: string[]) => paras.map((p, i) => (
    <p key={i} className="text-sm leading-relaxed text-muted-foreground" style={cellStyle}>{renderBold(p)}</p>
  ));

  const bulletIcon = <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />;

  const urgencyVariant = (u: Urgency): 'destructive' | 'secondary' | 'outline' =>
    u === 'High' ? 'destructive' : u === 'Medium' ? 'secondary' : 'outline';

  const caveatTone: Record<string, string> = {
    verified: 'border-l-emerald-500/60',
    secondary: 'border-l-blue-500/60',
    conflicting: 'border-l-amber-500/60',
    notfound: 'border-l-gray-400/60',
  };

  const signalBorders = ['border-l-red-500', 'border-l-amber-500', 'border-l-blue-500', 'border-l-purple-500', 'border-l-emerald-500', 'border-l-orange-500', 'border-l-gray-500'];

  const sectionHeader = (icon: React.ReactNode, bg: string, title: string, subtitle?: string) => (
    <div className="flex items-center gap-3 mb-6">
      <div className={`p-2 rounded-lg ${bg}`}>{icon}</div>
      <div>
        <h2 className="text-2xl font-bold" style={cellStyle}>{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground" style={cellStyle}>{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <>
      <SEO
        title={(isJapanese ? titleJa : titleEn) + ' | WaLens'}
        description={isJapanese ? metaDescJa : metaDescEn}
        canonicalPath={canonicalPath}
      />
      <Helmet>
        <html lang={isJapanese ? 'ja' : 'en'} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={isJapanese ? titleJa : titleEn} />
        <meta property="og:description" content={isJapanese ? metaDescJa : metaDescEn} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`https://walensnews.com${heroImage}`} />
        <meta property="og:site_name" content="WaLens" />
        <meta property="og:locale" content={isJapanese ? 'ja_JP' : 'en_US'} />
        <meta property="og:locale:alternate" content={isJapanese ? 'en_US' : 'ja_JP'} />
        <meta property="article:published_time" content={publishedDate} />
        <meta property="article:modified_time" content={publishedDate} />
        <meta property="article:section" content="Investment" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={isJapanese ? titleJa : titleEn} />
        <meta name="twitter:description" content={isJapanese ? metaDescJa : metaDescEn} />
        <meta name="twitter:image" content={`https://walensnews.com${heroImage}`} />
        <link rel="alternate" hrefLang="en" href={canonicalUrl} />
        <link rel="alternate" hrefLang="ja" href={canonicalUrl} />
        <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero */}
        <section className="relative w-full min-h-[380px] md:min-h-[460px] flex items-end overflow-hidden">
          <img src={heroImage} alt="Rows of finished cars on a factory line with a map of Southeast Asia — Thailand BOI investment incentives analysis for Japanese executives" className="absolute inset-0 w-full h-full object-cover z-0" />
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
          <div className="relative z-20 container mx-auto px-4 pt-16 pb-10">
            <Badge variant="outline" className="mb-3 bg-blue-500/20 text-blue-200 border-blue-500/30">
              <Sparkles className="h-3 w-3 mr-1" />
              {content.category[L]}
            </Badge>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-3 leading-tight max-w-4xl" style={cellStyle}>
              {content.headline[L]}
            </h1>
            <p className="text-sm md:text-base text-gray-200 italic max-w-4xl leading-relaxed" style={cellStyle}>
              {content.subheadline[L]}
            </p>
            <div className="flex items-center gap-3 mt-4 text-sm text-gray-300 flex-wrap">
              <Badge variant="secondary" className="bg-white/10 text-white border-0">
                <Crown className="h-3 w-3 mr-1" />
                Premium
              </Badge>
              <span>{isJapanese ? '最終更新' : 'Updated'}: {content.lastUpdated}</span>
              <BookmarkButton
                article={{
                  slug,
                  title: isJapanese ? titleJa : titleEn,
                  language: lang === 'ja' ? 'JP' : 'EN',
                  url: canonicalPath,
                  category: 'Investment'
                }}
                variant="button"
                className="text-white border-white/50 hover:bg-white/20 bg-white/10"
              />
            </div>
          </div>
        </section>

        <main className="container mx-auto px-4 py-8">
          <Breadcrumb items={[
            { label: isJapanese ? 'インサイト' : 'Insights', href: '/insights' },
            { label: isJapanese ? '投資' : 'Investment', href: '/insights?filter=investment' },
            { label: isJapanese ? 'BOI 2027年投資恩典の再設計' : 'Thailand BOI 2027 Reset' }
          ]} />

          {/* Report details + verification note — visible to everyone */}
          <Card className="mt-6 mb-6 bg-muted/40 border-dashed">
            <CardContent className="pt-4 pb-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {content.reportMeta.rows[L].map(([k, v], idx) => (
                  <div key={idx} className="text-xs">
                    <p className="font-semibold text-foreground">{k}</p>
                    <p className="text-muted-foreground leading-relaxed" style={cellStyle}>{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-3 border-t border-border/50">
                <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <p className="text-xs leading-relaxed text-muted-foreground" style={cellStyle}>
                  <span className="font-semibold text-foreground">{content.reportMeta.verification.title[L]}{colon}</span>
                  {renderBold(content.reportMeta.verification[L])}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Table of Contents */}
          <Card className="mb-8 border-primary/20" id="table-of-contents">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                {isJapanese ? '目次' : 'Table of Contents'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {tocSections.map((section, idx) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="flex items-center gap-2 text-left p-2 rounded-md hover:bg-muted transition-colors text-sm"
                  >
                    <span className="text-primary font-mono text-xs w-6">{String(idx + 1).padStart(2, '0')}</span>
                    <span style={cellStyle}>{section.label}</span>
                    {idx >= 4 && <Lock className="h-3 w-3 text-amber-500" />}
                    <ChevronRight className="h-3 w-3 ml-auto text-muted-foreground" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 01 Executive Brief */}
          <section id="executive-summary" className="mb-12 scroll-mt-20">
            {sectionHeader(<FileText className="h-6 w-6 text-primary" />, 'bg-primary/10', isJapanese ? 'エグゼクティブサマリー' : 'Executive Summary', isJapanese ? '経営層のための要約' : 'Key insights for decision makers')}
            <Card className="border-l-4 border-l-primary mb-6">
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  {content.executiveSummary[L].map((point, idx) => (
                    <li key={idx} className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm leading-relaxed" style={cellStyle}>{renderBold(point)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-muted/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  {content.executiveBrief.title[L]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {renderNumbered(content.executiveBrief[L])}
              </CardContent>
            </Card>
          </section>

          {/* 02 Policy Overview & Key Numbers */}
          <section id="overview" className="mb-12 scroll-mt-20">
            {sectionHeader(<Database className="h-6 w-6 text-blue-500" />, 'bg-blue-500/10', isJapanese ? '政策概要と主要数値' : 'Policy Overview & Key Numbers')}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="h-5 w-5 text-blue-500" />
                  {content.overview.keyNumbers.title[L]}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {renderTable(content.overview.keyNumbers.headers[L], content.overview.keyNumbers.rows[L])}
                <p className="text-xs text-muted-foreground" style={cellStyle}>{content.overview.keyNumbers.fx[L]}</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500/50">
              <CardContent className="pt-6">
                {renderParas([content.overview.interpretation[L]])}
              </CardContent>
            </Card>
          </section>

          {/* 03 Timeline */}
          <section id="timeline" className="mb-12 scroll-mt-20">
            {sectionHeader(<Clock className="h-6 w-6 text-purple-500" />, 'bg-purple-500/10', isJapanese ? '時系列' : 'Timeline')}
            <Card className="mb-6">
              <CardContent className="pt-6">
                {renderTable(content.timeline.headers[L], content.timeline.rows[L], 'font-semibold text-primary whitespace-nowrap')}
              </CardContent>
            </Card>
            <Card className="bg-muted/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-purple-500" />
                  {content.timeline.connect.title[L]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {renderParas([content.timeline.connect[L]])}
              </CardContent>
            </Card>
          </section>

          {/* 04 Key Intelligence Signals */}
          <section id="signals" className="mb-12 scroll-mt-20">
            {sectionHeader(<TrendingUp className="h-6 w-6 text-emerald-500" />, 'bg-emerald-500/10', isJapanese ? '主要インテリジェンスシグナル' : 'Key Intelligence Signals', isJapanese ? '主な不確実性と注視すべき指標' : 'Key uncertainties and indicators to watch')}
            {/* Desktop: table */}
            <Card className="hidden md:block border-l-4 border-l-emerald-500">
              <CardContent className="pt-6">
                {renderTable(content.signals.headers[L], content.signals.rows[L], 'font-semibold', 'min-w-[760px]')}
              </CardContent>
            </Card>
            {/* Mobile: coloured border cards */}
            <div className="md:hidden space-y-3">
              {content.signals.rows[L].map((row, idx) => (
                <Card key={idx} className={`border-l-4 ${signalBorders[idx % signalBorders.length]}`}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base" style={cellStyle}>{row[0]}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {row.slice(1).map((cell, cIdx) => (
                      <div key={cIdx}>
                        <p className="text-xs font-semibold text-foreground">{content.signals.headers[L][cIdx + 1]}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed" style={cellStyle}>{renderBold(cell)}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* PAYWALL */}
          {!hasFullAccess ? (
            <Card className="mb-12 border-amber-500/30 bg-amber-500/5">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Lock className="h-12 w-12 text-amber-500 mx-auto" />
                  <h3 className="text-xl font-bold">
                    {isJapanese ? 'プレミアムコンテンツ' : 'Premium Content'}
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto" style={cellStyle}>
                    {isJapanese
                      ? '定量分析（推計）、競争・戦略環境、セクター別戦略判断、次のアクション、戦略的ウォッチポイント、出典を含む完全版レポートにアクセスするにはプレミアムプランが必要です。'
                      : 'The full quantitative analysis (estimates), competitive dynamics, sector decision guide, next action insights, strategic watchpoints and sources require a premium subscription.'
                    }
                  </p>
                  <div className="flex gap-3 justify-center flex-wrap">
                    {!user ? (
                      <>
                        <Button onClick={() => setIsLoginOpen(true)} variant="outline">
                          {isJapanese ? 'ログイン' : 'Log In'}
                        </Button>
                        <Button onClick={() => setIsSignUpOpen(true)} className="bg-amber-500 hover:bg-amber-600">
                          {isJapanese ? '無料トライアル開始' : 'Start Free Trial'}
                        </Button>
                      </>
                    ) : (
                      <Button asChild className="bg-amber-500 hover:bg-amber-600">
                        <Link to="/subscribe">{isJapanese ? 'プランをアップグレード' : 'Upgrade Plan'}</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="premium-content">
              {/* 05 Quantitative Analysis */}
              <section id="analysis" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<Calculator className="h-6 w-6 text-purple-500" />, 'bg-purple-500/10', isJapanese ? '定量分析' : 'Quantitative Analysis')}
                <div className="mb-6 flex items-start gap-2 rounded-md border border-purple-500/30 bg-purple-500/5 px-4 py-3">
                  <Badge variant="outline" className="border-purple-500/50 text-purple-600 dark:text-purple-300 flex-shrink-0">
                    {isJapanese ? '推計' : 'Estimates'}
                  </Badge>
                  <p className="text-sm italic text-muted-foreground" style={cellStyle}>{content.analysis.label[L]}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.analysis.blocks[L].map((block, idx) => (
                    <Card key={idx} className={`border-l-4 border-l-purple-500/50 ${idx === 3 ? 'md:col-span-2' : ''}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base" style={cellStyle}>{block.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {renderParas(block.paras)}
                        {block.bullets && renderList(block.bullets, bulletIcon)}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* 06 Competitive Dynamics */}
              <section id="competitive" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<Globe className="h-6 w-6 text-blue-500" />, 'bg-blue-500/10', isJapanese ? '競争・戦略環境' : 'Competitive and Strategic Dynamics')}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.competitive.blocks[L].map((b, idx) => (
                    <Card key={idx} className={`border-l-4 ${idx === 3 ? 'border-l-amber-500/50 bg-muted/40' : 'border-l-blue-500/50'}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base" style={cellStyle}>{b.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {renderParas([b.body])}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* 07 Sector Decision Guide */}
              <section id="sector-guide" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<Target className="h-6 w-6 text-amber-500" />, 'bg-amber-500/10', isJapanese ? 'セクター別戦略判断' : 'Sector Decision Guide')}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.sectorGuide.items.map((s, idx) => {
                    const d = s[L];
                    return (
                      <Card key={idx} className="border-l-4 border-l-amber-500/50">
                        <CardHeader className="pb-2">
                          <div className="flex items-start justify-between gap-3">
                            <CardTitle className="text-base" style={cellStyle}>{d.sector}</CardTitle>
                            <Badge variant={urgencyVariant(s.urgency)} className="flex-shrink-0">
                              {content.sectorGuide.labels.urgency[L]}: {content.sectorGuide.urgencyLabel[s.urgency][L]}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p className="text-muted-foreground" style={cellStyle}>
                            <span className="font-semibold text-foreground">{content.sectorGuide.labels.relevance[L]}{colon}</span>{d.relevance}
                          </p>
                          <p className="text-muted-foreground" style={cellStyle}>
                            <span className="font-semibold text-foreground">{content.sectorGuide.labels.exposure[L]}{colon}</span>{d.exposure}
                          </p>
                          {d.stance && (
                            <p className="text-muted-foreground leading-relaxed pt-1" style={cellStyle}>{d.stance}</p>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>

              {/* 08 Next Action Insights */}
              <section id="next-actions" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<CheckCircle className="h-6 w-6 text-emerald-500" />, 'bg-emerald-500/10', isJapanese ? '次のアクション' : 'Next Action Insights')}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.nextActions.horizons[L].map((horizon, idx) => (
                    <Card key={idx} className="border-t-4 border-t-primary">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base" style={cellStyle}>{horizon.label}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {renderNumbered(horizon.actions)}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* 09 Strategic Watchpoints */}
              <section id="watchpoints" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<AlertTriangle className="h-6 w-6 text-red-500" />, 'bg-red-500/10', isJapanese ? '戦略的ウォッチポイント' : 'Strategic Watchpoints')}
                <Card className="border-l-4 border-l-red-500/50">
                  <CardContent className="pt-6">
                    {renderTable(content.watchpoints.headers[L], content.watchpoints.rows[L], 'font-semibold')}
                  </CardContent>
                </Card>
              </section>

              {/* 10 Sources */}
              <section id="sources" className="mb-12 scroll-mt-20" onClick={handleDataAppendixAccess}>
                {sectionHeader(<BookOpen className="h-6 w-6 text-gray-500" />, 'bg-gray-500/10', isJapanese ? '出典' : 'Sources')}
                <Card className="mb-6">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{content.caveats.title[L]}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {content.caveats.groups[L].map((g, idx) => (
                      <div key={idx} className={`border-l-4 pl-4 ${caveatTone[g.tone]}`}>
                        <p className="text-sm font-semibold mb-2" style={cellStyle}>{g.title}</p>
                        {renderList(g.items, bulletIcon)}
                      </div>
                    ))}
                    <p className="text-sm leading-relaxed text-muted-foreground pt-2" style={cellStyle}>{renderBold(content.caveats.forward[L])}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <ol className="space-y-1.5 text-sm text-muted-foreground">
                      {content.sources.map((source, idx) => (
                        <li key={idx} className="flex gap-2" style={cellStyle}>
                          <span className="font-mono text-xs mt-0.5 w-6 flex-shrink-0 text-right">{idx + 1}.</span>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {source.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              </section>

              <FurtherInquiryNotice />
            </div>
          )}
        </main>

        <FloatingNavButton onClick={scrollToTOC} />
        <Footer />
      </div>

      <AuthModals
        isLoginOpen={isLoginOpen}
        isSignUpOpen={isSignUpOpen}
        onLoginClose={() => setIsLoginOpen(false)}
        onSignUpClose={() => setIsSignUpOpen(false)}
        onSwitchToSignUp={() => { setIsLoginOpen(false); setIsSignUpOpen(true); }}
        onSwitchToLogin={() => { setIsSignUpOpen(false); setIsLoginOpen(true); }}
      />
    </>
  );
};

export default ThailandBOI2027Framework;
