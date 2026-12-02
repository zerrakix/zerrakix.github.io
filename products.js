const ZERRAKIX_PRODUCTS = [
  {
    id: "gate",
    name: "ZERRAKIX Gate",
    version: "v1.0.0",
    featured: true,
    status: {
      de: "Verfügbar",
      en: "Available"
    },
    tagline: {
      de: "Enterprise Host & Network Firewall Engine",
      en: "Enterprise Host & Network Firewall Engine"
    },
    shortDescription: {
      de: "Eigenständige Enterprise-Firewall für PCs, Laptops und Server mit Stateful Inspection, DDoS-Schutz, Web-Dashboard und Auto-Updater.",
      en: "Standalone enterprise firewall for PCs, laptops, and servers featuring stateful inspection, DDoS protection, web dashboard, and auto-updater."
    },
    fullDescription: {
      de: "ZERRAKIX Gate schützt Windows- und Linux-Systeme direkt auf Paket-Ebene. Die Engine überwacht ein- und ausgehende Verbindungen in Echtzeit, erkennt Port-Scans sowie Flood-Angriffe automatisch und öffnet beim Start direkt ein lokales Control-Center im Browser.",
      en: "ZERRAKIX Gate protects Windows and Linux systems directly at the packet level. The engine monitors inbound and outbound connections in real time, automatically mitigates port scans and flood attacks, and launches a local browser control center on startup."
    },
    features: {
      de: [
        "Zero-Install Single-Binary: Läuft ohne zusätzliche Treiber oder Abhängigkeiten",
        "Funktioniert auf allen Windows- & Linux-PCs, Laptops und Servern (x64 & ARM64)",
        "Integriertes Web-Dashboard (DE/EN) öffnet sich automatisch beim Start",
        "App-Awareness: Erkennt und filtert gezielt einzelne Anwendungen",
        "Stateful Packet Inspection & automatischer IP-Auto-Ban bei Angriffen",
        "Integrierter Auto-Updater über GitHub Releases"
      ],
      en: [
        "Zero-Install Single-Binary: Runs without extra drivers or dependencies",
        "Supports all Windows & Linux PCs, laptops, and servers (x64 & ARM64)",
        "Built-in Web Dashboard (DE/EN) opens automatically on startup",
        "App-Awareness: Detects and filters specific applications",
        "Stateful Packet Inspection & automated IP auto-ban on attacks",
        "Built-in Auto-Updater via GitHub Releases"
      ]
    },
    guide: {
      de: [
        "1. Lade die passende Datei für dein Betriebssystem (Windows .exe oder Linux Binary) herunter.",
        "2. Unter Linux: Mache die Datei einmalig mit 'chmod +x zerrakix-gate-linux-x64' ausführbar.",
        "3. Starte das Programm mit Administrator- bzw. Root-Rechten ('sudo ./zerrakix-gate-linux-x64' oder Rechtsklick -> Als Administrator ausführen).",
        "4. Das ZERRAKIX Gate Control Center öffnet sich automatisch in deinem Browser."
      ],
      en: [
        "1. Download the binary for your operating system (Windows .exe or Linux binary).",
        "2. On Linux: Make the binary executable once using 'chmod +x zerrakix-gate-linux-x64'.",
        "3. Run the program with Administrator or root privileges ('sudo ./zerrakix-gate-linux-x64' or Run as Administrator).",
        "4. The ZERRAKIX Gate Control Center will automatically open in your browser."
      ]
    },
    downloads: {
      windows: "https://github.com/zerrakix/gate/releases/latest/download/zerrakix-gate-windows-x64.exe",
      linux: "https://github.com/zerrakix/gate/releases/latest/download/zerrakix-gate-linux-x64",
      linuxArm64: "https://github.com/zerrakix/gate/releases/latest/download/zerrakix-gate-linux-arm64"
    }
  }
];
