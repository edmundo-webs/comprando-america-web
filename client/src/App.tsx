import SEOHead from "@/components/SEOHead";
import { pageCopy } from "@shared/page-copy";
import AnalyticsPreferences from "./components/AnalyticsPreferences";
import { isClarityPublicPath } from "./lib/clarity";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useLocation, Route, Switch, Redirect } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CirculoCercano from "./pages/CirculoCercano";
import Membresia from "./pages/Membresia";
import ClubInversion from "./pages/ClubInversion";
import BlogList from "./pages/BlogList";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/admin/Dashboard";
import VisaE2 from "./pages/VisaE2";
import Users from "./pages/admin/Users";
import BlogPosts from "./pages/admin/BlogPosts";
import CmsLogin from "./pages/cms/CmsLogin";
import BlogPost from "./pages/BlogPost";
import BienesRaices from "./pages/BienesRaices";
import Formacion from "./pages/Formacion";
import EstructuraInversion from "./pages/EstructuraInversion";
import ExpansionInternacional from "./pages/ExpansionInternacional";
import Contacto from "./pages/Contacto";
import QuienesSomos from "./pages/QuienesSomos";
import Podcast from "./pages/Podcast";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import RutaInmobiliaria from "./pages/RutaInmobiliaria";
import Perfil from "./pages/Perfil";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Disclaimers from "./pages/Disclaimers";
import Oportunidades from "./pages/Oportunidades";
import Eventos from "./pages/Eventos";
import InvestmentWeek from "./pages/InvestmentWeek";
import Recursos from "./pages/Recursos";
import EstructuraEmpresarial from "./pages/EstructuraEmpresarial";
import DiagnosticoPage from "./pages/DiagnosticoPage";
import Home2Page from "./pages/Home2Page";
import CumbreDigital from "./pages/CumbreDigital";
import EnVivo from "./pages/EnVivo";
import Leads from "./pages/admin/Leads";
import Analytics from "./pages/admin/Analytics";
import NuevoHome from "./pages/NuevoHome";
import Membresia2 from "./pages/Membresia2";
import Section8 from "./pages/Section8";
import Acceso from "@/pages/Acceso";
import Propiedades from "./pages/Propiedades";
import FondoTierraEstrategica from "./pages/FondoTierraEstrategica";
import GpsPage from "./pages/GpsPage";
import ArquitecturaPatrimonial from "./pages/ArquitecturaPatrimonial";
import Inicio from "./pages/Inicio";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/home2"} component={Home2Page} />
      <Route path={"/tu-ruta"} component={NuevoHome} />
      <Route path="/membresia" component={Membresia} />
      <Route path="/circulo-cercano"><Redirect to="/grupo-empresarial-edmundo" /></Route>
      <Route path="/club-de-inversion-en-estados-unidos" component={ClubInversion} />
      <Route path="/blog" component={BlogList} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/bienes-raices-en-usa" component={BienesRaices} />
      <Route path="/formacion" component={Formacion} />
      <Route path="/estructura-de-inversion-en-usa" component={EstructuraInversion} />
      <Route path="/visa-e2-inversionista-usa" component={VisaE2} />
      <Route path="/expansion-internacional-empresas" component={ExpansionInternacional} />
      <Route path="/contacto" component={Contacto} />
      <Route path="/quienes-somos" component={QuienesSomos} />
      <Route path="/podcast" component={Podcast} />
      <Route path="/news" component={News} />
      <Route path="/news/:slug" component={NewsArticle} />
      <Route path="/ruta-inmobiliaria-en-estados-unidos" component={RutaInmobiliaria} />
      <Route path="/oportunidades-de-inversion-en-estados-unidos" component={Oportunidades} />
      <Route path="/eventos" component={Eventos} />
      <Route path="/investment-week" component={InvestmentWeek} />
      <Route path="/recursos" component={Recursos} />
      <Route path="/estructura-empresarial-en-estados-unidos" component={EstructuraEmpresarial} />
      <Route path="/visa-e2-inversion-en-estados-unidos"><Redirect to="/visa-e2-inversionista-usa" /></Route>
      <Route path="/llc"><Redirect to="/estructura-empresarial-en-estados-unidos" /></Route>
      <Route path="/perfil" component={Perfil} />
      <Route path="/terminos" component={TermsAndConditions} />
      <Route path="/privacidad" component={PrivacyPolicy} />
      <Route path="/disclaimers" component={Disclaimers} />
      <Route path="/diagnostico" component={DiagnosticoPage} />
      <Route path="/cumbre-digital" component={CumbreDigital} />
      <Route path="/en-vivo" component={EnVivo} />
      <Route path="/en-vivo/:slug" component={EnVivo} />
      <Route path="/renta-garantizada" component={Section8} />
      <Route path="/activos-disponibles" component={Propiedades} />
      <Route path="/acceso" component={Acceso} />
      <Route path="/tierra-estrategica" component={FondoTierraEstrategica} />
      {/* 301 redirects from old URLs */}
      <Route path="/vc-8"><Redirect to="/renta-garantizada" /></Route>
      <Route path="/propiedades"><Redirect to="/activos-disponibles" /></Route>
      <Route path="/fondo"><Redirect to="/tierra-estrategica" /></Route>
      <Route path="/cumbre-digital-2"><Redirect to="/cumbre-digital" /></Route>
      <Route path="/grupo-empresarial-edmundo" component={CirculoCercano} />
      <Route path="/arquitectura-patrimonial" component={ArquitecturaPatrimonial} />
      <Route path="/inicio" component={Inicio} />
      <Route path="/gps" component={GpsPage} />
      <Route path={"/cms/login"} component={CmsLogin} />
      <Route path={"/cms"} component={() => (
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      )} />
      <Route path={"/cms/users"} component={() => (
        <DashboardLayout>
          <Users />
        </DashboardLayout>
      )} />
      <Route path={"/cms/blog-posts"} component={() => (
        <DashboardLayout>
          <BlogPosts />
        </DashboardLayout>
      )} />
      <Route path={"/cms/leads"} component={() => (
        <DashboardLayout>
          <Leads />
        </DashboardLayout>
      )} />
      <Route path={"/cms/analytics"} component={() => (
        <DashboardLayout>
          <Analytics />
        </DashboardLayout>
      )} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [path] = useLocation();
  const route = path.replace(/\/$/, "") || "/";
  const fallback = ["/activos-disponibles", "/formacion", "/expansion-internacional-empresas", "/podcast", "/terminos", "/privacidad", "/disclaimers", "/gps", "/grupo-empresarial-edmundo"].includes(route) ? pageCopy(route) : undefined;
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          {fallback && <SEOHead path={route} {...fallback} />}
          {isClarityPublicPath(path) ? <Router /> : <div data-clarity-mask="true" data-clarity-excluded-route><Router /></div>}
          <AnalyticsPreferences />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
