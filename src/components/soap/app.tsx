import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useSoapStore, type SoapView } from "@/lib/soap/store";
import { AddOilDialog, Library, OilDialog } from "./library";
import { Bench } from "./bench";
import { Results } from "./results";
import { Saved } from "./saved";
import { Button } from "./parts";

const VIEWS: { id: SoapView; label: string }[] = [
  { id: "bench", label: "Formula" },
  { id: "oils", label: "Oils" },
  { id: "saved", label: "Saved" },
];

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function App() {
  const view = useSoapStore((state) => state.view);
  const setView = useSoapStore((state) => state.setView);
  const notice = useSoapStore((state) => state.notice);
  const setNotice = useSoapStore((state) => state.setNotice);
  const installOpen = useSoapStore((state) => state.installOpen);
  const setInstallOpen = useSoapStore((state) => state.setInstallOpen);
  const [installEvent, setInstallEvent] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    void useSoapStore.persist.rehydrate();
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setInstalled(standalone);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPrompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2">
        Skip to formula
      </a>
      <header className="topbar no-print">
        <div className="page flex items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-accent font-display text-lg text-accent-fg" aria-hidden="true">
              S
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl leading-none font-medium">Soap</p>
              <p className="mt-1 truncate text-sm text-muted">Soap, weighed true</p>
            </div>
          </div>
          <Button type="button" onClick={() => setInstallOpen(true)}>
            {installed ? "On this phone" : "Install"}
          </Button>
        </div>
        <nav className="page flex gap-2 pb-3" aria-label="Sections">
          {VIEWS.map((item) => {
            const selected = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`press min-h-11 rounded-sm px-3 font-medium ${selected ? "bg-accent text-accent-fg" : "text-ink"}`}
                aria-current={selected ? "page" : undefined}
                onClick={() => setView(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main id="main" className="page dock-pad py-4">
        {notice ? (
          <p className="mb-4 flex items-center justify-between gap-3 rounded-md bg-accent-soft px-3 py-3 text-sm">
            <span>{notice}</span>
            <button type="button" className="min-h-11 px-2 font-medium" onClick={() => setNotice(null)}>
              Dismiss
            </button>
          </p>
        ) : null}
        {view === "bench" ? (
          <div className="workspace">
            <Bench />
            <div className="results-col">
              <Results />
            </div>
          </div>
        ) : null}
        {view === "oils" ? <Library /> : null}
        {view === "saved" ? <Saved /> : null}
      </main>

      {view === "bench" ? (
        <div className="lye-dock no-print">
          <Results dock />
        </div>
      ) : null}

      <OilDialog />
      <AddOilDialog />
      <InstallDialog
        open={installOpen}
        installed={installed}
        canPrompt={Boolean(installEvent)}
        onClose={() => setInstallOpen(false)}
        onInstall={async () => {
          if (!installEvent) return;
          await installEvent.prompt();
          setInstallEvent(null);
          setInstallOpen(false);
        }}
      />
    </div>
  );
}

function InstallDialog({
  open,
  installed,
  canPrompt,
  onClose,
  onInstall,
}: {
  open: boolean;
  installed: boolean;
  canPrompt: boolean;
  onClose: () => void;
  onInstall: () => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay" />
        <Dialog.Content className="sheet">
          <div className="mb-3 flex items-start justify-between gap-3">
            <Dialog.Title className="font-display text-2xl font-medium">Install on your Pixel</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-sm" aria-label="Close">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="grid gap-3 text-base">
            {installed ? (
              <span>Soap is already open as an installed app on this phone. Recipes saved here stay with it.</span>
            ) : (
              <span>
                Soap installs from Chrome like a home-screen app. It is not a Play Store download. On a Pixel Fold,
                the cover screen keeps lye and water pinned while you scroll, and the inner screen puts the formula and
                the lye numbers side by side.
              </span>
            )}
          </Dialog.Description>
          {!installed ? (
            <ol className="mt-4 grid list-decimal gap-2 pl-5">
              <li>Open Soap in Chrome on the phone.</li>
              <li>Tap the three-dot menu.</li>
              <li>Tap Install app, or Add to Home screen.</li>
              <li>Confirm. It then opens full screen from your app list.</li>
            </ol>
          ) : null}
          <p className="mt-4 text-sm text-muted">
            Recipes are stored on the device, in the browser you saved them in. If you install after saving inside
            another window and the list looks empty, open the recipe there and use Copy.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {canPrompt ? (
              <Button type="button" tone="primary" onClick={onInstall}>
                Install Soap
              </Button>
            ) : null}
            <Button type="button" onClick={onClose}>
              Close
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
