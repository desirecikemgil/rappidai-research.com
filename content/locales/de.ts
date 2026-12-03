import { alphaNoteTranslations } from "../sentinel-alpha-note";
import { deSentinelRefresh, deSentinelRelease } from "./de-sentinel-release";
import { deCurrentReviewTranslations } from "./de-current-review";
import { deDocumentationTranslations } from "./de-documentation";
import { deSecurityResearchTranslations } from "./de-security-research";
import { deSentinelTranslations } from "./de-sentinel";
import { dePublicationTranslations } from "./de-publications";
import { deEchelonTranslations } from "./de-echelon";
import { deComparisonTranslations } from "./de-comparisons";
import { deMetadataTranslations } from "./de-metadata";
import { deResourceTranslations } from "./de-resources";
import { deResearchTranslations } from "./de-research";

import { deReadinessTranslations } from "./de-readiness";
import { deRedesignTranslations } from "./de-redesign";
import { deSentinelGardenTranslations } from "./de-sentinel-garden";
import { deSentinelEngineTranslations } from "./de-sentinel-engine";
import { deGardenV3Translations } from "./de-garden-v3";
import { deTrainingDataNoteTranslations } from "./de-training-data-note";

export const deTranslations: Readonly<Record<string, string>> = {
  ...deSentinelEngineTranslations,
  ...deSecurityResearchTranslations,
  ...deComparisonTranslations,
  ...deMetadataTranslations,
  ...deResourceTranslations,
  ...deResearchTranslations,
  ...deReadinessTranslations,
  ...deRedesignTranslations,
  "Independent AI research on compact language models and documented training, evaluation and local-inference workflows.":
    "Unabhängige KI-Forschung zu kompakten Sprachmodellen, mit dokumentierten Abläufen für Training, Evaluation und lokale Inferenz.",
  "Berlin, Germany": "Berlin, Deutschland",
  "Almutstraße 3, 13467 Berlin, Germany":
    "Almutstraße 3, 13467 Berlin, Deutschland",
  Home: "Startseite",
  Models: "Modelle",
  Research: "Forschung",
  Tools: "Werkzeuge",
  Resources: "Ressourcen",
  About: "Über uns",
  Contact: "Kontakt",
  "Explore this page": "Auf dieser Seite",
  Overview: "Überblick",
  "Model releases": "Modellveröffentlichungen",
  "Evidence and findings": "Belege und Befunde",
  "Methods and limits": "Methoden und Grenzen",
  "Open questions": "Offene Fragen",
  "Evidence map": "Belegübersicht",
  "Documentation directory": "Dokumentationsverzeichnis",
  "Research profiles": "Forschungsprofile",
  "Tool overview": "Werkzeugübersicht",
  "Source evidence": "Quellennachweise",
  "What rappidAI is": "Was rappidAI ist",
  "Published work": "Veröffentlichte Arbeiten",
  "Current direction": "Aktuelle Ausrichtung",
  "Contact options": "Kontaktmöglichkeiten",
  "Prepare an email": "E-Mail vorbereiten",
  "System comparison": "Systemvergleich",
  "Current Echelon line": "Aktuelle Echelon-Linie",
  "Reporting channels": "Meldewege",
  "Browse the released pilots and the in-development Echelon pipeline.":
    "Die veröffentlichten Pilotmodelle und die entstehende Echelon-Pipeline im Überblick.",
  "Compare architecture, tokenizer and data evidence on one scale.":
    "Belege zu Architektur, Tokenizer und Daten auf einer gemeinsamen Skala vergleichen.",
  "See what is published, partial or still unavailable.":
    "Was veröffentlicht, teilweise belegt oder noch nicht verfügbar ist.",
  "Separate architecture, tokenizer and pipeline evidence from training.":
    "Belege zu Architektur, Tokenizer und Pipeline, klar getrennt vom Training.",
  "Understand the experiment design, evaluation and known failures.":
    "Versuchsaufbau, Evaluation und bekannte Fehlermuster.",
  "Inspect artifacts, checksums and the remaining publication gaps.":
    "Artefakte, Prüfsummen und die verbleibenden Lücken in der Veröffentlichung.",
  "Continue with the questions that define the next research phase.":
    "Die Fragen, die die nächste Forschungsphase bestimmen.",
  "Read the documentation status of every research area at a glance.":
    "Der Dokumentationsstand aller Forschungsbereiche auf einen Blick.",
  "Open the source repositories and public model releases.":
    "Zu den Quell-Repositories und den veröffentlichten Modellen.",
  "Choose a focused record for methods, licensing, status or reuse.":
    "Die passende Dokumentation zu Methoden, Lizenzen, Status oder Nachnutzung.",
  "Understand the initiative, its structure and its research scope.":
    "Die Initiative, ihr Aufbau und ihr Forschungsgebiet.",
  "Review the public pilot models and their evidence boundaries.":
    "Die öffentlichen Pilotmodelle und die Grenzen des Belegten.",
  "Follow the Echelon architecture, tokenizer and data-pipeline work.":
    "Die Arbeit an Echelon: Architektur, Tokenizer und Datenpipeline.",
  "Choose email, Hugging Face or GitHub for the right context.":
    "E-Mail, Hugging Face oder GitHub, je nach Anliegen.",
  "Create a local email draft without sending data through the website.":
    "Einen E-Mail-Entwurf lokal erstellen, ohne Daten über die Website zu senden.",
  "Route public feedback, security reports and sensitive concerns correctly.":
    "Wohin öffentliches Feedback, Sicherheitsmeldungen und sensible Anliegen gehören.",
  "Understand the different jobs of Ghost and Replay before diving in.":
    "Die unterschiedlichen Aufgaben von Ghost und Replay im Überblick.",
  "Control what an agent may access and detect contact with decoys.":
    "Festlegen, worauf ein Agent zugreifen darf, und Kontakt mit Ködern erkennen.",
  "Record, restore, branch and compare technical execution state.":
    "Technische Ausführungszustände aufzeichnen, wiederherstellen, verzweigen und vergleichen.",
  "Trace implementation claims to reviewed source revisions.":
    "Aussagen zur Implementierung bis zu geprüften Quellrevisionen zurückverfolgen.",
  "Research index": "Forschungsübersicht",
  "Start with the question you want to answer.":
    "Beginnen Sie mit Ihrer Frage.",
  "The site separates model releases, research evidence, agent infrastructure and supporting documentation so each area can be understood on its own.":
    "Die Website trennt Modellveröffentlichungen, Forschungsbelege, Infrastruktur für KI-Agenten und ergänzende Dokumentation. So erschließt sich jeder Bereich für sich.",
  "Evidence, findings, methods and open questions.":
    "Belege, Befunde, Methoden und offene Fragen.",
  "Released pilots and the current Echelon pipeline.":
    "Veröffentlichte Pilotmodelle und die aktuelle Echelon-Pipeline.",
  "Ghost and Replay for controlled agent execution.":
    "Ghost und Replay für die kontrollierte Ausführung von KI-Agenten.",
  "Source-linked records for reproducibility and reuse.":
    "Mit Quellen verlinkte Nachweise zu Reproduzierbarkeit und Nachnutzung.",
  "Explore models": "Modelle ansehen",
  "Founder & Independent AI Research Developer":
    "Gründer & unabhängiger Entwickler in der KI-Forschung",
  "Jonas Désiré Cikemgil is a Berlin-based independent AI developer focused on compact language models, documented training pipelines, agent infrastructure and local inference.":
    "Jonas Désiré Cikemgil ist unabhängiger KI-Entwickler in Berlin. Seine Schwerpunkte sind kompakte Sprachmodelle, dokumentierte Trainingspipelines, Infrastruktur für KI-Agenten und lokale Inferenz.",
  "Compact language models": "Kompakte Sprachmodelle",
  "Documented training pipelines": "Dokumentierte Trainingspipelines",
  "GGUF deployment": "GGUF-Bereitstellung",
  "Agent infrastructure": "Agenten-Infrastruktur",
  "Local inference": "Lokale Inferenz",
  "Hugging Face link pending": "Hugging-Face-Link ausstehend",
  "GitHub link pending": "GitHub-Link ausstehend",
  "Private individual / independent initiative":
    "Privatperson / unabhängige Initiative",
  Explore: "Mehr erfahren",
  Publications: "Publikationen",
  Reproducibility: "Reproduzierbarkeit",
  "Data & training": "Daten & Training",
  "Responsible use": "Verantwortungsvolle Nutzung",
  Licensing: "Lizenzen",
  Status: "Status",
  FAQ: "FAQ",
  Imprint: "Impressum",
  Privacy: "Datenschutz",
  "Independent AI research": "Unabhängige KI-Forschung",
  "Smaller Models.": "Kleinere Modelle.",
  "Focused Intelligence.": "Fokussierte Intelligenz.",
  "rappidAI documents compact German-language model experiments, GGUF releases and local-inference workflows. The two public Quantum pilots are experimental base-completion models; Echelon is the current strategic model line and remains at pipeline and preflight stage.":
    "rappidAI dokumentiert Experimente mit kompakten deutschsprachigen Modellen, GGUF-Veröffentlichungen und Abläufe für lokale Inferenz. Die beiden öffentlichen Quantum-Pilotmodelle sind experimentelle Basismodelle für Textfortsetzung. Echelon ist die aktuelle strategische Modelllinie und befindet sich weiterhin in der Pipeline- und Preflight-Phase.",
  "The work is intended for developers, researchers, students and builders investigating small-model training, documented evaluation and local deployment with limited compute. The current pilots are research artifacts, not chat assistants or production systems.":
    "Die Arbeit richtet sich an Entwickler, Forschende, Studierende und alle, die selbst Systeme bauen und sich mit dem Training kleiner Modelle, dokumentierter Evaluation und lokaler Bereitstellung bei begrenzter Rechenleistung befassen. Die aktuellen Pilotmodelle sind Forschungsartefakte – keine Chat-Assistenten und keine Produktivsysteme.",
  "Explore our models": "Zu unseren Modellen",
  "View on Hugging Face": "Auf Hugging Face ansehen",
  "Current focus: Echelon data-pipeline validation, reproducibility and transparent evidence boundaries.":
    "Aktueller Schwerpunkt: Validierung der Echelon-Datenpipeline, Reproduzierbarkeit und klar ausgewiesene Grenzen des Belegten.",
  "Research thesis": "Forschungsthese",
  "Featured model": "Modell im Fokus",
  "Experimental model. Not production-ready and not intended as a production assistant.":
    "Experimentelles Modell. Nicht produktionsreif und nicht als Assistent für den Produktiveinsatz gedacht.",
  "Model evolution": "Modellentwicklung",
  "From 49.3M pilot releases to the quantum-1-echelon pipeline.":
    "Von den Pilotmodellen mit 49,3 Mio. Parametern zur quantum-1-echelon-Pipeline.",
  "Current research": "Aktuelle Forschung",
  "Focused questions, practical constraints.":
    "Gezielte Fragen, reale Randbedingungen.",
  "Open research": "Offene Forschung",
  "Open publication is part of the research process.":
    "Offene Veröffentlichung gehört zum Forschungsprozess.",
  "Where licensing and safety constraints allow, rappidAI publishes model artifacts, documentation, evaluation notes and implementation details so that work can be inspected and, when all required artifacts are available, reproduced.":
    "Soweit Lizenz- und Sicherheitsvorgaben es zulassen, veröffentlicht rappidAI Modellartefakte, Dokumentation, Evaluationsnotizen und Implementierungsdetails. So lässt sich die Arbeit prüfen und – sobald alle nötigen Artefakte vorliegen – reproduzieren.",
  Founder: "Gründer",
  "Independent research from Berlin": "Unabhängige Forschung aus Berlin",
  "Interested in the research?": "Interesse an der Forschung?",
  "For technical discussions, collaboration enquiries or questions about the models, contact rappidAI directly.":
    "Für fachlichen Austausch, Kooperationsanfragen oder Fragen zu den Modellen erreichen Sie rappidAI direkt.",
  "Contact rappidAI": "Kontakt aufnehmen",
  "The Quantum model family": "Die Quantum-Modellfamilie",
  "Explore two public experimental pilot releases and the source-linked, in-development quantum-1-echelon pipeline.":
    "Zwei öffentliche experimentelle Pilotmodelle und die entstehende quantum-1-echelon-Pipeline, mit Verweisen auf die Quellen.",
  "Filter models": "Modelle filtern",
  "Final parameter size not yet defined":
    "Endgültige Parametergröße noch nicht festgelegt",
  "No public model release exists, so no model license applies.":
    "Da kein Modell veröffentlicht wurde, gilt keine Modelllizenz.",
  "No public model release link is available.":
    "Es gibt keinen Link zu einem veröffentlichten Modell.",
  "Research and published evidence": "Forschung und veröffentlichte Belege",
  "A source-linked evidence ledger for the released Quantum pilots and the current Echelon pipeline, including findings, negative results, reproducibility status and visible publication gaps.":
    "Ein Belegverzeichnis mit Quellenverweisen für die veröffentlichten Quantum-Pilotmodelle und die aktuelle Echelon-Pipeline, mit Befunden, negativen Ergebnissen, dem Stand der Reproduzierbarkeit und offen ausgewiesenen Lücken in der Veröffentlichung.",
  "Resources and documentation": "Ressourcen und Dokumentation",
  "Publications, reproducibility records, data provenance, responsible-use guidance, licensing boundaries and current project status in one evidence-bounded documentation hub.":
    "Publikationen, Nachweise zur Reproduzierbarkeit, Datenherkunft, Hinweise zur verantwortungsvollen Nutzung, Lizenzgrenzen und aktueller Projektstatus, gebündelt an einem Ort und strikt an den Belegen ausgerichtet.",
  "An independent research initiative at an early stage.":
    "Eine unabhängige Forschungsinitiative in einer frühen Phase.",
  "Learning through real model development":
    "Lernen durch echte Modellentwicklung",
  "rappidAI develops compact language-model experiments and investigates training pipelines, evaluation, efficient inference and practical local deployment.":
    "rappidAI führt Experimente mit kompakten Sprachmodellen durch und untersucht Trainingspipelines, Evaluation, effiziente Inferenz und die praktische lokale Bereitstellung.",
  "What rappidAI is not": "Was rappidAI nicht ist",
  "Experimental work is not production capability":
    "Experimentell heißt nicht produktionsreif",
  "rappidAI is not presented as a frontier-scale laboratory. Its pilot models are experimental, unreliable in factual output and not intended as production assistants or for high-stakes decisions.":
    "rappidAI tritt nicht als Forschungslabor im Frontier-Maßstab auf. Die Pilotmodelle sind experimentell, bei Faktenaussagen unzuverlässig und weder als Assistenten für den Produktiveinsatz noch für Entscheidungen mit hoher Tragweite gedacht.",
  "Why compact models": "Warum kompakte Modelle",
  "Capability should be considered alongside resources":
    "Leistungsfähigkeit und Ressourcenbedarf gemeinsam betrachten",
  "Local inference can reduce dependence on external services and may keep prompts on the user’s device. Actual privacy depends on the application, configuration and surrounding infrastructure.":
    "Lokale Inferenz kann die Abhängigkeit von externen Diensten verringern und Eingaben unter Umständen auf dem eigenen Gerät halten. Wie gut die Privatsphäre tatsächlich geschützt ist, hängt von Anwendung, Konfiguration und umgebender Infrastruktur ab.",
  "Project structure": "Projektstruktur",
  "Two public experimental pilots":
    "Zwei öffentliche experimentelle Pilotmodelle",
  "rappidAI currently publishes two experimental German base-completion models: quantum-1-pilot and quantum-1.6-pilot. Both contain 49,295,872 parameters and are available as F16 GGUF files for local experimentation. The accompanying public repository documents the training, evaluation and GGUF-export workflow.":
    "rappidAI veröffentlicht derzeit zwei experimentelle deutsche Basismodelle für Textfortsetzung: quantum-1-pilot und quantum-1.6-pilot. Beide haben 49.295.872 Parameter und stehen als F16-GGUF-Dateien für lokale Experimente bereit. Das zugehörige öffentliche Repository dokumentiert den Ablauf von Training, Evaluation und GGUF-Export.",
  "The public releases and source repository document the artifacts and intended workflow, but final run manifests and complete training logs are not linked. The releases do not demonstrate production readiness, reliable factual answering or competitiveness with larger general-purpose models.":
    "Die veröffentlichten Modelle und das Quell-Repository dokumentieren die Artefakte und den vorgesehenen Ablauf; abschließende Manifeste der Trainingsläufe und vollständige Trainingsprotokolle sind jedoch nicht verlinkt. Die Veröffentlichungen belegen weder Produktionsreife noch zuverlässige Antworten auf Faktenfragen oder Wettbewerbsfähigkeit gegenüber größeren Allzweckmodellen.",
  "View public models": "Veröffentlichte Modelle ansehen",
  "The Echelon model line": "Die Echelon-Modelllinie",
  "Experimental outputs": "Experimentelle Ausgaben",
  "Limitations are communicated directly": "Grenzen benennen wir offen",
  "Research outputs may be limited, repetitive, factually unreliable and inconsistent. They should be inspected as experiments, not treated as production systems.":
    "Die Ausgaben der Forschungsmodelle können begrenzt, repetitiv, faktisch unzuverlässig und inkonsistent sein. Sie sind als Experimente zu prüfen, nicht als Produktivsysteme zu behandeln.",
  "Contact and research profiles": "Kontakt und Forschungsprofile",
  "Email contact is unavailable.": "Kontakt per E-Mail ist nicht verfügbar.",
  "Technical questions": "Technische Fragen",
  "Open-source collaboration": "Open-Source-Zusammenarbeit",
  "Model feedback": "Feedback zu den Modellen",
  "Project enquiries": "Projektanfragen",
  "Send an enquiry": "Anfrage vorbereiten",
  "Complete the fields below to prepare an email in your own email application. Nothing is transmitted or stored by this website.":
    "Füllen Sie die Felder aus, um eine E-Mail in Ihrer eigenen E-Mail-Anwendung vorzubereiten. Die Website selbst überträgt oder speichert nichts.",
  "Direct email contact is unavailable.":
    "Direkter Kontakt per E-Mail ist nicht verfügbar.",
  "No recipient is configured for the email draft. Use the linked research profiles for public project context.":
    "Für den E-Mail-Entwurf ist kein Empfänger hinterlegt. Öffentliche Informationen zum Projekt finden Sie über die verlinkten Forschungsprofile.",
  Name: "Name",
  "Enter your name.": "Bitte geben Sie Ihren Namen ein.",
  Email: "E-Mail",
  "Enter your email address.": "Bitte geben Sie Ihre E-Mail-Adresse ein.",
  "Enter a valid email address.":
    "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
  Subject: "Betreff",
  "Enter a subject.": "Bitte geben Sie einen Betreff ein.",
  Message: "Nachricht",
  "Enter a message.": "Bitte geben Sie eine Nachricht ein.",
  "Continue in email app": "In E-Mail-App fortfahren",
  "Opening your email application. Your message has not been sent yet.":
    "Ihre E-Mail-Anwendung wird geöffnet. Die Nachricht ist noch nicht gesendet.",
  "Message sending is not configured. Your message has not been sent.":
    "Der Nachrichtenversand ist nicht eingerichtet. Ihre Nachricht wurde nicht gesendet.",
  "Provider information": "Angaben zum Anbieter",
  "Provider information for rappidAI research, an independent initiative operated by Jonas Désiré Cikemgil.":
    "Angaben zum Anbieter von rappidAI research, einer unabhängigen Initiative, betrieben von Jonas Désiré Cikemgil.",
  "Project identity": "Projektbezeichnung",
  "General location": "Allgemeiner Standort",
  "Berlin, Germany is a general project location, not a legal service address.":
    "Berlin, Deutschland ist der allgemeine Standort des Projekts, keine ladungsfähige Anschrift.",
  "Privacy information": "Datenschutzhinweise",
  "This page describes how the website handles personal data in its current implementation.":
    "Diese Seite beschreibt, wie die Website in ihrer derzeitigen Umsetzung mit personenbezogenen Daten umgeht.",
  "Controller information": "Verantwortlicher",
  "Jonas Désiré Cikemgil is the controller for this website. The controller address is recorded below.":
    "Verantwortlicher für diese Website ist Jonas Désiré Cikemgil. Die Anschrift des Verantwortlichen ist unten aufgeführt.",
  Hosting: "Hosting",
  "The live website is hosted on Vercel. Processing location, server-log categories, purposes, legal bases and retention periods still require a verified, deployment-specific privacy and legal review.":
    "Die Live-Website wird bei Vercel gehostet. Für Verarbeitungsort, Kategorien der Serverprotokolle, Zwecke, Rechtsgrundlagen und Speicherfristen steht eine verifizierte, auf diese Bereitstellung bezogene Datenschutz- und Rechtsprüfung noch aus.",
  "Contact form": "Kontaktformular",
  "The contact form has no server endpoint. It validates entries locally and opens the visitor’s email application through a mailto link. The website itself does not transmit or store the entered message.":
    "Das Kontaktformular hat keinen Server-Endpunkt. Es prüft die Eingaben lokal und öffnet über einen mailto-Link die E-Mail-Anwendung des Besuchers. Die Website selbst überträgt oder speichert die eingegebene Nachricht nicht.",
  "Analytics and marketing cookies": "Analyse- und Marketing-Cookies",
  "No analytics or marketing cookies are configured in this project.":
    "In diesem Projekt sind keine Analyse- oder Marketing-Cookies konfiguriert.",
  "External links": "Externe Links",
  "The website links to configured research profiles on Hugging Face and GitHub. Their operators are responsible for their own privacy practices when visitors follow those links.":
    "Die Website verlinkt auf die hinterlegten Forschungsprofile bei Hugging Face und GitHub. Folgen Besucher diesen Links, sind die jeweiligen Betreiber für ihre eigenen Datenschutzpraktiken verantwortlich.",
  "Public experimental release": "Experimentell veröffentlicht",
  "Public legacy and base-model experiment for compact German completion research.":
    "Öffentliches historisches Basismodell-Experiment aus der Forschung zu kompakten Modellen für deutsche Textfortsetzung.",
  "49,295,872 parameters": "49.295.872 Parameter",
  "Experimental German completion model":
    "Experimentelles Modell für deutsche Textfortsetzung",
  "Legacy research reference": "Historische Forschungsreferenz",
  "Local completion experiments": "Lokale Experimente zur Textfortsetzung",
  German: "Deutsch",
  "Baseline release in the Quantum series and predecessor to quantum-1.6-pilot. Its public manifest uses the historical model ID quantum-1-base.":
    "Ausgangsversion der Quantum-Reihe und Vorgänger von quantum-1.6-pilot. Das öffentliche Manifest führt das Modell unter der historischen ID quantum-1-base.",
  "Publicly available as an experimental F16 GGUF release on Hugging Face.":
    "Als experimentelle F16-GGUF-Veröffentlichung öffentlich auf Hugging Face verfügbar.",
  "All rights reserved: no public reuse license is granted for the pilot weights, GGUF artifacts or tokenizers. Redistribution, modification and commercial use are not granted; do not describe these artifacts as open weight. Downloadability does not change this boundary.":
    "Alle Rechte vorbehalten: Für die Gewichte der Pilotmodelle, die GGUF-Artefakte und die Tokenizer wird keine öffentliche Lizenz zur Weiterverwendung erteilt. Rechte zur Weiterverbreitung, Veränderung und kommerziellen Nutzung werden nicht eingeräumt; diese Artefakte dürfen nicht als Open Weight bezeichnet werden. Dass sie heruntergeladen werden können, ändert an dieser Grenze nichts.",
  "No model license is currently stated in the public repository. Downloadability does not by itself define reuse rights.":
    "Im öffentlichen Repository ist derzeit keine Modelllizenz angegeben. Dass ein Modell heruntergeladen werden kann, begründet für sich genommen keine Rechte zur Weiterverwendung.",
  "Hugging Face model link pending": "Hugging-Face-Modelllink ausstehend",
  Version: "Version",
  Context: "Kontext",
  "512 tokens": "512 Tokens",
  "Release format": "Veröffentlichungsformat",
  Prompting: "Prompting",
  "Completion mode": "Textfortsetzung",
  "Hugging Face model card": "Model Card auf Hugging Face",
  "llama.cpp compatibility is documented by the public release":
    "Die Veröffentlichung dokumentiert die Kompatibilität mit llama.cpp",
  "This release provides the baseline for the Quantum model series and documents the first public small-scale German base-model experiment.":
    "Diese Veröffentlichung bildet die Ausgangsbasis der Quantum-Modellreihe und dokumentiert das erste öffentliche Experiment mit einem kleinen deutschen Basismodell.",
  "Semantically weak and factually unreliable output":
    "Semantisch schwache und faktisch unzuverlässige Ausgaben",
  "Outputs may be incomplete or incoherent":
    "Ausgaben können unvollständig oder unzusammenhängend sein",
  "Limited to a 512-token context window":
    "Kontextfenster auf 512 Tokens begrenzt",
  "No instruction tuning or chat alignment":
    "Kein Instruction-Tuning und kein Chat-Alignment",
  "No standardized task benchmarks have been published":
    "Keine standardisierten Aufgaben-Benchmarks veröffentlicht",
  "Not suitable for medicine, law, finance, safety or other high-stakes applications":
    "Nicht geeignet für Medizin, Recht, Finanzen, Sicherheit oder andere Anwendungen mit hoher Tragweite",
  "Not intended as a general production assistant":
    "Nicht als allgemeiner Assistent für den Produktiveinsatz gedacht",
  "49.3M parameters": "49,3 Mio. Parameter",
  "German base-completion model": "Deutsches Basismodell für Textfortsetzung",
  "German completion research": "Forschung zur deutschen Textfortsetzung",
  "A 49.3M-parameter experimental German completion model released after a reported continued-pretraining stage.":
    "Ein experimentelles Modell für deutsche Textfortsetzung mit 49,3 Mio. Parametern, veröffentlicht nach einer laut Angaben durchgeführten Phase fortgesetzten Pretrainings.",
  "LlamaForCausalLM-style experimental completion model":
    "Experimentelles Modell für Textfortsetzung im Stil von LlamaForCausalLM",
  "Research into documented continued-pretraining workflows":
    "Forschung zu dokumentierten Abläufen für fortgesetztes Pretraining",
  "Local German-language completion experiments":
    "Lokale Experimente zur deutschen Textfortsetzung",
  "The release card reports continued pretraining from Quantum 1 Base. The public configuration specifies weights-only initialization, a fresh optimizer, scheduler and step counter, and a frozen quantum-1 tokenizer; no final public run manifest verifies every configured detail.":
    "Die Model Card der Veröffentlichung nennt fortgesetztes Pretraining ausgehend von Quantum 1 Base. Die öffentliche Konfiguration legt fest: Initialisierung nur aus den Gewichten, neuer Optimizer, Scheduler und Schrittzähler sowie ein eingefrorener quantum-1-Tokenizer. Ein abschließendes öffentliches Manifest des Trainingslaufs, das jedes konfigurierte Detail bestätigt, gibt es nicht.",
  "Publicly available as an experimental F16 GGUF release; the public artifact is 98,990,560 bytes.":
    "Als experimentelle F16-GGUF-Veröffentlichung öffentlich verfügbar; das öffentliche Artefakt ist 98.990.560 Byte groß.",
  "Model card": "Model Card",
  "Model card link pending": "Link zur Model Card ausstehend",
  "F16 GGUF, 98,990,560 bytes (98.99 MB; 94.40 MiB)":
    "F16-GGUF, 98.990.560 Byte (98,99 MB; 94,40 MiB)",
  "1.6.0, matching the public quantum-1.6-pilot-v1.6.0-f16.gguf filename and release manifest":
    "1.6.0, entsprechend dem öffentlichen Dateinamen quantum-1.6-pilot-v1.6.0-f16.gguf und dem Manifest der Veröffentlichung",
  "LlamaForCausalLM-style; hidden size 512; intermediate size 1,536; 12 layers; 8 attention heads; 8 KV heads; tied embeddings":
    "Im Stil von LlamaForCausalLM; Hidden Size 512; Intermediate Size 1.536; 12 Schichten; 8 Attention-Heads; 8 KV-Heads; gekoppelte Embeddings",
  "16,384 tokens": "16.384 Tokens",
  "F16 GGUF, approximately 99 MB": "F16-GGUF, rund 99 MB",
  Architecture: "Architektur",
  Vocabulary: "Vokabular",
  Tokenizer: "Tokenizer",
  "Training data": "Trainingsdaten",
  "Training configuration": "Trainingskonfiguration",
  Evaluation: "Evaluation",
  Release: "Veröffentlichung",
  Quantization: "Quantisierung",
  Hardware: "Hardware",
  "Custom frozen quantum-1 tokenizer with a 16,384-token vocabulary":
    "Eigener, eingefrorener quantum-1-Tokenizer mit einem Vokabular von 16.384 Tokens",
  "Approximately 100M German base-training tokens plus 500M additional German tokens, as documented in the public model card.":
    "Rund 100 Mio. deutsche Tokens aus dem Basistraining plus 500 Mio. weitere deutsche Tokens, wie in der öffentlichen Model Card dokumentiert.",
  "The public configuration targets approximately 30,518 steps, derived from 500M tokens at an effective 16,384 tokens per step. A final public run log is not linked.":
    "Die öffentliche Konfiguration sieht rund 30.518 Schritte vor, abgeleitet aus 500 Mio. Tokens bei effektiv 16.384 Tokens pro Schritt. Ein abschließendes öffentliches Protokoll des Trainingslaufs ist nicht verlinkt.",
  "The Hugging Face model card reports validation loss 3.348852 and perplexity 28.4700. No versioned evaluation report or standardized downstream-task benchmarks have been published.":
    "Die Model Card auf Hugging Face nennt einen Validierungs-Loss von 3,348852 und eine Perplexität von 28,4700. Es wurden weder ein versionierter Evaluationsbericht noch standardisierte Benchmarks für Downstream-Aufgaben veröffentlicht.",
  "The public release provides an F16 GGUF; no Q8 or Q4 variants are listed":
    "Die Veröffentlichung stellt ein F16-GGUF bereit; Q8- oder Q4-Varianten sind nicht aufgeführt",
  "Minimum RAM requirements have not been formally measured":
    "Der minimale RAM-Bedarf wurde nicht formal gemessen",
  "Training documentation": "Trainingsdokumentation",
  "Generation diagnosis": "Generierungsdiagnose",
  "llama.cpp compatibility is documented. Android comparison tooling exists, but no completed public Android validation report is currently linked.":
    "Die Kompatibilität mit llama.cpp ist dokumentiert. Werkzeuge für Android-Vergleiche gibt es, ein abgeschlossener öffentlicher Validierungsbericht für Android ist derzeit jedoch nicht verlinkt.",
  "This release reports continued pretraining with a fixed architecture and tokenizer. Public configuration and code are available, but a final run manifest and complete training logs are not linked.":
    "Laut dieser Veröffentlichung wurde das Pretraining mit unveränderter Architektur und unverändertem Tokenizer fortgesetzt. Öffentliche Konfiguration und Code liegen vor; ein abschließendes Manifest des Trainingslaufs und vollständige Trainingsprotokolle sind jedoch nicht verlinkt.",
  "Third-party client compatibility has not been established by a published validation report":
    "Die Kompatibilität mit Clients von Drittanbietern ist durch keinen veröffentlichten Validierungsbericht belegt",
  "German completion model": "Deutsches Modell für Textfortsetzung",
  "Pipeline and preflight stage — no trained model":
    "Pipeline- und Preflight-Phase, kein trainiertes Modell",
  "The current strategic Quantum model line. Public evidence covers an architecture preflight, a validated tokenizer and Garden data-pipeline smoke tests; no Echelon model has been trained or released.":
    "Die aktuelle strategische Quantum-Modelllinie. Öffentlich belegt sind ein Architektur-Preflight, ein validierter Tokenizer und Smoke-Tests der Garden-Datenpipeline; ein Echelon-Modell wurde weder trainiert noch veröffentlicht.",
  "In-development German-language model line":
    "Deutschsprachige Modelllinie in Entwicklung",
  "Reproducible German-language base-model research":
    "Reproduzierbare Forschung an deutschsprachigen Basismodellen",
  "A later chat stage within the same Echelon model line":
    "Eine spätere Chat-Phase innerhalb derselben Echelon-Modelllinie",
  "German-language focus; the production corpus is not complete":
    "Schwerpunkt Deutsch; der Produktionskorpus ist nicht vollständig",
  "Public path configuration treats quantum-1-echelon-base and quantum-1-echelon-chat as stages or variants within the same quantum-1-echelon model line and forbids reuse of the pilot models, tokenizers and data.":
    "Die öffentliche Pfadkonfiguration behandelt quantum-1-echelon-base und quantum-1-echelon-chat als Phasen oder Varianten derselben Modelllinie quantum-1-echelon und schließt die Wiederverwendung der Pilotmodelle, Tokenizer und Daten aus.",
  "No trained Echelon weights, checkpoints, GGUF files or Hugging Face model repository are publicly available.":
    "Trainierte Echelon-Gewichte, Checkpoints, GGUF-Dateien oder ein Hugging-Face-Modell-Repository sind nicht öffentlich verfügbar.",
  "No model weights have been released. A license for any future quantum-1-echelon weights has not been documented.":
    "Es wurden keine Modellgewichte veröffentlicht. Eine Lizenz für etwaige künftige quantum-1-echelon-Gewichte ist nicht dokumentiert.",
  "Inspect implementation repository": "Zum Implementierungs-Repository",
  "Implementation repository unavailable":
    "Implementierungs-Repository nicht verfügbar",
  "Architecture status": "Architekturstatus",
  "Architecture configuration": "Architekturkonfiguration",
  "Architecture preflight report": "Architektur-Preflight-Bericht",
  "Tokenizer validation report": "Tokenizer-Validierungsbericht",
  "Model-line path configuration": "Pfadkonfiguration der Modelllinie",
  "Configuration preflight only. The proposed Echelon Base configuration specifies 26 layers, hidden size 1,280, intermediate size 3,584, 20 attention heads and 5 KV heads. The committed preflight computes 506,333,440 trainable parameters; none of this is evidence of trained weights.":
    "Nur Konfigurations-Preflight. Die vorgeschlagene Echelon-Base-Konfiguration sieht 26 Schichten, eine Hidden Size von 1.280, eine Intermediate Size von 3.584, 20 Attention-Heads und 5 KV-Heads vor. Der im Repository hinterlegte Preflight errechnet 506.333.440 trainierbare Parameter; nichts davon belegt trainierte Gewichte.",
  "Configured context": "Konfigurierter Kontext",
  "2,048 tokens in the architecture and Garden pipeline configurations; not validated on a trained Echelon model.":
    "2.048 Tokens laut Architektur- und Garden-Pipeline-Konfiguration; nicht an einem trainierten Echelon-Modell validiert.",
  "SentencePiece BPE with a configured 32,768-token vocabulary. The committed validation report records 23 round-trip cases and 0 failures.":
    "SentencePiece BPE mit einem konfigurierten Vokabular von 32.768 Tokens. Der im Repository hinterlegte Validierungsbericht verzeichnet 23 Round-Trip-Fälle und 0 Fehler.",
  "Garden smoke test": "Garden-Smoke-Test",
  "5,001 documents seen, 1,559 accepted and 1,380,886 tokens produced. These are smoke-test results, not production-dataset totals.":
    "5.001 Dokumente gesichtet, 1.559 akzeptiert und 1.380.886 Tokens erzeugt. Das sind Ergebnisse eines Smoke-Tests, keine Gesamtwerte eines Produktionsdatensatzes.",
  "Production data run": "Produktionsdatenlauf",
  "Not yet available. The committed Phase 3 report states that the full production run had not started.":
    "Noch nicht verfügbar. Laut dem im Repository hinterlegten Bericht zu Phase 3 hatte der vollständige Produktionslauf noch nicht begonnen.",
  "Model training": "Modelltraining",
  "Not yet available. No completed Echelon training is claimed.":
    "Noch nicht verfügbar. Ein abgeschlossenes Echelon-Training wird nicht behauptet.",
  "Not yet available. No Echelon model outputs, loss curves or benchmark results are published.":
    "Noch nicht verfügbar. Es wurden keine Ausgaben eines Echelon-Modells, keine Loss-Kurven und keine Benchmark-Ergebnisse veröffentlicht.",
  "The published work currently establishes pipeline readiness, artifact integrity and configuration boundaries. Echelon Base is the base-training stage; Echelon Chat is a later stage or variant in the same line. Neither is a separate released model family, and neither has public trained weights.":
    "Die veröffentlichte Arbeit belegt derzeit die Einsatzbereitschaft der Pipeline, die Integrität der Artefakte und die Grenzen der Konfiguration. Echelon Base ist die Phase des Basistrainings; Echelon Chat ist eine spätere Phase oder Variante derselben Linie. Keine der beiden ist eine eigenständig veröffentlichte Modellfamilie, und für keine gibt es veröffentlichte trainierte Gewichte.",
  "The proposed architecture has passed a configuration preflight only":
    "Die vorgeschlagene Architektur hat lediglich einen Konfigurations-Preflight durchlaufen",
  "The full Garden production-data run has not been published as completed":
    "Der vollständige Produktionslauf der Garden-Daten wurde nicht als abgeschlossen veröffentlicht",
  "No Echelon model training logs, checkpoints or weights are public":
    "Trainingsprotokolle, Checkpoints oder Gewichte von Echelon sind nicht öffentlich",
  "No Echelon model outputs or benchmark results are available":
    "Ausgaben oder Benchmark-Ergebnisse eines Echelon-Modells liegen nicht vor",
  "Training hardware, runtime, cost and energy use are not published":
    "Trainingshardware, Laufzeit, Kosten und Energieverbrauch sind nicht veröffentlicht",
  "A model license is not yet available because no model release exists":
    "Eine Modelllizenz gibt es noch nicht, da kein Modell veröffentlicht wurde",
  "Not available for production use":
    "Nicht für den Produktiveinsatz verfügbar",
  "Configuration preflight only": "Nur Konfigurations-Preflight",
  "No trained public model": "Kein trainiertes Modell veröffentlicht",
  "Tokenizer and data-pipeline evidence":
    "Belege zu Tokenizer und Datenpipeline",
  "Echelon Base → later Chat stage": "Echelon Base → spätere Chat-Phase",
  All: "Alle",
  "Public releases": "Veröffentlichte Modelle",
  "In development": "In Entwicklung",
  Published: "Veröffentlicht",
  "Partial evidence": "Teilweise belegt",
  "Not published": "Nicht veröffentlicht",
  "Not measured": "Nicht gemessen",
  "Not yet available": "Noch nicht verfügbar",
  "Maintainer input required": "Angabe des Maintainers ausstehend",
  Language: "Sprache",
  "current language": "aktuelle Sprache",
  "Switch to": "Wechseln zu",
  "Alternative language": "Alternative Sprache",
  "Close navigation": "Navigation schließen",
  "Open navigation": "Navigation öffnen",
  "Mobile navigation": "Mobile Navigation",
  ACTIVE: "Aktiv",
  "rappidAI research home": "Startseite von rappidAI research",
  "Based in": "Ansässig in",
  "External link not configured": "Externer Link nicht konfiguriert",
  Legal: "Rechtliches",
  "Independent AI research · Berlin, Germany":
    "Unabhängige KI-Forschung · Berlin, Deutschland",
  "Skip to content": "Zum Inhalt springen",
  MODELS: "Modelle",
  RESEARCH: "Forschung",
  RESOURCES: "Ressourcen",
  ABOUT: "Über uns",
  IMPRINT: "Impressum",
  PRIVACY: "Datenschutz",
  "Model index": "Modellübersicht",
  "Parameter size not yet defined": "Parametergröße noch nicht festgelegt",
  Model: "Modell",
  Use: "Nutzung",
  "Error:": "Fehler:",
  Enquiry: "Anfrage",
  "No message is transmitted or stored by this website.":
    "Diese Website überträgt oder speichert keine Nachrichten.",
  "No message has been sent.": "Es wurde keine Nachricht gesendet.",
  "Primary sources": "Primärquellen",
  "Related documentation": "Weiterführende Dokumentation",
  "Documentation by topic": "Dokumentation nach Themen",
  "Every section keeps public evidence, configured targets and missing information visibly separate.":
    "Jeder Bereich hält öffentliche Belege, konfigurierte Zielwerte und fehlende Angaben sichtbar auseinander.",
  "Open resource": "Ressource öffnen",
  "Last reviewed": "Zuletzt geprüft",
  "Inspect pinned snapshot": "Festgeschriebenen Stand prüfen",
  "Email rappidAI": "E-Mail an rappidAI",
  "Contact channels": "Kontaktwege",
  "Typical enquiries": "Typische Anfragen",
  "Public feedback, private security reports and sensitive concerns":
    "Öffentliches Feedback, vertrauliche Sicherheitsmeldungen und sensible Anliegen",
  "Open channel": "Kanal öffnen",
  Identity: "Identität",
  "This is the public project identity and is not a claim about a registered legal entity.":
    "Dies ist die öffentliche Bezeichnung des Projekts und keine Aussage über eine eingetragene juristische Person.",
  "Legal name": "Rechtlicher Name",
  "Legal form": "Rechtsform",
  Location: "Standort",
  "Service address": "Ladungsfähige Anschrift",
  "Content responsibility": "Verantwortlich für den Inhalt",
  "Responsible person": "Verantwortliche Person",
  Controller: "Verantwortlicher",
  Address: "Anschrift",
  "The configured hosting provider is":
    "Der konfigurierte Hosting-Anbieter ist",
  "Server-log categories, processing purpose, legal basis and retention period remain subject to deployment-specific verification and legal review. This notice does not infer provider behavior that has not been confirmed for the production deployment.":
    "Kategorien der Serverprotokolle, Verarbeitungszweck, Rechtsgrundlage und Speicherfrist stehen unter dem Vorbehalt einer Verifizierung für die konkrete Bereitstellung und einer rechtlichen Prüfung. Dieser Hinweis schließt nicht auf ein Verhalten des Anbieters, das für die produktive Bereitstellung nicht bestätigt ist.",
  "The configured recipient is": "Der konfigurierte Empfänger ist",
  "The visitor chooses whether to send the prepared email in their own email application.":
    "Ob die vorbereitete E-Mail in der eigenen E-Mail-Anwendung gesendet wird, entscheiden Besucher selbst.",
  "The site configuration indicates that analytics or marketing cookies are enabled. Providers, purposes, legal bases, retention periods and any required consent controls must be documented before those features are enabled.":
    "Laut Website-Konfiguration sind Analyse- oder Marketing-Cookies aktiviert. Anbieter, Zwecke, Rechtsgrundlagen, Speicherfristen und gegebenenfalls erforderliche Einwilligungsmechanismen müssen dokumentiert sein, bevor diese Funktionen aktiviert werden.",
  "The hosting provider remains unverified. Deployment-specific server-log details, retention periods, purposes and legal bases therefore remain open required information.":
    "Der Hosting-Anbieter ist noch nicht verifiziert. Angaben zu Serverprotokollen, Speicherfristen, Zwecken und Rechtsgrundlagen der konkreten Bereitstellung stehen daher als erforderliche Informationen noch aus.",
  "Last reviewed 23 July 2026. Hosting-specific log categories, processing purposes, legal bases and retention periods remain verification and legal-review items.":
    "Zuletzt geprüft am 23. Juli 2026. Protokollkategorien, Verarbeitungszwecke, Rechtsgrundlagen und Speicherfristen des Hostings müssen noch verifiziert und rechtlich geprüft werden.",
  "link pending": "Link ausstehend",
  "Parameter size": "Parametergröße",
  parameters: "Parameter",
  "Model type": "Modelltyp",
  "Primary use": "Hauptzweck",
  Languages: "Sprachen",
  and: "und",
  experimentation: "Experimente",
  "German-language experimentation": "Deutschsprachige Experimente",
  "quantum-1.6-pilot model-card graphic showing approximately 50M parameters and research and local experimentation as the primary use":
    "Model-Card-Grafik zu quantum-1.6-pilot: rund 50 Mio. Parameter, Hauptzweck Forschung und lokale Experimente",
  "Documentation status": "Dokumentationsstatus",
  "Evidence, gaps and reuse boundaries.":
    "Belege, Lücken und Grenzen der Nachnutzung.",
  "The resources hub turns “Documented clearly” into a public record of sources, reproducibility, data provenance, responsible use and unresolved information.":
    "Im Ressourcenbereich wird „Klar dokumentiert“ konkret: als öffentliche Dokumentation von Quellen, Reproduzierbarkeit, Datenherkunft, verantwortungsvoller Nutzung und noch ungeklärten Angaben.",
  "Explore resources": "Zu den Ressourcen",
  "token input": "Token-Eingabe",
  "local output": "Lokale Ausgabe",
  "Pilot status": "Pilotstatus",
  Experimental: "Experimentell",
  "Production use": "Produktiveinsatz",
  "Not intended": "Nicht vorgesehen",
  "Design target": "Entwicklungsziel",
  "Local and resource-efficient experimentation.":
    "Lokale, ressourcenschonende Experimente.",
  "Explore the research": "Zur Forschung",
  "Factual output": "Faktische Ausgabe",
  "May be unreliable": "Kann unzuverlässig sein",
  "Response quality": "Antwortqualität",
  "May be inconsistent": "Kann schwanken",
  "High-stakes decisions": "Folgenreiche Entscheidungen",
  "Not suitable": "Nicht geeignet",
  "Production assistant": "Produktivassistent",
  "Early-stage research": "Frühe Forschungsphase",
  "All models": "Alle Modelle",
  Summary: "Zusammenfassung",
  "Intended use": "Vorgesehene Nutzung",
  "Not specified": "Nicht angegeben",
  Lineage: "Herkunft",
  "Release status": "Veröffentlichungsstatus",
  License: "Lizenz",
  "Technical dossier": "Technisches Dossier",
  "Documented model facts": "Dokumentierte Fakten zum Modell",
  "Information linked to public project sources. Unknown release dates, licensing terms and unsupported client compatibility are not inferred.":
    "Die Angaben sind mit öffentlichen Projektquellen verknüpft. Unbekannte Veröffentlichungsdaten, Lizenzbedingungen und nicht belegte Client-Kompatibilität ergänzen wir nicht durch Annahmen.",
  Inference: "Inferenz",
  "Reference completion command": "Referenzbefehl für Textfortsetzung",
  "Scrollable reference completion command":
    "Scrollbarer Referenzbefehl für Textfortsetzung",
  "Completion prompting is the documented reference path. No chat template is promised.":
    "Der dokumentierte Referenzweg ist Prompting zur Textfortsetzung. Ein Chat-Template wird nicht zugesagt.",
  "Research context": "Forschungskontext",
  "How this release fits the experiment":
    "Wie sich diese Veröffentlichung in das Experiment einfügt",
  "Read the research methodology": "Zur Forschungsmethodik",
  "Repository reference": "Repository-Referenz",
  "The pilot model card": "Die Model Card des Pilotmodells",
  "A visual snapshot of the model's parameter size and intended research use.":
    "Parametergröße und vorgesehener Forschungszweck des Modells auf einen Blick.",
  "Related resources": "Weiterführende Ressourcen",
  "Inspect the wider evidence.": "Weitere Belege prüfen.",
  Limitations: "Grenzen",
  "Known limitations of this release":
    "Bekannte Einschränkungen dieser Version",
  "This model is experimental and not production-ready. It must not be used for high-stakes decisions.":
    "Dieses Modell ist experimentell und nicht produktionsreif. Es darf nicht für Entscheidungen mit hoher Tragweite eingesetzt werden.",
  "Related research note": "Zugehörige Forschungsnotiz",
  "No public article is available yet.":
    "Ein öffentlicher Artikel liegt noch nicht vor.",

  // Rendered figures: model card, architecture stack, token scale, evidence map.
  "Published architecture": "Veröffentlichte Architektur",
  "Configured architecture": "Konfigurierte Architektur",
  "Transformer stack diagram showing the configured layer count, hidden size and attention heads":
    "Diagramm des Transformer-Stacks mit konfigurierter Schichtzahl, Hidden Size und Attention-Heads",
  "Drawn from the committed preflight report. No Echelon model has been trained.":
    "Dargestellt nach dem im Repository hinterlegten Preflight-Bericht. Es wurde kein Echelon-Modell trainiert.",
  "quantum-1.6-pilot · published architecture":
    "quantum-1.6-pilot · veröffentlichte Architektur",
  "49.3M released parameters against the 506M configured Echelon target.":
    "49,3 Mio. veröffentlichte Parameter im Vergleich zum konfigurierten Echelon-Zielwert von 506 Mio.",

  "German-token corpus scale": "Korpusgröße in deutschen Tokens",
  "Reported base-model pretraining corpus.":
    "Angegebener Pretraining-Korpus des Basismodells.",
  "Reported cumulative scope: approximately 100M base tokens plus 500M additional German tokens.":
    "Angegebener Gesamtumfang: rund 100 Mio. Basis-Tokens plus 500 Mio. zusätzliche deutsche Tokens.",
  "Configured 8B training-token target. The production run has not started and no Echelon model has been trained.":
    "Konfigurierter Zielwert: 8 Mrd. Trainings-Tokens. Der Produktionslauf hat nicht begonnen, und es wurde kein Echelon-Modell trainiert.",
  "Linear scale. Hatched bars mark configured targets, not measured runs.":
    "Lineare Skala. Schraffierte Balken zeigen konfigurierte Zielwerte, keine gemessenen Läufe.",

  "Two released pilots and one untrained model line":
    "Zwei veröffentlichte Pilotmodelle und eine noch untrainierte Modelllinie",
  "Released parameters": "Veröffentlichte Parameter",
  "Configured Echelon target": "Konfigurierter Echelon-Zielwert",
  "Context window": "Kontextfenster",
  Measured: "Gemessen",
  "Configured, not trained": "Konfiguriert, nicht trainiert",

  "Every resource area with its current documentation status. Dashed cells are open gaps, not omissions.":
    "Alle Ressourcenbereiche mit ihrem aktuellen Dokumentationsstand. Gestrichelte Felder markieren offene Lücken, keine Auslassungen.",

  CONCLUSIONS: "Fazit",
  "rappidAI Research — Models, tools and open research":
    "rappidAI Research — Modelle, Werkzeuge und offene Forschung",
  "Independent AI research from Berlin. Explore compact language models, open tools for AI agents and research notes with documented methods, results and limitations.":
    "Unabhängige KI-Forschung aus Berlin. Entdecken Sie kompakte Sprachmodelle, offene Werkzeuge für KI-Agenten und Forschungsnotizen mit dokumentierten Methoden, Ergebnissen und Grenzen.",
  ...deEchelonTranslations,
  ...deSentinelTranslations,
  ...deSentinelRelease,
  ...deSentinelRefresh,
  ...alphaNoteTranslations,
  "Decision-aware training": "Entscheidungsgewichtetes Training",
  ...dePublicationTranslations,
  ...deDocumentationTranslations,
  ...deSentinelGardenTranslations,
  ...deCurrentReviewTranslations,
  ...deGardenV3Translations,
  ...deTrainingDataNoteTranslations,
};
