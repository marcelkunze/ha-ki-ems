# KI-EMS Energiemanagement (Home Assistant Custom Integration)

Lokales, herstellerunabhängiges **KI-gestütztes Energiemanagement-Framework** für Home Assistant mit integriertem Multi-Objective MPC (`HiGHS LP`), adaptiver PV- und KI-Lastprognose, Wärmepumpen-Thermikmodell (1R1C + COP) sowie § 14a EnWG-Unterstützung — **100 % lokal ohne Cloud und ohne Pyscript**.

## Funktionen

- **Live-Energiefluss & Zähler-Deduplizierung:** Echtzeit-Bilanz für PV, Batteriespeicher, Hauslast, Wärmepumpen, Wallbox und Stromnetz inkl. Kirchhoff-Deduplizierung vorgelagerter Smart Meter.
- **Gekoppelter Elektro-Thermischer Multi-Objective MPC (`scipy` HiGHS LP):** Optimiert simultan Speicher, Wallbox und Wärmepumpen (1R1C-Gebäudemassenpuffer inkl. interner & solarer Wärmelasten) nach Strompreis (Nordpool/EPEX), Netzzustand, CO₂-Intensität und **§ 14a EnWG 4,2-kW-Limit**.
- **Adaptive PV- & KI-Lastprognose:** 21-Tage Direkt-/Diffusstrahlungs-Regression + Open-Meteo GTI sowie NumPy-MLP (30d Kontext) vs. Saisonale Baseline (56d) direkt auf dem lokalen Home Assistant Recorder.
- **Eigenes Seitenleisten-Panel (`/ems`):** Wird automatisch registriert (kein YAML erforderlich).
- **Sicherer Start (`Dry-Run`):** `switch.ems_dry_run` ist standardmäßig **aktiv** und `switch.ems_auto_control` **aus**, sodass alle erzeugten Kommandos vor einer Live-Freigabe geprüft werden können.

## Installation über HACS

1. In Home Assistant **HACS → Menü (⋮ oben rechts) → Benutzerdefinierte Repositories** öffnen.
2. URL `https://github.com/marcelkunze/ha-ki-ems` mit Kategorie **Integration** hinzufügen.
3. **KI-EMS Energiemanagement** herunterladen und Home Assistant **neu starten**.
4. Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen → KI-EMS Energiemanagement** einrichten.
5. In der Seitenleiste erscheint automatisch **⚡ EMS** (`/ems`). Die Geräte-Topologie kann anschließend jederzeit in `/config/ki_ems_config.yaml` angepasst werden (bleibt bei HACS-Updates erhalten).
