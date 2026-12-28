import type { MessageSchema } from '..';

const de: MessageSchema = {
    a11y: {
        skipToContent: 'Zum Inhalt springen',
        switchToLight: 'Zum hellen Modus wechseln',
        switchToDark: 'Zum dunklen Modus wechseln',
        switchToAuto: 'Zum Systemdesign wechseln',
        switchToLanguage: 'Sprache auf {language} wechseln',
        mobileMenu: 'Navigationsmenü',
        mainNav: 'Hauptnavigation',
        footerNav: 'Fußzeile',
        codeExample: 'Codebeispiel',
    },
    nav: {
        features: 'Funktionen',
        importers: 'Importer',
        changelog: 'Changelog',
        docs: 'Doku',
        playground: 'Playground',
        getStarted: 'Loslegen',
        openMenu: 'Menü öffnen',
        closeMenu: 'Menü schließen',
    },
    github: {
        star: 'Star',
        starAction: 'Templatical auf GitHub mit einem Stern markieren',
        starActionWithCount: 'Templatical auf GitHub mit einem Stern markieren — {count} Stars',
    },
    heroEditor: {
        error: {
            message: 'Live-Vorschau nicht verfügbar — öffne stattdessen den {playground}.',
            playgroundLabel: 'Playground',
        },
        previewAlt:
            'Templatical-Editor: Drag-and-Drop-E-Mail-Builder mit Symbolleiste, Canvas und Inspektor-Bereichen',
        mergeTagModal: {
            title: 'Merge-Tag einfügen',
            description:
                'Verbinde den Editor über den onRequest-Callback mit deinen Daten. Wähle einen Tag aus.',
            cancel: 'Abbrechen',
            close: 'Schließen',
            demoNote: 'Demo-Liste — deine App liefert die echten Werte.',
            consumerInfo:
                'Dieses Modal gehört zu deiner App, nicht zum SDK. Der Editor ruft onRequest auf — du holst Tags aus deiner API, zeigst beliebige UI und löst mit dem gewählten Tag auf.',
            docsLink: 'Zur Dokumentation',
        },
        mergeTags: {
            firstName: { label: 'Vorname', description: 'Vorname des Empfängers' },
            lastName: { label: 'Nachname', description: 'Nachname des Empfängers' },
            email: { label: 'E-Mail-Adresse', description: 'E-Mail des Empfängers' },
            company: { label: 'Unternehmen', description: 'Workspace- oder Firmenname' },
            unsubscribeUrl: {
                label: 'Abmeldelink',
                description: 'Pro Empfänger generierter Abmeldelink',
            },
        },
        user: {
            you: 'Sie',
        },
        demo: {
            templateName: 'Produkt-Update November',
            eyebrow: 'Mit einem Backend verbunden',
            description:
                'Einiges von dem, was Sie hier sehen — Speichern, Versionsverlauf, Kommentare, gespeicherte Blöcke, Testversand, Medien, KI und Übersetzung — läuft über ein Backend, das Sie selbst implementieren. Diese Demo nutzt den Session-Speicher Ihres Browsers und spielt aufgezeichnete KI-Antworten und Übersetzungen ohne Modell oder Übersetzungsdienst ab, es verlässt also nichts diese Seite.',
            docsLink: 'So funktionieren die Provider',
            reset: 'Demo zurücksetzen',
            resetting: 'Wird zurückgesetzt…',
        },
        mjml: {
            show: 'MJML anzeigen',
            hide: 'MJML ausblenden',
            heading: 'Gerendertes Ergebnis',
            note: 'Das Rendern zu MJML braucht überhaupt keinen Provider — es läuft im Browser. Einen Render-Provider ergänzen Sie für HTML-Ausgabe oder um die Umwandlung in Ihr Backend zu verlagern.',
            error: 'Die Vorlage konnte gerade nicht gerendert werden.',
        },
        providerError: {
            dismiss: 'Schließen',
        },
        seed: {
            reviewerName: 'Sam Okafor',
            threadBody: 'Dieser Button trägt die ganze E-Mail — geht das direkter?',
            replyBody: 'Sehe ich auch so. Etwas Auffordernderes, und in der Markenfarbe.',
        },
    },
    footer: {
        groups: {
            product: 'Produkt',
            resources: 'Ressourcen',
            compare: 'Vergleich',
        },
        features: 'Funktionen',
        importers: 'Importer',
        faq: 'FAQ',
        changelog: 'Changelog',
        comparisonBeefree: 'vs. Beefree SDK',
        comparisonUnlayer: 'vs. Unlayer',
        comparisonStripo: 'vs. Stripo Plugin',
        comparisonTopol: 'vs. Topol Plugin',
        comparisonChamaileon: 'vs. Chamaileon SDK',
        comparisonGrapesjs: 'vs. GrapesJS',
        comparisonEasyEmailPro: 'vs. Easy Email Pro',
        documentation: 'Dokumentation',
        playground: 'Playground',
        github: 'GitHub',
        privacy: 'Datenschutz',
        copyright: '© {year} Templatical. Open-Source unter MIT.',
    },
    home: {
        meta: {
            title: 'Templatical — Open-Source-E-Mail-Editor-SDK',
            description:
                'Betten Sie einen Open-Source-Drag-and-Drop-E-Mail-Editor in Ihre App ein — mit MJML-Export, Merge-Tags, benutzerdefinierten Blöcken, Sprachversionen, einem KI-Assistenten mit Ihrem eigenen Modell, vollständigem Theming und mehr. Open Source, MIT-lizenziert.',
        },
        hero: {
            headline: 'Ein Open-Source-E-Mail-Editor per Drag-and-drop für Ihre App.',
            subheadline:
                'Benutzerdefinierte Blöcke, vollständiges Theming, Merge-Tags, Anzeigebedingungen, Sprachversionen und ein KI-Assistent mit Ihrem eigenen Modell — alles im SDK enthalten. In jede App mit einem init()-Aufruf einbinden.',
            ctaPrimary: 'Playground öffnen',
            ctaSecondary: 'Installationsanleitung',
            copyLabel: 'Kopieren',
            copiedLabel: 'Kopiert',
            copyAriaLabel: 'Installationsbefehl kopieren',
            frameworkNote:
                'Funktioniert in React, Svelte, Angular, Vue und Vanilla JS — ein init()-Aufruf, keine Runtime-Dependencies.',
            stableLaunch: 'Templatical 1.0: was sich geändert hat und wie Sie aktualisieren →',
            countdownLaunch: 'Neu: Countdown-Blöcke →',
            badges: [
                'TypeScript-first',
                'Auf MJML aufgebaut',
                'Open Source (MIT)',
                'Framework-neutral',
                'Shadow DOM',
                'Kein Lizenzschlüssel',
            ],
        },
        independence: {
            eyebrow: 'Unabhängig zur Laufzeit',
            headline: 'Nichts zu aktivieren. Nichts zu widerrufen.',
            subheadline:
                'Kein Lizenzschlüssel, keine Client-ID, kein Aktivierungsaufruf. Mit init() fragt das SDK nie einen Server, welche Funktionen Sie nutzen dürfen — einmal installiert, läuft es unverändert weiter, auch wenn dieses Projekt morgen verschwindet.',
            claims: [
                'Kein Lizenzschlüssel und keine Client-ID in der gesamten API',
                'Keine Berechtigungsprüfung — Funktionen werden nie aus der Ferne freigeschaltet oder entzogen',
                'Keine Telemetrie, keine Analytics, keine Nutzungsberichte',
                'Ihre Vorlagen bleiben in Ihrer App, bis Sie sie an Ihr eigenes Backend senden',
            ],
            vendors: {
                intro: 'Bei kommerziellen Editor-SDKs bleibt der Anbieter nach dem Launch im Spiel:',
                items: [
                    {
                        term: 'An Domains gebundene Schlüssel',
                        detail: 'Eine Projekt-ID oder ein API-Schlüssel, der nur auf den Domains funktioniert, die Sie beim Anbieter registrieren.',
                    },
                    {
                        term: 'Ablaufende Tokens',
                        detail: 'Access-Tokens, die gegen die Server des Anbieters erzeugt und nach dessen Zeitplan erneuert werden.',
                    },
                    {
                        term: 'Gemessene Tarife',
                        detail: 'Monatstarife, die Nutzer, Exporte oder gestaltete E-Mails zählen und über dem Limit zusätzlich berechnen.',
                    },
                ],
                note: 'Muster aus den kommerziellen Editoren, die diese Website vergleicht, geprüft am 19. November 2026.',
            },
        },
        ai: {
            eyebrow: 'Neu · AI-Kit, MIT',
            headline: 'KI im Editor, mit Ihrem eigenen Modell',
            subheadline:
                'Geben Sie init() einen KI-Provider, und der Editor erhält den KI-Assistenten, „Mit KI umformulieren“, „Mit KI beheben“ und „Alt-Text schreiben“. Ihr Backend ruft das Modell Ihrer Wahl auf, mit Ihren Schlüsseln und Ihren Vereinbarungen zur Datenverarbeitung; das MIT-lizenzierte AI-Kit liefert die Anbindung.',
            usersTitle: 'Für Ihre Nutzer',
            // Read with tm(), which returns raw messages.
            features: [
                {
                    name: 'KI-Assistent',
                    body: 'Ein Chat, der die Vorlage bearbeitet, mit einem Rückgängig-Schritt pro Anfrage. Er nimmt Bilder und PDFs als Anhänge an, und „Aus Screenshot oder PDF importieren“ beginnt eine E-Mail nach einem Entwurf, mit Platzhaltern für Bilder.',
                },
                {
                    name: 'Mit KI umformulieren',
                    body: 'Einen Absatz aus seiner Werkzeugleiste kürzen, erweitern, im Ton ändern, in der Grammatik korrigieren oder übersetzen, mit einer Vorschau, bevor etwas ersetzt wird.',
                },
                {
                    name: 'Mit KI beheben',
                    body: 'Behebt Lint-Befunde wie vagen Linktext oder einen fehlenden Preheader aus dem Issues-Panel, als ein Rückgängig-Schritt.',
                },
                {
                    name: 'Alt-Text schreiben',
                    body: 'Entwirft Alt-Text für ein Bild oder für alle markierten Bilder auf einmal; geschrieben wird erst, wenn Sie ihn annehmen.',
                },
            ],
            tryNote:
                'Probieren Sie die KI-Schaltfläche im Editor oben aus. Die Antworten sind aufgezeichnet, auf dieser Seite läuft also kein Modell.',
            backendTitle: 'Für Ihr Backend',
            copyLabel: 'Kopieren',
            copiedLabel: 'Kopiert',
            // Read with tm(), which returns raw messages, so braces and "@" are safe here.
            backend: [
                'Im Browser spricht createHttpAiProvider aus @templatical/ai-kit/client mit Ihrem Backend über ein dokumentiertes REST- und Server-Sent-Events-Protokoll.',
                'Auf Ihrem Server laufen die Prompts, das Tool und die Bearbeitungsschleife des Kits mit createAnthropicAdapter, createOpenAiAdapter oder createVercelAdapter; jedes andere Modell binden Sie über AiModelAdapter an.',
                'Prüfen Sie es vor dem Livegang mit den Konformitätstests und dem Eval-Set.',
                'Vorlage, Merge-Tags und Anfragen gehen an das Modell, das Sie aufrufen.',
            ],
            ctaPrimary: 'Zum KI-Leitfaden',
            ctaSecondary: 'Alle KI-Optionen auf der Features-Seite',
        },
        aiSkill: {
            eyebrow: 'Neu · Agent Skill, MIT',
            headline: 'Beschreiben Sie die E-Mail. Oder die Integration.',
            subheadline:
                'Ein quelloffener Agent Skill, der vollständig in dem KI-Coding-Agenten läuft, den Sie ohnehin nutzen. Bitten Sie ihn um eine E-Mail, und er schreibt, importiert, validiert und zeigt eine komplette Vorlage. Fragen Sie ihn zum SDK, und er bindet den Editor in Ihre App ein, schreibt den Code dafür oder findet heraus, warum eine Integration sich falsch verhält. Kein Backend, kein API-Schlüssel, nichts wird an uns gesendet.',
            authoringLabel: 'Vorlage erstellen',
            authoringPrompt:
                '„Gib mir eine Produktlaunch-E-Mail für eine Outdoor-Marke — Hero-Bild, kurze Einleitung und einen ‚Jetzt shoppen‘-Button in Waldgrün.“',
            integrationLabel: 'Editor einbinden',
            integrationPrompt:
                '„Binde den Editor in unser Next.js-Admin ein, verbinde Speichern und Laden mit unserer eigenen API und passe ihn an unser Dark Theme an.“',
            commandCaption: 'Zu Ihrem Coding-Agenten hinzufügen',
            copyLabel: 'Kopieren',
            copiedLabel: 'Kopiert',
            installNote:
                'Ein Befehl. Er erkennt die installierten Agenten und legt den Skill in den Ordner, den jeder von ihnen liest — Ihrem Projekt wird nichts hinzugefügt.',
            ctaPrimary: 'Zum Skill-Leitfaden',
            ctaSecondary: 'Skill auf GitHub ansehen',
        },
        languages: {
            eyebrow: 'Neu · Sprachversionen',
            headline: 'Mehrsprachige Vorlagen, übersetzt über Ihren eigenen Provider',
            subheadline:
                'Geben Sie init() eine Liste von Sprachen, und Autoren legen Sprachversionen einer E-Mail an: ein gemeinsamer Blockbaum mit Text, Eigenschaftsüberschreibungen und ausgeblendeten Blöcken pro Sprache, ganz ohne Provider. Mit einem Übersetzungs-Provider, einem beliebigen Objekt mit einer translate-Methode, füllt „Übersetzen“ eine Version über DeepL, ein Translation-Management-System oder ein LLM. Das AI-Kit ist optional.',
            builtInTitle: 'Eingebaut',
            builtInNote:
                'Nur mit localization: kein Provider, kein Backend, kein zusätzliches Paket. Die Importer für Beefree, Unlayer und Topol übernehmen die Sprachen der Quelle.',
            // Read with tm(), which returns raw messages, so braces are safe here.
            features: [
                {
                    name: 'Sprachen',
                    body: 'Eine Sprache hinzufügen, als Standardsprache festlegen oder entfernen. Alle Versionen teilen den Blockbaum; Text, Links, Bilder und Gestaltung können abweichen, und ein Block lässt sich in einer Sprache ausblenden.',
                },
                {
                    name: 'Sprachleiste und Badges',
                    body: 'Die Leiste zeigt die bearbeitete Version mit der Zahl fehlender und veralteter Felder. Ein Badge an jedem Block zeigt „Nicht übersetzt“, „Veraltet“ oder „Merge-Tags unterscheiden sich“, daneben „Beibehalten“ und das Zurücksetzen auf die Standardsprache.',
                },
                {
                    name: 'Rendering und Prüfungen',
                    body: 'renderToMjml(content, { locale }) rendert eine Sprache, template-tools validate --locale meldet fehlenden und veralteten Text, und strings export und strings import tauschen eine Sprache als JSON mit einem Translation-Management-System aus.',
                },
                {
                    name: 'Kommentare und KI',
                    body: 'Jeder Kommentar speichert die Sprache, in der er geschrieben wurde. Mit einem KI-Provider bearbeiten der KI-Assistent, „Mit KI umformulieren“, „Mit KI beheben“ und „Alt-Text schreiben“ die angezeigte Sprache.',
                },
            ],
            translateTitle: 'Übersetzen mit jedem Dienst',
            // Read with tm(), which returns raw messages, so braces and "@" are safe here.
            translate: [
                '„Übersetzen“ schickt die fehlenden und veralteten Felder einer Version an Ihren Provider; Ihr Backend ruft DeepL, ein Translation-Management-System oder ein LLM auf und gibt die übersetzten Felder zurück.',
                'Merge-Tags, Logik-Tags und Ihre geschützten Begriffe reisen als nummerierte Platzhalter, und der Editor übernimmt ein Feld nur, wenn jeder Platzhalter zurückkommt.',
                'Betreffzeilen sind nicht Teil der Vorlage: Übersetzen und speichern Sie sie in Ihren eigenen Daten. Halten Sie alle @templatical/*-Pakete auf derselben Version.',
            ],
            tryNote:
                'Probieren Sie es im Editor oben auf der Seite aus: Öffnen Sie das Sprachmenü, wählen Sie Deutsch und starten Sie „Übersetzen“ in der Sprachleiste. Die Übersetzungen sind aufgezeichnet, auf dieser Seite läuft also kein Übersetzungsdienst.',
            kitTitle: 'Optional: das AI-Kit (MIT)',
            kitIntro:
                'Fertige Bausteine für dieselbe Schnittstelle, wenn Ihr Übersetzer ein LLM ist oder Sie eine getestete HTTP-Route wollen. „Übersetzen“ funktioniert auch ohne.',
            // Read with tm(), which returns raw messages, so braces are safe here.
            kit: [
                {
                    name: 'createHttpTranslationProvider',
                    body: 'Die Browser-Hälfte einer dokumentierten HTTP-Route, POST /templates/{template}/ai/translate.',
                },
                {
                    name: 'translateFields',
                    body: 'Schickt die Felder auf Ihrem Server durch einen beliebigen AiModelAdapter, prüft jeden Platzhalter und repariert ein fehlgeschlagenes Feld einmal.',
                },
                {
                    name: 'runTranslationConformance',
                    body: 'Prüft jeden Provider, auch Ihren eigenen, vor dem Livegang.',
                },
                {
                    name: 'createMockTranslationProvider',
                    body: 'Aufgezeichnete Antworten für Demos und Tests; der Editor oben auf dieser Seite nutzt ihn.',
                },
            ],
            copyLabel: 'Kopieren',
            copiedLabel: 'Kopiert',
            ctaPrimary: 'Zum Leitfaden für lokalisierte Vorlagen',
            ctaSecondary: 'Sprachen auf der Features-Seite',
        },
        cta: {
            headline: 'Starten Sie noch heute mit E-Mail-Vorlagen',
            subheadline: 'Quelloffen unter MIT, kostenlos einbettbar und selbst hostbar.',
            ctaPrimary: 'Loslegen',
            ctaSecondary: 'Auf GitHub ansehen',
            ctaTertiary: 'Sponsor',
        },
        migration: {
            text: 'Schon auf einem gehosteten E-Mail-Builder oder mit rohem HTML unterwegs? {count} kostenlose, MIT-lizenzierte Importer für Ihre bestehenden Vorlagen.',
            cta: 'Alle Importer ansehen',
        },
        close: {
            headline: 'Installation: ein npm install, ein init()-Aufruf',
            subheadline:
                'Ein npm install. Ein init()-Aufruf. JSON rein, MJML raus — überall rendern, kostenlos.',
            copyLabel: 'Kopieren',
            copiedLabel: 'Kopiert',
            ctaPrimary: 'Playground öffnen',
            ctaSecondary: 'Installationsanleitung',
            buildNote:
                'Einen E-Mail-Editor selbst zu bauen heißt: Drag-and-Drop-UX, Merge-Tags, Outlook-Eigenheiten und deren Pflege, alles vor der ersten Vorlage.',
            buildLink: 'Sehen Sie, was das SDK mitbringt',
        },
    },
    features: {
        meta: {
            title: 'Funktionen — Templatical',
            description:
                'Open-Source-E-Mail-Editor-SDK mit Sprachversionen und „Übersetzen“, dazu Prüfungen für Barrierefreiheit, Struktur, Links, Zustellbarkeitsmuster (keine Posteingangsprognose) und E-Mail-Client-Kompatibilität.',
        },
        hero: {
            eyebrow: 'Open-Source-SDK',
            headline: 'Funktionen des MIT-lizenzierten E-Mail-Editor-SDKs',
            subheadline:
                'Die Power-Features und eine saubere Basis — alles enthalten, nichts gesperrt. Portables JSON rein, MJML raus, keine Nutzungsstufe im Weg.',
            pricingPill: 'Open Source · MIT · Kostenlos selbst hosten',
        },
        index: {
            heading: 'Alles auf dieser Seite',
            jump: 'Zu einem Feature springen',
            groupCore: 'Im Editor',
            railLabel: 'Feature-Abschnitte',
            palette: {
                label: 'Zu einem Feature springen',
                placeholder: 'Features durchsuchen',
                empty: 'Hier passt nichts zu „{query}“.',
                hint: 'Pfeiltasten zum Wechseln · Enter zum Springen · Esc zum Schließen',
            },
        },
        examplesLabel: 'Beispiele für {title}',
        variants: {
            static: 'Statisch',
            apiBacked: 'API-basiert',
            predefined: 'Vordefiniert',
            customPicker: 'Eigener Picker',
            browserLocal: 'Browser-lokal',
            tokens: 'Theme-Tokens',
            brandDefaults: 'Marken-Standards',
            fromEditor: 'Aus dem Editor',
            headless: 'Headless',
            perRecipient: 'Pro Empfänger',
            audiencePicker: 'Zielgruppen-Picker',
            yourEndpoint: 'Ihr Endpunkt',
            restrictedRecipients: 'Eingeschränkte Empfänger',
            yourApi: 'Ihre API',
            readOnly: 'Schreibgeschützt',
            composedRestore: 'Kein atomares Restore',
            noRealtime: 'Ohne Echtzeit',
            modelAdapter: 'Modell-Adapter',
            anyService: 'Beliebiger Dienst',
            aiKit: 'AI-Kit',
            aiKitServer: 'AI-Kit, Server',
        },
        backend: {
            eyebrow: 'Ihr Backend anbinden',
            headline:
                'Ein Schlüssel je Fähigkeit. Dieselbe Form. Fehlend, bis Sie einen übergeben.',
            subheadline:
                'Jede Backend-Fähigkeit ist ein Konfigurationsschlüssel mit Methoden, die Sie implementieren. Lassen Sie einen Schlüssel weg, und das Feature ist verschwunden — nicht deaktiviert, und seine UI wird nie geladen. Übergeben Sie false statt einer Methode, und der Editor blendet dieses Bedienelement aus, statt es nur auszugrauen.',
        },
        templates: {
            eyebrow: 'Persistenz',
            title: 'Speichern und Laden, gegen Ihren eigenen Speicher',
            description:
                'Geben Sie dem Editor einen Ort zum Speichern, und er bekommt die passende Oberfläche dazu: einen inline bearbeitbaren Namen, einen Speichern-Button, eine Statusanzeige, Cmd/Ctrl+S, optionales Autosave und eine Warnung vor dem Schließen des Tabs bei ungespeicherten Änderungen.',
            outcome:
                'Der komplette Lebenszyklus des Speicherns, mit Ihrer API als einzigem Speicher.',
            features: [
                'Drei Methoden sind die gesamte Integration — load, create, save',
                'Debounced Autosave pausiert bei einem Undo, sodass ein Redo nie mit einem Schreibvorgang um die Wette läuft',
                'Die Vorlagen-ID gehört Ihnen — ein Datenbankschlüssel, ein Slug, eine Dokument-ID',
                'Diese ID ist der Verknüpfungsschlüssel: Versionsverlauf und Kommentare knüpfen daran an',
                'onSaved trägt den Auslöser — manual, autosave, rename, restore oder api',
                'Ein fehlgeschlagenes Speichern lässt den Editor-Zustand unangetastet; nichts wird als gespeichert markiert, was es nicht ist',
                'Lassen Sie den Schlüssel weg, und speichern Sie stattdessen selbst über onChange',
            ],
            docsLabel: 'Speichern- & Laden-Referenz',
        },
        versionHistory: {
            eyebrow: 'Verlauf',
            title: 'Frühere Versionen durchsuchen, in der Vorschau ansehen und wiederherstellen',
            description:
                'Ein Verlaufs-Bedienelement im Header blättert durch frühere Zustände zurück, zeigt einen davon auf dem Canvas in der Vorschau — mit eigenem Banner — und stellt ihn hinter einer Bestätigung wieder her. Vier Methoden gegen Ihren eigenen Speicher.',
            outcome:
                'Ein Undo, das die Sitzung überdauert, ohne dass dafür eine eigene UI gebaut werden muss.',
            features: [
                'Provider mit vier Methoden — list, get, create, restore',
                'Der Inhalt zu einer gelisteten Version ist ein Hinweis pro Eintrag: Liefern Sie ihn bei aktuellen Versionen gleich mit, beim Rest genügt ein Round-Trip',
                'Kein atomarer restore-Endpunkt? Setzen Sie ihn aus get plus save zusammen',
                'Die Bestätigung, bevor eine Wiederherstellung ungespeicherte Arbeit verwirft, ist Aufgabe des Editors, nicht Ihre',
                'Automatische Versionen gehören dem, der save implementiert — der Seite, die weiß, was Speicher kostet',
                'Übergeben Sie create: false, und das Bedienelement verschwindet, statt auszugrauen',
            ],
            docsLabel: 'Versionsverlauf-Referenz',
        },
        comments: {
            eyebrow: 'Review',
            title: 'Review in Threads, verankert an Blöcken',
            description:
                'Ein Review-Panel mit Threads und Antworten, ein Zähler-Badge auf jedem kommentierten Block, sowie Resolve/Reopen. Fünf Methoden, dazu der Schlüssel user auf oberster Ebene — denn ohne Autor meldet sich das Feature selbst als nicht verfügbar, statt einen anonymen Kommentar zu schreiben.',
            outcome:
                'Stakeholder-Review im Editor, auf Ihrem Speicher und mit Ihren eigenen Identitäten.',
            features: [
                'Provider mit fünf Methoden — list, create, update, delete, setResolved',
                'user.id entscheidet, was eine Sitzung bearbeiten oder löschen darf',
                'setResolved erhält den Zielzustand, keinen Toggle, sodass zwei Klicks ihn nicht invertieren können',
                'Kommentare verankern sich an einem Block oder an der gesamten Vorlage',
                'Ein optionales subscribe trägt einen Echtzeit-Transport, falls vorhanden — alles funktioniert auch ohne ihn',
                'Übergeben Sie create: false für einen schreibgeschützten Review-Durchlauf',
            ],
            docsLabel: 'Kommentar-Referenz',
        },
        collaboration: {
            eyebrow: 'Zusammenarbeit',
            title: 'Gemeinsames Bearbeiten in Echtzeit, über Ihr eigenes Backend',
            description:
                'Mehrere Personen bearbeiten eine Vorlage gleichzeitig. Der Editor schickt jede Änderung als Batch von Operationen an Ihr Backend, Ihr Backend bringt die Batches in eine Reihenfolge, und jeder geöffnete Editor wendet sie in dieser Reihenfolge an. Wer einen Block auswählt, sperrt ihn, und der Header zeigt, wer die Vorlage sonst noch geöffnet hat.',
            outcome:
                'Gemeinsames Bearbeiten live, auf Ihrem eigenen Echtzeit-Transport und Vorlagenspeicher.',
            features: [
                'join, submit, operationsAfter und locks bilden den Vertrag; locks enthält acquire, renew und release oder ist false, wenn es keine Block-Sperren gibt',
                'Ihr Backend wendet jeden Batch mit applyOperations aus @templatical/types an, derselben Engine, die der Editor nutzt',
                'Ein erneut gesendeter Batch mit bekannter batchId antwortet mit seiner Revision und wendet nichts an, sodass Wiederholungen sicher sind',
                'Rückgängig und Wiederholen senden inverse Operationen; ein Schritt, den die Änderung einer anderen Person überholt hat, wird mit einem Hinweis übersprungen',
                'Andere geöffnete Editoren nennen die Batches eines Agenten oder der KI in einem Hinweis und heben die geänderten Blöcke hervor',
                'Mit Zusammenarbeit liefert templates.load auch die Revision, und templates.save erhält nur noch einen neuen Namen',
                'Kein Echtzeit-Kanal? Änderungen laufen trotzdem geordnet über submit, und die Änderungen anderer erscheinen beim nächsten Laden',
            ],
            docsLabel: 'Referenz zur Zusammenarbeit',
        },
        customBlocks: {
            eyebrow: 'Erweiterbarkeit',
            title: 'Benutzerdefinierte Blöcke mit API-Daten',
            description:
                'Registrieren Sie eigene Blocktypen — statische Templates oder Live-Daten aus Ihrer API zur Preview-Zeit. Eingebaut, nicht aufgesetzt.',
            outcome: 'CRM-bewusste Blöcke, die Ihr Team ohne Engineering-Tickets einsetzt.',
            features: [
                'Pro-Feld-Konfiguration: Text, Bild, Farbe, Auswahl, wiederholbare Arrays',
                'Statisches Template oder Live-API-Abruf zur Preview-Zeit',
                'Liquid-Templates mit Bedingungen und integrierten Filtern',
                'Typsichere Block-Factories mit vollständigen TypeScript-Typen',
            ],
            docsLabel: 'Block-API ansehen',
        },
        mergeTags: {
            eyebrow: 'Personalisierung',
            title: 'Merge-Tags mit flexibler Syntax',
            description:
                'Handlebars, Liquid, JS Template Literals oder Ihre eigene Syntax — mit lesbaren Labels direkt im Editor. Keine herstellergebundene Syntax.',
            outcome:
                'Bauen Sie eine CRM-bewusste Tag-Auswahl an einem Nachmittag, nicht in einem Sprint.',
            features: [
                'Eingebaute Syntaxen plus Hook für Ihre eigene',
                'Lesbare Labels werden direkt im Editor gerendert',
                'Inline-Autovervollständigung — tippen Sie das Syntax-Zeichen, um passende Tags vorzuschlagen',
                'Optionale Beispielwerte erscheinen in Vorschauen anstelle des Labels',
                'Optionaler onRequest-Hook ersetzt den Picker durch Ihre CRM-UI',
                'Round-Trip-sicher — JSON speichert das kanonische Token',
            ],
            docsLabel: 'Merge-Tag-Referenz',
        },
        displayConditions: {
            eyebrow: 'Targeting',
            title: 'Anzeigebedingungen',
            description:
                'Blöcke basierend auf Empfänger-Attributen ein- oder ausblenden, mit Live-Preview im Editor. Eingebaut, kein kostenpflichtiges Add-on.',
            outcome: 'Personalisierung ohne separaten Targeting-Dienst.',
            features: [
                'Pro-Block-Regeln basierend auf Empfänger-Attributen',
                'Live-Preview während der Bearbeitung',
                'allowCustom: true erlaubt eigene Bedingungen inline',
                'Wrapper sind beliebige Zeichenketten — jede Syntax, die Ihr ESP beim Versand auswertet',
            ],
            docsLabel: 'Bedingungen-Guide',
        },
        theming: {
            eyebrow: 'Branding',
            title: 'Theming und Marken-Standards',
            description:
                '27 OKLch-Tokens, eigene Schriften, Dark Mode, komplette Theme-Overrides. Jede Oberfläche tokenisiert — und derselbe init()-Aufruf setzt die Standards, mit denen jede neue Vorlage und jeder neue Block startet.',
            outcome:
                'Der Editor sieht aus wie Ihr Produkt, und jeder neue Block startet markenkonform.',
            features: [
                '27 OKLch-Design-Tokens für jede Oberfläche',
                'Light- und Dark-Theme-Overrides über denselben themeOverrides.dark-Schlüssel',
                'Eigene Schriften über themeOverrides.fontFamily, das Token --tpl-user-font-family',
                'Tailwind 4 mit `tpl:`-Prefix — kein Preflight, keine Style-Leaks',
                'Standards pro Blocktyp: button, divider, spacer, image, social',
                'Vorlagenstandards: Breite, Hintergrund, Schriftfamilie',
            ],
            docsLabel: 'Theming- & Standards-Referenz',
        },
        cssIsolation: {
            eyebrow: 'Isolierung',
            title: 'In jede Seite einbinden — Host-CSS kann nicht eingreifen',
            description:
                'Der Editor wird standardmäßig in einem Shadow DOM gemountet. Die Stylesheets Ihrer App, das Preflight Ihres Design-Systems und CMS-Template-Resets enden an der Grenze — sie greifen nicht in Toolbar, Sidebar oder Canvas durch.',
            outcome:
                'In jedes Framework, CMS oder Legacy-Projekt einbetten — ohne Resets, ohne !important-Schlachten, ohne Überraschungen nach einem Design-System-Update.',
            features: [
                'Standardmäßig Shadow-DOM-Mount — kein Host-CSS dringt ein',
                'Editor-Styles dringen auch nicht nach außen (tpl:-Tailwind-Prefix im Light-DOM-Modus)',
                'Brand-Projektion über die Shadow-Grenze hinweg via --tpl-user-*-CSS-Variablen',
                'Per shadowDom: false bei Bedarf auf Light-DOM-Mount umstellen',
                'Multi-Instanz-sicher — jeder Editor erhält eine eigene Shadow Root',
            ],
            docsLabel: 'Stil-Isolations-Guide',
        },
        accessibility: {
            eyebrow: 'Linting',
            title: 'Qualitätsprüfungen für Vorlagen vor dem Versand',
            description:
                'Der MIT-lizenzierte Qualitäts-Linter prüft beim Bearbeiten Barrierefreiheit, Struktur, Links, Zustellbarkeitsmuster (keine Posteingangsprognose) und E-Mail-Client-Kompatibilität. Der Tab „Probleme“ listet Befunde auf; Fehler und Warnungen haben zusätzlich Badges auf dem Canvas.',
            outcome:
                'Erkennen Sie Vorlagenprobleme vor dem Versand, mit Vorschlag und Quellenlink zu jedem Befund.',
            features: [
                'Barrierefreiheit: Alt-Texte, Kontrast, Überschriften-Reihenfolge und Touch-Targets',
                'Struktur und Links: doppelte IDs, leere Abschnitte, unsichere URLs und Staging-Hosts',
                'Zustellbarkeitsprüfung meldet Inhaltsmuster, die Spamfilter und Postfachanbieter-Richtlinien nennen; sie sagt die Platzierung im Posteingang nicht voraus',
                'caniemail-gestützte Prüfungen von selbst verfasstem, durchgereichtem HTML und CSS nennen betroffene Clients anhand eines datierten Datenstands',
                'Jeder Befund hat Meldung, Vorschlag und Quellenlink; Auto-Fixes gibt es, wenn die Regel einen anbietet',
                'Der Tab „Probleme“ gruppiert Befunde nach Schwere; Canvas-Badges kennzeichnen Fehler und Warnungen',
                'Im lokalen Editor misst „Größe prüfen“ bei eingerichtetem HTML-Compiler das kompilierte HTML auf Gmail-Clipping',
                'Führen Sie lintTemplate ohne Editor oder templatical validate in CI und Agenten-Workflows aus; validate --html ergänzt die kompilierte Größe',
            ],
            docsLabel: 'Prüfungs-Referenz',
        },
        countdown: {
            eyebrow: 'Countdown',
            title: 'Countdown-Timer für Launches und Aktionen',
            description:
                'Ihr Team fügt einen Countdown in die E-Mail ein und legt fest, wann er endet. Einen Timer-Bilddienst binden Sie über countdown.imageUrl in init() an, und der Renderer schreibt dieses Bild ins MJML. Das SDK liefert keinen Bildserver.',
            outcome:
                'Ihr Team legt Endzeit und Aussehen fest; Ihr Bilddienst erzeugt das Timer-Bild, das die E-Mail lädt.',
            features: [
                'Erscheint in der Palette, sobald countdown.imageUrl gesetzt ist',
                'Endzeit als Uhrzeit in einer IANA-Zeitzone',
                'Farben, Ziffergröße und Trennzeichen pro Block einstellbar',
                'Beschriftungen für Tage, Stunden, Minuten und Sekunden werden mit jeder Sprachversion übersetzt',
            ],
            docsLabel: 'Countdown-Anleitung',
        },
        mediaLibrary: {
            eyebrow: 'Assets',
            title: 'Ihren eigenen Medienbrowser einbinden',
            description:
                'Ein einziger media.onRequest-Hook lässt den Editor Ihren Medienbrowser öffnen — S3, Cloudinary, Ihr eigenes CMS, alles. Kein Anbieter-Speicher, keine Asset-Egress-Gebühren, kein Lock-in.',
            outcome: 'Nutzen Sie die Asset-Pipeline, die Sie ohnehin betreiben — durchgängig.',
            features: [
                'Ein async-Hook gibt { url, alt } zurück — beliebiges Backend',
                'Wird aus Bild-Blöcken, Bild-Feldern und der Toolbar ausgelöst',
                'Kontextsensibler accept-Hinweis — der Editor sagt, was er erwartet',
                'Kein Upload läuft über Templatical — Ihr Speicher, Ihre Auth',
                'Gewinnt gegen einen media-Provider, wenn beide gesetzt sind — das eingebaute Modal öffnet sich nie',
            ],
            docsLabel: 'Medien-Bibliothek-Referenz',
        },
        savedBlocks: {
            eyebrow: 'Wiederverwendung',
            title: 'Gespeicherte Blöcke, in Ihrem Speicher',
            description:
                'Nutzer wählen eine Gruppe von Blöcken aus, benennen sie und fügen sie in jede andere Vorlage ein. Der Editor liefert das gesamte Erlebnis — Auswahl-Sitzung, durchsuchbare Bibliothek, Live-Vorschau, positioniertes Einfügen. Sie implementieren vier Methoden gegen Ihre eigene API.',
            outcome: 'Eine Blockbibliothek, die Ihre Nutzer selbst füllen — in Ihrem Backend.',
            features: [
                'Provider mit vier Methoden — list, create, update, delete',
                'Statt einer Funktion false übergeben, und der Editor blendet das Bedienelement aus',
                'Flags pro Eintrag sperren einzelne Einträge schreibgeschützt',
                'Freitext-Kategorien, abgeleitet aus dem, was die Einträge tragen',
                'Suche und Kategoriefilter laufen im Editor, nicht in Ihrer API',
                'Mitgelieferter browserlokaler Provider für Demos — eine Zeile, kein Backend',
            ],
            docsLabel: 'Referenz für gespeicherte Blöcke',
        },
        agentSkill: {
            eyebrow: 'Agent Skill',
            title: 'Ein Skill für die Vorlage und die Integration',
            description:
                "Ein Open-Source-Agent-Skill, der jedem KI-Coding-Agenten beide Hälften der Arbeit beibringt: Templatical-Vorlagen aus einem Prompt zu schreiben — gegen das Block-Schema validiert, bevor Sie sie überhaupt sehen — und {'@'}templatical/editor in Ihre eigene Anwendung einzubinden. Er entscheidet bei jeder Anfrage selbst; Sie wählen nie einen Modus. Kein Backend, kein API-Key, nichts wird an uns gesendet.",
            outcome:
                'Ein erster Entwurf in einem Satz — und die Integration, die ihn ausliefert, in derselben Sitzung.',
            features: [
                'Läuft auf dem Agenten, den Sie bereits nutzen — das Modell ist die Inferenz',
                'Ein Befehl installiert ihn in jeden skills-fähigen Agenten auf Ihrem Rechner',
                'Jede generierte Vorlage wird schema-validiert und qualitätsgeprüft',
                'Der Live-Modus zeigt und bearbeitet im echten Editor und gleicht ab',
                'Eigene Konverter für die gängigen E-Mail-Builder — alles andere bildet er von Hand auf das Block-Schema ab',
                'Bindet den Editor in Ihre App ein: schlägt die Änderung erst vor und prüft sie dann gegen Ihren laufenden Dev-Server',
                'Analysiert eine fehlerhafte Integration anhand einer Tabelle verifizierter Stolperfallen',
            ],
            docsLabel: 'Agent-Skill-Guide',
            prompts: [
                {
                    label: 'Von Null',
                    text: '„Eine Produkt-Launch-E-Mail für unseren neuen Pro-Tarif — Hero, drei Feature-Abschnitte und ein Button zum Changelog."',
                },
                {
                    label: 'Migrieren',
                    text: '„Importiere diesen Unlayer-Export und baue die reine Bild-Kopfzeile als echten Text neu auf."',
                },
                {
                    label: 'Live verfeinern',
                    text: '„Zeig es live. Der CTA ist zu unauffällig — nimm die Akzentfarbe und rück ihn über die Falz."',
                },
                {
                    label: 'Einbinden',
                    text: '„Binde den Editor in unser Next.js-Admin ein und verbinde Speichern und Laden mit unserer eigenen API."',
                },
                {
                    label: 'Analysieren',
                    text: '„Die Dropdowns des Editors erscheinen hinter dem Modal, in dem er eingebettet ist. Warum?"',
                },
            ],
        },
        logicTags: {
            eyebrow: 'Dynamische Inhalte',
            title: 'Schleifen und Bedingungen mitten im Text',
            description:
                'Registrieren Sie den Kontrollfluss Ihrer Template-Sprache — Liquid, Handlebars, was Sie ohnehin versenden — und Redakteure fügen ihn per Picker ein. Tags erscheinen als gestaltete Pills im Rich Text und gehen unverändert in die Ausgabe.',
            outcome: 'Redakteure schreiben bedingte Texte, ohne Ihre Syntax zu lernen.',
            features: [
                'Umschließt einen Satzteil, während Anzeigebedingungen einen ganzen Block umschließen',
                'Einzelne Tags und Paare zum Öffnen/Schließen, im Picker gruppiert',
                'Ein Paar umschließt die aktuelle Auswahl — kein manuelles Schluss-Tag',
                'Auch in Eingabefeldern: Button-Text, URLs, Alt-Texte',
                'Geht unverändert in das gerenderte MJML',
                'Oder per onRequest-Hook an Ihren eigenen Picker übergeben',
            ],
            docsLabel: 'Logik-Tags-Referenz',
        },
        languages: {
            eyebrow: 'Sprachen',
            title: 'Sprachversionen in einer Vorlage',
            description:
                'Eine Vorlage enthält jede Sprache einer E-Mail: einen gemeinsamen Blockbaum plus Text, Eigenschaftsüberschreibungen wie Links und Bilder und ausgeblendete Blöcke pro Sprache. Autoren wechseln Versionen über das Menü „Sprachen“, sehen in der Sprachleiste und an jedem Block, was fehlt oder veraltet ist, und wo eine Übersetzung fehlt, steht der Text der Standardsprache.',
            outcome: 'Eine E-Mail zu pflegen, in wie vielen Sprachen sie auch verschickt wird.',
            features: [
                'localization.locales listet die Sprachen, die Autoren hinzufügen können; bestehende Vorlagen brauchen keine Migration',
                'Die Struktur ist gemeinsam: Hinzufügen, Verschieben oder Löschen eines Blocks ändert jede Sprache',
                'Eine Übersetzung eines älteren Standardtexts ist „Veraltet“, bis ein Autor sie erneut übersetzt, beibehält oder den Standardtext verwendet',
                'renderToMjml(content, { locale }), editor.toHtml({ locale }) und template-tools render --locale rendern eine Sprache, mit ihrem lang und dir',
                '@templatical/quality meldet localization.untranslated, localization.stale und localization.merge-tags-differ, und template-tools validate --locale prüft sie in der CI',
                'template-tools strings export und strings import tauschen die Texte einer Sprache als JSON mit einem Translation-Management-System aus; XLIFF und CSV werden nicht unterstützt',
                'Die Importer für Beefree, Unlayer und Topol übernehmen die Sprachen der Quelle',
                'Kommentare speichern ihre Sprache; der Versionsverlauf gilt pro Vorlage, und die Spaltenstruktur kann sich zwischen Sprachen nicht unterscheiden',
                'Die Sprache der Editor-Oberfläche, init({ uiLocale }), ist unabhängig von den Sprachen der Vorlage',
            ],
            docsLabel: 'Guide zu lokalisierten Vorlagen',
        },
        previewResolution: {
            eyebrow: 'Vorschau',
            title: 'Vorschauen mit echten Daten, aufgelöst von Ihrem Backend',
            description:
                'Der Editor erkennt Merge- und Logik-Tags — er wertet sie nie aus. Übergeben Sie einen resolvePreview-Callback, und was ohnehin Ihre Sendungen rendert, rendert auch Ihre Vorschauen: Zweige ausgewertet, Daten eingesetzt.',
            outcome:
                'Eine Vorschau, die der zugestellten E-Mail per Konstruktion entspricht statt sie anzunähern.',
            features: [
                'Ihre Engine, Ihre Daten, Ihre Template-Sprache — nichts im Browser nachzubauen',
                'Wertet Logik aus, die Beispielwerte strukturell nicht können — Bedingungen fallen auf den zutreffenden Zweig zusammen',
                'Löst im Testversand-Dialog für den ausgewählten Empfänger auf',
                'Reine Anzeige — aufgelöste Inhalte erreichen nie getContent(), Export oder einen Versand',
                'Fällt bei Ausfall des Resolvers sichtbar auf die unaufgelöste Vorlage zurück, nie auf eine leere Vorschau',
                'Läuft nie während der Bearbeitung — im Editor steht immer das Tag, das Sie eingefügt haben',
            ],
            docsLabel: 'Guide zur Vorschau-Darstellung',
        },
        testEmail: {
            eyebrow: 'Zustellung',
            title: 'Testversand über Ihre eigene Infrastruktur',
            description:
                'Nutzer schicken sich die Vorlage, die sie gerade bearbeiten, selbst zu — und sie geht über Ihren ESP, Ihre Domain, Ihre Reputation raus. Der Editor liefert Auslöser, Dialog, Vorschau und Sendezustände. Sie implementieren eine Methode.',
            outcome:
                'Eine echte Posteingangs-Prüfung, bevor etwas in eine Kampagne geht — ohne Anbieter dazwischen.',
            features: [
                'Eine send-Methode ist die gesamte Integration',
                'Ohne den Schlüssel fehlt das Feature vollständig — kein Button, kein geladener Code',
                'Der Dialog zeigt genau das, was versendet wird — Desktop oder Mobil',
                'Anzeigebedingungen werden berücksichtigt, die Vorschau zeigt nie Inhalte, die der Empfänger nicht bekommt',
                'Eine Empfängerliste formt das Feld um — Freitext, schreibgeschützt oder Auswahlliste',
                'Mit einer Fehlermeldung abbrechen: sie erscheint inline, der Dialog bleibt für einen neuen Versuch offen',
            ],
            docsLabel: 'Testversand-Referenz',
        },
        media: {
            eyebrow: 'Medien',
            title: 'Eine Medien-Bibliothek, in Ihrem eigenen Speicher',
            description:
                'Der Editor liefert den Picker — Durchsuchen auf Bildfeldern, Video-Vorschaubildern und Bildfeldern in Custom Blocks, Drag-and-Drop-Upload, Zuschneiden, Ordner, Suche. Den Speicher stellen Sie. `list` ist die einzige Pflichtmethode; die übrigen neun schalten Sie einzeln frei oder verweigern sie.',
            outcome:
                'Eine Medien-Bibliothek, die Ihre Nutzer füllen — vollständig in Ihrem eigenen Speicher.',
            features: [
                'Provider mit zehn Mitgliedern — nur `list` darf nicht `false` sein',
                'Durchsuchen-Button erscheint auf Bildfeldern, Video-Vorschaubildern und Bildfeldern in Custom Blocks',
                'Ein Drop ruft `create` direkt auf — das Modal öffnet sich nicht, und dessen Liste bleibt unangetastet',
                'Bei jeder Mutation false übergeben, und der Editor blendet dieses Bedienelement aus, statt es zu deaktivieren',
                'Ordner kommen als flache Liste zurück — die UI verschachtelt sie über `parentId`',
                'Mitgelieferter browserlokaler Provider für Demos — eine Zeile, kein Backend',
                '`media.onRequest` ist eine eigene Schnittstelle, nicht dieser Speicher — sind beide gesetzt, gewinnt der Callback',
            ],
            docsLabel: 'Medien-Referenz',
        },
        ai: {
            eyebrow: 'KI',
            title: 'KI im Editor, mit Ihrem eigenen Modell',
            description:
                'Übergeben Sie einen KI-Provider, und der Editor erhält den KI-Assistenten, einen Chat, der die Vorlage mit einem Rückgängig-Schritt pro Anfrage bearbeitet und Bilder und PDFs als Anhänge annimmt; „Mit KI umformulieren“ in der Absatz-Werkzeugleiste, mit einer Vorgabe zum Übersetzen; „Mit KI beheben“ für Lint-Befunde; und „Alt-Text schreiben“ für ein Bild oder für viele auf einmal. Ihr Backend ruft das Modell auf, mit Ihren Schlüsseln und Ihren Vereinbarungen zur Datenverarbeitung.',
            outcome:
                'Die KI des Editors, mit dem Modell, den Schlüsseln und den Bedingungen, die Sie schon haben.',
            features: [
                'Aus @templatical/ai-kit (MIT): createHttpAiProvider spricht mit Ihrem Backend über ein dokumentiertes REST- und Server-Sent-Events-Protokoll, und das Server-Kit bringt die Prompts, das Tool apply_operations und die Bearbeitungsschleife für jede Fetch-API-Laufzeit mit',
                'Modell-Adapter: createAnthropicAdapter, createOpenAiAdapter (Chat Completions) und createVercelAdapter (ein AI-SDK-Modell oder eine Gateway-Modell-ID, ausgeführt mit streamText), aus @templatical/ai-kit/adapters/anthropic, /openai und /vercel. Jeder nimmt Bilder, PDFs und Bild-URLs an; beim Vercel-Adapter hängt die PDF-Unterstützung von Ihrem AI-SDK-Provider-Paket ab',
                'Anthropic und OpenAI nehmen einen Client, den Sie selbst erzeugen, daher liest der Adapter keine Umgebungsvariablen und hält keine Schlüssel: Ein Anthropic-Client darf eine eigene baseURL setzen, und OpenAI nimmt auch new AzureOpenAI() oder jeden OpenAI-kompatiblen Chat-Completions-Endpunkt über baseURL. Das SDK des jeweiligen Anbieters ist ein optionaler Peer: Installieren Sie das für den Adapter, den Sie importieren, sonst wird nichts installiert. Jedes andere Modell binden Sie über AiModelAdapter an',
                'Mit aktivierten Anhängen öffnet „Aus Screenshot oder PDF importieren“ auf der leeren Arbeitsfläche den KI-Assistenten mit den Dateien und einer vorausgefüllten Anfrage; gesendet wird erst, wenn die Person sie abschickt',
                'Optionaler gespeicherter Verlauf, dessen Rückgängig und Wiederholen Ihr Backend ausführt; ohne ihn lebt der Chat für die Sitzung im Speicher',
                'Konformitätstests prüfen Ihren Provider und Ihre Routen; ein Eval-Set misst Ihr Modell bei Bearbeitungen, Anhängen, Lint-Korrekturen und Alt-Texten',
                '„Mit KI beheben“ und „Alt-Text schreiben“ brauchen @templatical/quality mit aktiviertem Linting',
                'In einer Sprachansicht bearbeitet jede KI-Funktion diese Sprache; die Übersetzen-Vorgabe von „Mit KI umformulieren“ übersetzt einen Absatz, ganze Sprachversionen laufen über den Übersetzungs-Provider',
                'Vorlage, Merge-Tags und Anfragen gehen an das Modell, das Sie aufrufen',
            ],
            docsLabel: 'KI-Referenz',
        },
        translation: {
            eyebrow: 'Übersetzung',
            title: 'Übersetzung über Ihren eigenen Provider',
            description:
                'Übergeben Sie einen TranslationProvider, ein beliebiges Objekt mit einer translate-Methode, und die Sprachleiste erhält „Übersetzen“. Es schickt die fehlenden und veralteten Felder einer Version an Ihr Backend, das ein LLM, DeepL oder ein Translation-Management-System aufrufen kann. Merge-Tags, Logik-Tags und geschützte Begriffe reisen als nummerierte Platzhalter, und ein zurückgegebenes Feld wird nur übernommen, wenn jeder Platzhalter zurückkommt.',
            outcome:
                'Übersetzung mit dem Dienst, den Schlüsseln und den Bedingungen, die Sie schon haben.',
            features: [
                'Eine Methode und kein zusätzliches Paket: translate(request, signal) gibt die übersetzten Felder zurück, und ein ausgelassenes Feld behält seinen bisherigen Wert',
                '„Übersetzen“ schickt nur die Lücken, aktuelle Übersetzungen und manuelle Änderungen bleiben also erhalten; „Alles erneut übersetzen…“ ersetzt sie nach einer Bestätigung',
                'Optional, aus @templatical/ai-kit (MIT): createHttpTranslationProvider im Browser; readTranslationRequest und translateFields auf dem Server, die einen beliebigen AiModelAdapter nutzen und ein fehlgeschlagenes Feld einmal reparieren',
                'Höchstens 50 Felder und 20.000 Zeichen pro Aufruf; bei content_too_large halbiert der Editor den Stapel und versucht es erneut',
                'localization.doNotTranslate schützt bis zu 500 Begriffe, etwa Markennamen, mit derselben exakten Prüfung',
                'HTML-Blöcke, leere Standardwerte und ausgeblendete Blöcke werden nicht gesendet; HTML-Blöcke übersetzen Sie von Hand',
                'Das Kit enthält außerdem runTranslationConformance, das jeden Provider prüft, und createMockTranslationProvider, das für Demos und Tests aus Aufzeichnungen antwortet',
                'Betreffzeilen sind nicht Teil der Vorlage: Übersetzen Sie sie mit demselben Provider und speichern Sie sie in Ihren eigenen Daten',
                'Die Felder und das Sprachpaar gehen an den Dienst, den Ihr Backend aufruft',
            ],
            docsLabel: 'Übersetzungs-Referenz',
        },
        mjmlOutput: {
            eyebrow: 'Ausgabe',
            title: 'JSON rein, MJML raus',
            description:
                'Vorlagen sind portables JSON, das Sie speichern, wo Sie möchten. Die Ausgabe ist MJML, gerendert von einem Paket, das Sie installieren — im Browser, auf Ihrem Server, in einem Queue-Worker. Kein gehosteter Render-Dienst liegt dazwischen.',
            outcome:
                'Die Ausgabe gehört Ihnen. Versenden Sie über jeden Anbieter, so lange Sie möchten.',
            features: [
                'MJML ist ein offener Standard mit Implementierungen in mehreren Sprachen',
                'Rendern im Browser, auf Ihrem Server oder in einem Hintergrund-Job',
                'Custom Blocks werden über einen Callback aufgelöst, den Sie bereitstellen',
                'Der Renderer stellt von sich aus keine Netzwerkanfragen — keine Render-API, keine Kosten pro Rendering',
                'Der Renderer ist MIT-lizenziert und wird separat installiert',
                'Kein `render`-Schlüssel nötig für `toMjml()` — einen ergänzen Sie für `toHtml()` oder um die Umwandlung in Ihr Backend zu verlagern',
            ],
            docsLabel: 'So funktioniert das Rendering',
        },
        programmaticTemplates: {
            eyebrow: 'Headless',
            title: 'Vorlagen ohne Editor bauen',
            description:
                'Jeder Blocktyp hat eine Factory-Funktion im Types-Paket — MIT, kein Editor, kein DOM. Stellen Sie eine Vorlage im Skript zusammen, legen Sie eine Startbibliothek an oder generieren Sie eine pro Kunde aus Ihren eigenen Daten.',
            outcome: 'Vorlagen als Daten — per Code so einfach erzeugt wie von Hand.',
            features: [
                'Eine Factory pro Blocktyp, jede mit sinnvollen Standardwerten',
                'Die Factories erzeugen die IDs, der Inhalt ist also konstruktionsbedingt valide',
                'Läuft überall — Build-Skript, Server, Queue-Worker, Test',
                'Erzeugt dasselbe JSON, das der Editor liest und schreibt',
                'MIT-lizenziert und ohne Laufzeit-Abhängigkeiten',
            ],
            docsLabel: 'Guide zu programmatischen Vorlagen',
        },
        supporting: {
            eyebrow: 'Die Essentials',
            headline: 'Grundlagen für Integration und Bearbeitung',
            subheadline:
                'Einsatzbereites Mounting, framework-unabhängig, jede Sprache, die Sie brauchen. Plus die Politur — Dark Mode, Rückgängig/Wiederholen, responsive Vorschau.',
        },
        supportingItems: {
            blocks: {
                title: 'Blöcke von Anfang an',
                description:
                    'Zwölf Blocktypen zum Hineinziehen — Titel, Absatz, Bild, Button, Section, Trennlinie, Abstand, Social-Icons, Menü, Tabelle, Video und rohes HTML — plus alle eigenen Typen, die Sie registrieren.',
            },
            framework: {
                title: 'Framework-Integration ohne Aufwand',
                description:
                    'Ein init()-Aufruf zum Einbinden, einer zum Entfernen. Erstklassige Beispiele für React, Vue, Svelte, Angular und Vanilla JS.',
            },
            darkMode: {
                title: 'Dark Mode',
                description:
                    'Erstklassiger Dark Mode mit Auto-Erkennung oder manuellem Umschalter. Beide Themes sind durchdacht, kein Nachgedanke.',
            },
            i18n: {
                title: 'Internationalisierung',
                description:
                    'Eingebaute Übersetzungen für Editor und Medien-Bibliothek: Englisch, Deutsch, Portugiesisch (BR), Spanisch, Katalanisch, Französisch, Niederländisch, Japanisch, Dänisch, Polnisch, Rumänisch, Russisch und Türkisch. Für jede weitere Sprache genügt eine Datei.',
            },
            undoRedo: {
                title: 'Rückgängig / Wiederholen',
                description:
                    'Vollständiger Verlauf. Debounced, um schnelle Änderungen zu sinnvollen Undo-Schritten zu gruppieren.',
            },
            responsivePreview: {
                title: 'Responsive Vorschau',
                description:
                    'Wechseln Sie Desktop-, Tablet- und Mobile-Ansichten, um zu sehen, wie jede E-Mail auf jedem Gerät rendert.',
            },
        },
        migration: {
            eyebrow: 'Migration',
            title: 'Schon in einem anderen Editor? Bringen Sie Ihre Vorlagen mit.',
            description:
                'Ein Importer je Quellformat — Hosted-Editoren plus rohes HTML und MJML. Kostenlos, quelloffen, MIT, kein manuelles Nachbauen und kein Vendor-Lock-in.',
            features: [
                'Gespeicherte Editor-Dokumente direkt importieren, ohne Zwischenexport',
                'Rohes HTML konvertieren — Mailchimp, SendGrid, handgeschrieben',
                'Automatisches Block-Mapping und Stil-Erhalt',
                'Jeder Konverter meldet, was manuell geprüft werden sollte',
            ],
            cta: 'Alle Importer ansehen',
        },
        cta: {
            eyebrow: 'Loslegen',
            headline: 'Wählen Sie Ihren Startpunkt.',
            install: {
                title: 'SDK installieren',
                description:
                    'Paket hinzufügen, mit einem init()-Aufruf einbinden, ausliefern. Erstklassige Beispiele für jedes große Framework.',
                cta: 'Zur Installationsanleitung',
            },
            migrate: {
                title: 'Vorlagen migrieren',
                description:
                    'Schon in einem Hosted-Editor — oder mit einem Ordner voller HTML-E-Mails? Importieren Sie sie mit automatischem Block-Mapping, ohne manuelles Nachbauen.',
                cta: 'Importer ansehen',
            },
        },
    },
    importers: {
        meta: {
            title: 'Vorlagen-Importer — Templatical',
            description:
                'Kostenlose, MIT-lizenzierte Konverter wandeln Ihre Vorlagen aus {importers} in Templatical-JSON um.',
        },
        hero: {
            eyebrow: 'Migration',
            headline: 'Bringen Sie Ihre Vorlagen mit.',
            subheadline:
                'Kostenlose, MIT-lizenzierte Konverter — Hosted-Editoren plus rohes HTML und MJML. Jeder liest, was Ihr aktuelles Tool ohnehin gespeichert hat, und liefert Templatical-JSON samt Bericht über alles, was manuell geprüft werden sollte.',
        },
        shared: {
            licence: {
                title: 'MIT-lizenziert',
                description:
                    'Jeder Importer ist MIT-lizenziert. Nutzen Sie ihn im Build-Schritt, im Backend oder in einem einmaligen Migrationsskript.',
            },
            scoped: {
                title: 'Ein Paket je Quelle',
                description:
                    'Installieren Sie nur den Konverter, den Sie brauchen. Keiner zieht den Editor mit.',
            },
            runtime: {
                title: 'Browser oder Server',
                description:
                    'Kein DOM und keine Node-spezifischen APIs. Führen Sie einen Konverter im Migrationsskript aus, hinter einem Endpunkt oder im Browser, wenn ein Nutzer seinen Export hochlädt.',
            },
            report: {
                title: 'Ein Bericht, nicht nur Ausgabe',
                description:
                    'Jeder liefert Ihre Vorlage plus einen Bericht darüber, was sauber konvertiert wurde, was angenähert wurde und was auf HTML zurückgefallen ist.',
            },
        },
        groups: {
            hosted: {
                title: 'Aus einem Hosted-Editor',
                description:
                    'Diese lesen das Dokument, das Ihr aktueller Editor ohnehin speichert — kein Zwischenschritt zum Nachbauen.',
            },
            markup: {
                title: 'Aus Markup',
                description: 'Sie haben die E-Mail bereits als Quelltext? Diese nehmen ihn direkt.',
            },
        },
        transmuter: {
            label: 'Konvertierung live',
            tablist: 'Quellformat wählen',
            sourceCaption: 'Was {name} gespeichert hat',
            sourceCaptionMarkup: '{name}, das Sie bereits geschrieben haben',
            targetCaption: 'Templatical-JSON',
            pause: 'Konvertierung anhalten',
            play: 'Konvertierung fortsetzen',
            excerpt:
                'Ausschnitt aus einem echten Lauf von {pkg} gegen die eigene Test-Fixture des Konverters.',
            report: {
                blocks: '{count} Blöcke',
                converted: '{count} konvertiert',
                approximated: '{count} angenähert',
                htmlFallback: '{count} als HTML behalten',
                skipped: '{count} übersprungen',
                clean: 'Keine Warnungen.',
            },
        },
        guideCta: 'Migrationsanleitung',
        copyLabel: 'Kopieren',
        copiedLabel: 'Kopiert',
        copyAriaLabel: 'Installationsbefehl für den {name}-Importer kopieren',
        playground: {
            eyebrow: 'Vor der Installation',
            headline: 'Sie haben einen Export zur Hand?',
            description:
                'Der Playground führt alle {count} Konverter direkt im Browser aus, mit einem Tab je Quelle. Legen Sie Ihre Datei hinein und sehen Sie das Ergebnis, bevor Sie irgendwo ein Paket hinzufügen.',
            cta: 'Playground öffnen',
        },
        missing: {
            eyebrow: 'Etwas fehlt',
            headline: 'Sie nutzen einen Editor, der hier fehlt?',
            description:
                'Eröffnen Sie eine Diskussion mit einem Beispiel-Export. Die Konverter sind MIT-lizenziert und liegen im SDK-Repository — einen weiteren beizusteuern ist ein Beitrag wie jeder andere.',
            cta: 'Diskussion starten',
        },
        footnote: {
            freshness:
                'Die Konverter folgen dem SDK-Release, mit dem sie ausgeliefert werden. Quell-Editoren ändern ihre Exportformate mit der Zeit — wenn einer davon nicht mehr liest, was Ihr Editor erzeugt, eröffnen Sie ein Issue und wir korrigieren den Konverter.',
            trademark:
                '{products} sind Marken ihrer jeweiligen Inhaber. Templatical steht mit keinem von ihnen in Verbindung und wird von keinem unterstützt oder gesponsert — ihre Namen dienen hier allein dazu, das Quellformat zu benennen, das der jeweilige Konverter liest.',
        },
    },
    alternatives: {
        topol: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Topol Plugin — Templatical',
                description:
                    'Ein belegter Direktvergleich: Preise pro Nutzer, domaingebundene API-Schlüssel, wer den Editor betreibt und woran die Ausgabe hängt.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Topol Plugin',
                subheadline:
                    'Beide bringen einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt. Die verbleibenden Unterschiede sind, wer den Editor betreibt, ob Ihre Rechnung mit Ihren Nutzern wächst und wem die Ausgabe gehört. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Topol Plugin',
                colFeature: 'Merkmal',
                colThem: 'Topol Plugin',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    pricing: {
                        label: 'Preise',
                        us: 'Kostenlos, in jeder Ausbaustufe',
                        them: '14 Tage Testphase, danach 70, 140 oder 300 $ pro Monat',
                    },
                    users: {
                        label: 'Endnutzer-Limits',
                        us: 'Keine. Der Editor kennt und zählt Ihre Nutzer nicht.',
                        them: '50, 100 oder 500 Nutzer enthalten; weitere Nutzer sind mit 1,60, 1,40 und 0,70 $ angegeben. Topol zählt eindeutige userId-Werte innerhalb eines Abrechnungszeitraums',
                    },
                    domains: {
                        label: 'Domain-Bindung',
                        us: 'Keine. Betreiben Sie ihn, wo Sie möchten.',
                        them: 'Der API-Schlüssel ist an angegebene Domains gebunden und funktioniert auf keiner anderen',
                    },
                    hosting: {
                        label: 'Wer den Editor betreibt',
                        us: 'Sie. Der Editor liegt in Ihrem Bundle und läuft in Ihrer Seite',
                        them: 'Topol. Das npm-Paket lädt zur Laufzeit deren Loader-Skript nach',
                    },
                    activation: {
                        label: 'Aktivierung zur Laufzeit',
                        us: 'Keine. Kein API-Schlüssel, keine Domain-Bindung, kein Aufruf an uns.',
                        them: 'Ein API-Schlüssel, gebunden an Ihre registrierten Domains',
                    },
                    whiteLabel: {
                        label: 'White-Labeling',
                        us: 'Standard. Es gibt kein Branding zu entfernen.',
                        them: 'In jedem Tarif enthalten',
                    },
                    customBlocks: {
                        label: 'Eigene Blöcke',
                        us: 'Unbegrenzt, in Ihrem eigenen Code definiert',
                        them: 'Im Business-Tarif (300 $/Monat) und höher',
                    },
                    storage: {
                        label: 'Bildspeicher',
                        us: 'Ihrer. Der Editor ruft Ihren media.onRequest-Hook auf.',
                        them: 'Unbegrenzt, von ihnen gehostet; eigener Cloud-Speicher in höheren Tarifen',
                    },
                    frameworks: {
                        label: 'Framework-Unterstützung',
                        us: 'Ein init()-Aufruf — React, Vue, Svelte, Angular und Vanilla JS',
                        them: 'Offizielle Pakete für reines JavaScript oder TypeScript, React, Vue, Svelte und Angular',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Mehrsprachige Vorlagen ab dem Business-Tarif (300 $/Monat), mit KI-Übersetzung einer ganzen Vorlage oder eines Blocks',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                        them: 'Das Loader-Paket ist Apache-2.0; der davon geladene Editor ist nicht veröffentlicht',
                    },
                    licence: {
                        label: 'Lizenz',
                        us: 'MIT',
                        them: 'Kommerzielles Abonnement',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        us: 'MJML und JSON',
                        them: 'HTML und deren eigenes JSON. MJML ist ihre interne Render-Engine, nicht etwas, das Sie erhalten',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Topol Plugin, wenn',
                us: {
                    cost: 'Der Editor nicht pro Endnutzer abgerechnet werden soll. Templatical rechnet sie nicht ab.',
                    domains:
                        'Sie den Editor auf mehr als einer Domain betreiben oder auf Domains, die Sie nicht vorab registrieren können.',
                    ownership:
                        'Der Editor in Ihrem eigenen Bundle laufen soll, statt zur Laufzeit von einem Anbieter-Loader nachgeladen zu werden.',
                    output: 'Sie das exportierte Artefakt besitzen wollen. Templatical liefert Ihnen MJML — einen offenen Standard mit einer MIT-lizenzierten Implementierung, die Sie selbst betreiben können; Topol kompiliert intern über MJML, liefert Ihnen aber HTML und eigenes JSON.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                },
                them: {
                    operated:
                        'Sie den Editor lieber von jemand anderem betreiben lassen, inklusive Hosting und Verfügbarkeit.',
                    storage:
                        'Sie Bildspeicher mitgeliefert haben wollen. Topol hostet ihn für Sie; die Medien-Bibliothek von Templatical verwendet einen Provider, den Sie auf Ihrem eigenen Backend implementieren.',
                    comments:
                        'Sie Kommentare zu Vorlagen direkt im Editor wollen, ohne dafür etwas bauen zu müssen. Topol bietet das ab dem Business-Tarif (300 $/Monat); Templatical liefert Kommentare als Provider, den Sie gegen Ihren eigenen Speicher und Ihre Identitäten implementieren.',
                    templates:
                        'Sie eine fertige Vorlagen-Bibliothek wollen, mit der Ihre Nutzer sofort starten können.',
                    support:
                        'Sie einen kommerziellen Anbieter hinter dem Editor wollen, mit E-Mail-Support zu Geschäftszeiten, statt eines Open-Source-Projekts.',
                },
            },
            close: {
                headline: 'Probieren Sie es aus, bevor Sie all das abwägen',
                body: 'Der Playground startet den echten Editor ohne Anmeldung. Wenn er nicht zu Ihrem Produkt passt, ist der Rest ohnehin belanglos.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Topol-Migrationsanleitung',
            },
            footnote: {
                verified:
                    "Geprüft am 19. November 2026 gegen {'@'}topol.io/editor 0.3.0 in der auf npm veröffentlichten Fassung sowie gegen die an diesem Tag auf topol.io/pricing angegebenen Tarife. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website. Die Zeile zu Sprachversionen wurde am 19. November 2026 gegen deren Dokumentation zu mehrsprachigen Vorlagen und zur Vorlagenübersetzung sowie die Tarife auf topol.io/pricing geprüft.",
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Topol ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Topol Plugin laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        grapesjs: {
            meta: {
                title: 'Templatical vs. GrapesJS — E-Mail-Editor oder Web-Builder-Framework',
                description:
                    'Ein belegter Vergleich eines Open-Source-E-Mail-Editor-SDKs mit einem Open-Source-Web-Builder-Framework mit E-Mail-Plugins.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Templatical und GrapesJS veröffentlichen beide ihren Quellcode',
                subheadline:
                    'Beide sind kostenlos, beide laufen in Ihrem eigenen Bundle, und beide können MJML ausgeben; die Lizenzen unterscheiden sich, wie die Tabelle zeigt. Die eigentliche Frage ist, ob Sie einen E-Mail-Editor wollen oder ein Framework, auf dem Sie einen bauen. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. GrapesJS',
                colFeature: 'Merkmal',
                colThem: 'GrapesJS',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    cost: {
                        label: 'Kosten',
                        us: 'Kostenlos',
                        them: 'Kostenlos — genauso',
                    },
                    licence: {
                        label: 'Lizenz',
                        us: 'MIT',
                        them: 'BSD-3-Clause — ebenso freizügig wie MIT',
                    },
                    runs: {
                        label: 'Wer den Editor betreibt',
                        us: 'Sie, in Ihrem eigenen Bundle',
                        them: 'Sie, in Ihrem eigenen Bundle — genauso',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                        them: 'Vollständiger Quellcode in einem öffentlichen Repository — genauso',
                    },
                    builtFor: {
                        label: 'Gebaut für',
                        us: 'E-Mails, und sonst nichts',
                        them: 'Allgemeines Web-Building — Seiten, Apps, beliebige HTML-Dokumente; Newsletter sind einer der beworbenen Einsatzzwecke',
                    },
                    emailSupport: {
                        label: 'E-Mail-Unterstützung',
                        us: 'Nativ. Das Blockmodell ist das E-Mail-Modell.',
                        them: 'Über grapesjs-mjml — ein offizielles Plugin aus der GrapesJS-Organisation, das 20 MJML-Komponenten abdeckt',
                    },
                    output: {
                        label: 'MJML-Ausgabe',
                        us: 'Eingebaut, über den MIT-Renderer',
                        them: 'Über das Plugin grapesjs-mjml verfügbar',
                    },
                    mergeTags: {
                        label: 'Merge-Tags',
                        us: 'Eingebaut — Picker, Live-Labels, austauschbare Syntax',
                        them: 'Bauen Sie selbst',
                    },
                    conditions: {
                        label: 'Anzeigebedingungen',
                        us: 'Eingebaut, mit Live-Vorschau',
                        them: 'Bauen Sie selbst',
                    },
                    savedBlocks: {
                        label: 'Wiederverwendbare gespeicherte Blöcke',
                        us: 'Eingebaut, über einen Speicher-Provider, den Sie stellen',
                        them: 'Der Block Manager ist eine von Entwicklern definierte Palette; dass Endnutzer eigene Gruppen speichern, bauen Sie selbst',
                    },
                    testSend: {
                        label: 'Testversand',
                        us: 'Eingebaut, über einen Provider, den Sie stellen',
                        them: 'Bauen Sie selbst',
                    },
                    linting: {
                        label: 'Qualitätsprüfung für Vorlagen',
                        us: 'MIT-Qualitäts-Linter: Barrierefreiheit, Struktur, Links, Zustellbarkeitsmuster (keine Posteingangsprognose) und E-Mail-Client-Kompatibilität',
                        them: 'Bauen Sie selbst',
                    },
                    clientCompat: {
                        label: 'E-Mail-Client-Kompatibilität',
                        us: 'MJML für erzeugtes Markup; caniemail-Prüfungen für selbst verfasstes HTML/CSS; Größenprüfung des kompilierten HTML für Gmail-Clipping',
                        them: 'Genauso, über grapesjs-mjml — es kompiliert ebenfalls mit MJML',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Bauen Sie selbst. Das I18n-Modul übersetzt die Oberfläche des Editors, nicht den Inhalt der E-Mail',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Keines von beiden ist die günstige Option — beide sind kostenlos. Es geht darum, wofür Sie Entwicklungszeit ausgeben wollen. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, nehmen Sie GrapesJS; dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'GrapesJS, wenn',
                us: {
                    purpose:
                        'Sie gezielt einen E-Mail-Editor bauen und wollen, dass die E-Mail-spezifischen Funktionen bereits existieren.',
                    features:
                        'Sie Merge-Tags, Anzeigebedingungen, gespeicherte Blöcke, Testversand und Barrierefreiheits-Prüfung wollen, ohne jedes davon selbst zu bauen.',
                    previews:
                        'Sie E-Mail-spezifische Vorschauen wollen — mobil und Desktop, Dark Mode, Merge-Tags mit Beispielwerten aufgelöst — statt einer generischen Canvas-Vorschau.',
                    dropIn: 'Sie einen init()-Aufruf zum Einbinden wollen statt einer Canvas, um die herum Sie einen Editor bauen.',
                    defaults:
                        'Sie sinnvolle E-Mail-Voreinstellungen ab Werk wollen statt eines leeren Frameworks zum Konfigurieren.',
                },
                them: {
                    scope: 'Sie mehr als E-Mails brauchen — Landingpages, App-Oberflächen, beliebige HTML-Dokumente. Templatical macht E-Mails und sonst nichts.',
                    freedom:
                        'Sie Layout-Freiheit jenseits von MJML wollen und die Client-Unterstützung Ihrer eigenen Ausgabe selbst prüfen können.',
                    licence: 'Ihre Rechtsabteilung BSD-3-Clause gegenüber MIT bevorzugt.',
                    control:
                        'Sie das Editor-Framework selbst kontrollieren wollen statt ein fertiges Produkt zu nutzen.',
                    reuse: 'Sie GrapesJS bereits anderswo einsetzen und lieber einen Editor über alle Oberflächen hinweg hätten.',
                },
            },
            close: {
                headline: 'Auf grapesjs-mjml? Nehmen Sie Ihre Vorlagen mit',
                body: 'Wenn Ihr GrapesJS-Setup bereits MJML ausgibt, ist das genau das Format, in dem Templatical nativ arbeitet — eine Evaluierung kann also mit Ihren echten Designs starten.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur MJML-Migrationsanleitung',
            },
            footnote: {
                verified:
                    'Geprüft am 19. November 2026 gegen grapesjs 0.23.9 und grapesjs-mjml 1.0.8 in den auf npm veröffentlichten Fassungen sowie gegen die I18n-Dokumentation auf grapesjs.com. Diese Seite vergleicht das Open-Source-Framework; GrapesJS vertreibt zusätzlich Studio SDK, das veröffentlichte Tarife auf grapesjs.com/sdk/pricing hat und hier nicht verglichen wird. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website.',
                notDocumented:
                    '„Bauen Sie selbst“ heißt, dass die Funktion nicht ab Werk mitgeliefert wird — nicht, dass sie schwierig oder nicht unterstützt wäre. GrapesJS ist ein Framework, und darauf zu bauen ist der Sinn der Sache.',
                trademark:
                    'GrapesJS ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was GrapesJS laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        chamaileon: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Chamaileon SDK — Templatical',
                description:
                    'Ein belegter Direktvergleich: doppelte Abrechnung nach Nutzern und Exporten, ein Editor im iframe, Pflicht-Token und woran die Ausgabe hängt.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Chamaileon SDK',
                subheadline:
                    'Beide bringen einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt. Chamaileon betreibt seinen Editor in einem iframe, den es selbst ausliefert, rechnet Nutzer und Exporte gleichzeitig ab und braucht zum Start ein Token. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Chamaileon SDK',
                colFeature: 'Merkmal',
                colThem: 'Chamaileon SDK',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    pricing: {
                        label: 'Preise',
                        us: 'Kostenlos, in jeder Ausbaustufe',
                        them: 'Kostenloser Starter, danach Standard ab 200 $ pro Monat oder Scale ab 600 $ pro Monat, dazu Enterprise',
                    },
                    metering: {
                        label: 'Was abgerechnet wird',
                        us: 'Nichts. Kein Zähler für Nutzer, Vorlagen oder Exporte.',
                        them: 'Zwei Zähler gleichzeitig — monatlich aktive Nutzer und Generator-Aufrufe',
                    },
                    users: {
                        label: 'Monatlich aktive Nutzer',
                        us: 'Unbegrenzt',
                        them: '10 in Starter, 200 in Standard, 1.000 in Scale',
                    },
                    exports: {
                        label: 'Export-Grenzen',
                        us: 'Keine. Rendern Sie so oft Sie möchten.',
                        them: 'Generator-Aufrufe: 100, 500 oder 15.000 pro Monat. Jeder HTML-Export zählt als einer, und sie rechnen mit 2–3 pro Kampagne für Review und QA',
                    },
                    mount: {
                        label: 'Wie er eingebunden wird',
                        us: 'In Ihrer Seite, in einem Shadow Root, den Sie kontrollieren',
                        them: 'In einem iframe, den sie ausliefern, nach dem Laden der Konfiguration von ihren Servern',
                    },
                    activation: {
                        label: 'Aktivierung zur Laufzeit',
                        us: 'Keine. Kein Token, kein Konfigurations-Abruf, kein Aufruf an uns.',
                        them: 'Ein Access-Token, das Sie erzeugen und etwa alle 24 Stunden erneuern',
                    },
                    whiteLabel: {
                        label: 'White-Labeling',
                        us: 'Standard. Es gibt kein Branding zu entfernen.',
                        them: 'In jedem Tarif enthalten',
                    },
                    headless: {
                        label: 'Headless-Rendering',
                        us: 'Der MIT-Renderer läuft überall, ohne Dienst und ohne Limit',
                        them: 'Über deren API verfügbar; jeder Export zählt gegen die Generator-Aufrufe',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Nicht dokumentiert. Die Aktion „Translate to other language“ des AI-Assistant-Add-ons ersetzt den Inhalt an Ort und Stelle, über einen Hook, den Sie implementieren',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                        them: 'Der npm-Shim steht unter eigenen Bedingungen; der davon geladene Editor ist nicht veröffentlicht',
                    },
                    licence: {
                        label: 'Lizenz',
                        us: 'MIT',
                        them: 'Kommerzielles Abonnement',
                    },
                    countdown: {
                        label: 'Countdown-Timer',
                        us: 'Ja, mit Ihrem eigenen Bilddienst',
                        them: 'Kein eingebauter Timer; die Anleitung fügt ein Drittanbieter-GIF als Bild ein',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        us: 'MJML und JSON',
                        them: 'HTML und deren eigenes JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Chamaileon SDK, wenn',
                us: {
                    metering:
                        'Sie nicht zwei Zähler laufen haben wollen — einen dafür, wie viele Menschen den Editor öffnen, und einen für jeden Export.',
                    mount: 'Der Editor in Ihrer eigenen Seite laufen und mit Ihren eigenen Tokens gestaltbar sein soll, statt in einem fremd ausgelieferten iframe.',
                    ownership:
                        'Der Editor ohne Token und ohne Konfigurations-Abruf bei Dritten starten muss.',
                    output: 'Sie portable Ausgabe wollen. Templatical exportiert MJML — einen offenen Standard mit einer MIT-lizenzierten Implementierung, die Sie selbst betreiben können.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                },
                them: {
                    modular:
                        'Sie die Bestandteile einzeln einbetten wollen — Editor, Vorschau, Galerie, Variablen-Editor — statt einer einzigen Editor-Komponente.',
                    brand: 'Sie viele Marken verwalten und ein Brand-Design-System wollen, das Schriften, Farben und Logos über alle hinweg durchsetzt.',
                    operated:
                        'Sie den Editor lieber von jemand anderem betreiben lassen, inklusive Hosting und Verfügbarkeit.',
                    gallery:
                        'Sie eine Asset-Galerie als Teil des SDK wollen. Chamaileon bringt eine mit; Templatical erwartet, dass Sie den Picker stellen.',
                    support:
                        'Sie einen kommerziellen Anbieter mit benanntem technischem Ansprechpartner in deren Enterprise-Tarif wollen statt eines Open-Source-Projekts.',
                },
            },
            close: {
                headline: 'Probieren Sie es aus, bevor Sie all das abwägen',
                body: 'Der Playground startet den echten Editor ohne Anmeldung. Wenn er nicht zu Ihrem Produkt passt, ist der Rest ohnehin belanglos.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Chamaileon-Migrationsanleitung',
            },
            footnote: {
                verified:
                    "Geprüft am 19. November 2026 gegen {'@'}chamaileon-sdk/plugins 1.1.5 in der auf npm veröffentlichten Fassung sowie gegen die an diesem Tag auf chamaileon.io/sdk angegebenen Tarife. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website. Die Countdown-Zeile wurde am 24. November 2026 anhand der Anleitung für Countdown-Timer geprüft.",
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Chamaileon ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Chamaileon SDK laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        stripo: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Stripo Plugin — Templatical',
                description:
                    'Ein belegter Direktvergleich: Wie Stripo die Nutzung abrechnet, was an welchen Tarif gebunden ist, wer den Editor betreibt und woran die Ausgabe hängt.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Stripo Plugin',
                subheadline:
                    'Beide bringen einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt. Sie unterscheiden sich darin, wer den Editor betreibt und woran Ihre Rechnung hängt — Stripo zählt die E-Mails, die Ihre Nutzer gestalten. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Stripo Plugin',
                colFeature: 'Merkmal',
                colThem: 'Stripo Plugin',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    pricing: {
                        label: 'Preise',
                        us: 'Kostenlos, in jeder Ausbaustufe',
                        them: 'Kostenlos, danach 100 oder 550 $ pro Monat, dazu Enterprise',
                    },
                    metering: {
                        label: 'Was abgerechnet wird',
                        us: 'Nichts. Kein Zähler für Vorlagen, Nutzer oder Exporte.',
                        them: 'Pro Monat gestaltete Unique-E-Mails: 100 kostenlos, 400 in Startup, 15.000 in Business',
                    },
                    overage: {
                        label: 'Bei Überschreitung',
                        us: 'Nicht zutreffend',
                        them: '0,50 $ je weiterer Unique-E-Mail in Startup, 0,10 $ in Business',
                    },
                    branding: {
                        label: 'Branding entfernen',
                        us: 'Standard. Es gibt kein Branding zu entfernen.',
                        them: 'Ab Startup (100 $/Monat); der kostenlose Tarif trägt Stripo-Branding',
                    },
                    customBlocks: {
                        label: 'Eigene Blöcke',
                        us: 'Unbegrenzt, in Ihrem eigenen Code definiert',
                        them: 'Ab Business (550 $/Monat)',
                    },
                    storage: {
                        label: 'Bildspeicher',
                        us: 'Ihrer. Der Editor ruft Ihren media.onRequest-Hook auf.',
                        them: '30 GB kostenlos, 200 GB in Startup, ab Business unbegrenzt',
                    },
                    hosting: {
                        label: 'Wer den Editor betreibt',
                        us: 'Sie. Der Editor liegt in Ihrem Bundle und läuft in Ihrer Seite',
                        them: 'Stripo. Die Serverkomponenten laufen auf deren Infrastruktur; sie selbst bereitzustellen ist eine Enterprise-Option. Die statischen Dateien des Editors können über Ihr eigenes CDN ausgeliefert werden',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Für das Plugin nicht dokumentiert; seine Lokalisierung betrifft die eigene Oberfläche. Übersetzungsversionen dokumentiert Stripo für seine E-Mail-App. Der KI-Textassistent des Plugins hat einen Übersetzen-Prompt, der den markierten Text ins Englische übersetzt',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                        them: 'Nicht veröffentlicht. Stripo veröffentlicht die gebauten statischen Dateien des Editors zum Selbst-Hosten, nicht den Quellcode',
                    },
                    licence: {
                        label: 'Lizenz',
                        us: 'MIT',
                        them: 'Kommerzielles Abonnement',
                    },
                    support: {
                        label: 'Dedizierter Support',
                        us: 'Community, über GitHub',
                        them: 'Dedizierter Slack-Kanal in Enterprise',
                    },
                    countdown: {
                        label: 'Countdown-Timer',
                        us: 'Ja, mit Ihrem eigenen Bilddienst',
                        them: 'Eigener Timer-Block mit einem von Stripo gehosteten GIF; monatliche Aufrufe werden gezählt',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        us: 'MJML und JSON',
                        them: 'HTML und CSS, im Austausch mit Ihrer Plattform',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Stripo Plugin, wenn',
                us: {
                    metering:
                        'Sie keinen Monatszähler dafür wollen, wie viele E-Mails Ihre Nutzer gestalten dürfen.',
                    cost: 'Sie eigene Blöcke und Ausgabe ohne Fremd-Branding wollen, ohne dass beides in getrennten Bezahltarifen liegt.',
                    ownership:
                        'Der Editor in Ihrem eigenen Bundle laufen soll, ohne dass es dafür einen Enterprise-Vertrag braucht.',
                    output: 'Sie portable Ausgabe wollen. Templatical exportiert MJML — einen offenen Standard mit einer MIT-lizenzierten Implementierung, die Sie selbst betreiben können.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                },
                them: {
                    templates:
                        'Sie eine große Bibliothek fertiger und premium Vorlagen wollen, mit der Ihre Nutzer starten können.',
                    operated:
                        'Sie den Editor lieber von jemand anderem betreiben lassen, inklusive Hosting und Verfügbarkeit.',
                    modules:
                        'Sie AMP und interaktive Module von einem Anbieter gepflegt haben wollen, statt sie selbst zu bauen.',
                    tooling:
                        'Sie Stock-Bilder wollen, die mit dem Editor mitgeliefert werden. Stripo enthält sie in jedem Plugin-Tarif.',
                    support:
                        'Sie einen kommerziellen Anbieter mit dediziertem Support-Kanal wollen statt eines Open-Source-Projekts.',
                },
            },
            close: {
                headline: 'Probieren Sie es aus, bevor Sie all das abwägen',
                body: 'Der Playground startet den echten Editor ohne Anmeldung. Wenn er nicht zu Ihrem Produkt passt, ist der Rest ohnehin belanglos.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Stripo-Migrationsanleitung',
            },
            footnote: {
                verified:
                    'Geprüft am 19. November 2026 gegen die auf stripo.email veröffentlichten Tarife und den Tarifvergleich in deren Support-Center. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website. Die Zeile zu Sprachversionen wurde am 19. November 2026 gegen die Plugin-Dokumentation auf plugin.stripo.email und deren Support-Center geprüft. Die Countdown-Zeile wurde am 24. November 2026 anhand der Anleitungen zum Timer und zu den monatlichen Aufrufen geprüft.',
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Stripo ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Stripo Plugin laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        unlayer: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Unlayer — Templatical',
                description:
                    'Ein belegter Direktvergleich: Hosting-Modell, Domain- und Tarif-Grenzen, Portabilität der Ausgabe und wie Sie bestehende Unlayer-Vorlagen migrieren.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Unlayer',
                subheadline:
                    'Beide bringen einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt. Sie unterscheiden sich darin, wer den Editor betreibt, wie weit Sie ihn erweitern können, bevor eine Grenze greift, und ob die Ausgabe Ihnen gehört. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Unlayer',
                colFeature: 'Merkmal',
                colThem: 'Unlayer',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    pricing: {
                        label: 'Preise',
                        us: 'Kostenlos, in jeder Ausbaustufe',
                        them: 'Kostenlose Stufe, danach 250, 750 oder 2.000 $ pro Monat, dazu Enterprise',
                    },
                    domains: {
                        label: 'Domain-Grenzen',
                        us: 'Keine. Betreiben Sie ihn auf so vielen Domains, wie Sie möchten.',
                        them: '1 Domain in Free, 2 in Launch, 3 in Scale und Optimize',
                    },
                    customTools: {
                        label: 'Eigene Blocktypen',
                        us: 'Unbegrenzt, in Ihrem eigenen Code definiert',
                        them: 'Begrenzte Custom Tools: 1 in Launch, 3 in Scale, 5 in Optimize',
                    },
                    whiteLabel: {
                        label: 'White-Labeling',
                        us: 'Standard. Es gibt kein Branding zu entfernen.',
                        them: 'Ab Launch (250 $/Monat)',
                    },
                    hosting: {
                        label: 'Wer den Editor betreibt',
                        us: 'Sie. Der Editor liegt in Ihrem Bundle und läuft in Ihrer Seite',
                        them: 'Unlayer. Das Embed lädt den Editor von deren CDN; Selbst-Hosting ist eine Enterprise-Option',
                    },
                    activation: {
                        label: 'Aktivierung zur Laufzeit',
                        us: 'Keine. Keine Projekt-ID, keine Domain-Freigabe, kein Aufruf an uns.',
                        them: 'Eine Projekt-ID mit freigegebenen Domains für den Produktivbetrieb',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Mehrsprachige Vorlagen ab dem Scale-Tarif (750 $/Monat): 2 Sprachen pro Editor, 5 bei Optimize, unbegrenzt bei Enterprise, die Standardsprache eingerechnet. Laut deren Help-Center werden Inhalte nicht automatisch übersetzt',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                        them: 'Der React-Wrapper ist MIT; der davon geladene Editor ist nicht veröffentlicht',
                    },
                    licence: {
                        label: 'Lizenz',
                        us: 'MIT',
                        them: 'Kommerzielles Abonnement',
                    },
                    scope: {
                        label: 'Umfang',
                        us: 'Nur E-Mails',
                        them: 'E-Mails, Seiten, Popups und Dokumente',
                    },
                    amp: {
                        label: 'AMP-E-Mail',
                        us: 'Nicht unterstützt und nicht geplant',
                        them: 'Ab Optimize (2.000 $/Monat)',
                    },
                    countdown: {
                        label: 'Countdown-Timer',
                        us: 'Ja, mit Ihrem eigenen Bilddienst',
                        them: 'Eingebautes Timer-Tool, das ein Countdown-GIF erzeugt; nur in kostenpflichtigen Tarifen',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        us: 'MJML und JSON',
                        them: 'HTML und deren eigenes Design-JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Unlayer, wenn',
                us: {
                    cost: 'Der Editor weder nach Tarif abgerechnet noch durch die Zahl Ihrer Domains begrenzt sein soll.',
                    extensibility:
                        'Sie mehr als eine Handvoll eigener Blocktypen erwarten. Templatical begrenzt sie nicht; die bepreisten Tarife von Unlayer erlauben 1, 3 oder 5.',
                    ownership:
                        'Der Editor in Ihrem eigenen Bundle laufen soll, ohne dass es dafür einen Enterprise-Vertrag braucht.',
                    output: 'Sie portable Ausgabe wollen. Templatical exportiert MJML — einen offenen Standard mit einer MIT-lizenzierten Implementierung, die Sie selbst betreiben können; eine Unlayer-Vorlage ist deren Design-JSON, gerendert von deren Engine.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                },
                them: {
                    scope: 'Sie neben E-Mails auch Seiten, Popups und Dokumente brauchen. Templatical ist auf E-Mails beschränkt und soll es bleiben.',
                    operated:
                        'Sie den Editor lieber von jemand anderem betreiben lassen, inklusive Hosting und Verfügbarkeit.',
                    amp: 'Sie AMP-E-Mails versenden. Templatical unterstützt AMP nicht und hat es auch nicht vor.',
                    tooling:
                        'Sie einen eingebauten Bildeditor und Stock-Bilder wollen. Unlayer liefert beides ab Launch (250 $/Monat).',
                    support:
                        'Sie einen kommerziellen Anbieter hinter dem Editor wollen, mit einem dedizierten Customer Success Manager in deren Enterprise-Tarif.',
                },
            },
            close: {
                headline: 'Schon auf Unlayer? Nehmen Sie Ihre Vorlagen mit',
                body: 'Templatical liefert einen MIT-lizenzierten Konverter für Unlayer-Vorlagen — eine Evaluierung startet also mit Ihren echten Designs statt mit einer leeren Seite.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Unlayer-Migrationsanleitung',
            },
            footnote: {
                verified:
                    'Geprüft am 19. November 2026 gegen react-email-editor 2.1.3 in der auf npm veröffentlichten Fassung sowie gegen die an diesem Tag auf unlayer.com angegebenen Tarife. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website. Die Countdown-Zeile wurde am 24. November 2026 anhand der Timer-Dokumentation geprüft.',
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Unlayer ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Unlayer laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        beefree: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Beefree SDK — Templatical',
                description:
                    'Ein belegter Direktvergleich: Hosting-Modell, Preise pro Nutzer, was der Editor zur Laufzeit braucht und wie Sie bestehende Beefree-Vorlagen migrieren.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Beefree SDK',
                subheadline:
                    'Beide bringen einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt. Sie unterscheiden sich darin, wer den Editor betreibt, was er zum Start braucht und ob Ihre Rechnung mit Ihren Nutzern wächst. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Beefree SDK',
                colFeature: 'Merkmal',
                colThem: 'Beefree SDK',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    pricing: {
                        label: 'Preise',
                        them: 'Kostenlose Stufe, danach Essentials 400, Core 1.200 oder Superpowers 3.000 $ pro Monat, dazu Enterprise',
                        us: 'Kostenlos, in jeder Ausbaustufe',
                    },
                    users: {
                        label: 'Endnutzer-Limits',
                        them: 'Abgerechnet: 10 Nutzer in Free, 100 in Essentials, 800 in Core, darüber unbegrenzt',
                        us: 'Keine. Der Editor kennt und zählt Ihre Nutzer nicht.',
                    },
                    hosting: {
                        label: 'Wer den Editor betreibt',
                        them: 'Beefree. Das npm-Paket lädt den Editor zur Laufzeit von deren CDN; Selbst-Hosting ist eine Enterprise-Option',
                        us: 'Sie. Der Editor liegt in Ihrem Bundle und läuft in Ihrer Seite',
                    },
                    activation: {
                        label: 'Aktivierung zur Laufzeit',
                        them: 'Erforderlich. Ihr Backend tauscht Client-ID und Secret gegen ein Token, das nach 5 Minuten abläuft; ohne dieses startet der Editor nicht',
                        us: 'Keine. Keine Zugangsdaten, kein Token, kein Aufruf an uns.',
                    },
                    savedBlocks: {
                        label: 'Wiederverwendbare gespeicherte Blöcke',
                        them: 'Abgerechnete „Hosted Rows“, unter Core nicht enthalten: 100, 250, dann 1.000',
                        us: 'Unbegrenzt, gespeichert wo Sie möchten',
                    },
                    htmlImport: {
                        label: 'HTML-Import',
                        them: '2 $ pro Import oder 2.000 $ pro Jahr für unbegrenzt, unterhalb der oberen Stufen',
                        us: 'Enthalten, unbegrenzt, MIT-lizenziert',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Mehrsprachige Vorlagen in den Tarifen Superpowers (3.000 $/Monat, bis zu 6 Übersetzungen pro Vorlage) und Enterprise (bis zu 25); ein DeepL-Add-on in denselben Tarifen übersetzt sie mit Ihrem eigenen DeepL-API-Schlüssel',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        them: 'Das Loader-Paket ist Apache-2.0; der davon geladene Editor ist nicht veröffentlicht',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                    },
                    licence: {
                        label: 'Lizenz',
                        them: 'Kommerzielles Abonnement',
                        us: 'MIT',
                    },
                    assets: {
                        label: 'Asset-Verwaltung',
                        them: 'Gehosteter File Manager in jedem Tarif; eigener Speicher dahinter in Bezahltarifen; ein eigener Picker statt deren UI erfordert den Tarif ab 3.000 $/Monat',
                        us: 'Eine eingebaute Medien-Bibliothek auf jedem Speicher, den Sie anbinden, oder Ihr eigener Picker über den media.onRequest-Hook — in jeder Ausbaustufe',
                    },
                    scope: {
                        label: 'Umfang',
                        them: 'E-Mails, Landingpages und Popups',
                        us: 'Nur E-Mails',
                    },
                    countdown: {
                        label: 'Countdown-Timer',
                        us: 'Ja, mit Ihrem eigenen Bilddienst',
                        them: 'Partner-Add-ons von NiftyImages oder Sendtric; gegebenenfalls ist ein Drittanbieter-Abo nötig',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        them: 'HTML und JSON',
                        us: 'MJML und JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Beefree SDK, wenn',
                us: {
                    cost: 'Der Editor nicht teurer werden soll, wenn Sie Nutzer hinzufügen. Templatical rechnet sie nicht ab.',
                    runtime:
                        'Der Editor ohne Token von Dritten starten muss — offline, air-gapped oder einfach unabhängig davon, ob jemand anderes erreichbar ist.',
                    ownership:
                        'Der Editor in Ihrem eigenen Bundle laufen soll, ohne dass es dafür einen Enterprise-Vertrag braucht.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                    output: 'Sie portable Ausgabe wollen. Templatical exportiert MJML — einen offenen Standard mit einer MIT-lizenzierten Implementierung, die Sie selbst betreiben können; eine Beefree-Vorlage ist deren JSON, gerendert von deren Engine.',
                },
                them: {
                    scope: 'Sie neben E-Mails auch Landingpages und Popups brauchen. Templatical ist auf E-Mails beschränkt und soll es bleiben.',
                    operated:
                        'Sie den Editor lieber von jemand anderem betreiben lassen. Beefree hostet ihn, und das npm-Paket lädt ihn zur Laufzeit von deren CDN.',
                    catalog:
                        'Sie die Template Catalog API von Beefree wollen. Sie ist in Core ein Add-on für 2.000 $ pro Jahr und in Superpowers und Enterprise enthalten.',
                    support:
                        'Sie einen kommerziellen Anbieter mit bezahltem Support-Vertrag wollen statt eines Open-Source-Projekts.',
                    files: 'Sie einen File Manager ab Werk wollen. Beefree liefert ihn in jedem Tarif mit; die Medien-Bibliothek von Templatical verwendet einen Provider, den Sie auf Ihrem eigenen Backend implementieren.',
                },
            },
            close: {
                headline: 'Schon auf Beefree? Nehmen Sie Ihre Vorlagen mit',
                body: 'Templatical liefert einen MIT-lizenzierten Konverter für Beefree-Vorlagen — eine Evaluierung startet also mit Ihren echten Designs statt mit einer leeren Seite.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Beefree-Migrationsanleitung',
            },
            footnote: {
                verified:
                    "Geprüft am 19. November 2026 gegen {'@'}beefree.io/sdk 11.8.0 in der auf npm veröffentlichten Fassung sowie gegen die an diesem Tag auf developers.beefree.io angegebenen Tarife. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website. Die Zeile zu Sprachversionen wurde am 19. November 2026 gegen deren Dokumentation zu mehrsprachigen Vorlagen und zum DeepL-Add-on sowie die Tarife auf developers.beefree.io geprüft. Die Countdown-Zeile wurde am 24. November 2026 anhand des Verzeichnisses der Partner-Add-ons geprüft.",
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Beefree und Beefree SDK sind Marken des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Beefree SDK laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
        easyEmailPro: {
            meta: {
                title: 'Eine Open-Source-Alternative zu Easy Email Pro — Templatical',
                description:
                    'Ein belegter Direktvergleich: Lizenzierung, Framework-Unterstützung, Installationsgröße und was jeder Editor zur Laufzeit tut.',
            },
            hero: {
                eyebrow: 'Vergleich',
                headline: 'Eine Open-Source-Alternative zu Easy Email Pro',
                subheadline:
                    'Beide binden einen Drag-and-Drop-E-Mail-Editor in Ihr Produkt ein, beide erzeugen MJML. Sie unterscheiden sich bei Lizenzierung, Framework-Bindung und dem, was der Editor zur Laufzeit tut. Alles Folgende ist anhand öffentlicher Quellen überprüfbar.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            table: {
                heading: 'Templatical vs. Easy Email Pro',
                colFeature: 'Merkmal',
                colThem: 'Easy Email Pro',
                colUs: 'Templatical',
                notDocumented: 'Nicht dokumentiert',
                rows: {
                    licensing: {
                        label: 'Lizenzierung',
                        them: 'Kommerzielles Abonnement, 99–499 $ pro Monat; drei Tarife sind zu einem zeitlich begrenzten Preis angegeben, mit regulären Preisen bis 799 $',
                        us: 'MIT. Kostenlos.',
                    },
                    source: {
                        label: 'Quellcode-Zugang',
                        them: 'UI-Code-Repository ab dem Enterprise-Tarif',
                        us: 'Vollständiger Quellcode in einem öffentlichen Repository',
                    },
                    framework: {
                        label: 'Framework',
                        them: 'Nur React',
                        us: 'React, Vue, Svelte, Angular und Vanilla JS',
                    },
                    uiFramework: {
                        label: 'Benötigtes UI-Framework',
                        them: "Peer-Dependency auf {'@'}arco-design/web-react",
                        us: 'Keines',
                    },
                    footprint: {
                        label: 'Installationsgröße',
                        them: 'Rund 65,7 MB entpackt über vier Pakete',
                        us: '10,3 MB, keine Runtime-Dependencies',
                    },
                    activation: {
                        label: 'Aktivierung zur Laufzeit',
                        them: 'Eine Client-ID steuert den Funktionsumfang, wird beim Start geprüft und hat ein Ablaufdatum; Funktionen außerhalb Ihres Tarifs lösen einen Fehler aus',
                        us: 'Keine. Kein Lizenzschlüssel, keine Client-ID, kein Aktivierungsaufruf.',
                    },
                    agents: {
                        label: 'KI-Agenten-Unterstützung',
                        them: 'Developer-MCP-Service ab dem Enterprise-Tarif',
                        us: 'Agent Skill, MIT, enthalten',
                    },
                    linting: {
                        label: 'Qualitätsprüfung für Vorlagen',
                        them: 'Nicht dokumentiert',
                        us: 'MIT-Qualitäts-Linter: Barrierefreiheit, Struktur, Links, Zustellbarkeitsmuster (keine Posteingangsprognose) und E-Mail-Client-Kompatibilität',
                    },
                    importers: {
                        label: 'Migrations-Importer',
                        them: 'Unlayer, Beefree und Klaviyo, über das Paket easy-email-pro-migrations',
                        us: '{count} MIT-Konverter, darunter einer für Easy-Email-Pro-Vorlagen',
                    },
                    languages: {
                        label: 'Sprachversionen und Übersetzung',
                        us: 'Enthalten: Sprachversionen in einer Vorlage, gefüllt mit „Übersetzen“ über Ihren eigenen Provider (ein LLM, DeepL oder ein Translation-Management-System)',
                        them: 'Nicht dokumentiert. „Translate template“ im Enterprise-Tarif gibt über einen translate-Callback, den Sie bereitstellen, eine übersetzte Kopie von Inhalt und Betreff zurück',
                    },
                    isolation: {
                        label: 'Stil-Isolation',
                        them: 'Nicht dokumentiert',
                        us: 'Shadow DOM standardmäßig, in beide Richtungen',
                    },
                    output: {
                        label: 'Ausgabeformat',
                        them: 'MJML',
                        us: 'MJML',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Passt am besten',
                headline: 'Wofür Sie sich entscheiden sollten',
                subheadline:
                    'Die Tabelle liefert die Details, hier steht die Entscheidung. Wenn ein Punkt in der rechten Spalte für Sie eine Anforderung ist, kaufen Sie deren Produkt — dann ist es die bessere Wahl, und das sollen Sie ruhig wissen.',
                usTitle: 'Templatical, wenn',
                themTitle: 'Easy Email Pro, wenn',
                us: {
                    framework:
                        'Ihre App nicht auf React läuft oder Sie eine Integration wollen, die einen späteren Framework-Wechsel übersteht.',
                    cost: 'Der Editor nichts kosten soll — ohne Abrechnung pro Sitz oder pro Endnutzer, während Sie wachsen.',
                    runtime:
                        'Der Editor ohne Lizenzschlüssel und ohne Aufruf an einen Anbieter beim Start laufen muss — offline, air-gapped oder einfach unabhängig davon, ob es uns noch gibt.',
                    source: 'Sie den vollständigen Quellcode unter MIT prüfen, ändern und weitergeben wollen.',
                },
                them: {
                    react: 'Ihr Produkt auf React läuft, Portabilität keine Rolle spielt und Sie eine idiomatische Hooks-API einem imperativen init()-Aufruf vorziehen.',
                    blockStudio:
                        'Ihre Nutzer eigene Blöcke visuell zusammenstellen sollen, ohne dass Entwickler Code schreiben.',
                    amp: 'Sie AMP-E-Mails versenden. Templatical unterstützt AMP nicht und hat es auch nicht vor.',
                    support:
                        'Sie einen kommerziellen Anbieter mit bezahltem Support-Vertrag hinter dem Editor wollen statt eines Open-Source-Projekts.',
                },
            },
            close: {
                headline: 'Probieren Sie es aus, bevor Sie all das abwägen',
                body: 'Der Playground startet den echten Editor ohne Anmeldung. Wenn er nicht zu Ihrem Produkt passt, ist der Rest ohnehin belanglos.',
                ctaPrimary: 'Playground öffnen',
                ctaSecondary: 'Dokumentation lesen',
            },
            migration: {
                label: 'Zur Easy-Email-Pro-Migrationsanleitung',
            },
            footnote: {
                verified:
                    'Geprüft am 19. November 2026 gegen easy-email-pro-core, easy-email-pro-editor, easy-email-pro-theme und easy-email-pro-kit, alle 1.61.0, in den auf npm veröffentlichten Fassungen sowie gegen die Preise auf der an diesem Tag unter easyemail.pro ausgelieferten Seite. Preise und Funktionen ändern sich — aktuelle Konditionen finden Sie auf deren Website.',
                notDocumented:
                    '„Nicht dokumentiert“ bedeutet, dass wir zum Prüfdatum keinen Hinweis auf die Funktion in der öffentlichen Dokumentation oder im Marketing gefunden haben — nicht, dass sie unmöglich umzusetzen wäre.',
                trademark:
                    'Easy Email Pro ist eine Marke des jeweiligen Inhabers. Diese Seite wird von Templatical gepflegt und steht weder in Verbindung mit dem Anbieter noch wird sie von ihm unterstützt.',
                sourcesLabel: 'Quellen',
                stale: 'Diese Seite ist eine Momentaufnahme, kein dauerhafter Anspruch — auch das, was Easy Email Pro laut uns besser macht. Falls hier etwas veraltet oder falsch ist,',
                staleCta: 'melden Sie es uns',
            },
        },
    },
    faq: {
        meta: {
            title: 'FAQ — Templatical',
            description:
                'Antworten zur MIT-Lizenz, kommerzieller Nutzung, Framework-Support und Migrationswegen.',
        },
        hero: {
            eyebrow: 'FAQ',
            headline: 'Häufig gestellte Fragen',
            subheadline: 'MIT-Lizenz, kommerzielle Nutzung, Framework-Support und Migrationswege.',
        },
        items: {
            free: {
                question: 'Ist Templatical wirklich kostenlos?',
                answer: 'Ja. Alle Templatical-Pakete sind unter MIT quelloffen lizenziert, ohne Nutzungsgrenzen oder Kosten pro Nutzer.',
            },
            commercial: {
                question: 'Kann ich es in kommerziellen Produkten verwenden?',
                answer: 'Ja. MIT erlaubt die kommerzielle Nutzung, einschließlich bezahltem SaaS, internen Tools, On-Premise-Software und Agenturprojekten. Bewahren Sie den Copyright- und Lizenzhinweis auf.',
            },
            packages: {
                question: 'Welche Pakete sind MIT-lizenziert?',
                answer: 'Alle veröffentlichten Templatical-Pakete, einschließlich Editor, Core, Media-Library, Renderer, Types, Quality-Tools, Importer und AI-Kit, sind MIT-lizenziert.',
            },
            branding: {
                question: 'Muss ich „Powered by Templatical" anzeigen?',
                answer: 'Nein. Der Editor zeigt standardmäßig einen kleinen Footer-Credit an, der jedoch opt-out ist — setzen Sie chrome.branding in init() auf false, um ihn auszublenden. Es gibt kein erzwungenes Header-Logo oder andere Branding-Elemente in der Editor-UI.',
            },
            frameworks: {
                question: 'Welche Frameworks werden unterstützt?',
                answer: 'Templatical funktioniert in React, Svelte, Angular, Vue und Vanilla JS. Das veröffentlichte Paket ist vollständig in sich geschlossen — Vue ist intern gebündelt, daher installieren Konsumenten ein Paket ohne Peer-Dependencies und mounten den Editor mit einem einzigen init()-Aufruf in beliebige DOM-Elemente.',
            },
            install: {
                question: 'Wie installiere ich Templatical?',
                answer: "Führen Sie npm install {'@'}templatical/editor aus und binden Sie den Editor mit einem init()-Aufruf ein. Um Vorlagen nach MJML zu konvertieren, installieren Sie zusätzlich {'@'}templatical/renderer; das ist optional. Die Installationsanleitung auf docs.templatical.com behandelt pnpm, yarn, bun und den CDN-Build.",
            },
            migrate: {
                question: 'Wie migriere ich von einem anderen Editor?',
                answer: 'Wir bieten kostenlose, MIT-lizenzierte Konverter für {importers}. Sie importieren Ihre bestehenden Vorlagen direkt und übernehmen Block-Mapping, Stil-Erhaltung und Merge-Tag-Konvertierung automatisch — und jeder liefert einen Bericht über alles, was manuell geprüft werden sollte. Die Dokumentation enthält je Quellformat eine Migrationsanleitung.',
            },
            languages: {
                question: 'Kann eine Vorlage mehrere Sprachen enthalten?',
                answer: 'Ja. Listen Sie die Sprachen in der Option localization von init() auf, und Autoren legen Sprachversionen über das Menü „Sprachen“ an: ein gemeinsamer Blockbaum mit Text, Eigenschaftsüberschreibungen und ausgeblendeten Blöcken pro Sprache. Wo eine Übersetzung fehlt, steht der Text der Standardsprache. „Übersetzen“ füllt eine Version über den TranslationProvider, den Sie als Option translation übergeben und der ein LLM, DeepL oder ein Translation-Management-System aufrufen kann, und renderToMjml rendert eine Sprache, wenn Sie ihr locale übergeben. Betreffzeilen bleiben beim System, das die E-Mail verschickt, und die Spaltenstruktur teilen alle Sprachen.',
            },
            data: {
                question: 'Wohin gehen meine Vorlagendaten?',
                answer: 'Nur an Ihr eigenes Backend. Das SDK läuft vollständig im Browser — keine Telemetrie, keine Remote-Aufrufe, keine Analytics. Eine Vorlage verlässt Ihre App nur über einen Provider, den Sie konfigurieren: beim Speichern, beim Testversand, mit einer KI-Anfrage, die Ihr Backend an das Modell Ihrer Wahl weitergibt, oder zur Übersetzung, die Ihr Backend an den Übersetzungsdienst Ihrer Wahl weitergibt.',
            },
            cssIsolation: {
                question: 'Übernimmt der Editor das CSS meiner App?',
                answer: 'Nein. Der Editor wird standardmäßig in einem Shadow DOM gemountet, sodass Host-Stylesheets an der Grenze stoppen. Ihr body font-family, das box-sizing-Reset Ihres Design-Systems, das Preflight Ihres Frameworks — nichts davon erreicht den Editor. Wenn Ihr Theme angewendet werden soll, setzen Sie --tpl-user-*-CSS-Variablen am Container; sie werden über die Shadow-Grenze hinweg vererbt. Per shadowDom: false können Sie auf Light-DOM-Mount umstellen.',
            },
            hosted: {
                question: 'Wie schneidet das gegenüber einem gehosteten SaaS-E-Mail-Builder ab?',
                answer: 'Gehostete Builder liefern einen schlüsselfertigen Editor und einen gefüllten Vorlagenkatalog, aber der Editor hängt an deren Preisen — Custom Blocks, White-Label, fortgeschrittenes Theming und eigene Merge-Tag-Syntax brauchen meist einen höheren Tarif, und die meisten rechnen Ihre Endnutzer oder Ihre Exporte ab. Templatical ist das eingebettete, selbst hostbare Gegenteil: Ihre Kunden sehen Ihre Marke, nichts wird pro Sitz abgerechnet, und Sie liefern MJML aus, das Sie überall rendern können. Wenn Sie vor allem einen gehosteten Editor mit einer großen fertigen Vorlagen-Bibliothek wollen, sind Sie mit einem SaaS-Builder schneller. Belegte Direktvergleiche mit Beefree SDK, Unlayer, Stripo, Topol, Chamaileon, Easy Email Pro und GrapesJS sind in der Fußzeile verlinkt.',
            },
            paid: {
                question: 'Gibt es eine kostenpflichtige Version, und ist sie erforderlich?',
                answer: 'Nein. Das SDK ist eigenständig und MIT-lizenziert. Jede Speicherfunktion verwendet einen Provider, den Sie auf Ihrem eigenen Backend implementieren; Templatical betreibt kein Managed-Backend.',
            },
            contact: {
                question: 'Wie kann ich Kontakt aufnehmen?',
                answer: "Für Fehler erstellen Sie ein Issue, für Fragen und Ideen eine Diskussion — beides auf GitHub, damit die Antwort für alle auffindbar bleibt, die später auf dasselbe stoßen. Für Lizenz- und kommerzielle Fragen oder alles, was Sie nicht öffentlich stellen möchten, schreiben Sie an hi{'@'}templatical.com. Für Sicherheitsmeldungen gibt es eigene private Kanäle, aufgeführt in SECURITY.md.",
            },
        },
        stillAsking: {
            eyebrow: 'Noch Fragen?',
            headline: 'Antwort nicht gefunden?',
            description:
                'Fragen Sie die Community auf GitHub Discussions oder beginnen Sie mit der Installationsanleitung in der Dokumentation.',
            discussionsCta: 'Auf GitHub Discussions fragen',
            docsCta: 'Zur Installationsanleitung',
        },
    },
    changelog: {
        meta: {
            title: 'Changelog — Templatical',
            description:
                'Jedes Templatical-Release: neue Funktionen, Fehlerbehebungen und Breaking Changes, jeweils mit den betroffenen Paketen.',
        },
        hero: {
            eyebrow: 'Changelog',
            headline: 'Was veröffentlicht wurde — und wann',
            subheadline:
                'Die neuesten Releases der aktuellen Hauptversion, jeweils mit den Paketen, die sie verändert haben — alle Pakete teilen sich eine Versionsnummer.',
        },
        levels: {
            major: 'Breaking',
            minor: 'Funktion',
            patch: 'Fix',
        },
        latest: 'Aktuell',
        spine: {
            gap: '{count} Tage',
        },
        cadence: {
            summary: '{releases} Releases in {days}',
            spanDays: '{count} Tag | {count} Tagen',
            label: 'Release-Takt: {releases} Releases zwischen {first} und {last}.',
            dayOne: '{date} — 1 Release',
            dayMany: '{date} — {count} Releases',
        },
        emptyVersion:
            'Keine für Nutzer sichtbaren Änderungen — veröffentlicht, damit alle Pakete auf derselben Version bleiben.',
        versionNotes: 'Vollständige Notizen zu {version} lesen',
        showChanges: 'Die Änderung anzeigen | Die {count} Änderungen anzeigen',
        showDetails: 'Details anzeigen',
        showingLatest:
            'Das neueste Release von {major}.x. | Die {count} neuesten Releases von {major}.x.',
        archive: {
            lead: 'Frühere Releases stehen auf den Archivseiten der Dokumentation:',
            link: 'Releases {major}.x',
        },
        fullHistory: {
            eyebrow: 'Alle Releases',
            headline: 'Suchen Sie eine ältere Version?',
            description:
                'Das Changelog in der Dokumentation führt jedes Release mit den kompletten Notizen: die aktuelle Hauptversion auf der Hauptseite, frühere Hauptversionen auf ihren Archivseiten.',
            docsCta: 'Vollständiges Changelog',
            releasesCta: 'GitHub Releases',
        },
        unavailable: {
            headline: 'Changelog derzeit nicht verfügbar',
            description:
                'Die Release-Daten konnten beim Erstellen dieser Seite nicht geladen werden. Das vollständige Changelog finden Sie jederzeit in der Dokumentation.',
            cta: 'Changelog in der Dokumentation öffnen',
        },
    },
    releaseV1: {
        meta: {
            title: 'Templatical 1.0: Release und Upgrade-Anleitung — Templatical',
            description:
                'Templatical 1.0 ist das erste stabile Release des Open-Source-E-Mail-Editor-SDKs. Ab 1.0 kommt eine inkompatible Änderung nur in einem Major-Release. Was sich nach Bereich geändert hat und wie Sie von 0.x aktualisieren.',
        },
        hero: {
            eyebrow: 'Release',
            headline: 'Templatical 1.0: das erste stabile Release',
            subheadline:
                'Alle Templatical-Pakete gehen gemeinsam auf 1.0.0. Ab 1.0 folgt Templatical der semantischen Versionierung: Eine inkompatible Änderung an der öffentlichen API kommt nur in einem Major-Release.',
            releasedOn: 'Veröffentlicht am {date}.',
        },
        links: {
            migration: 'Migration von 0.x auf 1.0',
            versioning: 'Versionierungsrichtlinie',
            agentSkill: 'Templatical Agent Skill',
        },
        semver: {
            headline: 'Was 1.0 bedeutet: semantische Versionierung',
            lead: 'Die Versionierungsrichtlinie legt die öffentliche API fest und was jede Art von Release daran ändern darf.',
            points: [
                'Nur ein Major-Release (2.0.0) entfernt oder benennt Öffentliches um, macht ein Feld oder einen Parameter verpflichtend oder ändert einen Standardwert oder ein dokumentiertes Verhalten.',
                'Ein Minor-Release (1.1.0) ergänzt Exporte, Optionen, Events, Befehle, Theme-Tokens und Blocktypen sowie Qualitätsregeln mit dem Schweregrad warning oder info.',
                'Ein Patch-Release (1.0.1) behebt Fehler und korrigiert die Dokumentation.',
                'Alle Templatical-Pakete erscheinen mit derselben Versionsnummer, auch wenn sich nur eines davon geändert hat.',
                'Die öffentliche API umfasst die Paket-Einstiegspunkte und ihre Typen, die init()-Optionen und die Editor-Instanz, das gespeicherte Template-JSON, das Operations-Protokoll, die CLI und ihre JSON-Ausgabe, die Theme-Tokens --tpl-user-*, die IDs der Qualitätsregeln, das KI-Protokoll und die Fehlercodes. Nicht dazu gehören die internen Einstiegspunkte, CSS-Klassen, das DOM des Editors und das genaue Markup, das der Renderer ausgibt.',
                'Ein Release, das die Bedeutung eines gespeicherten Feldes ändert, bringt einen Migrationsschritt mit, und jeder Einstiegspunkt, der gespeicherte Inhalte lädt, migriert sie beim Laden.',
            ],
            licence: 'Templatical ist Open Source: Jedes Paket steht unter der MIT-Lizenz.',
        },
        changes: {
            headline: 'Was sich in 1.0 geändert hat, nach Bereich',
            lead: '1.0 bündelt die inkompatiblen Änderungen, die für das Major-Release zurückgehalten wurden. Jeder Bereich nennt seine wichtigsten Umbenennungen; die Migrationsanleitung ordnet jede Änderung vom alten dem neuen Namen zu.',
            renamesLabel: 'Umbenannte APIs',
            becomes: 'wird zu',
            source: 'Jeder Eintrag in 1.0 mit den Paketen, die er geändert hat, steht im',
            sourceLink: 'Docs-Changelog zu 1.0.0.',
        },
        areas: {
            templates: {
                title: 'Gespeicherte Templates und Schemaversionen',
                body: 'Templates tragen ein verpflichtendes schemaVersion. Editor, Renderer, Linter und CLI migrieren vor 1.0 gespeicherte Inhalte beim Laden, sodass ältere Templates weiterhin laden und rendern, und Inhalte, die ein neueres SDK geschrieben hat, werden abgelehnt statt erraten. Die Migration schreibt außerdem zwei umbenannte Blockfelder um: Aus verticalAlign middle eines Section-Heros wird center, und aus backgroundColor eines Countdowns wird digitBackgroundColor. Code, der gespeichertes JSON ohne das SDK liest, sieht beide Formen, bis jedes Template erneut gespeichert ist, oder führt es zuerst durch migrateTemplate().',
            },
            tables: {
                title: 'Rich-Text-Tabellenzellen und Spaltenspannen',
                body: 'Eine Tabellenzelle enthält Inline-HTML: fett, kursiv, Links, Farben und Merge-Tags, bearbeitet mit den Inline-Werkzeugen der Absatz-Toolbar. Zellen können über colSpan mehrere Spalten überspannen. Vor 1.0 gespeicherte Zellen werden beim Laden umgewandelt und zeigen denselben Text.',
            },
            editorOptions: {
                title: 'Editor-Optionen',
                body: 'Optionen für die Oberfläche des Editors sind nach ihr benannt: uiLocale und setUiTheme setzen Sprache und Theme der Oberfläche, während getLocale und setLocale die Inhaltssprache des Templates bleiben. Theme-Anpassungen heißen themeOverrides. Der Credit, der Hinweis für kleine Bildschirme und die mobilen Overrides liegen unter chrome, der Callback für die Medienauswahl unter media und der Callback für entfernte Änderungen unter collaboration. Aus get des Versionsverlauf-Providers wird getContent, lint false ersetzt das disabled-Flag, und aus darkModeToggle im Header wird darkPreviewToggle.',
            },
            theming: {
                title: 'Theme-Tokens',
                body: 'Jedes Theme-Token, das auf -light endete, endet jetzt auf -subtle, und die passenden ThemeOverrides-Schlüssel folgen, für primary, secondary, success, warning, danger und border. Die Farben bleiben gleich. themeOverrides nimmt außerdem Schlüssel für Radius, Schriftfamilie, Schatten, Ring, Overlay und Übergänge an.',
            },
            errors: {
                title: 'Fehler',
                body: 'SdkError und ThrottledError nehmen ein Options-Objekt, und statt der Getter isNotFound, isUnauthorized und isServerError prüfen Sie statusCode. Ablehnungen, die Editor, Renderer, Importer und Provider als einfachen Error geworfen haben, sind jetzt ein SdkError mit einem Code wie container_not_found, not_ready, render_unavailable oder invalid_source.',
            },
            core: {
                title: 'Core-API',
                body: 'Die Platzierungsmethoden von Core nehmen ein Objekt: addBlock, moveBlock, createAndAddBlock und duplicateBlock nehmen ein parent und einen index, und findBlockLocation gibt beide zurück. Löschen heißt durchgehend delete: Aus removeBlock wird deleteBlock, und aus remove bei Kommentaren und gespeicherten Blöcken wird delete. Die dunkle Vorschau der Arbeitsfläche heißt darkPreview, getrennt von uiTheme.',
            },
            collaboration: {
                title: 'Zusammenarbeit und das Operations-Protokoll',
                body: 'Jeder Operations-Batch trägt schemaVersion und origin (edit, undo, redo, ai oder migration), und Backends setzen und spiegeln beide. Block-Sperren liegen unter einem verpflichtenden Schlüssel locks, dessen acquire, renew und release jeweils ein Zielobjekt nehmen; locks false steht für ein Backend ohne Block-Sperren. Die Ablehnungscodes lock_held und locked_by_others heißen jetzt block_locked und template_locked. Das join eines Providers erhält ein AbortSignal, und ein Mitglied der Zusammenarbeit wird über id geführt.',
            },
            ai: {
                title: 'KI-Protokoll',
                body: 'Der Session-Header heißt Templatical-Session. Die Übersetzungsroute liegt unter /ai/, aus der Route generate wird chat und aus rewrite-text wird rewrite, und jedes done-Event nennt seine Art: turn, rewrite oder alt. Für den alten Header, die alten Routen und Events gibt es keinen Fallback, deshalb deployen Sie Editor und KI-Backend gemeinsam.',
            },
            importers: {
                title: 'Importer',
                body: 'Jeder Importer gibt einen gemeinsamen Berichtstyp aus dem types-Paket zurück: Jeder Eintrag hat sourceType, blockType, status und eine optionale note, und customFonts ist immer vorhanden. Importer speichern Farben in einer kanonischen Form, kleingeschriebenes #rrggbb oder rgba(), und die Importer für Beefree und Unlayer nehmen auch JSON-Text an.',
            },
            quality: {
                title: 'Qualitätsprüfungen und die CLI',
                body: 'Die Kategorien der Lint-Optionen folgen den Präfixen der Regel-IDs (a11y, link, compat), und Überschreibungen pro Regel liegen in einer rules-Map, die nach Regel-ID geordnet ist. Jedes --json-Ergebnis der CLI ist ein Umschlag mit ok, version, data und error, und ok ist genau dann true, wenn der Exit-Code 0 ist. validateTemplate gibt issues mit Regel-ID und Schweregrad zurück.',
            },
            packages: {
                title: 'Pakete und Exporte',
                body: 'Das Core-Paket deklariert das Reactivity-Paket von Vue als Peer-Abhängigkeit, sodass eine Headless-Installation neben Vue eine einzige Reactivity-Instanz teilt; wer den Editor nutzt, installiert nichts zusätzlich. Die Namen des Social-Blocks verlieren „Icons“, und Helfer, die nur Templaticals eigene Pakete nutzen, liegen in internen Einstiegspunkten, die nicht unter die semantische Versionierung fallen.',
            },
        },
        upgrade: {
            headline: 'Upgrade von 0.x',
            skillLead:
                'Der empfohlene Weg ist der Templatical Agent Skill. Installieren Sie ihn in Ihrem Projekt:',
            skillUpdate:
                'Ist er bereits installiert, aktualisieren Sie ihn stattdessen: Eine Kopie von vor 1.0 kennt die Änderungen in 1.0 nicht.',
            skillPrompt:
                'Bitten Sie dann Ihren Coding-Agenten, „Templatical auf 1.0 zu aktualisieren“. Der Skill liest die Migrationsanleitung und das Changelog, findet jeden geänderten Namen in Ihrem Code und schlägt die Änderungen mit ihrem Ersatz vor. Er wartet auf Ihre Freigabe, bevor er etwas ändert, und prüft das Ergebnis danach mit dem Typecheck und Build Ihrer App, mit templatical validate an einem Ihrer gespeicherten Templates und mit Ihrem Dev-Server.',
            rolloutLead:
                'Der Skill ändert Code. Die Reihenfolge des Rollouts bleibt Ihre Aufgabe, und der Vorschlag des Skills nennt sie. Für ein Team mit eigenem Backend und mehreren Editoren zählt die Reihenfolge:',
            manual: 'Für ein Upgrade von Hand folgen Sie der Migrationsanleitung: Sie listet jede inkompatible Änderung mit ihrem Ersatz.',
            steps: [
                'Installieren Sie alle Templatical-Pakete in derselben 1.x-Version.',
                'Sichern Sie gespeicherte Templates und gespeicherte Blöcke, bevor 1.0-Code eines davon schreibt: Das erste Speichern durch einen 1.0-Editor oder ein 1.0-Backend migriert ein Template auf schemaVersion 1, und seine Tabellenzellen werden zu Inline-HTML, das ein Editor, Renderer oder eine CLI vor 1.0 als maskiertes Markup anzeigt.',
                'Mit Zusammenarbeit deployen Sie die Editoren und die Operations-Engine samt Speicher des Backends gemeinsam, zu einer Zeit, in der niemand in einem Editor vor 1.0 bearbeitet. Jede Reihenfolge für sich allein verliert Änderungen.',
                'Während des Rollouts liest das Backend einen Batch ohne schemaVersion als Version 0 und einen ohne origin als edit. Sobald jeder Editor 1.0 nutzt, lehnt es Batches ab, denen eines davon fehlt.',
                'Deployen Sie die KI-Routen und den Editor gemeinsam: Das KI-Protokoll hat keinen Fallback für den alten Header, die alten Routen oder done-Events.',
                'Migrieren Sie gespeicherte Templates nur, wenn etwas sie ohne das SDK liest, etwa ein Backend, das gespeichertes JSON validiert. Andernfalls lassen Sie sie, wie sie gespeichert sind: Das SDK migriert sie im Speicher, und ein Rollback bleibt möglich.',
            ],
        },
    },
    notFound: {
        meta: {
            title: 'Seite nicht gefunden — Templatical',
            description:
                'Diese Seite existiert nicht. Die Templatical-Startseite führt zu allen Inhalten der Website.',
        },
        headline: 'Seite nicht gefunden',
        body: 'Die angeforderte Seite existiert nicht oder wurde verschoben.',
        home: 'Zurück zur Startseite',
    },
    privacy: {
        meta: {
            title: 'Datenschutzerklärung — Templatical',
            description:
                'Wie templatical.com mit personenbezogenen Daten umgeht: Hosting, Statistik, Schriften, die GitHub-Sternezahl, die Editor-Demo, Speicher im Browser und E-Mail.',
        },
        headline: 'Datenschutzerklärung',
        updated: 'Stand: {date}',
        intro: {
            scope: 'Diese Erklärung gilt nur für templatical.com.',
            summary:
                'Die Website hat keine Konten, keine Formulare und keine Cookies. Die folgenden Abschnitte nennen jeden Dienst, der Daten erhält, wenn Sie die Website besuchen oder uns schreiben, und was er jeweils erhält.',
        },
        sections: {
            controller: {
                title: 'Verantwortlicher',
                paragraphs: ['Verantwortlicher im Sinne der DSGVO ist {name}. E-Mail: {email}.'],
            },
            hosting: {
                title: 'Hosting: Cloudflare',
                paragraphs: [
                    'templatical.com ist eine statische Website, die Cloudflare Pages ausliefert. Cloudflare, Inc. (USA) verarbeitet Daten in unserem Auftrag auf Grundlage seines Auftragsverarbeitungsvertrags.',
                    'Jeder Seitenaufruf übermittelt Ihre IP-Adresse, die Adresse der Seite, die Uhrzeit, den User-Agent Ihres Browsers und, sofern Ihr Browser sie mitschickt, die Seite, von der Sie kommen. Cloudflare nutzt diese Daten, um die Website auszuliefern und vor Angriffen zu schützen. Außerdem bittet Cloudflare Ihren Browser, fehlgeschlagene Verbindungen zu melden (Network Error Logging); erfolgreiche Aufrufe werden nicht gemeldet. Cloudflare speichert seine Logs nach eigenen Aufbewahrungsregeln.',
                    'Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert; Übermittlungen in die USA stützen sich daher auf den Angemessenheitsbeschluss der Europäischen Kommission (Art. 45 DSGVO). Der Auftragsverarbeitungsvertrag enthält zusätzlich Standardvertragsklauseln.',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse an einer schnellen und sicheren Website.',
                ],
                policy: 'Datenschutzerklärung von Cloudflare',
            },
            analytics: {
                title: 'Statistik: Cloudflare Web Analytics',
                paragraphs: [
                    'Wir zählen Seitenaufrufe und messen Ladezeiten mit Cloudflare Web Analytics. Ein Skript von static.cloudflareinsights.com übermittelt Cloudflare Ihre IP-Adresse, die Adresse der Seite, die Seite, von der Sie kommen, den User-Agent Ihres Browsers und Messwerte zum Laden der Seite. Es setzt keine Cookies und speichert nichts in Ihrem Browser; laut Cloudflare werden Besucher weder über die IP-Adresse noch über den User-Agent wiedererkannt (kein Fingerprinting). Wir sehen nur zusammengefasste Zahlen, etwa Seitenaufrufe, verweisende Websites, Länder und Ladezeiten.',
                    'Cloudflare verarbeitet diese Daten in unserem Auftrag, mit demselben Vertrag und derselben Übermittlungsgrundlage wie beim Hosting.',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse daran, zu wissen, welche Seiten gelesen werden und wie schnell sie laden. Sie können jederzeit widersprechen (siehe Widerspruchsrecht); auch Inhaltsblocker verhindern das Skript.',
                ],
            },
            fonts: {
                title: 'Schriften: Bunny Fonts',
                paragraphs: [
                    'Die Schrift Geist wird von Bunny Fonts (fonts.bunny.net) geladen, betrieben von BunnyWay d.o.o., Ljubljana, Slowenien. Ihr Browser ruft die Schriftdateien direkt ab, daher erhält Bunny Ihre IP-Adresse und den User-Agent. Laut Bunny werden keine Logs gespeichert und Besucher nicht verfolgt. Die Daten bleiben in der EU.',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse an einer einheitlichen Typografie.',
                ],
                policy: 'Datenschutzerklärung von Bunny',
            },
            github: {
                title: 'GitHub-Sternezahl',
                paragraphs: [
                    'Der GitHub-Button zeigt die aktuelle Zahl der Sterne des Repositorys. Dafür fragt Ihr Browser die GitHub-API (api.github.com) direkt ab; GitHub, Inc. (USA) erhält dabei Ihre IP-Adresse, Ihren User-Agent und die Information, dass die Anfrage von templatical.com kommt. Was GitHub mit der Anfrage macht, regelt GitHubs Datenschutzerklärung. GitHub ist nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO).',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse daran, eine aktuelle, überprüfbare Zahl zu zeigen.',
                ],
                policy: 'Datenschutzerklärung von GitHub',
            },
            demo: {
                title: 'Editor-Demo: unpkg',
                paragraphs: [
                    'Auf Bildschirmen ab 1024 px Breite läuft auf der Startseite der echte Templatical-Editor. Sobald die Demo ins Bild scrollt, wird ihr Code von unpkg (unpkg.com) geladen, einem öffentlichen, von der Community betriebenen CDN für npm-Pakete; ihr Stylesheet lädt die Schrift Geist erneut von Bunny Fonts. Ihr Browser ruft diese Dateien direkt ab, daher erhält unpkg Ihre IP-Adresse und den User-Agent. Mit dem Betreiber von unpkg haben wir keinen Vertrag. Auf kleineren Bildschirmen sehen Sie stattdessen ein Bild, und von unpkg wird nichts geladen.',
                    'Was Sie in der Demo tun, bleibt in Ihrem Browser (siehe Speicher im Browser) und wird nie an uns gesendet. Der Countdown in der Vorlage lädt ein Beispiel-GIF von unserem Playground-Host (play.templatical.com), der dabei Ihre IP-Adresse und den User-Agent erhält. Wenn Sie ein Bild per URL einfügen, lädt Ihr Browser es von dieser Adresse. Wenn Sie ein YouTube- oder Vimeo-Video einfügen, zeigt der Editor dessen Vorschaubild; Ihr Browser lädt es von YouTube (img.youtube.com) beziehungsweise für Vimeo vom Drittanbieter vumbnail.com, die dabei jeweils Ihre IP-Adresse und den User-Agent erhalten.',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse daran, dass Sie das echte Produkt in seiner neuesten Version ausprobieren können.',
                ],
            },
            storage: {
                title: 'Speicher im Browser',
                paragraphs: [
                    'Die Website setzt keine Cookies. Sie legt diese Einträge im Speicher Ihres Browsers ab; keiner davon wird irgendwohin gesendet:',
                    'Diese Einträge sind unbedingt erforderlich, um die Website so bereitzustellen, wie Sie sie nutzen (§ 25 Abs. 2 Nr. 2 TDDDG), und enthalten nichts, was Sie identifiziert.',
                ],
                items: {
                    theme: 'Ihr Farbschema, erst gespeichert, wenn Sie eines wählen, bis Sie es löschen.',
                    locale: 'Ihre Sprache, erst gespeichert, wenn Sie sie wechseln, bis Sie sie löschen.',
                    stars: 'die Sternezahl, höchstens eine Stunde lang; gelöscht, wenn Sie den Tab schließen.',
                    demo: 'Vorlage, Versionen, Kommentare, gespeicherte Blöcke und hochgeladene Bilder der Demo, damit Ihre Änderungen ein Neuladen überstehen; gelöscht, wenn Sie den Tab schließen.',
                },
            },
            email: {
                title: 'E-Mail',
                paragraphs: [
                    'Wenn Sie an {email} schreiben, verwenden wir Ihre Adresse und Nachricht, um Ihnen zu antworten. Das Postfach liegt bei Apple (iCloud Mail, Apple Distribution International Ltd., Cork, Irland). Wir löschen die Korrespondenz, sobald Ihr Anliegen erledigt ist, sofern keine gesetzliche Pflicht zur Aufbewahrung besteht.',
                    'Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, unser berechtigtes Interesse, Ihnen zu antworten, oder Art. 6 Abs. 1 lit. b DSGVO, wenn Sie wegen eines Vertrags mit uns anfragen.',
                ],
            },
            rights: {
                title: 'Ihre Rechte',
                paragraphs: [
                    'Sie haben das Recht auf Auskunft über die personenbezogenen Daten, die wir über Sie verarbeiten (Art. 15 DSGVO), auf Berichtigung (Art. 16), Löschung (Art. 17) und Einschränkung der Verarbeitung (Art. 18). Schreiben Sie dazu an {email}.',
                    'Sie sind nicht verpflichtet, uns personenbezogene Daten zu geben. Ohne die unter Hosting beschriebenen Verbindungsdaten kann die Website allerdings nicht angezeigt werden. Wir treffen keine automatisierten Entscheidungen über Sie und erstellen keine Profile.',
                    'Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem EU-Mitgliedstaat, in dem Sie leben oder arbeiten oder in dem der mutmaßliche Verstoß stattfand (Art. 77 DSGVO).',
                ],
            },
            objection: {
                title: 'Widerspruchsrecht',
                paragraphs: [
                    'Soweit wir uns auf unser berechtigtes Interesse stützen (Art. 6 Abs. 1 lit. f DSGVO), können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 Abs. 1 DSGVO). Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen. Schreiben Sie dazu an {email}.',
                ],
            },
        },
    },
};

export default de;
