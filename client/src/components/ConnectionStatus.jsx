import { useEffect, useState } from "react";
import { CheckCircle2, Circle, LoaderCircle } from "lucide-react";
import { checkBackend, checkDatabase } from "../api";
import { getPortalContent } from "../portalContent";
import { useTranslation } from "react-i18next";

function StatusIndicator({ label, status }) {
  const Icon = status === "checking" ? LoaderCircle : status === "online" ? CheckCircle2 : Circle;

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
      <Icon
        size={13}
        className={
          status === "checking"
            ? "animate-spin text-slate-400"
            : status === "online"
              ? "text-emerald-600"
              : "text-slate-400"
        }
      />
      {label}: {status === "checking" ? "checking" : status === "online" ? "connected" : "unavailable"}
    </span>
  );
}

export default function ConnectionStatus() {
  const { i18n } = useTranslation();
  const [backend, setBackend] = useState("checking");
  const [database, setDatabase] = useState("checking");
  const labels = getPortalContent(i18n.resolvedLanguage || "en").labels;

  useEffect(() => {
    let active = true;

    checkBackend()
      .then(() => { if (active) setBackend("online"); })
      .catch(() => { if (active) setBackend("offline"); });

    checkDatabase()
      .then(() => { if (active) setDatabase("online"); })
      .catch(() => { if (active) setDatabase("offline"); });

    return () => { active = false; };
  }, []);

  return (
    <div
      role="status"
      aria-label={`${labels.apiService} ${labels[backend]}; ${labels.databaseService} ${labels[database]}`}
      className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2"
    >
      <StatusIndicator label={labels.apiService} status={backend} />
      <span className="h-3 border-l border-slate-200" aria-hidden="true" />
      <StatusIndicator label={labels.databaseService} status={database} />
    </div>
  );
}
