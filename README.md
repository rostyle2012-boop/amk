# Site Web — GROUPE AMK (groupeamk.ca)

Site professionnel de **Construction et rénovation AMK Inc.**, construit avec **Next.js 16, React 19 et Tailwind CSS 4**.

- 5 pages : Accueil, Services, Réalisations, À propos, Contact (+ Politique de confidentialité et page 404)
- Responsive (téléphone, tablette, ordinateur), menu mobile, barre d'appel/soumission fixe sur téléphone
- Formulaire de soumission fonctionnel (envoi par courriel via Resend), protection anti-robots
- SEO local Québec : balises titre/description par page, `fr-CA`, données structurées Schema.org (*GeneralContractor*, licence RBQ, villes desservies), `sitemap.xml`, `robots.txt`, image de partage Open Graph
- Google Analytics 4 prêt à brancher, avec bannière de consentement conforme à la **Loi 25**
- Carte Google Maps du secteur desservi, liens `mailto:` / `tel:` cliquables
- Animations sobres (apparition au défilement, zoom lent des photos) désactivées si l'utilisateur préfère réduire les animations

---

## 1. Démarrer sur votre ordinateur

Prérequis : **Node.js 20.9 ou plus récent** (https://nodejs.org).

```bash
npm install
cp .env.example .env.local     # puis remplissez les valeurs (voir sections 3 et 4)
npm run dev                    # ouvre http://localhost:3000
```

Pour vérifier la version de production : `npm run build` puis `npm start`.

## 2. Personnaliser le contenu (aucune connaissance technique avancée requise)

| Quoi | Fichier |
|---|---|
| Téléphone, courriel, licence RBQ, villes desservies, carte | `src/lib/site.ts` |
| Photos (accueil, services, galerie) | `src/lib/images.ts` + vos fichiers dans `public/images/` |
| Services, projets de la galerie, paires avant/après, valeurs | `src/lib/content.ts` |
| Textes des pages | `src/app/<page>/page.tsx` |
| Logo officiel (emblème + nom) | `src/components/LogoMark.tsx`, `src/components/Logo.tsx`, `src/app/icon.svg` |
| Couleurs et polices | `src/app/globals.css` (bloc `@theme`) |

**Téléphone :** 514 589-5594 (dans `site.ts`). Il apparaît automatiquement partout : en-tête, accueil, barre d'appel mobile, contact, pied de page et données Google. Si vous videz ce champ, les boutons « Appeler » disparaissent.

### Logo
Le logo officiel (emblème « toit · AMK · fondation » + nom) est intégré au site : en-tête, pied de page, icône d'onglet (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`) et image de partage sur Facebook/Google (`src/app/opengraph-image.png`). Les fichiers sources complets (SVG, PNG, réseaux sociaux) sont fournis séparément dans le kit de logo.

### Photos
Les photos du site sont de vraies photos de projets terminés, dans `public/images/realisations/` (recadrées, retouchées — lumière, couleurs, lignes verticales —, compressées, **métadonnées et position GPS retirées**).

**Conseils pour de meilleures photos** : photographiez les projets une fois terminés et nettoyés, de jour, toutes les lumières allumées, le téléphone tenu **droit** (pas penché vers le sol) à hauteur de poitrine, en mode 0,5× ou grand-angle, depuis un coin de la pièce. Retirez outils, boîtes et effets personnels, et évitez les reflets dans les miroirs. Pour vos projets vedettes, un photographe immobilier fait une énorme différence.
Pour en ajouter : déposez le fichier JPG dans ce dossier, puis ajoutez une ligne dans `src/lib/images.ts` et dans la liste `projects` de `src/lib/content.ts`.
Pour un comparateur avant/après à curseur, ajoutez deux photos prises **du même angle** dans `beforeAfter` (`src/lib/content.ts`) : la section s'affiche automatiquement.

### ⚠️ À faire avant la mise en ligne
1. Vérifier que **toutes les photos montrent des travaux réalisés par Groupe AMK** et que les clients concernés sont d'accord (aucun visage, adresse ni numéro civique n'est visible).
2. Relire les textes (services offerts, engagements) pour qu'ils correspondent exactement à vos pratiques.
3. Compléter la **politique de confidentialité** (nom et titre du responsable de la protection des renseignements personnels — exigé par la Loi 25).
4. Tester le formulaire une fois en ligne.

## 3. Formulaire de soumission (Resend)

Les demandes sont envoyées à `info@groupeamk.ca` (redirigée vers `groupeamk@hotmail.com`) par l'API de **Resend** (forfait gratuit suffisant pour un site vitrine). Le client peut répondre directement : l'adresse « Répondre à » est celle du client.

1. Créez un compte sur https://resend.com.
2. **Domains → Add domain → `groupeamk.ca`**, puis ajoutez chez votre registraire de domaine les enregistrements DNS indiqués par Resend (SPF/DKIM). Attendez la vérification.
3. **API Keys → Create API key**.
4. Variables d'environnement :
   ```
   RESEND_API_KEY=re_xxxxxxxx
   RESEND_FROM="Site Web Groupe AMK <soumissions@groupeamk.ca>"
   CONTACT_TO_EMAIL=info@groupeamk.ca
   ```

> Pour tester avant d'avoir vérifié le domaine, laissez `RESEND_FROM` vide : l'expéditeur de test `onboarding@resend.dev` est utilisé, mais Resend n'envoie alors qu'à l'adresse du compte Resend lui-même.
> Pensez à vérifier le dossier « Courrier indésirable » de Hotmail lors des premiers envois.

Tant qu'aucune clé n'est configurée, le formulaire ouvre l'application de courriel du visiteur avec un courriel déjà rempli, adressé à `info@groupeamk.ca` (il n'a qu'à appuyer sur « Envoyer ») : aucune demande n'est perdue.

## 4. Google Analytics 4

1. Créez une propriété GA4 sur https://analytics.google.com et un flux de données Web pour `https://groupeamk.ca`.
2. Copiez l'ID de mesure (`G-XXXXXXXXXX`) dans `NEXT_PUBLIC_GA_ID`.
3. Une bannière de consentement s'affiche alors automatiquement ; GA n'est chargé **qu'après acceptation** (Loi 25). Chaque demande de soumission envoyée génère l'événement `generate_lead`.

## 5. Mise en ligne sur groupeamk.ca (recommandé : Vercel)

Vercel est l'hébergeur conçu par les créateurs de Next.js ; tout fonctionne sans configuration (pages, formulaire, optimisation des images).

1. Créez un dépôt **GitHub** et poussez-y ce dossier :
   ```bash
   git init && git add . && git commit -m "Site Groupe AMK"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/groupeamk.git
   git push -u origin main
   ```
2. Sur https://vercel.com : **Add New → Project → Import** le dépôt. Le préréglage Next.js est détecté automatiquement.
3. Avant de déployer, ajoutez les **Environment Variables** (`RESEND_API_KEY`, `RESEND_FROM`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_GA_ID`), puis **Deploy**.
4. **Settings → Domains** : ajoutez `groupeamk.ca` et `www.groupeamk.ca`. Vercel affiche les enregistrements DNS à créer chez votre registraire (généralement un enregistrement **A** pour `groupeamk.ca` et un **CNAME** pour `www`). Copiez exactement les valeurs affichées par Vercel. Le certificat HTTPS est fourni automatiquement.
5. Chaque modification poussée sur GitHub est remise en ligne automatiquement.

> Le forfait gratuit « Hobby » de Vercel est réservé à un usage personnel non commercial ; pour le site d'une entreprise, prévoyez le forfait Pro (vérifiez les conditions et tarifs actuels). Alternative : **Netlify**, qui prend aussi en charge Next.js (formulaire inclus via la route `/api/soumission`).

## 6. Être trouvé sur Google (SEO local)

1. **Google Search Console** (https://search.google.com/search-console) : ajoutez la propriété de domaine `groupeamk.ca`, puis soumettez `https://groupeamk.ca/sitemap.xml`.
2. **Fiche Google Business Profile** : c'est le facteur n° 1 pour apparaître dans « entrepreneur général près de moi » et sur Google Maps. Utilisez exactement le même nom, téléphone et site Web que sur le site, choisissez la catégorie « Entrepreneur général » et définissez la zone desservie (Laurentides).
3. Ajoutez régulièrement de nouveaux projets à la galerie avec des titres incluant la ville (ex. « Cuisine sur mesure — Blainville »).
4. Courriel sur le domaine : `info@groupeamk.ca` (soumissions), `payable@groupeamk.ca` (paiements) et `alex@groupeamk.ca` sont redirigées gratuitement vers `groupeamk@hotmail.com` par Forward Email. Réglages DNS chez Vercel : MX `mx1.forwardemail.net` (10) et `mx2.forwardemail.net` (20), TXT `forward-email=info:groupeamk@hotmail.com,payable:groupeamk@hotmail.com,alex:groupeamk@hotmail.com` et TXT SPF `v=spf1 a include:spf.forwardemail.net -all`. Pour ajouter une adresse, ajoutez `,nom:groupeamk@hotmail.com` à la fin du TXT `forward-email`. Les réponses partent de la boîte Hotmail.

## Structure du projet

```
src/
├── app/
│   ├── page.tsx                      Accueil
│   ├── services/page.tsx             Nos services
│   ├── realisations/page.tsx         Galerie (+ avant/après si fourni)
│   ├── a-propos/page.tsx             À propos
│   ├── contact/page.tsx              Formulaire, coordonnées, carte
│   ├── politique-de-confidentialite/ Loi 25
│   ├── api/soumission/route.ts       Réception et envoi du formulaire
│   ├── layout.tsx                    En-tête, pied de page, SEO global
│   ├── sitemap.ts · robots.ts · manifest.ts · opengraph-image.tsx · icon.svg
│   └── globals.css                   Couleurs, polices, animations
├── components/                       Header, Footer, Gallery, BeforeAfter, ContactForm, Analytics…
└── lib/
    ├── site.ts                       Coordonnées de l'entreprise
    ├── content.ts                    Services, projets, valeurs
    └── images.ts                     Photos
```
