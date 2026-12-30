# Rubin GP · O altă viziune

[Pagina principală](https://rubingp.pages.dev/) a lui Rubin GP, specialist în dezvoltarea și optimizarea afacerilor din Chișinău.

## Site personal în limba română

Proiect static pentru Cloudflare Pages. Sursa publicată se păstrează în ramura `cloudflare-production`. Pentru publicare, încarcă un ZIP care conține numai index.html, styles.css, script.js și assets/ în proiectul Cloudflare Pages `rubingp`. Ramura `main` și adresa veche GitHub Pages se păstrează separat. Nu are nevoie de compilare, sistem de conturi, servicii de formulare sau chei API. Nu instalează module de urmărire. Imaginile și fonturile sunt locale.

- [Cum te ajut](https://rubingp.pages.dev/#expertiza) oferă cinci situații concrete și câte o verificare utilă.
- [Cum lucrez](https://rubingp.pages.dev/#metoda) explică trei etape ale colaborării.
- [Exemplul](https://rubingp.pages.dev/#exemplu) descrie o cofetărie ipotetică. Toate prețurile sunt ilustrative.
- [Calculatorul](https://rubingp.pages.dev/#calculator) compară suma care rămâne după costurile variabile, înainte și după o reducere. Prețul redus se rotunjește la un ban. Volumul se raportează la zece comenzi inițiale, iar numărul necesar de comenzi se rotunjește în sus.
- [Despre mine](https://rubingp.pages.dev/#despre) și [RGPBusiness](https://rubingp.pages.dev/#rgpb) separă profilul personal de activitatea echipei. Secțiunea despre colaborare arată ce se stabilește înainte de lucru; nu prezintă testimoniale necoroborate.
- [Contact](https://rubingp.pages.dev/#contact) deschide canalul ales de vizitator. Mesajele sugerate pot fi copiate sau deschise ca schițe în aplicația de e-mail. Vizitatorul decide ce trimite. Datele din calculator nu se salvează și nu intră în mesaje.

## Întreținere

Conținutul, datele structurate și metadatele pentru distribuire se află în `index.html`. Aspectul se află în `styles.css`, iar interacțiunile și calculele în `script.js`. La schimbarea adresei publice, actualizează adresa canonică, Open Graph și JSON-LD.

Pentru verificarea calculelor rulează `node tests/calculator.cjs` din rădăcina proiectului. Verifică și meniul pe ecrane înguste, legăturile interne, cele cinci situații și copierea fără permisiuni pentru clipboard.

## Imagini și caractere

Semnătura Rubin GP este versiunea Champagne Gold din identitatea vizuală a brandului. Portretul de copertă a fost realizat cu ajutorul IA pe baza fotografiilor lui Rubin GP. Fotografia din secțiunea personală provine din ediția anterioară a site-ului. Ilustrația cu tortul a fost generată pentru exemplul de vânzare. Aceste imagini nu documentează o întâlnire cu un client.

Manrope și Lora sunt furnizate local în format WOFF2. Licențele SIL Open Font License se află în [manrope-OFL.txt](assets/fonts/manrope-OFL.txt) și [lora-OFL.txt](assets/fonts/lora-OFL.txt).
