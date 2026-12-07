import ConnectionStatus from "./components/ConnectionStatus";
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ShieldCheck, Menu, X, ArrowRight, MessageCircle,
  Globe2, Sun, Moon, LockKeyhole, BookOpen, Siren, Fingerprint,
  Smartphone, ShieldAlert, CheckCircle2, HeartHandshake,
  Zap, ChevronRight
} from 'lucide-react'

const languageOptions = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'as', label: 'Assamese', native: 'অসমীয়া' }
]

function App() {
  const { t, i18n } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
  return localStorage.getItem('sc-portal-theme') || 'light'
})

useEffect(() => {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  localStorage.setItem('sc-portal-theme', theme)
}, [theme])

const toggleTheme = () => {
  setTheme((current) => current === 'light' ? 'dark' : 'light')
}

  const currentLanguage = i18n.resolvedLanguage || 'en'

  const changeLanguage = async (code) => {
    await i18n.changeLanguage(code)
    localStorage.setItem('sc-portal-language', code)
    document.documentElement.lang = code
    setMenuOpen(false)
  }

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const navItems = [
    { label: t('nav.home'), id: 'home' },
    { label: t('nav.awareness'), id: 'awareness' },
    { label: t('nav.help'), id: 'help' },
    { label: t('nav.resources'), id: 'resources' }
  ]

  const featureCards = [
    {
      icon: BookOpen,
      title: t('features.awareness'),
      description: t('features.awarenessDesc'),
      number: '01',
      id: 'resources',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: Siren,
      title: t('features.immediate'),
      description: t('features.immediateDesc'),
      number: '02',
      id: 'help',
      color: 'bg-orange-100 text-orange-700'
    },
    {
      icon: MessageCircle,
      title: t('features.assistant'),
      description: t('features.assistantDesc'),
      number: '03',
      id: 'assistant',
      color: 'bg-teal-100 text-teal-700'
    }
  ]

  const resourceCards = [
    {
      icon: Fingerprint,
      title: t('resources.account'),
      description: t('resources.accountDesc')
    },
    {
      icon: Smartphone,
      title: t('resources.fraud'),
      description: t('resources.fraudDesc')
    },
    {
      icon: ShieldAlert,
      title: t('resources.response'),
      description: t('resources.responseDesc')
    }
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#14263D]">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">

          <button onClick={() => goTo('home')} className="flex shrink-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102B46] text-white">
              <ShieldCheck size={25} />
            </div>
            <div className="text-left leading-tight">
              <p className="text-lg font-extrabold tracking-tight">
                {t('brand')}
              </p>
              <p className="text-[10px] font-semibold tracking-widest text-slate-500">
                {t('subtitle')}
              </p>
            </div>
          </button>
          <button
  type="button"
  onClick={toggleTheme}
  aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
  title={theme === 'light' ? 'Dark mode' : 'Light mode'}
  className="rounded-lg border border-slate-200 p-3 text-slate-700 hover:bg-slate-100 transition-colors"
>
  {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
</button>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="text-sm font-semibold text-slate-600 hover:text-teal-700"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
              <Globe2 size={17} className="text-teal-700" />
              <select
                aria-label={t('common.language')}
                value={currentLanguage}
                onChange={(e) => changeLanguage(e.target.value)}
                className="max-w-28 bg-transparent text-sm font-semibold outline-none"
              >
                {languageOptions.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => goTo('help')}
              className="rounded-xl bg-[#102B46] px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"
            >
              {t('nav.help')}
            </button>
          </div>

          <button
            className="rounded-lg p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t('common.menu')}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white p-5 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className="block w-full py-3 text-left font-semibold"
              >
                {item.label}
              </button>
            ))}

            <div className="mt-4 flex items-center gap-3">
              <Globe2 size={19} className="text-teal-700" />
              <select
                value={currentLanguage}
                onChange={(e) => changeLanguage(e.target.value)}
                className="w-full rounded-lg border border-slate-200 p-3"
              >
                {languageOptions.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      <ConnectionStatus />

      <main>
        {/* Hero */}
        <section id="home" className="relative overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-teal-100/50 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-100/60 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-extrabold tracking-widest text-teal-800">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                {t('hero.badge')}
              </div>

              <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight text-[#102B46] md:text-6xl">
                {t('hero.title')}{' '}
                <span className="text-teal-600">{t('hero.accent')}</span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
                {t('hero.description')}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  onClick={() => goTo('help')}
                  className="inline-flex items-center gap-3 rounded-xl bg-[#102B46] px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-teal-700"
                >
                  {t('hero.help')} <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => goTo('assistant')}
                  className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 font-bold text-[#102B46] hover:border-teal-500"
                >
                  <MessageCircle size={18} /> {t('hero.chat')}
                </button>
              </div>

              <div className="mt-10 flex items-center gap-3 text-sm font-medium text-slate-500">
                <div className="flex -space-x-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-teal-100 text-teal-700">
                    <ShieldCheck size={17} />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-blue-700">
                    <LockKeyhole size={16} />
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-orange-100 text-orange-700">
                    <HeartHandshake size={17} />
                  </div>
                </div>
                {t('hero.trust')}
              </div>
            </div>

            {/* Protection visual */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-8 rounded-full bg-teal-200/40 blur-3xl" />

              <div className="relative rounded-[2rem] border border-slate-200 bg-white p-7 shadow-2xl md:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-slate-400">
                      {t('safety.label')}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold">
                      {t('safety.title')}
                    </h3>
                  </div>
                  <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                    <ShieldCheck size={28} />
                  </div>
                </div>

                <div className="my-9 flex justify-center">
                  <div className="flex h-48 w-48 items-center justify-center rounded-full border-[18px] border-teal-50 bg-gradient-to-br from-[#102B46] to-teal-700 shadow-xl">
                    <ShieldCheck size={92} strokeWidth={1.4} className="text-white" />
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    [LockKeyhole, 'safety.account', 'safety.accountDesc'],
                    [Globe2, 'safety.threats', 'safety.threatsDesc'],
                    [MessageCircle, 'safety.guidance', 'safety.guidanceDesc']
                  ].map(([Icon, title, description]) => (
                    <div key={title} className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                      <div className="rounded-lg bg-white p-3 text-teal-700 shadow-sm">
                        <Icon size={21} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold">{t(title)}</p>
                        <p className="mt-1 text-xs text-slate-500">{t(description)}</p>
                      </div>
                      <CheckCircle2 size={19} className="ml-auto shrink-0 text-teal-600" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -right-4 top-24 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-xl md:block">
                <Zap className="text-teal-600" size={22} />
                <p className="mt-2 text-xs font-extrabold">SMART GUIDANCE</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature cards */}
        <section id="help" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-xs font-extrabold tracking-widest text-teal-700">
              {t('features.eyebrow')}
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#102B46] md:text-5xl">
              {t('features.title')}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-slate-500">
              {t('features.description')}
            </p>

            <div id="awareness" className="mt-14 grid gap-6 md:grid-cols-3">
              {featureCards.map((feature) => {
                const Icon = feature.icon
                return (
                  <article key={feature.number} className="group rounded-2xl border border-slate-200 bg-[#FAFCFE] p-8 transition hover:-translate-y-2 hover:border-teal-300 hover:shadow-xl">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}>
                      <Icon size={27} />
                    </div>
                    <p className="mt-8 text-xs font-extrabold tracking-widest text-slate-400">
                      FEATURE {feature.number}
                    </p>
                    <h3 className="mt-3 text-2xl font-extrabold text-[#102B46]">
                      {feature.title}
                    </h3>
                    <p className="mt-4 min-h-20 leading-7 text-slate-500">
                      {feature.description}
                    </p>
                    <button onClick={() => goTo(feature.id)} className="mt-7 inline-flex items-center gap-2 font-bold text-teal-700 group-hover:gap-4">
                      {t('features.explore')} <ArrowRight size={17} />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Language section */}
        <section className="bg-[#102B46] py-20 text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 lg:px-10">
            <div>
              <div className="mb-6 inline-flex rounded-xl bg-white/10 p-4 text-teal-300">
                <Globe2 size={32} />
              </div>
              <p className="text-xs font-extrabold tracking-widest text-teal-300">
                {t('languages.eyebrow')}
              </p>
              <h2 className="mt-5 text-4xl font-black md:text-5xl">
                {t('languages.title')}
              </h2>
              <p className="mt-6 max-w-lg leading-8 text-slate-300">
                {t('languages.description')}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="font-bold">{t('languages.choose')}</span>
                <Globe2 className="text-teal-300" />
              </div>

              {languageOptions.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`mt-4 flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                    currentLanguage === lang.code
                      ? 'border-teal-400 bg-teal-400/10'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="font-semibold">{lang.native}</span>
                  {currentLanguage === lang.code && (
                    <CheckCircle2 className="text-teal-300" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="bg-[#F8FAFC] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-xs font-extrabold tracking-widest text-teal-700">
              {t('resources.eyebrow')}
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#102B46] md:text-5xl">
              {t('resources.title')}
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-500">
              {t('resources.description')}
            </p>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resourceCards.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <item.icon size={28} className="text-teal-700" />
                  <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-500">{item.description}</p>
                  <button onClick={() => goTo('help')} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
                    {t('resources.learn')} <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI assistant */}
        <section id="assistant" className="bg-white px-6 py-20">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-teal-800 to-[#102B46] p-9 text-white md:flex-row md:p-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold tracking-wider">
                <MessageCircle size={15} /> {t('assistant.eyebrow')}
              </div>
              <h2 className="max-w-xl text-3xl font-black md:text-4xl">
                {t('assistant.title')}
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-slate-200">
                {t('assistant.description')}
              </p>
            </div>
            <button
              onClick={() => alert(t('assistant.coming'))}
              className="shrink-0 rounded-xl bg-white px-7 py-4 font-extrabold text-[#102B46] hover:bg-teal-100"
            >
              {t('assistant.button')} <ArrowRight className="ml-2 inline" size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B1C2D] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck size={30} className="text-teal-400" />
              <span className="text-xl font-extrabold">{t('brand')}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              {t('footer.description')}
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm font-semibold text-slate-300">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => goTo(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} {t('brand')}. {t('footer.copyright')}
        </div>
      </footer>
    </div>
  )
}

export default App
