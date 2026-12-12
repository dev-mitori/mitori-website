// German. Typed against the English source: a missing or extra key fails the build.
// Words and rules from the app repository's docs/translating.md: du, BJJ terms stay English.
import type { ReactNode } from "react";
import type { Prices } from "@/lib/offer";
import type { Dictionary } from "./en";
import { B, Code } from "./markup";

export const de: Dictionary = {
  meta: {
    home: {
      title: "Mitori: werte deine aufgenommenen Grappling-Matches aus",
      description:
        "Mitori ist eine Desktop-App für Jiu-Jitsu- und Grappling-Athleten: Markiere, was in deinen aufgenommenen Matches passiert ist, sieh, was bei dir funktioniert, und führe eine kurze Liste deiner Baustellen. Deine Videos bleiben auf deinem Computer.",
      ogTitle: "Mitori: werte deine aufgenommenen Matches aus",
      ogDescription:
        "Markiere, was passiert ist, sieh, was funktioniert, und führe eine kurze Liste deiner Baustellen. Eine Desktop-App für Grappler. Deine Videos bleiben auf deinem Computer.",
    },
    thanks: {
      title: "Danke, dass du Mitori gekauft hast",
      description: "So aktivierst du deinen Mitori-Lizenzschlüssel.",
      ogTitle: "Danke, dass du Mitori gekauft hast",
      ogDescription: "So aktivierst du deinen Mitori-Lizenzschlüssel.",
    },
  },
  language: {
    switchLabel: "Sprache",
    hint: "Mitori gibt es auch auf Deutsch.",
    hintAction: "Auf Deutsch lesen",
    dismiss: "Schließen",
  },
  theme: {
    toLight: "Zum hellen Design wechseln",
    toDark: "Zum dunklen Design wechseln",
    light: "Helles Design",
    dark: "Dunkles Design",
  },
  nav: { how: "So funktioniert's", demo: "Ausprobieren", pricing: "Preis", faq: "FAQ", download: "Download" },
  buy: (price: string) => `Für ${price} kaufen`,
  hero: {
    founderBadge: (founder: string, limit: number) => `✦ Gründerpreis ${founder} für die ersten ${limit} Käufer`,
    title: "Werte deine aufgenommenen Matches aus.",
    lead: "Mitori ist eine Desktop-App für Jiu-Jitsu- und Grappling-Athleten. Markiere, was passiert ist, sieh, was bei dir funktioniert, und führe eine kurze Liste deiner Baustellen.",
    leadStrong: "Deine Videos bleiben auf deinem Computer.",
    trial: "7 Tage kostenlos testen",
    smallFounder: (p: Prices, limit: number) =>
      `Windows sowie macOS- und Linux-Vorschauen, sobald verfügbar. ${p.founder} für die ersten ${limit} Käufer, danach ${p.licence}. 30 Tage Geld-zurück.`,
    small: (p: Prices) => `Windows sowie macOS- und Linux-Vorschauen, sobald verfügbar. Einmalig ${p.licence}. 30 Tage Geld-zurück.`,
  },
  problem: {
    eyebrow: "Das Problem",
    title: "Du filmst deine Matches. Und dann?",
    lines: [
      { head: "Die Aufnahmen stapeln sich auf dem Handy.", body: "Jedes Turnier und jedes Open Mat, abgelegt zwischen Urlaubsfotos, selten ein zweites Mal angesehen." },
      { head: "Vom Anschauen bleibt nichts hängen.", body: "Dir fällt etwas auf, du nickst, und eine Woche später ist es weg." },
      { head: "Du weißt nicht, was funktioniert.", body: "Welche Techniken sitzen bei dir wirklich? Was passiert dir immer wieder? Aus dem Gedächtnis kann das niemand sagen." },
    ],
  },
  how: {
    eyebrow: "So funktioniert's",
    title: "In drei Schritten vom Video zum Plan.",
    steps: {
      import: {
        title: "Zieh deine Videos hinein",
        body: "Aufnahmen vom Handy oder von der Kamera, so wie sie sind. Mitori macht sie bildgenau durchsuchbar und teilt eine lange Aufnahme in ihre Matches auf.",
      },
      annotate: {
        title: "Annotiere ein Match",
        body: "Bild für Bild, eine Taste pro Ereignis: Positionen, Versuche und die Reaktionen des Gegners, Wertungen und Erkenntnisse über deine eigene Leistung.",
      },
      review: {
        title: "Sieh, was funktioniert und woran du arbeiten solltest",
        body: "Analysen und deine Baustellen. Jede Zahl spielt die Momente dahinter ab, du musst also nie blind einem Prozentwert vertrauen.",
      },
    },
  },
  tryIt: { eyebrow: "Ausprobieren", title: "Klick dich durch die echte App." },
  demo: {
    screens: {
      library: { tab: "Bibliothek", alt: "Mitoris Bibliothek: eine Liste von Matches mit Datum, Gegner, Turnier und Matchergebnis" },
      editor: { tab: "Match-Editor", alt: "Mitoris Match-Editor: das Video, ein Punktestand und eine Zeitleiste mit Positionen, Versuchen, Wertungen und Erkenntnissen" },
      analytics: { tab: "Analysen", alt: "Mitoris Analyse-Übersicht: Siegquote, Bilanz nach Siegart, Punkte und Matches pro Monat" },
      workOn: { tab: "Baustellen", alt: "Mitoris Baustellen: Themen zum Beheben und zum Ausbauen" },
    },
    tabsLabel: "Ansichten",
    frameTitle: "Mitori, in deinem Browser",
    windowTitle: "Demo-Bibliothek",
    starting: "Mitori startet…",
    start: "▶ Jetzt live im Browser ausprobieren",
    notices: {
      import: "Eigene Videos importierst du in der Desktop-App. Probier es mit deinen Aufnahmen in der kostenlosen 7-tägigen Testphase.",
      buy: "Das ist die Demo in deinem Browser. Kaufen kannst du hier auf der Seite.",
      relink: "In der Desktop-App bleiben deine Videos auf deinem Computer. In der Demo gibt es nichts neu zu verknüpfen.",
      folder: "In der Desktop-App ist deine Bibliothek ein Ordner auf deinem Computer. Die Demo behält sie in diesem Tab, bis du neu lädst.",
      licence: "Lizenzschlüssel gibst du in der Desktop-App ein.",
    },
    buy: "Mitori kaufen",
    trial: "Kostenlose Testphase herunterladen",
    dismiss: "Schließen",
    live: "Das ist die echte App mit einer ausgedachten Bibliothek. Spul durch, füge Versuche hinzu, öffne die Analysen: Deine Änderungen bleiben, bis du neu lädst. Nichts wird irgendwohin gesendet.",
    idle: "Die echte App mit einer ausgedachten Bibliothek. Am Computer kannst du sie direkt hier öffnen, ohne Download.",
  },
  credit: {
    before: "Match-Video:",
    by: "von Josh's Active Adventures, unter",
    after: "zugeschnitten, skaliert und ohne Ton neu kodiert. Die Annotationen sind echt; die anderen Matches und alle Namen sind ausgedacht.",
  },
  features: {
    eyebrow: "Für Grappling gemacht",
    title: "Spricht Jiu-Jitsu, nicht irgendein Video.",
    items: [
      { head: "Positionen und Techniken, sofort nutzbar", body: "Ein mitgelieferter Baum von Positionen aus deiner Sicht und eine Liste von Techniken. Benenne um, füge hinzu oder lösche, was du willst." },
      { head: "Versuche und Reaktionen", body: "Wer was wann versucht hat und wie es ausging: gescheitert, erreicht oder führte zum nächsten Versuch." },
      { head: "Wertungen mit vorgeschlagenen Punkten", body: "Punkte, Vorteile und Strafen nach deinem Regelwerk, mit Live-Punktestand. Halte fest, was verdient war und was gegeben wurde." },
      { head: "Erkenntnisse, sortiert nach Themen", body: "Fehler, Chancen und was du gut gemacht hast, gesammelt in wiederkehrenden Themen, die zu deinen Baustellen werden." },
      { head: "Gegner und Gürtel im Verlauf", body: "Deine Bilanz gegen jeden Gegner, im Training wie im Wettkampf, mit seinem Gürtel zur Zeit jedes Matches." },
      { head: "Sparring und Wettkampf", body: "Teil eine lange Open-Mat-Aufnahme in Matches auf; gib Wettkampf-Matches ihr Turnier und ihr Matchergebnis." },
    ],
  },
  pricing: {
    eyebrow: "Preis",
    title: "Einmal zahlen. Für immer behalten.",
    product: "Mitori-Lizenz",
    once: (taxNote: string) => `einmalig, ${taxNote}`,
    taxNote: { EUR: "inkl. MwSt.", USD: "zzgl. Sales Tax, wo sie anfällt" },
    founder: (p: Prices, limit: number) => `Gründerpreis für die ersten ${limit} Käufer, danach ${p.licence}`,
    points: [
      "Alle Funktionen, keine Stufen",
      "12 Monate Updates, auch große",
      "3 Aktivierungen für Windows, macOS und Linux zusammen",
      "7 Tage Testphase pro Betriebssysteminstallation",
      "30 Tage Geld-zurück, ohne Fragen",
      "Deine Version behältst du für immer",
    ],
    renewal: (p: Prices) =>
      `Nach 12 Monaten nutzt du einfach weiter, was du hast. Eine Verlängerung um 12 weitere Monate Updates ist freiwillig und kostet ${p.renewal} (${p.founderRenewal} für Gründer), egal wie lange du wartest.`,
    tryFirst: "Erst kostenlos testen",
    interestTitle: "Auch interessiert?",
    interestLead: "Wir überlegen, was wir als Nächstes bauen. Kreuz an, was du nutzen würdest, und hinterlass eine E-Mail, wenn du hören willst, wann es so weit ist.",
  },
  interest: {
    options: {
      interest_coach_review: "Ein Schwarzgurt bespricht eins meiner Matches in Mitori",
      interest_annotation_pack: "Annotierte Matches auf Top-Niveau für eine Guard",
      interest_coach_licence: "Ich bin Trainer und will die Matches meiner Schüler auswerten",
      interest_mac: "Sag mir Bescheid, wenn die Mac-Vorschau verifiziert ist",
    },
    call: "Ich bin offen für ein 20-minütiges Gespräch darüber, wie ich meine Matches auswerte",
    email: "E-Mail",
    placeholder: "du@beispiel.de",
    placeholderOptional: "du@beispiel.de (optional)",
    send: "Senden",
    thanks: "Danke, das hilft uns bei der Entscheidung, was als Nächstes kommt.",
    blocked: (email: ReactNode) => (
      <>Dein Browser hat das blockiert, bevor es bei uns ankam (oft ein Werbeblocker). Schreib uns bitte stattdessen an {email}.</>
    ),
  },
  privacy: {
    eyebrow: "Datenschutz",
    title: "Deine Aufnahmen bleiben deine.",
    points: [
      { head: "Nur lokal", body: "Deine Videos verlassen nie deinen Computer. Nichts wird hochgeladen." },
      { head: "Kein Konto", body: "Keine Registrierung, um die App zu nutzen. Ein Lizenzschlüssel ist alles, was sie braucht." },
      { head: "Deine Bibliothek ist ein Ordner, der dir gehört", body: "Matches, Notizen und Videos bleiben lesbar, mit oder ohne Lizenz. Deine Daten sind nie gesperrt." },
    ],
  },
  download: {
    eyebrow: "Download",
    title: "Teste Mitori 7 Tage kostenlos.",
    platformLabel: "Betriebssystem",
    platforms: { windows: "Windows", macos: "macOS · Apple Silicon", linux: "Linux · x86_64" },
    button: (platform: string) => `Für ${platform} herunterladen`,
    buttonVersion: (version: string, platform: string) => `Mitori ${version} für ${platform} herunterladen`,
    unavailable: "Der Download für dieses Betriebssystem ist gerade nicht verfügbar. Versuch es später erneut.",
    released: (version: string, date: string) => `Version ${version}, erschienen am ${date}.`,
    requirements: {
      windows: "Windows 10 (Version 2004 oder neuer) oder Windows 11.",
      macos: "Macs mit Apple Silicon, vorläufig ab macOS 13.3. Intel-Macs sind nicht enthalten.",
      linux: "x86_64. Erste Zielsysteme: Ubuntu 24.04 und 26.04; andere Distributionen sind noch nicht verifiziert.",
    },
    preview: "Vorschau",
    previewNotes: {
      macos: "Ungeprüfte Vorschau. Wir haben Mitori noch nicht auf einem Mac getestet. Installation, Wiedergabe und Updates können Fehler enthalten.",
      linux: "Installation, Wiedergabe und Updates werden auf den ersten Zielsystemen noch geprüft.",
    },
    dmg: [
      <>Öffne die DMG und zieh Mitori in den Ordner Programme.</>,
      <>Öffne Mitori. Falls macOS es blockiert, lies den Hinweis und erlaube es unter <B>Systemeinstellungen → Datenschutz &amp; Sicherheit → Dennoch öffnen</B>.</>,
      <>Die Vorschau ist ad-hoc signiert, ohne Apple-Notarisierung. Mitori fragt dann, wo deine Bibliothek liegen soll.</>,
    ],
    appimage: [
      <>Speichere die AppImage in einem Ordner mit Schreibzugriff, damit Mitori dort seine Updates installieren kann.</>,
      <>Erlaube in den Dateieigenschaften das Ausführen als Programm und öffne die Datei.</>,
      <>Falls dein System FUSE verlangt, installiere das FUSE-2-Kompatibilitätspaket (<Code>libfuse2t64</Code> unter Ubuntu 24.04). Mitori fragt dann, wo deine Bibliothek liegen soll.</>,
    ],
    libraryTransfer: "Bibliothek umziehen? Beende alle Importe oder brich sie ab, schließe Mitori und kopiere den ganzen Bibliotheksordner. Die App auf dem Zielsystem muss diese Bibliotheksversion verstehen; aktualisiere sie, falls du dazu aufgefordert wirst.",
    installing: "Installation",
    msix: [
      <>Dein Browser lädt <Code>Mitori.appinstaller</Code> herunter. Öffne die Datei.</>,
      <>Windows zeigt Mitoris Herausgeber: Wähle <B>Installieren</B>.</>,
      <>Mitori startet und fragt, wo deine Bibliothek mit Videos liegen soll.</>,
    ],
    exe: [
      <>Dein Browser lädt Mitoris Installer herunter. Öffne ihn.</>,
      <>
        Mitori ist noch nicht signiert, deshalb meldet Windows vielleicht, dass es deinen PC geschützt hat: Wähle{" "}
        <B>Weitere Informationen</B>, dann <B>Trotzdem ausführen</B>.
      </>,
      <>Mitori installiert sich, startet und fragt, wo deine Bibliothek mit Videos liegen soll.</>,
    ],
    updates: "Mitori aktualisiert sich selbst: Wenn eine neue Version bereitsteht, fragt es, bevor es sie installiert.",
    whatsNew: (version: string) => `Neu in ${version}`,
  },
  faq: {
    eyebrow: "FAQ",
    title: "Fragen",
    mac: {
      q: "Läuft Mitori unter macOS und Linux?",
      a: "Vorschauen für Apple-Silicon-Macs und x86_64-Linux stehen unter Downloads, sobald Pakete verfügbar sind. Sie bleiben Vorschauen, bis die Prüfung auf den Zielsystemen abgeschlossen ist.",
      link: "Zu den Downloads",
    },
    phone: {
      q: "Läuft es auf meinem Handy?",
      a: "Nein, Mitori ist eine Desktop-App. Filme wie gewohnt mit dem Handy, kopier die Videos auf deinen PC und zieh sie hinein.",
    },
    annotate: {
      q: "Muss ich alles annotieren?",
      a: "Nein. Markiere so viel oder so wenig, wie du willst. Schon ein paar Erkenntnisse pro Match ergeben deine Baustellen; Positionen und Versuche liefern die Analysen, wenn du sie willst.",
    },
    year: {
      q: "Was passiert nach einem Jahr?",
      a: (p: Prices) =>
        `Mitori läuft weiter, mit allen Updates, die vor dem Ende deiner 12 Monate erschienen sind. Für neuere Versionen verlängerst du für ${p.renewal} (${p.founderRenewal} für Gründer). Der Preis bleibt gleich, egal wie lange du wartest.`,
    },
    trial: {
      q: "Was passiert nach der 7-tägigen Testphase?",
      a: "Deine Bibliothek wird schreibgeschützt: Du kannst jedes Match weiterhin öffnen, ansehen und durchgehen, aber erst wieder hinzufügen oder bearbeiten, wenn du eine Lizenz kaufst.",
    },
    refund: { q: "Bekomme ich mein Geld zurück?", a: "Ja, innerhalb von 30 Tagen nach dem Kauf, ohne Fragen." },
    computers: {
      q: "Wie viele Installationen kann ich aktivieren?",
      a: "Drei Betriebssysteminstallationen insgesamt für Windows, macOS und Linux, für eine Person. Dual Boot braucht zwei Aktivierungen. Deaktiviere eine alte Aktivierung, um ihren Platz freizugeben.",
    },
  },
  footer: {
    ffmpeg: (ffmpeg: ReactNode, licence: ReactNode, notice: ReactNode, folder: ReactNode) => (
      <>
        Mitori enthält {ffmpeg} unter der {licence}. Wo es den vollständigen Quellcode gibt, steht in {notice} und im Ordner {folder}{" "}
        der installierten App.
      </>
    ),
    notice: "diesem Hinweis",
  },
  thanks: {
    title: "Danke, dass du Mitori gekauft hast.",
    lead: "Du bist einer der Ersten. So aktivierst du es.",
    steps: [
      <>Dein Lizenzschlüssel steht in der E-Mail von Polar (schau im Spam nach, falls sie nach ein paar Minuten nicht da ist).</>,
      <>Lade Mitori herunter und installiere es, falls noch nicht geschehen.</>,
      <>
        Öffne in Mitori <B>Einstellungen</B>, dann <B>Lizenz</B>, füge den Schlüssel ein und wähle <B>Aktivieren</B>. Mitori ist
        sofort freigeschaltet.
      </>,
    ],
    help: (email: ReactNode) => (
      <>
        Dein Schlüssel erlaubt drei Aktivierungen für Windows, macOS und Linux zusammen. Jedes installierte Betriebssystem zählt
        einzeln, auch bei Dual Boot. Deaktiviere die alte Aktivierung in den Einstellungen oder im Kundenportal von Polar
        (verlinkt in derselben E-Mail), um einen Platz freizugeben. Stimmt etwas nicht? Schreib an {email}.
      </>
    ),
  },
};
