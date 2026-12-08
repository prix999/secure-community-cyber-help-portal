import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Fingerprint,
  Globe2,
  HeartHandshake,
  LockKeyhole,
  Menu,
  MessageCircle,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Smartphone,
  Sun,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import AuthModal from "./components/AuthModel";
import ConnectionStatus from "./components/ConnectionStatus";
import {
  createIncidentReport,
  createReferralRequest,
  fetchAdminIncidents,
  fetchAdminReferrals,
  fetchMyIncidents,
  fetchMyReferrals,
  updateAdminIncidentStatus,
  updateAdminReferralStatus,
} from "./api";
import {
  AwarenessSection,
  CyberSathiSection,
  OfficialResourcesSection,
  UrlCheckerSection,
} from "./components/PortalSections";
import { getPortalContent } from "./portalContent";

const languageOptions = [
  { code: "en", native: "English" },
  { code: "hi", native: "हिन्दी" },
  { code: "as", native: "অসমীয়া" },
];

function App() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("sc-portal-theme") || "light",
  );
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("authUser")) || null;
    } catch {
      return null;
    }
  });
  const [selectedResource, setSelectedResource] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [pendingReport, setPendingReport] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [incidentLoading, setIncidentLoading] = useState(false);
  const [incidentError, setIncidentError] = useState("");
  const [incidentSuccess, setIncidentSuccess] = useState("");
  const [referrals, setReferrals] = useState([]);
  const [referralMessage, setReferralMessage] = useState("");
  const [referralIncidentId, setReferralIncidentId] = useState("");
  const [referralLoading, setReferralLoading] = useState(false);
  const [referralError, setReferralError] = useState("");
  const [referralSuccess, setReferralSuccess] = useState("");
  const [adminIncidents, setAdminIncidents] = useState([]);
  const [adminReferrals, setAdminReferrals] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [reportForm, setReportForm] = useState({
    title: "",
    category: "Phishing or suspicious message",
    description: "",
    incidentDate: "",
  });

  const currentLanguage = i18n.resolvedLanguage || "en";
  const content = getPortalContent(currentLanguage);
  const navItems = [
    { label: t("nav.home"), id: "home" },
    { label: content.labels.awarenessNav, id: "awareness" },
    { label: content.labels.assistantNav, id: "assistant" },
    { label: content.labels.urlNav, id: "url-checker" },
    { label: t("nav.help"), id: "help" },
    { label: t("nav.resources"), id: "resources" },
  ];

  const resourceDetails = {
    account: {
      icon: Fingerprint,
      title: t("resources.account"),
      intro: content.cybersathi.issues.account.meaning,
      points: [
        ...content.cybersathi.issues.account.immediate,
        content.awareness.hygiene[0],
        content.awareness.hygiene[1],
      ],
    },
    fraud: {
      icon: Smartphone,
      title: t("resources.fraud"),
      intro: content.cybersathi.issues.phishing.meaning,
      points: [
        ...content.cybersathi.issues.phishing.immediate,
        content.awareness.items[4].text,
      ],
    },
    response: {
      icon: ShieldAlert,
      title: t("resources.response"),
      intro: content.cybersathi.issues.financial.meaning,
      points: [
        ...content.cybersathi.issues.financial.immediate,
        ...content.cybersathi.issues.financial.evidence.slice(0, 2),
      ],
    },
  };
  const displayIncidentCategory = (category) => {
    const categories = {
      "Phishing or suspicious message": content.labels.categories.phishing,
      "Online financial fraud": content.labels.categories.financial,
      "Account compromised": content.labels.categories.account,
      "Identity misuse": content.labels.categories.identity,
      "Harassment or harmful content": content.labels.categories.harassment,
      Other: content.labels.categories.other,
    };
    return Object.hasOwn(categories, category) ? categories[category] : category;
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("sc-portal-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  useEffect(() => {
    if (!selectedResource && !reportOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedResource(null);
        setReportOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [reportOpen, selectedResource]);

  useEffect(() => {
    if (!currentUser) return;

    let active = true;
    Promise.resolve()
      .then(() => {
        if (!active) return null;
        setIncidentLoading(true);
        return fetchMyIncidents();
      })
      .then((items) => {
        if (active && items) setIncidents(items);
      })
      .catch((error) => {
        if (active) setIncidentError(error.message);
      })
      .finally(() => {
        if (active) setIncidentLoading(false);
      });

    fetchMyReferrals()
      .then((items) => {
        if (active) setReferrals(items);
      })
      .catch((error) => {
        if (active) setReferralError(error.message);
      });

    return () => {
      active = false;
    };
  }, [currentUser]);

  useEffect(() => {
    if (currentUser?.role !== "ADMIN") return;

    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setAdminLoading(true);
      Promise.all([fetchAdminIncidents(), fetchAdminReferrals()])
        .then(([incidentItems, referralItems]) => {
          if (!active) return;
          setAdminIncidents(incidentItems);
          setAdminReferrals(referralItems);
        })
        .catch((error) => {
          if (active) setAdminError(error.message);
        })
        .finally(() => {
          if (active) setAdminLoading(false);
        });
    });

    return () => {
      active = false;
    };
  }, [currentUser]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const changeLanguage = async (code) => {
    await i18n.changeLanguage(code);
    localStorage.setItem("sc-portal-language", code);
    document.documentElement.lang = code;
    setMenuOpen(false);
  };

  const openReport = () => {
    setIncidentError("");
    setIncidentSuccess("");
    if (!sessionStorage.getItem("authToken")) {
      setPendingReport(true);
      setAuthMode("login");
      setAuthOpen(true);
      return;
    }
    setReportOpen(true);
  };

  const handleAuthenticated = (user) => {
    setCurrentUser(user);
    if (pendingReport) {
      setPendingReport(false);
      setReportOpen(true);
    }
  };

  const logout = () => {
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("authUser");
    setCurrentUser(null);
    setIncidents([]);
    setReferrals([]);
    setAdminIncidents([]);
    setAdminReferrals([]);
    setIncidentError("");
    setReferralError("");
    setAdminError("");
  };

  const submitReport = async (event) => {
    event.preventDefault();
    setIncidentError("");
    setIncidentSuccess("");
    setIncidentLoading(true);
    try {
      const incident = await createIncidentReport(reportForm);
      setIncidents((previous) => [incident, ...previous]);
      setIncidentSuccess(content.labels.reportSuccess);
      setReportForm({
        title: "",
        category: "Phishing or suspicious message",
        description: "",
        incidentDate: "",
      });
      setReportOpen(false);
    } catch (error) {
      setIncidentError(error.message);
    } finally {
      setIncidentLoading(false);
    }
  };

  const submitReferral = async (event) => {
    event.preventDefault();
    setReferralError("");
    setReferralSuccess("");
    setReferralLoading(true);
    try {
      const referral = await createReferralRequest({
        message: referralMessage,
        incidentId: referralIncidentId || undefined,
      });
      setReferrals((previous) => [referral, ...previous]);
      setReferralMessage("");
      setReferralIncidentId("");
      setReferralSuccess(content.referrals.success);
    } catch (error) {
      setReferralError(error.message);
    } finally {
      setReferralLoading(false);
    }
  };

  const changeAdminIncidentStatus = async (id, status) => {
    setAdminError("");
    try {
      const updated = await updateAdminIncidentStatus(id, status);
      setAdminIncidents((items) => items.map((item) => item.id === id ? { ...item, status: updated.status } : item));
    } catch (error) {
      setAdminError(error.message);
    }
  };

  const changeAdminReferralStatus = async (id, status) => {
    setAdminError("");
    try {
      const updated = await updateAdminReferralStatus(id, status);
      setAdminReferrals((items) => items.map((item) => item.id === id ? { ...item, status: updated.status } : item));
    } catch (error) {
      setAdminError(error.message);
    }
  };

  const resources = [
    {
      id: "account",
      icon: Fingerprint,
      title: t("resources.account"),
      description: t("resources.accountDesc"),
      tag: content.labels.tags.account,
    },
    {
      id: "fraud",
      icon: Smartphone,
      title: t("resources.fraud"),
      description: t("resources.fraudDesc"),
      tag: content.labels.tags.fraud,
    },
    {
      id: "response",
      icon: ShieldAlert,
      title: t("resources.response"),
      description: t("resources.responseDesc"),
      tag: content.labels.tags.response,
    },
  ];

  return (
    <div className="portal-root min-h-screen bg-[#f7f9fc] text-[#122b45]">
      <header className="portal-header sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3.5 lg:px-8">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="flex shrink-0 items-center gap-3 text-left"
            aria-label={`${t("brand")} home`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10364d] text-teal-300">
              <ShieldCheck size={23} />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight">{t("brand")}</span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.18em] text-slate-500">{t("subtitle")}</span>
            </span>
          </button>

          <div className="hidden items-center gap-4 xl:flex">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => goTo(item.id)}
                className="text-xs font-semibold text-slate-600 transition hover:text-teal-700"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-2 text-slate-500">
              <Globe2 size={16} />
              <select
                aria-label={t("common.language")}
                value={currentLanguage}
                onChange={(event) => changeLanguage(event.target.value)}
                className="max-w-24 bg-transparent text-xs font-semibold text-slate-700 outline-none"
              >
                {languageOptions.map((language) => (
                  <option key={language.code} value={language.code}>{language.native}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setTheme((value) => value === "light" ? "dark" : "light")}
              className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50"
              aria-label={theme === "light" ? content.labels.darkMode : content.labels.lightMode}
              title={theme === "light" ? content.labels.darkMode : content.labels.lightMode}
            >
              {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => goTo("reports")} className="rounded-lg px-2 py-2 text-xs font-bold text-teal-700 hover:bg-teal-50">
                  {content.labels.reportsNav}
                </button>
                <span className="max-w-28 truncate text-xs font-semibold text-slate-600">
                  {currentUser.name}
                </span>
                <button type="button" onClick={logout} className="rounded-lg px-2 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100">
                  {content.labels.logout}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => { setAuthMode("login"); setAuthOpen(true); }}
                className="rounded-lg bg-[#10364d] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-700"
              >
                {content.labels.login}
              </button>
            )}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 xl:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? content.labels.closeMenu : t("common.menu")}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-5 py-3 xl:hidden">
            {navItems.map((item) => (
              <button type="button" key={item.id} onClick={() => goTo(item.id)} className="block w-full py-3 text-left text-sm font-semibold text-slate-700">
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-3 border-t border-slate-100 py-3">
              <Globe2 size={16} className="text-teal-700" />
              <select aria-label={t("common.language")} value={currentLanguage} onChange={(event) => changeLanguage(event.target.value)} className="flex-1 rounded-lg border border-slate-200 p-2 text-sm">
                {languageOptions.map((language) => (
                  <option key={language.code} value={language.code}>{language.native}</option>
                ))}
              </select>
              <button type="button" onClick={() => setTheme((value) => value === "light" ? "dark" : "light")} aria-label={content.labels.toggleTheme} className="rounded-lg border border-slate-200 p-2">
                {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
              </button>
            </div>
            {currentUser ? (
              <div className="border-t border-slate-100">
                <button type="button" onClick={() => goTo("reports")} className="w-full py-3 text-left text-sm font-bold text-teal-700">{content.labels.reportsNav}</button>
                <button type="button" onClick={logout} className="w-full py-3 text-left text-sm font-bold text-slate-600">{content.labels.logout} · {currentUser.name}</button>
              </div>
            ) : (
              <button type="button" onClick={() => { setAuthMode("login"); setAuthOpen(true); setMenuOpen(false); }} className="w-full py-3 text-left text-sm font-bold text-teal-700">{content.labels.login}</button>
            )}
          </div>
        )}
      </header>

      <div className="mx-auto max-w-7xl px-5 pt-4 lg:px-8">
        <ConnectionStatus />
      </div>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-36 -top-20 h-[27rem] w-[27rem] rounded-full bg-teal-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-28">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-2 text-[10px] font-extrabold tracking-[0.16em] text-teal-800">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                {t("hero.badge")}
              </p>
              <h1 className="max-w-2xl text-[2.65rem] font-black leading-[1.08] tracking-[-0.045em] text-[#10364d] sm:text-6xl">
                {t("hero.title")}{" "}
                <span className="text-teal-600">{t("hero.accent")}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {t("hero.description")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openReport} className="inline-flex items-center gap-2.5 rounded-xl bg-[#10364d] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-teal-800">
                  {content.labels.heroReport} <ArrowRight size={17} />
                </button>
                <button type="button" onClick={() => goTo("resources")} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#10364d] transition hover:border-teal-500">
                  {content.labels.heroExplore} <ArrowDown size={16} />
                </button>
              </div>
              <div className="mt-8 flex items-center gap-3 text-xs font-medium text-slate-500">
                <HeartHandshake size={18} className="text-teal-700" />
                {content.labels.heroTrust}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[34rem]">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_30px_90px_-40px_rgba(16,54,77,0.3)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.labels.heroSafety}</p>
                    <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#10364d]">{content.labels.heroProtection}</h2>
                  </div>
                  <span className="rounded-xl bg-teal-50 p-3 text-teal-700"><ShieldCheck size={23} /></span>
                </div>
                <div className="my-7 flex items-center gap-5 rounded-2xl bg-[#10364d] p-5 text-white">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-teal-300">
                    <LockKeyhole size={32} />
                  </div>
                  <div>
                    <p className="font-bold">{content.labels.pauseVerifyProtect}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-300">{content.labels.verifyReminder}</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {[
                    [content.labels.verifyRequest, content.labels.useOfficial, Check],
                    [content.labels.secureAccount, content.labels.uniquePassword, LockKeyhole],
                    [content.labels.findSupport, content.labels.findSupportDetail, MessageCircle],
                  ].map(([title, detail, Icon]) => (
                    <div key={title} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm"><Icon size={17} /></span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#17374e]">{title}</p>
                        <p className="mt-0.5 text-xs leading-5 text-slate-500">{detail}</p>
                      </div>
                      <Check size={16} className="ml-auto shrink-0 text-teal-600" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-xl border border-slate-100 bg-white px-4 py-3 text-xs font-bold text-slate-600 shadow-lg sm:flex">
                <Globe2 size={16} className="text-teal-700" /> {content.labels.languageAvailable}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.labels.cyberSafetyEyebrow}</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d] sm:text-4xl">{t("features.title")}</h2>
              <p className="mt-3 leading-7 text-slate-500">{t("features.description")}</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[
                { icon: BookOpen, number: "01", title: t("features.awareness"), text: t("features.awarenessDesc"), action: () => goTo("awareness"), label: content.labels.featureBrowse },
                { icon: Siren, number: "02", title: t("features.immediate"), text: t("features.immediateDesc"), action: openReport, label: content.labels.featureHelp },
                { icon: MessageCircle, number: "03", title: content.labels.assistantNav, text: t("features.assistantDesc"), action: () => goTo("assistant"), label: content.labels.readMore },
              ].map(({ icon: Icon, number, title, text, action, label }) => (
                <article key={number} className="group rounded-2xl border border-slate-200 bg-[#fbfcfe] p-6 transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon size={21} /></span>
                    <span className="text-xs font-bold tracking-widest text-slate-300">{number}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#10364d]">{title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{text}</p>
                  <button type="button" onClick={action} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
                    {label} <ArrowUpRight size={16} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <AwarenessSection content={content.awareness} />

        <section id="resources" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{t("resources.eyebrow")}</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#10364d] sm:text-4xl">{t("resources.title")}</h2>
                <p className="mt-3 leading-7 text-slate-500">{t("resources.description")}</p>
              </div>
              <span className="inline-flex items-center gap-2 pb-1 text-xs font-semibold text-slate-500"><BookOpen size={15} /> {content.labels.practicalGuides}</span>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {resources.map(({ id, icon: Icon, title, description, tag }) => (
                <article key={id} className="surface-card flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf7f5] text-teal-800"><Icon size={22} /></span>
                    <span className="rounded-md bg-slate-50 px-2 py-1 text-[9px] font-extrabold tracking-[0.14em] text-slate-500">{tag}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#10364d]">{title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{description}</p>
                  <button type="button" onClick={() => setSelectedResource(id)} className="mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-teal-700">
                    {t("resources.learn")} <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OfficialResourcesSection content={content.official} />

        <UrlCheckerSection content={content.urlChecker} />

        <section className="bg-[#10364d] py-14 text-white sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-9 px-5 md:grid-cols-[1fr_0.9fr] md:items-center lg:px-8">
            <div>
              <span className="mb-5 inline-flex rounded-xl bg-white/10 p-3 text-teal-300"><Globe2 size={24} /></span>
              <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-300">{t("languages.eyebrow")}</p>
              <h2 className="mt-3 max-w-lg text-3xl font-black tracking-tight sm:text-4xl">{t("languages.title")}</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">{t("languages.description")}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="mb-3 text-xs font-bold text-slate-200">{t("languages.choose")}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {languageOptions.map((language) => (
                  <button key={language.code} type="button" onClick={() => changeLanguage(language.code)} className={`flex items-center justify-between rounded-xl border px-3 py-3 text-sm font-semibold transition ${currentLanguage === language.code ? "border-teal-300 bg-teal-300/10 text-white" : "border-white/10 text-slate-300 hover:bg-white/10"}`}>
                    {language.native}
                    {currentLanguage === language.code && <Check size={15} className="text-teal-300" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CyberSathiSection content={content.cybersathi} />

        <section id="help" className="bg-[#f0f7f7] py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-800">{content.labels.supportEyebrow}</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#10364d] sm:text-3xl">{content.labels.supportTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{content.labels.supportDescription}</p>
              {incidentSuccess && <p role="status" className="mt-3 text-sm font-semibold text-teal-800">{incidentSuccess}</p>}
              {incidentError && !reportOpen && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{incidentError}</p>}
            </div>
            <button type="button" onClick={openReport} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10364d] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-800">
              <ShieldAlert size={17} /> {content.labels.submitIncident}
            </button>
          </div>
        </section>

        {currentUser && (
          <section id="reports" className="bg-white py-12">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.labels.yourAccount}</p>
                  <h2 className="mt-2 text-2xl font-black text-[#10364d]">{content.labels.myReports}</h2>
                </div>
                <button type="button" onClick={openReport} className="hidden rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-teal-800 hover:bg-teal-50 sm:inline-flex">{content.labels.newReport}</button>
              </div>
              {incidentLoading && <p className="mt-5 text-sm text-slate-500">{content.labels.loadingReports}</p>}
              {!incidentLoading && incidents.length === 0 && <p className="mt-5 rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-500">{content.labels.noReports}</p>}
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {incidents.map((incident) => (
                  <article key={incident.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-[#10364d]">{incident.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">{displayIncidentCategory(incident.category)} · {new Date(incident.createdAt).toLocaleDateString(currentLanguage)}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-800">{content.labels.incidentStatuses[incident.status] || content.labels.statusSubmitted}</span>
                    </div>
                  </article>
                ))}
              </div>
              {incidentError && <p role="alert" className="mt-4 text-sm text-red-700">{incidentError}</p>}

              <div className="mt-10 grid gap-6 border-t border-slate-200 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.17em] text-teal-700">{content.labels.followUpSupport}</p>
                  <h3 className="mt-2 text-xl font-black text-[#10364d]">{content.referrals.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{content.referrals.intro}</p>
                  {referralSuccess && <p role="status" className="mt-3 text-sm font-semibold text-teal-800">{referralSuccess}</p>}
                  {referralError && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{referralError}</p>}
                  <form onSubmit={submitReferral} className="mt-4 space-y-3">
                    <label className="block text-sm font-bold text-slate-700">{content.referrals.incident}
                      <select value={referralIncidentId} onChange={(event) => setReferralIncidentId(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-normal">
                        <option value="">{content.referrals.none}</option>
                        {incidents.map((incident) => <option key={incident.id} value={incident.id}>{incident.title}</option>)}
                      </select>
                    </label>
                    <label className="block text-sm font-bold text-slate-700">{content.referrals.message}
                      <textarea required minLength={5} maxLength={2000} value={referralMessage} onChange={(event) => setReferralMessage(event.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal leading-6" />
                    </label>
                    <button type="submit" disabled={referralLoading} className="rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">
                      {referralLoading ? content.labels.submitting : content.referrals.submit}
                    </button>
                  </form>
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#10364d]">{content.referrals.title}</h3>
                  {referrals.length === 0 ? (
                    <p className="mt-3 rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">{content.referrals.empty}</p>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {referrals.map((referral) => (
                        <li key={referral.id} className="rounded-xl border border-slate-200 p-4">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm leading-6 text-slate-600">{referral.message}</p>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">{content.labels.referralStatuses[referral.status] || referral.status}</span>
                          </div>
                          {referral.incident && <p className="mt-2 text-xs text-slate-400">{referral.incident.title}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {currentUser?.role === "ADMIN" && (
          <section className="border-t border-slate-200 bg-slate-50 py-12">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <p className="text-[10px] font-extrabold tracking-[0.18em] text-teal-700">{content.labels.adminEyebrow}</p>
              <h2 className="mt-2 text-2xl font-black text-[#10364d]">{content.labels.adminTitle}</h2>
              <p className="mt-2 text-sm text-slate-500">{content.labels.adminDescription}</p>
              {adminLoading && <p className="mt-4 text-sm text-slate-500">{content.labels.loading}</p>}
              {adminError && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{adminError}</p>}
              <div className="mt-6 grid gap-8 xl:grid-cols-2">
                <div>
                  <h3 className="font-extrabold text-[#10364d]">{content.labels.incidentReports}</h3>
                  <div className="mt-3 space-y-3">
                    {adminIncidents.map((incident) => (
                      <details key={incident.id} className="rounded-xl border border-slate-200 bg-white p-4">
                        <summary className="cursor-pointer font-bold text-[#10364d]">{incident.title} · {incident.user.name}</summary>
                        <p className="mt-2 text-xs text-slate-500">{incident.user.email} · {displayIncidentCategory(incident.category)} · {new Date(incident.createdAt).toLocaleString(currentLanguage)}</p>
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{incident.description}</p>
                        <label className="mt-4 flex items-center gap-3 text-xs font-bold text-slate-600">{content.labels.status}
                          <select value={incident.status} onChange={(event) => changeAdminIncidentStatus(incident.id, event.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">
                            {["SUBMITTED", "UNDER_REVIEW", "REFERRED", "CLOSED"].map((status) => <option key={status} value={status}>{content.labels.incidentStatuses[status]}</option>)}
                          </select>
                        </label>
                      </details>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-extrabold text-[#10364d]">{content.labels.referralRequests}</h3>
                  <div className="mt-3 space-y-3">
                    {adminReferrals.map((referral) => (
                      <article key={referral.id} className="rounded-xl border border-slate-200 bg-white p-4">
                        <p className="text-sm font-bold text-[#10364d]">{referral.user.name} · {referral.user.email}</p>
                        {referral.incident && <p className="mt-1 text-xs text-slate-500">{referral.incident.title}</p>}
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{referral.message}</p>
                        <label className="mt-3 flex items-center gap-3 text-xs font-bold text-slate-600">{content.labels.status}
                          <select value={referral.status} onChange={(event) => changeAdminReferralStatus(referral.id, event.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">
                            {["PENDING", "REFERRED", "COMPLETED"].map((status) => <option key={status} value={status}>{content.labels.referralStatuses[status]}</option>)}
                          </select>
                        </label>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-slate-100 bg-white py-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-orange-50 p-2 text-orange-700"><Siren size={18} /></span>
              <div>
                <p className="text-sm font-extrabold text-[#10364d]">{content.labels.urgentFraud}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{content.labels.urgentFraudDetail}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pl-11 sm:pl-0">
              <a href="tel:1930" className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-orange-700">{content.labels.callHelpline}</a>
              <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:underline">{content.labels.officialPortal} <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b2233] px-5 py-9 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5"><ShieldCheck size={24} className="text-teal-300" /><span className="font-extrabold">{t("brand")}</span></div>
            <p className="mt-3 text-xs leading-6 text-slate-400">{t("footer.description")}</p>
            <p className="mt-3 text-[10px] leading-5 text-slate-500">{content.labels.teamAttribution}<br />{content.labels.teamMembers}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-300">
            {navItems.map((item) => <button type="button" key={item.id} onClick={() => goTo(item.id)} className="hover:text-teal-300">{item.label}</button>)}
          </div>
        </div>
        <div className="mx-auto mt-7 max-w-7xl border-t border-white/10 pt-5 text-[10px] text-slate-500">
          © {new Date().getFullYear()} {t("brand")}. {t("footer.copyright")} · {content.labels.footerWarning}
        </div>
      </footer>

      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071727]/65 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedResource(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="resource-dialog-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-teal-50 p-3 text-teal-800">{(() => { const Icon = resourceDetails[selectedResource].icon; return <Icon size={22} />; })()}</span>
                <div><p className="text-[10px] font-extrabold tracking-widest text-teal-700">{content.labels.safetyGuide}</p><h2 id="resource-dialog-title" className="mt-1 text-xl font-black text-[#10364d]">{resourceDetails[selectedResource].title}</h2></div>
              </div>
              <button type="button" onClick={() => setSelectedResource(null)} aria-label={content.labels.closeGuide} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19} /></button>
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{resourceDetails[selectedResource].intro}</p>
            <ol className="mt-5 space-y-3">
              {resourceDetails[selectedResource].points.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl bg-slate-50 p-3.5 text-sm leading-6 text-slate-600">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-800">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
            {selectedResource === "response" && <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800">{content.labels.officialPortal} <ArrowUpRight size={15} /></a>}
          </section>
        </div>
      )}

      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071727]/65 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setReportOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="report-dialog-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-[10px] font-extrabold tracking-[0.17em] text-teal-700">{content.labels.submitIncident}</p><h2 id="report-dialog-title" className="mt-2 text-2xl font-black text-[#10364d]">{content.labels.reportTitle}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{content.labels.supportDescription}</p></div>
              <button type="button" onClick={() => setReportOpen(false)} aria-label={content.labels.closeReport} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19} /></button>
            </div>
            <form onSubmit={submitReport} className="mt-6 space-y-4">
              <label className="block text-sm font-bold text-slate-700">{content.labels.reportCategory}
                <select required value={reportForm.category} onChange={(event) => setReportForm((form) => ({ ...form, category: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-normal outline-none focus:border-teal-600">
                  {[
                    ["Phishing or suspicious message", content.labels.categories.phishing],
                    ["Online financial fraud", content.labels.categories.financial],
                    ["Account compromised", content.labels.categories.account],
                    ["Identity misuse", content.labels.categories.identity],
                    ["Harassment or harmful content", content.labels.categories.harassment],
                    ["Other", content.labels.categories.other],
                  ].map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="block text-sm font-bold text-slate-700">{content.labels.reportTitle}
                <input required minLength={3} maxLength={150} value={reportForm.title} onChange={(event) => setReportForm((form) => ({ ...form, title: event.target.value }))} placeholder={content.cybersathi.issues.phishing.label} className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal outline-none focus:border-teal-600" />
              </label>
              <label className="block text-sm font-bold text-slate-700">{content.labels.reportDate} <span className="font-normal text-slate-400">({content.labels.optional})</span>
                <input type="date" max={new Date().toISOString().slice(0, 10)} value={reportForm.incidentDate} onChange={(event) => setReportForm((form) => ({ ...form, incidentDate: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal outline-none focus:border-teal-600" />
              </label>
              <label className="block text-sm font-bold text-slate-700">{content.labels.reportDetails}
                <textarea required minLength={10} maxLength={5000} rows={4} value={reportForm.description} onChange={(event) => setReportForm((form) => ({ ...form, description: event.target.value }))} placeholder={content.labels.reportPlaceholder} className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal leading-6 outline-none focus:border-teal-600" />
                <span className="mt-1 block text-right text-[11px] font-normal text-slate-400">{reportForm.description.length}/5000</span>
              </label>
              {incidentError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{incidentError}</p>}
              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => setReportOpen(false)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">{content.labels.cancel}</button>
                <button type="submit" disabled={incidentLoading} className="rounded-xl bg-[#10364d] px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">{incidentLoading ? content.labels.submitting : content.labels.submitPrivateReport}</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {authOpen && (
        <AuthModal
          mode={authMode}
          onClose={() => { setAuthOpen(false); setPendingReport(false); }}
          onAuthenticated={handleAuthenticated}
        />
      )}
    </div>
  );
}

export default App;
