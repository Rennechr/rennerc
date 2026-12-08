import type { Service } from "../types";

export const services: readonly Service[] = [
  {
    id: "software",
    icon: "code",
    title: "Software & Digitalisierung",
    summary: "Ich entwickle individuelle Anwendungen, verknüpfe bestehende Systeme und digitalisiere manuelle Abläufe. So lassen sich Daten im Betrieb einfacher erfassen und nutzen.",
    skills: ["Full-Stack-Entwicklung", "Frontend & Backend", "Python", "TypeScript", "JavaScript", "C", "C++", "C#", "HTML & CSS", "REST-Schnittstellen", "Cloud-Anwendungen & AWS", "Industrial IoT", "Digitale Zwillinge & Asset Administration Shell", "Automatisierte Softwaretests", "Technische Berechnungssoftware", "Systemintegration"],
  },
  {
    id: "maschinenbau",
    icon: "box",
    title: "Maschinenbau & Konstruktion",
    summary: "Von der ersten Skizze bis zum getesteten Prototyp entwickle ich Bauteile, Vorrichtungen und Sondermaschinen. Bestehende Maschinen und Fertigungsprozesse optimiere ich gezielt.",
    skills: ["Mechanische Konstruktion", "3D-CAD", "Autodesk Fusion", "SolidWorks", "Creo", "Prototypenentwicklung", "Additive Fertigung & 3D-Druck", "Sondermaschinenbau", "Vorrichtungsbau", "Technische Berechnungen", "Pneumatik & Vakuumtechnik", "Komponentenauslegung", "Versuchsplanung & Auswertung", "Maschinen- & Prozessoptimierung", "CAD/CAM & CNC"],
  },
  {
    id: "automatisierung",
    icon: "robot",
    title: "Automatisierung & Robotik",
    summary: "Ich bringe Steuerung, Sensorik und Mechanik in einen gemeinsamen Ablauf. Dazu gehören SPS-Programmierung, robotergestützte Handhabung, Inbetriebnahme und Fehlersuche.",
    skills: ["SPS-Programmierung", "Siemens TIA Portal & S7-1500", "Beckhoff TwinCAT & EtherCAT", "Industrielle Kommunikation & Netzwerke", "Sensoren, Lichtschranken & Aktoren", "Universal Robots & URScript", "Roboterbasierte Fertigung", "Automatisierte Handhabung", "Prozesszeitanalyse", "Inbetriebnahme & Fehlersuche"],
  },
  {
    id: "bildverarbeitung",
    icon: "scan",
    title: "Industrielle Bildverarbeitung",
    summary: "Ich integriere Kameras in Maschinen, stimme die Aufnahme auf den Prozess ab und binde Bilddaten an die Steuerung an. So können Maschinen auf optische Merkmale reagieren.",
    skills: ["Industrielle Kamerasysteme", "Basler & Pylon SDK", "NVIDIA Jetson", "Linux & Edge Computing", "GigE Vision", "Industrielle Hochgeschwindigkeitsnetzwerke", "Mehrkameraintegration", "Kameratriggerung", "Steuerungsanbindung", "Latenz-, Datenraten- & Performanceanalyse"],
  },
  {
    id: "ki",
    icon: "chip",
    title: "KI & Prozessoptimierung",
    summary: "Ich untersuche, bei welchen wiederkehrenden Aufgaben sich KI und Automatisierung im Alltag lohnen. Geeignete Abläufe erprobe ich und prüfe sie anhand konkreter Aufgaben.",
    skills: ["KI-gestützte Softwareentwicklung", "Industrielles KI-Engineering", "Evaluation von KI-Agenten für SPS", "Aufgabenautomatisierung", "Individuelle KI-Workflows", "Analyse von Automatisierungspotenzialen", "Integration digitaler Werkzeuge", "Technologieevaluation"],
  },
  {
    id: "web",
    icon: "web",
    title: "Webentwicklung & IT",
    summary: "Ich entwickle individuelle Unternehmenswebsites und Webanwendungen und betreue sie im laufenden Betrieb. Auf Wunsch übernehme ich Hosting, Domainverwaltung und Wartung.",
    skills: ["Unternehmenswebsites", "Responsive Webentwicklung", "Webanwendungen", "Domainverwaltung", "Hosting", "Wartung & Weiterentwicklung", "Technische Betreuung"],
  },
];
