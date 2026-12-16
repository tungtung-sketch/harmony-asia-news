import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "@/i18n/I18nProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";

import BusinessTips from "./pages/BusinessTips";
import BusinessTipDetail from "./pages/BusinessTipDetail";
import SearchResults from "./pages/SearchResults";
import Subscribe from "./pages/Subscribe";
import SignUp from "./pages/SignUp";
import PaymentSuccess from "./pages/PaymentSuccess";
import InsightsLanding from "./pages/insights/InsightsLanding";
import InsightServices from "./pages/insights/Services";
import InsightManufacturing from "./pages/insights/Manufacturing";
import InsightWellnessHealthcare from "./pages/insights/WellnessHealthcare";
import InsightAgriculture from "./pages/insights/Agriculture";
import InsightRealEstate from "./pages/insights/RealEstate";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ResetPassword from "./pages/ResetPassword";
import FAQ from "./pages/FAQ";
import Unsubscribe from "./pages/Unsubscribe";
import Corporate from "./pages/Corporate";
import { PageTracker } from "./components/PageTracker";

// Report pages load on demand so the main JS file stays small (large single bundles timed out at Cloudflare after deploys)
const MyPage = lazy(() => import("./pages/MyPage"));
const BillingHistory = lazy(() => import("./pages/BillingHistory"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const BusinessIntelligence = lazy(() => import("./pages/BusinessIntelligence"));
const EconomyInvestment = lazy(() => import("./pages/bi/EconomyInvestment"));
const TradeIndustry = lazy(() => import("./pages/bi/TradeIndustry"));
const RegulationTax = lazy(() => import("./pages/bi/RegulationTax"));
const WorkforceSociety = lazy(() => import("./pages/bi/WorkforceSociety"));
const InfrastructureInnovation = lazy(() => import("./pages/bi/InfrastructureInnovation"));
const ThailandKeyIndicators = lazy(() => import("./pages/bi/ThailandKeyIndicators"));
const PremiumAnalyticsPage = lazy(() => import("./pages/admin/PremiumAnalyticsPage"));
const AdminAnalyticsPage = lazy(() => import("./pages/admin/AdminAnalyticsPage"));
const VisitorAnalyticsPage = lazy(() => import("./pages/admin/VisitorAnalyticsPage"));
const EVBatteryIndustry = lazy(() => import("./pages/insights/reports/EVBatteryIndustry"));
const ThailandMarketStrategy = lazy(() => import("./pages/insights/reports/ThailandMarketStrategy"));
const WellnessHealthcareReport = lazy(() => import("./pages/insights/reports/WellnessHealthcare"));
const AgricultureIndustry = lazy(() => import("./pages/insights/reports/AgricultureIndustry"));
const RealEstateMarket = lazy(() => import("./pages/insights/reports/RealEstateMarket"));
const ElectronicsSemiconductor = lazy(() => import("./pages/insights/reports/ElectronicsSemiconductor"));
const BigDataAI = lazy(() => import("./pages/insights/reports/BigDataAI"));
const Decarbonization = lazy(() => import("./pages/insights/reports/Decarbonization"));
const ChemicalIndustry = lazy(() => import("./pages/insights/reports/ChemicalIndustry"));
const FoodIndustry = lazy(() => import("./pages/insights/reports/FoodIndustry"));
const EnergyIndustry = lazy(() => import("./pages/insights/reports/EnergyIndustry"));
const AutomotiveIndustry = lazy(() => import("./pages/insights/reports/AutomotiveIndustry"));
const HormuzCrisisImpact = lazy(() => import("./pages/insights/reports/HormuzCrisisImpact"));
const OilCrisisThaiIndustry = lazy(() => import("./pages/insights/reports/OilCrisisThaiIndustry"));
const ThaiGovPolicyJapanese = lazy(() => import("./pages/insights/reports/ThaiGovPolicyJapanese"));
const SongkranJapaneseBusiness = lazy(() => import("./pages/insights/reports/SongkranJapaneseBusiness"));
const EnergyCrisisBahtStrategy = lazy(() => import("./pages/insights/reports/EnergyCrisisBahtStrategy"));
const SEAAutomotiveAftermarket = lazy(() => import("./pages/insights/reports/SEAAutomotiveAftermarket"));
const ThaiChuayThaiPlus = lazy(() => import("./pages/insights/reports/ThaiChuayThaiPlus"));
const USRulesOfOriginSqueeze = lazy(() => import("./pages/insights/reports/USRulesOfOriginSqueeze"));
const ThailandFlood2026 = lazy(() => import("./pages/insights/reports/ThailandFlood2026"));
const ThailandFDIFirstHalf2026 = lazy(() => import("./pages/insights/reports/ThailandFDIFirstHalf2026"));
const ThailandDataCentrePitching2026 = lazy(() => import("./pages/insights/reports/ThailandDataCentrePitching2026"));
const ThailandNvidiaServerHalt2026 = lazy(() => import("./pages/insights/reports/ThailandNvidiaServerHalt2026"));
const Thailand72HourPreparedness2026 = lazy(() => import("./pages/insights/reports/Thailand72HourPreparedness2026"));
const ThailandAutoHubJapanMission2026 = lazy(() => import("./pages/insights/reports/ThailandAutoHubJapanMission2026"));
const ThailandUSARTJointStatement2026 = lazy(() => import("./pages/insights/reports/ThailandUSARTJointStatement2026"));
const ThailandPDP2026PowerPlan = lazy(() => import("./pages/insights/reports/ThailandPDP2026PowerPlan"));
const ThailandBOI2027Framework = lazy(() => import("./pages/insights/reports/ThailandBOI2027Framework"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <I18nProvider>
        <AuthProvider>
          <ThemeProvider>
          <BrowserRouter>
            <PageTracker>
            <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Business Tips - Hidden for now, will be added later
              <Route path="/business-tips" element={<BusinessTips />} />
              <Route path="/business-tips/:id" element={<BusinessTipDetail />} />
              */}
              <Route path="/search" element={<SearchResults />} />
              <Route path="/unsubscribe" element={<Unsubscribe />} />
              <Route path="/subscribe" element={<Subscribe />} />
              <Route path="/corporate" element={<Corporate />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/mypage" element={<MyPage />} />
              <Route path="/billing-history" element={<BillingHistory />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/business-intelligence" element={<BusinessIntelligence />} />
              <Route path="/business-intelligence/economy" element={<EconomyInvestment />} />
              <Route path="/business-intelligence/trade" element={<TradeIndustry />} />
              <Route path="/business-intelligence/regulation" element={<RegulationTax />} />
              <Route path="/business-intelligence/workforce" element={<WorkforceSociety />} />
              <Route path="/business-intelligence/infrastructure" element={<InfrastructureInnovation />} />
              <Route path="/business-intelligence/key-indicators" element={<ThailandKeyIndicators />} />
              <Route path="/insights" element={<InsightsLanding />} />
              <Route path="/insights/services" element={<InsightServices />} />
              <Route path="/insights/manufacturing" element={<InsightManufacturing />} />
              <Route path="/insights/manufacturing/ev-battery" element={<EVBatteryIndustry />} />
              <Route path="/insights/reports/thailand-market-strategy" element={<ThailandMarketStrategy />} />
              <Route path="/insights/wellness-healthcare" element={<InsightWellnessHealthcare />} />
              <Route path="/insights/wellness-healthcare/wellness-report" element={<WellnessHealthcareReport />} />
              <Route path="/insights/agriculture" element={<InsightAgriculture />} />
              <Route path="/insights/agriculture/industry-trends" element={<AgricultureIndustry />} />
              <Route path="/insights/real-estate" element={<InsightRealEstate />} />
              <Route path="/insights/real-estate/market-2026" element={<RealEstateMarket />} />
              <Route path="/insights/manufacturing/electronics-semiconductor" element={<ElectronicsSemiconductor />} />
              <Route path="/insights/services/big-data-ai" element={<BigDataAI />} />
              <Route path="/insights/services/decarbonization" element={<Decarbonization />} />
              <Route path="/insights/manufacturing/decarbonization" element={<Decarbonization />} />
              <Route path="/insights/manufacturing/chemical-industry" element={<ChemicalIndustry />} />
              <Route path="/insights/agriculture/food-industry" element={<FoodIndustry />} />
              <Route path="/insights/services/energy-industry" element={<EnergyIndustry />} />
              <Route path="/insights/manufacturing/energy-industry" element={<EnergyIndustry />} />
              <Route path="/insights/manufacturing/automotive-industry" element={<AutomotiveIndustry />} />
              <Route path="/insights/services/hormuz-crisis-impact" element={<HormuzCrisisImpact />} />
              <Route path="/insights/manufacturing/hormuz-crisis-impact" element={<HormuzCrisisImpact />} />
              <Route path="/insights/services/oil-crisis-thai-industry" element={<OilCrisisThaiIndustry />} />
              <Route path="/insights/manufacturing/oil-crisis-thai-industry" element={<OilCrisisThaiIndustry />} />
              <Route path="/insights/services/thai-gov-policy-japanese" element={<ThaiGovPolicyJapanese />} />
              <Route path="/insights/services/songkran-japanese-business" element={<SongkranJapaneseBusiness />} />
              <Route path="/insights/services/energy-crisis-baht-strategy-2026" element={<EnergyCrisisBahtStrategy />} />
              <Route path="/insights/manufacturing/sea-automotive-aftermarket-2026" element={<SEAAutomotiveAftermarket />} />
              <Route path="/insights/economic-policy/thai-chuay-thai-plus-2026" element={<ThaiChuayThaiPlus />} />
              <Route path="/insights/economic-policy/thailand-flood-2026" element={<ThailandFlood2026 />} />
              <Route path="/insights/trade/us-rules-of-origin-2026" element={<USRulesOfOriginSqueeze />} />
              <Route path="/insights/investment/thailand-fdi-h1-2026" element={<ThailandFDIFirstHalf2026 />} />
              <Route path="/insights/investment/thailand-data-centre-pitching-2026" element={<ThailandDataCentrePitching2026 />} />
              <Route path="/insights/investment/thailand-nvidia-server-halt-2026" element={<ThailandNvidiaServerHalt2026 />} />
              <Route path="/insights/economic-policy/thailand-72-hour-preparedness-2026" element={<Thailand72HourPreparedness2026 />} />
              <Route path="/insights/economic-policy/thailand-auto-hub-japan-mission-2026" element={<ThailandAutoHubJapanMission2026 />} />
              <Route path="/insights/trade/thailand-us-art-joint-statement-2026" element={<ThailandUSARTJointStatement2026 />} />
              <Route path="/insights/economic-policy/thailand-pdp2026-power-plan" element={<ThailandPDP2026PowerPlan />} />
              <Route path="/insights/investment/thailand-boi-2027-framework-2026" element={<ThailandBOI2027Framework />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/faq" element={<FAQ />} />
              {/* Admin Routes */}
              <Route path="/admin/premium-analytics" element={<PremiumAnalyticsPage />} />
              <Route path="/admin/event-analytics" element={<AdminAnalyticsPage />} />
              <Route path="/admin/analytics" element={<VisitorAnalyticsPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            </PageTracker>
          </BrowserRouter>
          </ThemeProvider>
        </AuthProvider>
      </I18nProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;