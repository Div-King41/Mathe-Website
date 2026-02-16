addEventListener ("load", function() {
    document.body.classList.add("loaded");
});


        const sections = {
        addition: [
            { text:"Ein Lager hat 145 Schrauben und erhält 278 weitere. Wie viele Schrauben sind jetzt im Lager?", options:[423,400,420,430], answer:423, explanation:"145 + 278 = 423 Schrauben insgesamt." },
            { text:"In einem Büro liegen 325 Dokumente und 489 weitere werden geliefert. Wie viele Dokumente sind jetzt da?", options:[814,810,820,800], answer:814, explanation:"325 + 489 = 814 Dokumente." },
            { text:"Ein LKW fährt morgens 186 km und nachmittags 214 km. Wie viele Kilometer fährt er insgesamt?", options:[400,390,420,410], answer:400, explanation:"186 + 214 = 400 km." },
            { text:"Eine Schule kauft 1.250 Stifte und später noch 860 Stifte. Wie viele Stifte hat die Schule jetzt?", options:[2110,2000,2050,2100], answer:2110, explanation:"1.250 + 860 = 2.110 Stifte." },
            { text:"Ein Lager produziert 375 Teile und später 428 Teile mehr. Wie viele Teile sind insgesamt produziert?", options:[803,800,810,820], answer:803, explanation:"375 + 428 = 803 Teile." },
            { text:"Ein Arbeiter arbeitet 7 Stunden am Montag und 9 Stunden am Dienstag. Wie viele Stunden arbeitet er insgesamt?", options:[16,15,17,18], answer:16, explanation:"7 + 9 = 16 Stunden." },
            { text:"Ein Geschäft verkauft morgens Waren im Wert von 2.450 € und nachmittags für 1.875 €. Wie hoch ist der Gesamtumsatz?", options:[4325,4300,4350,4400], answer:4325, explanation:"2.450 + 1.875 = 4.325 €." },
            { text:"Ein Lager hat 1.200 kg Stahl und bekommt 850 kg dazu. Wie viel kg Stahl sind jetzt vorhanden?", options:[2050,2000,2100,1950], answer:2050, explanation:"1.200 + 850 = 2.050 kg Stahl." },
            { text:"Gebäude A hat 365 Mitarbeiter, Gebäude B 489 Mitarbeiter. Wie viele Mitarbeiter arbeiten insgesamt?", options:[854,850,860,855], answer:854, explanation:"365 + 489 = 854 Mitarbeiter." },
            { text:"Ein Raum hat 48 m Kabel, ein anderer 67 m. Wie viele Meter Kabel sind das zusammen?", options:[115,110,120,125], answer:115, explanation:"48 + 67 = 115 m Kabel." }
        ],
        subtraction: [
            { text:"Ein Lager hat 950 Kartons. 387 werden verschickt. Wie viele bleiben übrig?", options:[563,550,560,570], answer:563, explanation:"950 − 387 = 563 Kartons übrig." },
            { text:"Eine Bestellung von 1.200 Teilen ist angekommen, 875 Teile fehlen. Wie viele Teile sind da?", options:[325,300,320,330], answer:325, explanation:"1.200 − 875 = 325 Teile vorhanden." },
            { text:"Von 500 m Kabel werden 178 m benutzt. Wie viel Kabel bleibt?", options:[322,312,330,300], answer:322, explanation:"500 − 178 = 322 m Kabel bleiben." },
            { text:"Ein Budget von 5.000 € wird genutzt, 3.460 € sind ausgegeben. Wie viel bleibt?", options:[1540,1500,1550,1600], answer:1540, explanation:"5.000 − 3.460 = 1.540 € übrig." },
            { text:"Geplant waren 40 Arbeitsstunden, 34 wurden gearbeitet. Wie viele Stunden fehlen?", options:[6,5,7,8], answer:6, explanation:"40 − 34 = 6 Stunden fehlen." },
            { text:"Ein LKW wiegt 1.800 kg. 675 kg werden abgeladen. Wie viel bleibt?", options:[1125,1100,1200,1050], answer:1125, explanation:"1.800 − 675 = 1.125 kg." },
            { text:"Kapazität 2.000 Teile, 1.468 belegt. Wie viele frei?", options:[532,520,540,550], answer:532, explanation:"2.000 − 1.468 = 532 Teile frei." },
            { text:"750 Artikel bestellt, 489 defekt. Wie viele nutzbar?", options:[261,260,270,250], answer:261, explanation:"750 − 489 = 261 Artikel nutzbar." },
            { text:"Produktion gestern 980, heute 845. Wie viele weniger?", options:[135,130,140,125], answer:135, explanation:"980 − 845 = 135 Teile weniger." },
            { text:"Eine Stoffrolle 120 m, 37 m geschnitten. Wie viel bleibt?", options:[83,80,85,90], answer:83, explanation:"120 − 37 = 83 m Stoff übrig." }
        ],
        multiplication: [
            { text:"Eine Maschine produziert 4 Teile pro Minute. Wie viele Teile in 15 Minuten?", options:[60,50,55,65], answer:60, explanation:"4 × 15 = 60 Teile." },
            { text:"Ein Arbeiter verdient 18 € pro Stunde. Wie viel in 8 Stunden?", options:[144,120,150,160], answer:144, explanation:"18 × 8 = 144 €." },
            { text:"Ein Werkstück wiegt 45 kg, es werden 9 hergestellt. Gesamtgewicht?", options:[405,400,410,420], answer:405, explanation:"45 × 9 = 405 kg." },
            { text:"Ein Hersteller produziert 125 Teile pro Tag × 6 Tage. Gesamt?", options:[750,700,720,780], answer:750, explanation:"125 × 6 = 750 Teile." },
            { text:"32 Kisten à 14 Teile. Gesamt?", options:[448,450,440,460], answer:448, explanation:"32 × 14 = 448 Teile." },
            { text:"28 Pakete à 20 kg. Gesamtgewicht?", options:[560,550,570,580], answer:560, explanation:"28 × 20 = 560 kg." },
            { text:"16 Arbeiter produzieren je 7 Teile. Gesamt?", options:[112,110,115,120], answer:112, explanation:"16 × 7 = 112 Teile." },
            { text:"4,5 m Kabel pro Rolle × 12 Rollen. Gesamt?", options:[54,50,55,60], answer:54, explanation:"4,5 × 12 = 54 m." },
            { text:"75 Flaschen × 8 Kartons. Gesamt?", options:[600,580,610,620], answer:600, explanation:"75 × 8 = 600 Flaschen." },
            { text:"9 Maschinen × 17 Teile pro Maschine. Gesamt?", options:[153,150,160,155], answer:153, explanation:"9 × 17 = 153 Teile." }
        ],
        division: [
            { text:"960 Schrauben werden auf 8 Kisten verteilt. Wie viele pro Kiste?", options:[120,100,110,130], answer:120, explanation:"960 ÷ 8 = 120 Schrauben pro Kiste." },
            { text:"1.200 m Kabel auf 24 Bauprojekte verteilt. Wie viele m pro Projekt?", options:[50,48,60,52], answer:50, explanation:"1.200 ÷ 24 = 50 m pro Projekt." },
            { text:"720 Teile auf 6 Arbeiter. Wie viele pro Arbeiter?", options:[120,110,130,125], answer:120, explanation:"720 ÷ 6 = 120 Teile pro Arbeiter." },
            { text:"450 kg Material auf 15 Säcke. Wie viel pro Sack?", options:[30,25,35,40], answer:30, explanation:"450 ÷ 15 = 30 kg pro Sack." },
            { text:"1.500 € auf 5 Mitarbeiter. Wie viel pro Person?", options:[300,250,280,320], answer:300, explanation:"1.500 ÷ 5 = 300 € pro Mitarbeiter." },
            { text:"840 Teile auf 7 Maschinen. Wie viele pro Maschine?", options:[120,100,110,130], answer:120, explanation:"840 ÷ 7 = 120 Teile pro Maschine." },
            { text:"2.400 € auf 12 Projekte. Wie viel pro Projekt?", options:[200,220,180,210], answer:200, explanation:"2.400 ÷ 12 = 200 € pro Projekt." },
            { text:"360 m Kabel auf 6 Räume. Wie viel pro Raum?", options:[60,50,70,65], answer:60, explanation:"360 ÷ 6 = 60 m Kabel pro Raum." },
            { text:"1.800 kg Stahl auf 9 LKWs. Wie viel pro LKW?", options:[200,180,190,210], answer:200, explanation:"1.800 ÷ 9 = 200 kg pro LKW." },
            { text:"2.100 Teile auf 7 Lager. Wie viele pro Lager?", options:[300,290,310,280], answer:300, explanation:"2.100 ÷ 7 = 300 Teile pro Lager." }
        ]
        };

        let currentSection = [];
        let current = 0;
        let score = 0;
        let selectedOption = null;

        function startSection(sectionName) {
        currentSection = sections[sectionName];
        current = 0;
        score = 0;
        selectedOption = null;
        document.getElementById("section-title").textContent = sectionName.charAt(0).toUpperCase() + sectionName.slice(1);
        document.getElementById("question-container").style.display = "block";
        document.getElementById("confirmBtn").style.display = "block";
        document.getElementById("explanation").style.display = "none";
        document.getElementById("score-box").textContent = "";
        showQuestion();
        }

        function showQuestion() {
        let q = currentSection[current];
        document.getElementById("question").textContent = q.text;
        let optionsDiv = document.getElementById("options");
        optionsDiv.innerHTML = "";
        q.options.forEach(opt => {
            let btn = document.createElement("button");
            btn.textContent = opt;
            btn.onclick = () => selectOption(opt, btn);
            optionsDiv.appendChild(btn);
        });
        selectedOption = null;
        document.getElementById("explanation").style.display = "none";
        document.getElementById("progress").textContent = `Frage ${current + 1} von ${currentSection.length}`;
        }

        function selectOption(opt, btn) {
        selectedOption = opt;
        Array.from(document.getElementById("options").children).forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        }

        function checkAnswer() {
        if (selectedOption === null) { alert("Bitte wählen Sie eine Antwort!"); return; }
        let q = currentSection[current];
        if (selectedOption == q.answer) { score++; document.getElementById("explanation").textContent = "Richtig ✅ " + q.explanation; }
        else { document.getElementById("explanation").textContent = "Falsch ❌ Richtige Antwort: " + q.answer + ". " + q.explanation; }
        document.getElementById("explanation").style.display = "block";

        current++;
        if (current < currentSection.length) { setTimeout(showQuestion, 4000); }
        else { setTimeout(endSection, 4000); }
        }

        function endSection() {
        document.getElementById("question-container").style.display = "none";
        document.getElementById("confirmBtn").style.display = "none";
        document.getElementById("explanation").style.display = "block";
        document.getElementById("explanation").textContent = `Abschnitt beendet! Dein Ergebnis: ${score} / ${currentSection.length}`;
        }
