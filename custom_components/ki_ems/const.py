"""Constants & default control definitions for the KI-EMS HACS Custom Integration."""

from __future__ import annotations

DOMAIN = "ki_ems"
VERSION = "1.3.0"

CONF_SITE_NAME = "site_name"
CONF_CONFIG_PATH = "config_path"
CONF_LATITUDE = "latitude"
CONF_LONGITUDE = "longitude"

DEFAULT_SITE_NAME = "KI-EMS Standort"
DEFAULT_CONFIG_FILENAME = "ki_ems_config.yaml"

PANEL_URL_PATH = "ems"
PANEL_TITLE = "EMS"
PANEL_ICON = "mdi:solar-power-variant"
STATIC_URL_PATH = "/ki_ems_static"

# Default switches (safe defaults: Dry-Run ON, Auto-Control OFF!)
SWITCH_DEFS: dict[str, dict] = {
    "ems_dry_run": {
        "name": "EMS Dry-Run (Sichere Simulation)",
        "icon": "mdi:shield-check",
        "default": True,
    },
    "ems_auto_control": {
        "name": "EMS Automatische Steuerung",
        "icon": "mdi:auto-fix",
        "default": False,
    },
    "ems_grid_charge_enabled": {
        "name": "EMS Netzladung bei Niedrigpreis erlauben",
        "icon": "mdi:transmission-tower-import",
        "default": True,
    },
    "ems_control_power_dock": {
        "name": "EMS Power Dock (Keller) steuern",
        "icon": "mdi:battery-charging-high",
        "default": True,
    },
    "ems_control_marstek": {
        "name": "EMS Marstek Venus E (OG) steuern",
        "icon": "mdi:battery-charging-medium",
        "default": True,
    },
    "ems_control_wallbox": {
        "name": "EMS Wallbox (V1 EV Charger) steuern",
        "icon": "mdi:ev-station",
        "default": True,
    },
    "ems_control_hp_eg": {
        "name": "EMS Klima EG (Wohn-/Schlafzimmer) steuern",
        "icon": "mdi:heat-pump",
        "default": True,
    },
    "ems_control_hp_og": {
        "name": "EMS Klima OG (Atelier/Musik) steuern",
        "icon": "mdi:heat-pump-outline",
        "default": True,
    },
    "ems_para14a_active": {
        "name": "EMS § 14a EnWG Netzdienliche Dimmung aktiv",
        "icon": "mdi:transmission-tower-off",
        "default": False,
    },
    "ems_pv_east_enabled": {
        "name": "EMS PV Ost (30° · SB2/Marstek) aktiv",
        "icon": "mdi:solar-panel",
        "default": True,
    },
    "ems_pv_south_enabled": {
        "name": "EMS PV Süd-Fassade (90° · SB4/Power Dock) aktiv",
        "icon": "mdi:solar-panel-large",
        "default": True,
    },
    "ems_pv_west_enabled": {
        "name": "EMS PV West (30° · im Bau · SB4 #2) aktiv",
        "icon": "mdi:solar-panel",
        "default": False,
    },
}

SELECT_DEFS: dict[str, dict] = {
    "ems_mode": {
        "name": "EMS Betriebsmodus",
        "icon": "mdi:lightning-bolt-circle",
        "options": [
            "Netzdienlich (MPC)",
            "Preisoptimiert",
            "Eigenverbrauch",
            "Spitzenlastkappung",
            "Notstrom-Reserve",
            "Manuell",
        ],
        "default": "Netzdienlich (MPC)",
    },
    "ems_load_forecast_model": {
        "name": "EMS Lastprognose-Modell",
        "icon": "mdi:brain",
        "options": [
            "Auto (Bester Backtest)",
            "KI-Modell (MLP 30d)",
            "Saisonale Baseline (56d)",
            "Statisches Profil",
        ],
        "default": "Auto (Bester Backtest)",
    },
    "ems_pv_forecast_model": {
        "name": "EMS PV-Prognose-Modell",
        "icon": "mdi:weather-sunny",
        "options": [
            "Auto (Adaptiv + GTI)",
            "Adaptives Ertragsmodell (21d)",
            "Physikalisches GTI-Modell",
        ],
        "default": "Auto (Adaptiv + GTI)",
    },
    "ems_hp_season_mode": {
        "name": "EMS Wärmepumpen Saisonmodus",
        "icon": "mdi:sun-snowflake-variant",
        "options": [
            "Heizen (Winter)",
            "Kühlen (Sommer)",
            "Auto (Witterungsgeführt)",
            "Aus",
        ],
        "default": "Heizen (Winter)",
    },
    "ems_hp_forecast_model": {
        "name": "EMS Wärmepumpen KI-Prognosemodell",
        "icon": "mdi:chip",
        "options": [
            "Auto (Bester Backtest)",
            "KI-Modell (LSTM-Attention INT8)",
            "1R1C Zustandsraummodell (Physik)",
        ],
        "default": "Auto (Bester Backtest)",
    },
}

NUMBER_DEFS: dict[str, dict] = {
    "ems_price_threshold": {
        "name": "EMS Netzladepreis-Schwelle",
        "min": 0.05,
        "max": 0.60,
        "step": 0.01,
        "default": 0.22,
        "unit": "€/kWh",
        "icon": "mdi:currency-eur",
    },
    "ems_min_soc": {
        "name": "EMS Mindest-SoC Reserve",
        "min": 5.0,
        "max": 60.0,
        "step": 1.0,
        "default": 15.0,
        "unit": "%",
        "icon": "mdi:battery-low",
    },
    "ems_max_grid_charge_soc": {
        "name": "EMS Ziel-SoC bei Netzladung",
        "min": 30.0,
        "max": 100.0,
        "step": 5.0,
        "default": 85.0,
        "unit": "%",
        "icon": "mdi:battery-charging-80",
    },
    "ems_export_limit_w": {
        "name": "EMS Einspeise-Limit",
        "min": 0.0,
        "max": 10000.0,
        "step": 100.0,
        "default": 0.0,
        "unit": "W",
        "icon": "mdi:transmission-tower-export",
    },
    "ems_feed_in_tariff": {
        "name": "EMS Einspeisevergütung",
        "min": 0.0,
        "max": 0.30,
        "step": 0.005,
        "default": 0.08,
        "unit": "€/kWh",
        "icon": "mdi:cash-plus",
    },
    "ems_pv_east_kwp": {
        "name": "EMS PV Ost (30°) Leistung",
        "min": 0.0,
        "max": 20.0,
        "step": 0.1,
        "default": 1.8,
        "unit": "kWp",
        "icon": "mdi:solar-power",
    },
    "ems_pv_south_kwp": {
        "name": "EMS PV Süd-Fassade (90°) Leistung",
        "min": 0.0,
        "max": 20.0,
        "step": 0.1,
        "default": 2.0,
        "unit": "kWp",
        "icon": "mdi:solar-power",
    },
    "ems_pv_west_kwp": {
        "name": "EMS PV West (30°) Leistung",
        "min": 0.0,
        "max": 20.0,
        "step": 0.1,
        "default": 1.8,
        "unit": "kWp",
        "icon": "mdi:solar-power",
    },
    "ems_daily_load_kwh": {
        "name": "EMS Tagesverbrauch (Fallback)",
        "min": 2.0,
        "max": 60.0,
        "step": 0.5,
        "default": 14.0,
        "unit": "kWh",
        "icon": "mdi:home-lightning-bolt",
    },
    "ems_roundtrip_efficiency": {
        "name": "EMS Speicher-Wirkungsgrad",
        "min": 0.65,
        "max": 0.96,
        "step": 0.01,
        "default": 0.85,
        "unit": "",
        "icon": "mdi:percent-circle",
    },
    "ems_battery_wear_cost": {
        "name": "EMS Batterieverschleiß-Kosten",
        "min": 0.0,
        "max": 0.15,
        "step": 0.005,
        "default": 0.03,
        "unit": "€/kWh",
        "icon": "mdi:battery-heart-variant",
    },
    "ems_power_dock_charge_w": {
        "name": "EMS Power Dock Max. Netzladung",
        "min": 600.0,
        "max": 4800.0,
        "step": 200.0,
        "default": 2400.0,
        "unit": "W",
        "icon": "mdi:flash",
    },
    "ems_marstek_charge_w": {
        "name": "EMS Marstek Max. Netzladung",
        "min": 300.0,
        "max": 2500.0,
        "step": 100.0,
        "default": 1500.0,
        "unit": "W",
        "icon": "mdi:flash-outline",
    },
    "ems_grid_friendly_weight": {
        "name": "EMS Netzdienlichkeits-Gewicht (w_grid)",
        "min": 0.0,
        "max": 1.0,
        "step": 0.05,
        "default": 0.45,
        "unit": "",
        "icon": "mdi:scale-balance",
    },
    "ems_ev_target_kwh": {
        "name": "EMS Wallbox Ladeziel (EV)",
        "min": 0.0,
        "max": 80.0,
        "step": 1.0,
        "default": 0.0,
        "unit": "kWh",
        "icon": "mdi:car-electric",
    },
    "ems_ev_departure_hour": {
        "name": "EMS EV Abfahrtszeit (Uhr)",
        "min": 0.0,
        "max": 23.0,
        "step": 1.0,
        "default": 7.0,
        "unit": "h",
        "icon": "mdi:clock-outline",
    },
    "ems_ev_max_power_w": {
        "name": "EMS Wallbox Max. Ladeleistung",
        "min": 1400.0,
        "max": 11000.0,
        "step": 200.0,
        "default": 7400.0,
        "unit": "W",
        "icon": "mdi:ev-plug-type2",
    },
    "ems_para14a_limit_w": {
        "name": "EMS § 14a EnWG SteuVE-Limit",
        "min": 1500.0,
        "max": 8400.0,
        "step": 100.0,
        "default": 4200.0,
        "unit": "W",
        "icon": "mdi:speedometer-slow",
    },
    "ems_hp_comfort_min_c": {
        "name": "EMS WP Komfort-Minimum",
        "min": 17.0,
        "max": 24.0,
        "step": 0.5,
        "default": 20.5,
        "unit": "°C",
        "icon": "mdi:thermometer-low",
    },
    "ems_hp_comfort_max_c": {
        "name": "EMS WP Komfort-Maximum",
        "min": 19.0,
        "max": 27.0,
        "step": 0.5,
        "default": 23.0,
        "unit": "°C",
        "icon": "mdi:thermometer-high",
    },
    "ems_hp_max_power_w": {
        "name": "EMS WP Max. Gesamtleistung (EG+OG)",
        "min": 800.0,
        "max": 4200.0,
        "step": 100.0,
        "default": 2600.0,
        "unit": "W",
        "icon": "mdi:heat-pump",
    },
}
