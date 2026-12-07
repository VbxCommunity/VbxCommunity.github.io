(function () {
  var toastTimer = null;

  var TOKENS = {
    tor: { tag: "strong", text: "Tor" },
    tor_browser: { tag: "strong", text: "Tor Browser" },
    tor_site: { tag: "code", text: "torproject.org" },
    connect: { tag: "strong", text: "Connect" },
    configure: { tag: "strong", text: "Configure Connection…" },
    bridges: { tag: "strong", text: "Bridges → obfs4 / Snowflake" },
    settings: { tag: "strong", text: "Settings" },
    sec_level: { tag: "strong", text: "Security Level" },
    change_sec: { tag: "strong", text: "Change Security Level" },
    standard: { tag: "strong", text: "Standard" },
    safer: { tag: "strong", text: "Safer" },
    safest: { tag: "strong", text: "Safest" },
    onion: { tag: "code", text: ".onion" },
    enter: { tag: "strong", text: "Enter" },
    tuta: { tag: "strong", text: "Tuta" },
    proton: { tag: "strong", text: "Proton" }
  };

  var I18N = {
    uk: {
      code: "UK",
      nav_top: "Початок",
      nav_instruction: "Інструкція",
      nav_security: "Безпека",
      nav_contacts: "Контакти",
      hero_eyebrow: "Анонімний простір у мережі Tor",
      hero_title: "Анонімний форум — вільне спілкування без слідів",
      hero_lead: "Сам форум працює всередині мережі {tor} — без прив'язки до телефону, пошти чи реальної особистості. Нижче — адреса для входу, покроковий гід і пояснення, як усе влаштовано безпечно.",
      key_label: "Адреса (ключ) форуму для Tor Browser:",
      key_hint: "У звичайному браузері (Chrome, Safari, Edge) це посилання не відкриється — використовуйте {tor_browser}.",
      inst_title: "Як скачати, налаштувати Tor та відкрити форум",
      inst_sub: "Весь процес займає 2–3 хвилини. Дотримуйтесь кроків по порядку.",
      s1_title: "1. Завантажте офіційний Tor Browser",
      s1_desc: "Перейдіть на офіційний сайт проєкту Tor і виберіть версію під свою систему (Windows, macOS, Linux або Android). Встановіть браузер як звичайну програму.",
      s1_ios: "Якщо ви користуєтесь iPhone, офіційного Tor Browser для iOS немає — використовуйте телефон на Android або комп'ютер.",
      s1_link_label: "Посилання:",
      s1_note: "{b:Важливо:} завантажуйте браузер лише з офіційного сайту {tor_site}. Не переходьте за рекламними оголошеннями у пошуковиках — там часто маскуються підробки.",
      s2_title: "2. Запустіть браузер та натисніть «Connect»",
      s2_desc: "Після запуску Tor Browser з'явиться екран підключення. Натисніть кнопку {connect} і зачекайте кілька секунд. Якщо мережа Tor заблокована провайдером і шкала зависла — відкрийте {configure} та увімкніть вбудовані мости ({bridges}).",
      s3_title: "3. Налаштуйте рівень безпеки (іконка щита)",
      s3_intro: "Щоб браузер працював стабільно й не ламав інтерфейс форуму, виконайте 4 короткі дії:",
      s3_e1: "{b:Етап 1:} натисніть на іконку щита у правому верхньому куті браузера.",
      s3_e2: "{b:Етап 2:} у меню, що відкрилося, натисніть кнопку {settings}.",
      s3_e3: "{b:Етап 3:} у розділі {sec_level} натисніть {change_sec}.",
      s3_e4: "{b:Етап 4:} оберіть рівень {standard} або {safer}.",
      s3_note: "Режим {safest} не рекомендуємо: він може блокувати частини інтерфейсу, через що сайт працюватиме некоректно.",
      s4_title: "4. Вставте ключ ({onion}-адресу) в адресний рядок",
      s4_desc: "Скопіюйте адресу форуму з верхнього блоку цієї сторінки, вставте її в самий верхній адресний рядок {tor_browser} (не в пошук DuckDuckGo/Google) і натисніть {enter}. Завантаження першого разу може тривати 5–15 секунд — це нормально для мережі Tor.",
      sec_title: "Чому це безпечно",
      sec_intro: "Майже всю технічну роботу з анонімності ми та мережа Tor беремо на себе — вам не потрібно нічого складно налаштовувати, достатньо просто стежити за кількома базовими звичками.",
      sec_h1: "Як працює захист",
      sec_p1: "{b:Шифрування через Tor:} трафік іде через мережу Tor, тому форум не бачить вашу реальну адресу, а провайдер — що саме ви відкриваєте всередині.",
      sec_p2: "{b:Без особистих даних:} для участі не потрібні номер телефону, пошта чи реальне ім'я.",
      sec_h2: "Прості звички для безпеки",
      sec_h2_1: "{b:Окремий нік і пароль:} придумайте новий нікнейм та пароль, які не використовуєте в соцмережах.",
      sec_h2_2: "{b:Збережіть у закладки:} після першого входу додайте адресу форуму в закладки Tor Browser, щоб не шукати її щоразу.",
      sec_h2_3: "{b:Перевіряйте посилання:} не завантажуйте незнайомі файли й не відкривайте сторонні сайти без потреби.",
      con_title: "Контактна інформація",
      con_intro: "Якщо не виходить підключитися або є питання по роботі форуму — спокійно пишіть на пошту підтримки.",
      con_label: "Пошта підтримки:",
      con_note: "Пишіть без особистої інформації — просто опишіть, на якому кроці виникла проблема. Бажано використовувати анонімніші поштові сервіси, наприклад {tuta} або {proton}, але це не обов'язково.",
      back_top: "Повернутися нагору ↑",
      toast_copied: "Скопійовано"
    },
    en: {
      code: "EN",
      nav_top: "Home",
      nav_instruction: "Guide",
      nav_security: "Security",
      nav_contacts: "Contacts",
      hero_eyebrow: "Anonymous space on the Tor network",
      hero_title: "Anonymous forum — open discussion without traces",
      hero_lead: "The forum runs inside the {tor} network — no phone number, email, or real identity required. Below you will find the access address, a step-by-step guide, and how security works.",
      key_label: "Forum address (key) for Tor Browser:",
      key_hint: "This link will not open in regular browsers (Chrome, Safari, Edge) — use {tor_browser}.",
      inst_title: "How to download, set up Tor, and open the forum",
      inst_sub: "The whole process takes 2–3 minutes. Just follow the steps in order.",
      s1_title: "1. Download the official Tor Browser",
      s1_desc: "Go to the official Tor Project website, choose the version for your system (Windows, macOS, Linux, or Android), and install it like a regular app.",
      s1_ios: "If you use an iPhone, there is no official Tor Browser for iOS — use an Android phone or a computer instead.",
      s1_link_label: "Link:",
      s1_note: "{b:Important:} download the browser only from {tor_site}. Avoid search-engine ads, as fake copies often appear there.",
      s2_title: "2. Launch the browser and click «Connect»",
      s2_desc: "When Tor Browser opens, click {connect} and wait a few seconds. If your ISP blocks Tor and the progress bar stalls, open {configure} and enable built-in bridges ({bridges}).",
      s3_title: "3. Check the security level (shield icon)",
      s3_intro: "To keep the forum interface working properly, complete 4 quick actions:",
      s3_e1: "{b:Step 1:} click the shield icon in the top-right corner of the browser.",
      s3_e2: "{b:Step 2:} in the menu that opens, click {settings}.",
      s3_e3: "{b:Step 3:} under {sec_level}, click {change_sec}.",
      s3_e4: "{b:Step 4:} select {standard} or {safer}.",
      s3_note: "We do not recommend {safest}: it may block parts of the interface and prevent the site from working properly.",
      s4_title: "4. Paste the key ({onion} address) into the address bar",
      s4_desc: "Copy the forum address from the top of this page, paste it into the top address bar of {tor_browser} (not DuckDuckGo/Google search), and press {enter}. The first load can take 5–15 seconds — this is normal on Tor.",
      sec_title: "Why it is safe",
      sec_intro: "We and the Tor network handle almost all the technical privacy work for you — no complex setup is needed, just follow a few simple habits.",
      sec_h1: "How protection works",
      sec_p1: "{b:Tor encryption:} traffic passes through the Tor network, so the forum does not see your real address and your ISP cannot see what you open inside.",
      sec_p2: "{b:No personal data:} no phone number, email, or real name is required to join.",
      sec_h2: "Simple safety habits",
      sec_h2_1: "{b:Separate nickname and password:} pick a username and password you do not use on social media.",
      sec_h2_2: "{b:Bookmark the address:} after entering, save the forum in Tor Browser bookmarks so you do not have to look it up again.",
      sec_h2_3: "{b:Check links:} avoid downloading unknown files or opening outside links unnecessarily.",
      con_title: "Contact information",
      con_intro: "If you have trouble connecting or questions about the forum, feel free to email support.",
      con_label: "Support email:",
      con_note: "Write without sharing personal information — just describe which step caused an issue. Using privacy-focused email services like {tuta} or {proton} is preferred, though not required.",
      back_top: "Back to top ↑",
      toast_copied: "Copied"
    },
    ru: {
      code: "RU",
      nav_top: "Начало",
      nav_instruction: "Инструкция",
      nav_security: "Безопасность",
      nav_contacts: "Контакты",
      hero_eyebrow: "Анонимное пространство в сети Tor",
      hero_title: "Анонимный форум — свободное общение без следов",
      hero_lead: "Сам форум работает внутри сети {tor} — без привязки к телефону, почте или реальной личности. Ниже — адрес для входа, пошаговый гайд и объяснение, как устроена безопасность.",
      key_label: "Адрес (ключ) форума для Tor Browser:",
      key_hint: "В обычном браузере (Chrome, Safari, Edge) эта ссылка не откроется — используйте {tor_browser}.",
      inst_title: "Как скачать, настроить Tor и открыть форум",
      inst_sub: "Весь процесс занимает 2–3 минуты. Выполняйте шаги по порядку.",
      s1_title: "1. Скачайте официальный Tor Browser",
      s1_desc: "Перейдите на официальный сайт проекта Tor, выберите версию для вашей системы (Windows, macOS, Linux или Android) и установите браузер как обычную программу.",
      s1_ios: "Если вы пользуетесь iPhone, официального Tor Browser для iOS нет — используйте телефон на Android или компьютер.",
      s1_link_label: "Ссылка:",
      s1_note: "{b:Важно:} скачивайте браузер только с официального сайта {tor_site}. Не переходите по рекламным объявлениям в поиске — там часто маскируются подделки.",
      s2_title: "2. Запустите браузер и нажмите «Connect»",
      s2_desc: "После запуска Tor Browser появится экран подключения. Нажмите {connect} и подождите несколько секунд. Если провайдер блокирует Tor и загрузка зависла — откройте {configure} и включите встроенные мосты ({bridges}).",
      s3_title: "3. Настройте уровень безопасности (иконка щита)",
      s3_intro: "Чтобы браузер работал стабильно и не ломал интерфейс форума, выполните 4 коротких действия:",
      s3_e1: "{b:Этап 1:} нажмите на иконку щита в правом верхнем углу браузера.",
      s3_e2: "{b:Этап 2:} в открывшемся меню нажмите кнопку {settings}.",
      s3_e3: "{b:Этап 3:} в разделе {sec_level} нажмите {change_sec}.",
      s3_e4: "{b:Этап 4:} выберите уровень {standard} или {safer}.",
      s3_note: "Режим {safest} не рекомендуем: он может блокировать части интерфейса, из-за чего сайт будет работать некорректно.",
      s4_title: "4. Вставьте ключ ({onion}-адрес) в адресную строку",
      s4_desc: "Скопируйте адрес форума из верхнего блока этой страницы, вставьте его в самую верхнюю адресную строку {tor_browser} (не в поиск DuckDuckGo/Google) и нажмите {enter}. Первая загрузка может занять 5–15 секунд — это нормально для сети Tor.",
      sec_title: "Почему это безопасно",
      sec_intro: "Почти всю техническую работу по анонимности мы и сеть Tor берём на себя — вам не нужно ничего сложно настраивать, достаточно соблюдать пару простых привычек.",
      sec_h1: "Как работает защита",
      sec_p1: "{b:Шифрование через Tor:} трафик идёт через сеть Tor, поэтому форум не видит ваш реальный адрес, а провайдер — что именно вы открываете внутри.",
      sec_p2: "{b:Без личных данных:} для участия не нужны номер телефона, почта или настоящее имя.",
      sec_h2: "Простые привычки для безопасности",
      sec_h2_1: "{b:Отдельный ник и пароль:} придумайте новый никнейм и пароль, которые не используете в соцсетях.",
      sec_h2_2: "{b:Сохраните в закладки:} после первого входа добавьте адрес форума в закладки Tor Browser, чтобы не искать его каждый раз.",
      sec_h2_3: "{b:Проверяйте ссылки:} не скачивайте незнакомые файлы и не открывайте сторонние сайты без необходимости.",
      con_title: "Контактная информация",
      con_intro: "Если не получается подключиться или есть вопросы по работе форума — спокойно пишите на почту поддержки.",
      con_label: "Почта поддержки:",
      con_note: "Пишите без личной информации — просто опишите, на каком шаге возникла проблема. Желательно использовать более анонимные почтовые сервисы вроде {tuta} или {proton}, но это не обязательно.",
      back_top: "Вернуться наверх ↑",
      toast_copied: "Скопировано"
    },
    pl: {
      code: "PL",
      nav_top: "Start",
      nav_instruction: "Instrukcja",
      nav_security: "Bezpieczeństwo",
      nav_contacts: "Kontakt",
      hero_eyebrow: "Anonimowa przestrzeń w sieci Tor",
      hero_title: "Anonimowe forum — swobodna rozmowa bez śladów",
      hero_lead: "Forum działa wewnątrz sieci {tor} — bez podawania numeru telefonu, e-maila czy prawdziwych danych. Poniżej znajdziesz adres dostępu, krótką instrukcję oraz zasady bezpieczeństwa.",
      key_label: "Adres (klucz) forum dla Tor Browser:",
      key_hint: "Ten link nie otworzy się w zwykłej przeglądarce (Chrome, Safari, Edge) — użyj {tor_browser}.",
      inst_title: "Jak pobrać, skonfigurować Tor i otworzyć forum",
      inst_sub: "Cały proces zajmuje 2–3 minuty. Wykonaj kroki po kolei.",
      s1_title: "1. Pobierz oficjalną przeglądarkę Tor Browser",
      s1_desc: "Wejdź na oficjalną stronę projektu Tor, wybierz wersję dla swojego systemu (Windows, macOS, Linux lub Android) i zainstaluj ją jak zwykły program.",
      s1_ios: "Jeśli korzystasz z iPhone'a, nie ma oficjalnego Tor Browser na iOS — użyj telefonu z Androidem lub komputera.",
      s1_link_label: "Link:",
      s1_note: "{b:Ważne:} pobieraj przeglądarkę wyłącznie z oficjalnej strony {tor_site}. Nie klikaj reklam w wyszukiwarkach — często ukrywają się tam podróbki.",
      s2_title: "2. Uruchom przeglądarkę i kliknij «Connect»",
      s2_desc: "Po uruchomieniu Tor Browser kliknij {connect} i poczekaj kilka sekund. Jeśli operator blokuje Tor i pasek staje w miejscu, otwórz {configure} i włącz wbudowane mosty ({bridges}).",
      s3_title: "3. Ustaw poziom bezpieczeństwa (ikona tarczy)",
      s3_intro: "Aby interfejs forum działał poprawnie, wykonaj 4 krótkie kroki:",
      s3_e1: "{b:Etap 1:} kliknij ikonę tarczy w prawym górnym rogu przeglądarki.",
      s3_e2: "{b:Etap 2:} w otwartym menu kliknij {settings}.",
      s3_e3: "{b:Etap 3:} w sekcji {sec_level} kliknij {change_sec}.",
      s3_e4: "{b:Etap 4:} wybierz poziom {standard} lub {safer}.",
      s3_note: "Trybu {safest} nie zalecamy: może blokować elementy interfejsu i powodować błędy działania strony.",
      s4_title: "4. Wklej klucz (adres {onion}) do paska adresu",
      s4_desc: "Skopiuj adres forum z góry strony, wklej go w górny pasek adresu {tor_browser} (nie w wyszukiwarkę DuckDuckGo/Google) i naciśnij {enter}. Pierwsze ładowanie może potrwać 5–15 sekund — w sieci Tor to normalne.",
      sec_title: "Dlaczego to bezpieczne",
      sec_intro: "Prawie całą pracę techniczną nad anonimowością wykonujemy my oraz sieć Tor — nie musisz niczego skomplikowanie ustawiać, wystarczy kilka prostych nawyków.",
      sec_h1: "Jak działa ochrona",
      sec_p1: "{b:Szyfrowanie przez Tor:} ruch przechodzi przez sieć Tor, więc forum nie zna Twojego prawdziwego adresu, a dostawca nie widzi, co otwierasz w środku.",
      sec_p2: "{b:Brak danych osobowych:} do korzystania nie są potrzebne numer telefonu, e-mail ani imię.",
      sec_h2: "Proste nawyki bezpieczeństwa",
      sec_h2_1: "{b:Osobny nick i hasło:} wymyśl nową nazwę i hasło, których nie używasz w mediach społecznościowych.",
      sec_h2_2: "{b:Dodaj do zakładek:} po pierwszym wejściu zapisz adres forum w zakładkach Tor Browser.",
      sec_h2_3: "{b:Sprawdzaj linki:} nie pobieraj nieznanych plików i nie otwieraj obcych linków bez potrzeby.",
      con_title: "Informacje kontaktowe",
      con_intro: "Jeśli masz problem z połączeniem lub pytania dotyczące forum — napisz śmiało na adres wsparcia.",
      con_label: "E-mail wsparcia:",
      con_note: "Pisz bez danych osobowych — opisz tylko, na którym kroku pojawił się problem. Mile widziane są bardziej anonimowe usługi jak {tuta} czy {proton}, ale nie jest to konieczne.",
      back_top: "Powrót na górę ↑",
      toast_copied: "Skopiowano"
    },
    de: {
      code: "DE",
      nav_top: "Start",
      nav_instruction: "Anleitung",
      nav_security: "Sicherheit",
      nav_contacts: "Kontakt",
      hero_eyebrow: "Anonymer Bereich im Tor-Netzwerk",
      hero_title: "Anonymes Forum — freier Austausch ohne Spuren",
      hero_lead: "Das Forum läuft innerhalb des {tor}-Netzwerks — ohne Telefonnummer, E-Mail oder echte Identität. Unten findest du die Zugangsadresse, eine Schritt-für-Schritt-Anleitung und Hinweise zur Sicherheit.",
      key_label: "Forum-Adresse (Schlüssel) für Tor Browser:",
      key_hint: "Dieser Link öffnet sich nicht in normalen Browsern (Chrome, Safari, Edge) — nutze {tor_browser}.",
      inst_title: "Tor herunterladen, einrichten und Forum öffnen",
      inst_sub: "Der Vorgang dauert 2–3 Minuten. Folge einfach den Schritten der Reihe nach.",
      s1_title: "1. Offiziellen Tor Browser herunterladen",
      s1_desc: "Öffne die offizielle Tor-Website, wähle die Version für dein System (Windows, macOS, Linux oder Android) und installiere den Browser wie gewohnt.",
      s1_ios: "Wenn du ein iPhone nutzt: Es gibt keinen offiziellen Tor Browser für iOS — verwende ein Android-Handy oder einen Computer.",
      s1_link_label: "Link:",
      s1_note: "{b:Wichtig:} Lade den Browser nur über {tor_site} herunter. Klicke nicht auf Suchmaschinen-Anzeigen — dort tarnen sich oft Fälschungen.",
      s2_title: "2. Browser starten und auf «Connect» klicken",
      s2_desc: "Klicke beim Start auf {connect} und warte einige Sekunden. Falls dein Anbieter Tor blockiert, öffne {configure} und aktiviere integrierte Brücken ({bridges}).",
      s3_title: "3. Sicherheitsstufe einstellen (Schild-Symbol)",
      s3_intro: "Damit das Forum zuverlässig funktioniert, führe 4 kurze Schritte aus:",
      s3_e1: "{b:Schritt 1:} Klicke oben rechts im Browser auf das Schild-Symbol.",
      s3_e2: "{b:Schritt 2:} Klicke im Menü auf {settings}.",
      s3_e3: "{b:Schritt 3:} Klicke unter {sec_level} auf {change_sec}.",
      s3_e4: "{b:Schritt 4:} Wähle {standard} oder {safer}.",
      s3_note: "Die Stufe {safest} empfehlen wir nicht: Sie kann Teile der Oberfläche blockieren und die Darstellung beeinträchtigen.",
      s4_title: "4. Schlüssel ({onion}-Adresse) in die Adressleiste einfügen",
      s4_desc: "Kopiere die Adresse von oben, füge sie oben in die Adressleiste von {tor_browser} ein (nicht in die DuckDuckGo/Google-Suche) und drücke {enter}. Das erste Laden kann 5–15 Sekunden dauern — im Tor-Netzwerk ist das normal.",
      sec_title: "Warum es sicher ist",
      sec_intro: "Fast die gesamte technische Arbeit für Anonymität übernehmen wir und das Tor-Netzwerk — du musst nichts Kompliziertes einstellen, achte nur auf ein paar einfache Gewohnheiten.",
      sec_h1: "Wie der Schutz funktioniert",
      sec_p1: "{b:Tor-Verschlüsselung:} Der Datenverkehr läuft über Tor. Das Forum sieht deine echte Adresse nicht und dein Anbieter sieht nicht, was du im Inneren öffnest.",
      sec_p2: "{b:Ohne persönliche Daten:} Für die Nutzung sind weder Telefonnummer, E-Mail noch Klarnamen nötig.",
      sec_h2: "Einfache Gewohnheiten",
      sec_h2_1: "{b:Eigener Nick und Passwort:} Wähle Namen und Passwort, die du nicht in sozialen Netzwerken verwendest.",
      sec_h2_2: "{b:Als Lesezeichen speichern:} Speichere die Adresse nach dem Öffnen in den Lesezeichen des Tor Browser.",
      sec_h2_3: "{b:Links prüfen:} Lade keine unbekannten Dateien herunter und öffne keine unnötigen externen Seiten.",
      con_title: "Kontaktinformationen",
      con_intro: "Wenn die Verbindung nicht klappt oder Fragen zum Forum bestehen, schreibe gerne an den Support.",
      con_label: "Support-E-Mail:",
      con_note: "Schreibe ohne persönliche Angaben — beschreibe einfach, bei welchem Schritt das Problem auftrat. Anonymere Dienste wie {tuta} oder {proton} sind von Vorteil, aber keine Pflicht.",
      back_top: "Nach oben ↑",
      toast_copied: "Kopiert"
    },
    fr: {
      code: "FR",
      nav_top: "Accueil",
      nav_instruction: "Guide",
      nav_security: "Sécurité",
      nav_contacts: "Contact",
      hero_eyebrow: "Espace anonyme sur le réseau Tor",
      hero_title: "Forum anonyme — échanger librement sans traces",
      hero_lead: "Le forum fonctionne au sein du réseau {tor} — sans numéro de téléphone, e-mail ni identité réelle. Vous trouverez ci-dessous l'adresse d'accès, le guide étape par étape et le fonctionnement de la sécurité.",
      key_label: "Adresse (clé) du forum pour Tor Browser :",
      key_hint: "Ce lien ne s'ouvre pas dans un navigateur classique (Chrome, Safari, Edge) — utilisez {tor_browser}.",
      inst_title: "Télécharger, configurer Tor et ouvrir le forum",
      inst_sub: "Tout prend 2 à 3 minutes. Suivez simplement les étapes dans l'ordre.",
      s1_title: "1. Téléchargez le Tor Browser officiel",
      s1_desc: "Rendez-vous sur le site officiel du projet Tor, choisissez votre système (Windows, macOS, Linux ou Android) et installez le navigateur.",
      s1_ios: "Si vous utilisez un iPhone, il n'existe pas de Tor Browser officiel pour iOS — utilisez un téléphone Android ou un ordinateur.",
      s1_link_label: "Lien :",
      s1_note: "{b:Important :} téléchargez uniquement depuis {tor_site}. Évitez les annonces sponsorisées des moteurs de recherche qui cachent parfois de fausses copies.",
      s2_title: "2. Lancez le navigateur et cliquez sur «Connect»",
      s2_desc: "Au démarrage, cliquez sur {connect} et patientez quelques secondes. Si Tor est bloqué par votre fournisseur, ouvrez {configure} et activez les ponts intégrés ({bridges}).",
      s3_title: "3. Réglez le niveau de sécurité (icône bouclier)",
      s3_intro: "Pour garantir le bon fonctionnement du forum, suivez ces 4 étapes :",
      s3_e1: "{b:Étape 1 :} cliquez sur l'icône du bouclier en haut à droite.",
      s3_e2: "{b:Étape 2 :} dans le menu qui s'ouvre, cliquez sur {settings}.",
      s3_e3: "{b:Étape 3 :} dans {sec_level}, cliquez sur {change_sec}.",
      s3_e4: "{b:Étape 4 :} choisissez {standard} ou {safer}.",
      s3_note: "Nous déconseillons {safest} : il peut bloquer des éléments d'interface et perturber le site.",
      s4_title: "4. Collez la clé (adresse {onion}) dans la barre d'adresse",
      s4_desc: "Copiez l'adresse en haut de cette page, collez-la dans la barre d'adresse tout en haut de {tor_browser} (pas dans la recherche DuckDuckGo/Google) et appuyez sur {enter}. Le premier chargement peut prendre 5 à 15 secondes.",
      sec_title: "Pourquoi c'est sûr",
      sec_intro: "Nous et le réseau Tor prenons en charge presque tout l'aspect technique de l'anonymat — aucun réglage complexe n'est nécessaire, gardez simplement quelques habitudes simples.",
      sec_h1: "Comment fonctionne la protection",
      sec_p1: "{b:Chiffrement Tor :} votre trafic passe par le réseau Tor. Le forum ne voit pas votre vraie adresse et votre fournisseur ne voit pas ce que vous consultez.",
      sec_p2: "{b:Aucune donnée personnelle :} aucun numéro de téléphone, e-mail ou vrai nom n'est demandé.",
      sec_h2: "Habitudes simples",
      sec_h2_1: "{b:Pseudo et mot de passe dédiés :} choisissez des identifiants que vous n'utilisez pas sur les réseaux sociaux.",
      sec_h2_2: "{b:Enregistrez en favori :} après votre première visite, ajoutez le forum aux favoris de Tor Browser.",
      sec_h2_3: "{b:Vérifiez les liens :} évitez de télécharger des fichiers inconnus ou d'ouvrir des sites externes inutiles.",
      con_title: "Informations de contact",
      con_intro: "En cas de souci de connexion ou de question sur le forum, écrivez au support.",
      con_label: "E-mail du support :",
      con_note: "Écrivez sans informations personnelles — décrivez simplement l'étape où survient le problème. L'utilisation de messageries plus confidentielles comme {tuta} ou {proton} est appréciée, mais pas obligatoire.",
      back_top: "Haut de page ↑",
      toast_copied: "Copié"
    },
    es: {
      code: "ES",
      nav_top: "Inicio",
      nav_instruction: "Guía",
      nav_security: "Seguridad",
      nav_contacts: "Contacto",
      hero_eyebrow: "Espacio anónimo en la red Tor",
      hero_title: "Foro anónimo — comunicación libre sin rastros",
      hero_lead: "El foro funciona dentro de la red {tor}, sin necesidad de teléfono, correo ni identidad real. Abajo tienes la dirección de acceso, una guía paso a paso y cómo funciona la seguridad.",
      key_label: "Dirección (clave) del foro para Tor Browser:",
      key_hint: "Este enlace no se abrirá en navegadores normales (Chrome, Safari, Edge) — usa {tor_browser}.",
      inst_title: "Cómo descargar, configurar Tor y abrir el foro",
      inst_sub: "Todo el proceso toma 2–3 minutos. Sigue los pasos en orden.",
      s1_title: "1. Descarga el Tor Browser oficial",
      s1_desc: "Ve al sitio oficial del proyecto Tor, elige la versión para tu sistema (Windows, macOS, Linux o Android) e instálalo como un programa normal.",
      s1_ios: "Si usas iPhone, no hay un Tor Browser oficial para iOS — usa un teléfono Android o un ordenador.",
      s1_link_label: "Enlace:",
      s1_note: "{b:Importante:} descarga el navegador solo desde {tor_site}. Evita anuncios en buscadores, ya que suelen ocultar copias falsas.",
      s2_title: "2. Abre el navegador y pulsa «Connect»",
      s2_desc: "Al iniciar Tor Browser, pulsa {connect} y espera unos segundos. Si tu operador bloquea Tor y la barra se detiene, abre {configure} y activa los puentes integrados ({bridges}).",
      s3_title: "3. Ajusta el nivel de seguridad (icono del escudo)",
      s3_intro: "Para que la interfaz del foro funcione sin fallos, realiza 4 pasos rápidos:",
      s3_e1: "{b:Paso 1:} pulsa el icono del escudo en la esquina superior derecha.",
      s3_e2: "{b:Paso 2:} en el menú desplegado, pulsa {settings}.",
      s3_e3: "{b:Paso 3:} en la sección {sec_level}, pulsa {change_sec}.",
      s3_e4: "{b:Paso 4:} selecciona {standard} o {safer}.",
      s3_note: "No recomendamos {safest}: puede bloquear partes de la interfaz y hacer que el sitio falle.",
      s4_title: "4. Pega la clave (dirección {onion}) en la barra de direcciones",
      s4_desc: "Copia la dirección de arriba, pégala en la barra superior de {tor_browser} (no en el buscador DuckDuckGo/Google) y pulsa {enter}. La primera carga puede tardar 5–15 segundos; es normal en Tor.",
      sec_title: "Por qué es seguro",
      sec_intro: "Nosotros y la red Tor nos encargamos de casi todo el trabajo técnico de anonimato — no necesitas configuraciones complicadas, solo seguir unos hábitos básicos.",
      sec_h1: "Cómo funciona la protección",
      sec_p1: "{b:Cifrado Tor:} el tráfico viaja por la red Tor, así que el foro no ve tu dirección real ni tu proveedor sabe qué abres dentro.",
      sec_p2: "{b:Sin datos personales:} no necesitas teléfono, correo ni nombre real para participar.",
      sec_h2: "Hábitos sencillos",
      sec_h2_1: "{b:Usuario y contraseña propios:} elige un apodo y contraseña que no uses en redes sociales.",
      sec_h2_2: "{b:Guárdalo en marcadores:} tras entrar por primera vez, añade el foro a los marcadores de Tor Browser.",
      sec_h2_3: "{b:Revisa los enlaces:} evita descargar archivos desconocidos o abrir enlaces externos sin necesidad.",
      con_title: "Información de contacto",
      con_intro: "Si tienes problemas para conectarte o dudas sobre el foro, escribe al soporte.",
      con_label: "Correo de soporte:",
      con_note: "Escribe sin datos personales — solo indica en qué paso surgió el problema. Es recomendable usar servicios más privados como {tuta} o {proton}, aunque no es obligatorio.",
      back_top: "Volver arriba ↑",
      toast_copied: "Copiado"
    },
    it: {
      code: "IT",
      nav_top: "Inizio",
      nav_instruction: "Guida",
      nav_security: "Sicurezza",
      nav_contacts: "Contatti",
      hero_eyebrow: "Spazio anonimo sulla rete Tor",
      hero_title: "Forum anonimo — dialogo libero senza tracce",
      hero_lead: "Il forum funziona all'interno della rete {tor}, senza numero di telefono, e-mail o identità reale. Qui sotto trovi l'indirizzo di accesso, la guida passo-passo e come funziona la sicurezza.",
      key_label: "Indirizzo (chiave) del forum per Tor Browser:",
      key_hint: "Questo link non si apre nei browser comuni (Chrome, Safari, Edge) — usa {tor_browser}.",
      inst_title: "Come scaricare, configurare Tor e aprire il forum",
      inst_sub: "L'intera procedura richiede 2–3 minuti. Segui i passaggi in ordine.",
      s1_title: "1. Scarica il Tor Browser ufficiale",
      s1_desc: "Visita il sito ufficiale del progetto Tor, scegli la versione per il tuo sistema (Windows, macOS, Linux o Android) e installalo come una normale app.",
      s1_ios: "Se usi un iPhone, non esiste un Tor Browser ufficiale per iOS — usa un telefono Android oppure un computer.",
      s1_link_label: "Link:",
      s1_note: "{b:Importante:} scarica il browser solo da {tor_site}. Evita gli annunci nei motori di ricerca, dove spesso si nascondono copie false.",
      s2_title: "2. Avvia il browser e clicca «Connect»",
      s2_desc: "All'avvio di Tor Browser, clicca {connect} e attendi qualche secondo. Se il provider blocca Tor e la barra si ferma, apri {configure} e attiva i bridge integrati ({bridges}).",
      s3_title: "3. Imposta il livello di sicurezza (icona scudo)",
      s3_intro: "Per mantenere stabile l'interfaccia del forum, segui 4 brevi passaggi:",
      s3_e1: "{b:Fase 1:} clicca sull'icona dello scudo in alto a destra nel browser.",
      s3_e2: "{b:Fase 2:} nel menu aperto, clicca su {settings}.",
      s3_e3: "{b:Fase 3:} nella sezione {sec_level}, clicca su {change_sec}.",
      s3_e4: "{b:Fase 4:} seleziona {standard} oppure {safer}.",
      s3_note: "Sconsigliamo la modalità {safest}: può bloccare parti dell'interfaccia causando malfunzionamenti del sito.",
      s4_title: "4. Incolla la chiave (indirizzo {onion}) nella barra degli indirizzi",
      s4_desc: "Copia l'indirizzo dall'alto della pagina, incollalo nella barra in cima a {tor_browser} (non nella ricerca DuckDuckGo/Google) e premi {enter}. Il primo caricamento può richiedere 5–15 secondi.",
      sec_title: "Perché è sicuro",
      sec_intro: "Quasi tutto il lavoro tecnico per l'anonimato è gestito da noi e dalla rete Tor — non servono impostazioni complesse, basta seguire poche semplici abitudini.",
      sec_h1: "Come funziona la protezione",
      sec_p1: "{b:Crittografia Tor:} il traffico passa attraverso la rete Tor, così il forum non vede il tuo indirizzo reale e il provider non vede cosa apri all'interno.",
      sec_p2: "{b:Nessun dato personale:} non servono numero di telefono, e-mail o nome reale.",
      sec_h2: "Semplici abitudini",
      sec_h2_1: "{b:Nick e password dedicati:} scegli un nome utente e una password che non usi sui social network.",
      sec_h2_2: "{b:Salva nei segnalibri:} dopo il primo accesso aggiungi il forum ai segnalibri di Tor Browser.",
      sec_h2_3: "{b:Controlla i link:} evita di scaricare file sconosciuti o aprire siti esterni senza motivo.",
      con_title: "Contatti",
      con_intro: "Se hai difficoltà a connetterti o domande sul forum, scrivi pure al supporto.",
      con_label: "E-mail del supporto:",
      con_note: "Scrivi senza dati personali — indica solo a quale passaggio hai incontrato problemi. È preferibile usare servizi più riservati come {tuta} o {proton}, ma non è obbligatorio.",
      back_top: "Torna su ↑",
      toast_copied: "Copiato"
    },
    cs: {
      code: "CS",
      nav_top: "Úvod",
      nav_instruction: "Návod",
      nav_security: "Bezpečnost",
      nav_contacts: "Kontakt",
      hero_eyebrow: "Anonymní prostor v síti Tor",
      hero_title: "Anonymní fórum — volná diskuze beze stop",
      hero_lead: "Fórum běží uvnitř sítě {tor} — bez telefonního čísla, e-mailu nebo skutečné identity. Níže najdeš vstupní adresu, stručný návod i vysvětlení bezpečnosti.",
      key_label: "Adresa (klíč) fóra pro Tor Browser:",
      key_hint: "Tento odkaz se v běžném prohlížeči (Chrome, Safari, Edge) neotevře — použij {tor_browser}.",
      inst_title: "Jak stáhnout, nastavit Tor a otevřít fórum",
      inst_sub: "Celý postup zabere 2–3 minuty. Postupuj podle kroků.",
      s1_title: "1. Stáhni oficiální Tor Browser",
      s1_desc: "Přejdi na oficiální web projektu Tor, vyber verzi pro svůj systém (Windows, macOS, Linux nebo Android) a nainstaluj prohlížeč jako běžnou aplikaci.",
      s1_ios: "Pokud používáš iPhone, oficiální Tor Browser pro iOS neexistuje — použij telefon s Androidem nebo počítač.",
      s1_link_label: "Odkaz:",
      s1_note: "{b:Důležité:} stahuj prohlížeč pouze z oficiálního webu {tor_site}. Neklikej na reklamy ve vyhledávačích — často bývají falešné.",
      s2_title: "2. Spusť prohlížeč a klikni na «Connect»",
      s2_desc: "Po otevření Tor Browser klikni na {connect} a pár sekund počkej. Pokud poskytovatel síť Tor blokuje, otevři {configure} a zapni vestavěné mosty ({bridges}).",
      s3_title: "3. Nastav úroveň zabezpečení (ikona štítu)",
      s3_intro: "Aby rozhraní fóra fungovalo správně, proveď 4 krátké kroky:",
      s3_e1: "{b:Krok 1:} klikni na ikonu štítu v pravém horním rohu prohlížeče.",
      s3_e2: "{b:Krok 2:} v otevřeném menu klikni na {settings}.",
      s3_e3: "{b:Krok 3:} v sekci {sec_level} klikni na {change_sec}.",
      s3_e4: "{b:Krok 4:} vyber úroveň {standard} nebo {safer}.",
      s3_note: "Režim {safest} nedoporučujeme: může blokovat části rozhraní a web pak nemusí fungovat správně.",
      s4_title: "4. Vlož klíč (adresu {onion}) do adresního řádku",
      s4_desc: "Zkopíruj adresu ze začátku stránky, vlož ji do horního adresního řádku {tor_browser} (ne do vyhledávání DuckDuckGo/Google) a stiskni {enter}. První načtení může trvat 5–15 sekund.",
      sec_title: "Proč je to bezpečné",
      sec_intro: "Téměř veškerou technickou práci kolem anonymity zajišťujeme my a síť Tor — nemusíš nic složitě nastavovat, stačí dodržovat pár jednoduchých návyků.",
      sec_h1: "Jak ochrana funguje",
      sec_p1: "{b:Šifrování přes Tor:} provoz prochází sítí Tor, takže fórum nevidí tvou skutečnou adresu a poskytovatel nevidí, co uvnitř otevíráš.",
      sec_p2: "{b:Bez osobních údajů:} k účasti není potřeba telefon, e-mail ani pravé jméno.",
      sec_h2: "Jednoduché návyky",
      sec_h2_1: "{b:Vlastní přezdívka a heslo:} zvol si jméno a heslo, které nepoužíváš na sociálních sítích.",
      sec_h2_2: "{b:Ulož do záložek:} po prvním vstupu si adresu přidej do záložek v Tor Browser.",
      sec_h2_3: "{b:Kontroluj odkazy:} nestahuj neznámé soubory a neotevírej cizí odkazy bez důvodu.",
      con_title: "Kontaktní informace",
      con_intro: "Pokud se nedaří připojit nebo máš dotaz k fóru, klidně napiš na podporu.",
      con_label: "E-mail podpory:",
      con_note: "Piš bez osobních údajů — jen popiš, u jakého kroku nastal problém. Vhodnější jsou anonymnější služby jako {tuta} nebo {proton}, ale není to nutné.",
      back_top: "Zpět nahoru ↑",
      toast_copied: "Zkopírováno"
    },
    ro: {
      code: "RO",
      nav_top: "Început",
      nav_instruction: "Ghid",
      nav_security: "Securitate",
      nav_contacts: "Contact",
      hero_eyebrow: "Spațiu anonim în rețeaua Tor",
      hero_title: "Forum anonim — comunicare liberă fără urme",
      hero_lead: "Forumul funcționează în interiorul rețelei {tor}, fără număr de telefon, e-mail sau identitate reală. Mai jos găsești adresa de acces, ghidul pas cu pas și detalii despre siguranță.",
      key_label: "Adresa (cheia) forumului pentru Tor Browser:",
      key_hint: "Acest link nu se deschide în browserele obișnuite (Chrome, Safari, Edge) — folosește {tor_browser}.",
      inst_title: "Cum descarci, configurezi Tor și deschizi forumul",
      inst_sub: "Întregul proces durează 2–3 minute. Urmează pașii în ordine.",
      s1_title: "1. Descarcă Tor Browser oficial",
      s1_desc: "Accesează site-ul oficial al proiectului Tor, alege versiunea pentru sistemul tău (Windows, macOS, Linux sau Android) și instalează-l ca pe orice aplicație.",
      s1_ios: "Dacă folosești iPhone, nu există Tor Browser oficial pentru iOS — folosește un telefon Android sau un calculator.",
      s1_link_label: "Link:",
      s1_note: "{b:Important:} descarcă browserul doar de pe {tor_site}. Nu accesa reclamele din motoarele de căutare — adesea ascund copii false.",
      s2_title: "2. Pornește browserul și apasă «Connect»",
      s2_desc: "La deschidere, apasă {connect} și așteaptă câteva secunde. Dacă furnizorul blochează Tor și bara se oprește, deschide {configure} și activează punțile integrate ({bridges}).",
      s3_title: "3. Setează nivelul de securitate (pictograma scut)",
      s3_intro: "Pentru ca interfața forumului să funcționeze corect, urmează 4 pași scurți:",
      s3_e1: "{b:Etapa 1:} apasă pictograma scut din colțul dreapta-sus al browserului.",
      s3_e2: "{b:Etapa 2:} în meniul deschis, apasă butonul {settings}.",
      s3_e3: "{b:Etapa 3:} în secțiunea {sec_level}, apasă {change_sec}.",
      s3_e4: "{b:Etapa 4:} alege nivelul {standard} sau {safer}.",
      s3_note: "Nu recomandăm modul {safest}: poate bloca părți ale interfeței și site-ul poate funcționa incorect.",
      s4_title: "4. Lipește cheia (adresa {onion}) în bara de adrese",
      s4_desc: "Copiază adresa de sus, lipește-o în bara de adrese din partea de sus a {tor_browser} (nu în căutarea DuckDuckGo/Google) și apasă {enter}. Prima încărcare poate dura 5–15 secunde.",
      sec_title: "De ce este sigur",
      sec_intro: "Aproape toată partea tehnică de anonimitate este gestionată de noi și de rețeaua Tor — nu ai nevoie de setări complicate, doar de câteva obiceiuri simple.",
      sec_h1: "Cum funcționează protecția",
      sec_p1: "{b:Criptare prin Tor:} traficul trece prin rețeaua Tor, astfel forumul nu îți vede adresa reală, iar furnizorul nu vede ce deschizi în interior.",
      sec_p2: "{b:Fără date personale:} nu sunt necesare număr de telefon, e-mail sau nume real.",
      sec_h2: "Obiceiuri simple",
      sec_h2_1: "{b:Nume și parolă separate:} alege un pseudonim și o parolă pe care nu le folosești pe rețelele sociale.",
      sec_h2_2: "{b:Salvează la favorite:} după prima accesare, adaugă forumul la marcajele din Tor Browser.",
      sec_h2_3: "{b:Verifică linkurile:} evită să descarci fișiere necunoscute sau să deschizi site-uri externe fără motiv.",
      con_title: "Informații de contact",
      con_intro: "Dacă nu reușești să te conectezi sau ai întrebări despre forum, scrie-ne fără griji la suport.",
      con_label: "E-mail suport:",
      con_note: "Scrie fără informații personale — menționează doar la ce pas a apărut problema. Este de preferat să folosești servicii mai discrete precum {tuta} sau {proton}, dar nu este obligatoriu.",
      back_top: "Înapoi sus ↑",
      toast_copied: "Copiat"
    }
  };

  function renderTemplate(el, template) {
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }

    var pattern = /\{(\w+)(?::([^}]+))?\}/g;
    var lastIndex = 0;
    var match;

    while ((match = pattern.exec(template)) !== null) {
      if (match.index > lastIndex) {
        el.appendChild(document.createTextNode(template.slice(lastIndex, match.index)));
      }
      var key = match[1];
      var arg = match[2];
      if (key === "b" && arg) {
        var strong = document.createElement("strong");
        strong.textContent = arg;
        el.appendChild(strong);
      } else if (TOKENS[key]) {
        var node = document.createElement(TOKENS[key].tag);
        node.textContent = TOKENS[key].text;
        el.appendChild(node);
      }
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < template.length) {
      el.appendChild(document.createTextNode(template.slice(lastIndex)));
    }
  }

  function applyLanguage(lang) {
    var dict = I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) {
        renderTemplate(nodes[i], dict[key]);
      }
    }

    var codeEl = document.getElementById("lang-code");
    if (codeEl) {
      codeEl.textContent = dict.code;
    }

    var items = document.querySelectorAll(".lang-item");
    for (var j = 0; j < items.length; j++) {
      items[j].classList.toggle("is-active", items[j].getAttribute("data-lang") === lang);
    }
  }

  function showToast() {
    var toast = document.getElementById("copy-toast");
    if (!toast) return;
    toast.classList.add("show");
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(area);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showToast, function () {
        fallbackCopy(text);
        showToast();
      });
      return;
    }

    fallbackCopy(text);
    showToast();
  }

  function markMissing(img) {
    var box = img.closest(".photo-box");
    if (!box || box.classList.contains("is-missing")) return;
    box.classList.add("is-missing");
    var label = document.createElement("span");
    label.textContent = "Empty";
    box.appendChild(label);
  }

  function closeLangMenu() {
    var menu = document.getElementById("lang-menu");
    var btn = document.getElementById("lang-btn");
    if (!menu || !btn) return;
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  document.addEventListener("click", function (event) {
    var copyBtn = event.target.closest("[data-copy-target]");
    if (copyBtn) {
      var target = document.getElementById(copyBtn.getAttribute("data-copy-target"));
      if (target) {
        copyText(target.textContent.trim());
      }
      return;
    }

    var langBtn = event.target.closest("#lang-btn");
    if (langBtn) {
      var menu = document.getElementById("lang-menu");
      if (!menu) return;
      var willOpen = menu.hidden;
      menu.hidden = !willOpen;
      langBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      return;
    }

    var langItem = event.target.closest(".lang-item");
    if (langItem) {
      applyLanguage(langItem.getAttribute("data-lang"));
      closeLangMenu();
      return;
    }

    if (!event.target.closest(".lang-wrap")) {
      closeLangMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLangMenu();
    }
  });

  document.addEventListener(
    "error",
    function (event) {
      var target = event.target;
      if (target && target.classList && target.classList.contains("step-img")) {
        markMissing(target);
      }
    },
    true
  );

  document.addEventListener("DOMContentLoaded", function () {
    var imgs = document.querySelectorAll(".step-img");
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].complete && imgs[i].naturalWidth === 0) {
        markMissing(imgs[i]);
      }
    }
  });
})();
