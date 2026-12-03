# Système de design KraussMaffei

Relevé du **2 décembre 2026**, demandé pour préparer une transposition à Plastera. Référence : [kraussmaffei.com/en](https://www.kraussmaffei.com/en).

## Portée et méthode

Quatre gabarits inspectés : accueil, activité injection, fiche produit PX et contact. Les valeurs proviennent des HTML, CSS et JavaScript publics effectivement livrés. Les conversions rem → px supposent une base navigateur de 16 px.

**Sources recoupées avec un rendu réel dans Chrome** : après libération d’espace, l’accueil a été mesuré à 390 × 844, 768 × 1024 et 1440 × 900 px ; la fiche produit à 390 × 844 et 1440 × 900 px. Le menu mobile a été ouvert et le survol d’un bouton testé. Les styles calculés et les captures complètent le relevé statique. Le navigateur intégré reste indisponible ; la vérification utilise le Chrome déjà installé, en profil isolé, via CDP. REA n’est pas connecté : ces observations ne sont pas des Evidence REA.

## Vérification visuelle et mesures complémentaires

Les captures sont conservées dans [kraussmaffei](kraussmaffei/) et les mesures dans [runtime-observations.json](kraussmaffei/runtime-observations.json).

| Mesure calculée | Mobile 390 × 844 | Desktop 1440 × 900 |
| --- | --- | --- |
| Famille de texte | DINPro, Helvetica, Arial, sans-serif | identique |
| Titre de section courant | 24 / 32 px, graisse 500 | 48 / 48 px, graisse 500 |
| Titre de carte éditoriale | 18 / 28 px, graisse 500 | 24 / 32 px, graisse 500 |
| Titre de fiche produit | 30 / 36 px, graisse 500 | 60 / 60 px, graisse 500 |
| Bouton square-button | 16 / 24 px, graisse 300 | identique |
| Liens du footer | 16 / 24 px, graisse 500 | 18 / 28 px, graisse 500 |
| Hauteur du hero | 219,375 px | 580 px |
| Largeur maximale de l’encart inspecté | pleine largeur 390 px | 770 px |
| Carrousel actualités initialisé | 1 carte, largeur 326 px | 3 cartes, largeur environ 338,66 px |
| Footer : hauteur de contenu | 864 px | 416 px |

À 768 × 1024 px, le hero mesure 760 px de haut et le titre de section courant 36 / 40 px. Les largeurs utiles de 753 px à 768 et 1425 px à 1440 correspondent à la place prise par la barre native du navigateur. Aucun dépassement horizontal de la page n’a été relevé aux tailles examinées.

Le menu mobile ouvert couvre bien 390 × 844 px ; ses liens de premier niveau sont mesurés à 18 px / graisse 400. Le survol desktop fait passer la couche du bouton de scaleX(0) à scaleX(1) et le texte en rgb(2, 50, 90), conformément au CSS. Les instances Swiper inspectées sont initialisées, avec 500 ms de transition configurée et 5000 ms de délai automatique configuré ; cela ne constitue pas une mesure de l’avance automatique dans le temps.

Le hero vidéo ne montre pas de frame dans les sessions capturées : readyState 0 et interruptions de requêtes média ont été observés. Ses dimensions et son conteneur sont vérifiés ; sa lecture effective dans un navigateur interactif ordinaire reste à confirmer. Les vidéos ont aussi été mises en pause avant les captures. Aucune conclusion sur leur bon fonctionnement en production n’est tirée de ces images.

### Captures de référence

- [Composition desktop](kraussmaffei/desktop-layout.png)
- [Composition mobile](kraussmaffei/mobile-layout.png)
- [Menu mobile ouvert](kraussmaffei/mobile-menu.png)
- [Fiche produit mobile](kraussmaffei/mobile-product.png)
- [Fiche produit desktop](kraussmaffei/desktop-product.png)

## Direction visuelle

Style industriel, technique et éditorial : blanc dominant, marine pour le texte et les grands panneaux, orange pour les actions, photographies de procédés et de machines. La signature vient des **encarts à découpes diagonales**, des titres DINPro Medium et des contrastes de surfaces. Les cartes courantes et CTA sont rectangulaires ; les cercles concernent surtout les pictogrammes et certaines commandes.

## Police, graisse et casse

La famille déclarée est **DINPro, Helvetica, Arial, sans-serif**. Les faces publiées sont Light 300, Regular 400, Medium 500, Bold 700, Black 900, avec italiques 400/700. Icomoon sert aux icônes.

Les titres visibles sont souvent à **500**, les grands sous-titres à **300**. Les capitales ne sont pas imposées à tous les titres. La racine déclare font-size-adjust: ex-height .53 ; aucun espacement négatif généralisé n’est appliqué. La classe 600 existe sans face 600 distincte déclarée. Aucun fichier de police n’a été redistribué ; ses droits de réutilisation n’ont pas été examinés.

### Tailles et interlignes

| Échelle | Taille / interligne |
| --- | --- |
| xs | 12 / 16 px |
| sm | 14 / 20 px |
| base | 16 / 24 px |
| lg | 18 / 28 px |
| xl | 20 / 28 px |
| 2xl | 24 / 32 px |
| 3xl | 30 / 36 px |
| 4xl | 36 / 40 px |
| 5xl | 48 / 48 px |
| 6xl | 60 / 60 px |

Les règles génériques sont H1 48/48, H2 36/40, H3 30/36, H4 24/32, en 700 ; paragraphes 20/28. H1 passe à 36/40 jusqu’à 640 px. **Les composants réels surchargent ces valeurs** : copier seulement H1/H2/P ne reproduirait pas le site.

| Composant observé | Mobile | Variantes | Graisse |
| --- | --- | --- | --- |
| Titre de section courant | 24/32 | 30/36 à 640 ; 36/40 à 768 ; 48/48 à 1024 | 500 |
| Titre d’encart photo | 24/32 | 48/48 à 768 | 500 |
| H1 de page activité | 30/36 | 48/48 à 640 | 500 |
| H1 de fiche produit | 30/36 | 36/40 à 640 ; 60/60 à 1024 | 500 |
| Titre de carte | 18/28 | 20/28 à 640 ; 24/32 à 1024 | 500 |
| Corps de carte | 16/24 | stable dans les cartes inspectées | 400 |
| Sous-titre éditorial | 20/28 | 24/32 à 640 ; 30/36 à 768 ; 36/40 à 1024 | 300 |
| Liens du footer | 16/24 | 18/28 à 640 | 500 |
| Label formulaire | 18/28 | droite sur grande grille | 700 |
| Champ formulaire | 16/24 | règle de base stable | hérité |

Dans certains encarts, le sous-titre passe directement de 18/28 à 36/40 à 768 px. Les tailles géantes 96/130 px présentes dans le CSS commun ne sont pas des tailles de hero constatées dans l’accueil capturé.

## Palette et matières visuelles

| Rôle | Valeur | Usage |
| --- | --- | --- |
| Marine | #02325A | texte, navigation, panneaux |
| Orange | #FF8300 | CTA, bordures, flèches, états actifs |
| Blanc | #FFFFFF | fond et texte sur marine |
| Bleu secondaire | #0278C9 | sous-titres et accents éditoriaux |
| Bleu pâle | #F2F8FC | surface secondaire déclarée |
| Gris footer | #F2F5F7 | fond réel du footer |
| Gris foncé | #404040 | neutre secondaire |
| Gris clair | #F2F2F2 | surface neutre |

Les encarts photo emploient notamment le marine à 90 %. Des traits sont blancs ou marine à 10 %. Ombre de carte exacte : **0 0 24px #00325A0F**. Certains SVG utilisent la variante #00325A. Les couleurs de statut et de marketplace du CSS partagé ne constituent pas des accents à répandre partout.

## Grille et espacements

Breakpoints principaux : **640, 768, 1024, 1280, 1536 px**. Le conteneur est centré, large de 100 %, avec padding horizontal de **32 px** et une largeur maximale correspondant au palier actif. La classe main-content-grid ajoute **80 px par côté dès 1024 px**. Des classes locales neutralisent ou remplacent ce retrait : il faut traiter ces exceptions par composant.

Le rythme utilise une unité de 4 px. Gaps fréquents : 12, 16, 20 px ; grands espacements : 48, 64, 80, 112, 144 px. Les sections respirent davantage que les cartes.

La grille des secteurs est à une colonne, deux dès 640 px, trois dès 1024 px. Elle présente des pictogrammes et libellés plutôt que des photos sur chaque tuile.

## Header et navigation

Header fixé en haut ; décalage du main de 60 px sur mobile et 124 px dès 1024 px. Ce sont des compensations CSS, pas des hauteurs mesurées à l’écran.

Desktop : barre marine de services, puis barre produits blanche avec trait discret. Liens produits 16 px, puis 18 px dès 1280 px ; padding 24 px vertical et 80 px horizontal. Apparition de la barre blanche par translation sur 500 ms ; resserrement des marges et paddings sur 300 ms.

Mobile sous 1024 px : logo et menu dans une barre marine ; panneau plein écran ; sous-panneaux de pleine largeur déplacés horizontalement ; liens défilant verticalement ; transition de 300 ms. Les méga-menus desktop sont des colonnes marine séparées de traits blancs à 10 %. L’ouverture du premier niveau mobile a été observée. Les interactions complètes des sous-menus et le comportement du focus restent à vérifier.

## Hero et encarts photographiques

Le hero de l’accueil capturé est une **vidéo plein cadre, sans titre textuel dans son HTML initial**. Vidéo muette, playsinline, object-cover. Les compositions commerciales viennent ensuite.

Hauteur de base : calc(100dvh - 320px) ; jusqu’à 1279 px : calc(100dvh - 264px). Écran de hauteur au plus 600 px : 100dvh. La règle de largeur au plus 767 px, placée après, fixe height:auto.

Les classes de ratio déclarent 16/9, puis 3/2 à 768, 6/3 à 1024 et 7/3 à 1280. **La hauteur explicite peut primer sur le ratio** : ne pas confondre classe déclarée et géométrie finale.

Les encarts marine ont une largeur maximale de **770 px**, sont superposés aux images sur desktop, puis remis dans le flux sous la photo sur mobile. Certains paragraphes secondaires disparaissent sous 768 px.

Découpe desktop d’un encart : polygon(0 90%,10% 100%,100% 100%,100% 5%,95% 0,5% 15%). Variante mobile jusqu’à 1023 px : polygon(100% 100%,0 100%,0 5%,30% 0,100% 12%). Il existe d’autres variantes selon la position ; ce n’est pas un biseau identique sur tous les blocs.

## Boutons, cartes, onglets et champs

Bouton square-button : rectangle, contour 1 px, padding 12 px vertical / 24 px horizontal, graisse 300 ; taille héritée, généralement 16 px dans les conteneurs inspectés. La variante new-button fixe 14/20 px, graisse 500.

Une couche orange passe de scaleX(0) à scaleX(1), origine gauche, sur **500 ms** ; couleurs sur **300 ms**. Sur marine, le texte démarre blanc et devient marine au survol. L’effet est un remplissage, pas un déplacement complet du bouton.

Cartes éditoriales : photo **5/3**, corps avec padding de 16 px puis 24 px dès 640, date orange, titre Medium, résumé de 16 px et actions alignées vers le bas par flex. Ombres discrètes, pas de gros arrondis systématiques.

Les onglets utilisent des variantes du bouton avec état actif orange. Une variante sliding-tabs prévoit 18 px / 500. Sa présence dans le CSS partagé ne prouve pas son usage sur chaque page.

Formulaires : champs 16/24, labels 18/28 gras et grille à six colonnes ; distribution verticale sur petit écran et label/champ alignés sur desktop. Des labels flottants passent à 12/16 au focus ou si le champ est rempli. Aucun formulaire n’a été envoyé.

## Animations : configuration réellement retrouvée

Le module de carrousels chargé par le site est [214.ccce868d.js](https://www.kraussmaffei.com/build/214.ccce868d.js), avec Swiper.

| Élément | Paramètres programmés |
| --- | --- |
| Base carrousel | transition 500 ms ; 1 vue ; boucle ; pagination fractionnaire ; délai auto 5000 ms |
| Hero default-swiper | **autoplay explicitement désactivé** |
| Actualités / industry-swiper | 1 carte ; 2 dès 768 ; 3 dès 1024 ; gap 20 px ; boucle désactivée |
| Automations | 1 / 2 / 3 aux mêmes paliers ; boucle désactivée |
| Galerie produit | gap 25 px ; 2 vues dès 1100 px |
| Vidéo | pause des autres vidéos ; lecture de la vidéo active quand prête |

Le délai de 5 secondes est un réglage de base, **pas l’autoplay du hero**. L’initialisation de Swiper et ses paramètres ont été recoupés en navigateur. L’avance automatique réelle et la lecture vidéo restent à confirmer.

Le CSS et le module principal définissent également des apparitions par opacité et translation de 30 px : animation-timeline:view() quand disponible, sinon IntersectionObserver (seuil 0,1 ; marge basse -150 px ; durée de secours 1 s). anim-in-up prévoit 1,5 s et un départ de 40 px. Accordéons : hauteur 500 ms et rotation 300 ms. Transitions d’image autour de 400 ms. Certaines variantes réduisent les mouvements.

**Zéro classe scroll-fade dans le HTML d’accueil capturé.** Une capacité du CSS partagé n’est donc pas une animation observée partout. Les modules inspectés utilisent CSS, Swiper et IntersectionObserver ; ils ne justifient pas de présenter GSAP comme une nécessité de cette référence.

## Footer et mobile

Fond **#F2F5F7**. Padding extérieur haut/horizontal/bas : 32/16/32 px sur mobile ; 48/24/40 dès 640 ; 64/32/48 dès 1024. Le conteneur intérieur a ses propres retraits.

Liens en deux colonnes mobile, puis groupes flex dès 640. Bloc sociétés/réseaux en dessous jusqu’à 1280, puis à droite. Dernière ligne verticale sur mobile et horizontale dès 640. Typographie 16 puis 18 px pour les liens, en casse normale.

Le responsive change la grille, l’ordre des blocs, les encarts et les tailles : ce n’est pas une simple réduction du desktop.

## Transposition à Plastera : recommandations séparées des observations

- Remplacer la logique Tanker/capitales par une famille de type DIN et des titres Medium en casse normale.
- Créer des tailles distinctes pour titre de produit, section, carte et texte technique ; éviter un H1 global imposé partout.
- Donner les grandes surfaces au marine et au blanc, l’orange aux actions, le bleu secondaire à quelques sous-titres.
- Réserver les découpes diagonales à des compositions fortes, garder les cartes courantes sobres.
- Conserver les contenus Plastera, Shibaura et polymères ; la taxonomie très étendue de KraussMaffei n’est pas celle des deux activités de Plastera.
- Conserver la préférence exprimée : pas de consignes invitant à glisser ni de barres décoratives de scroll.
- Définir l’autoplay galerie par galerie ; ne pas activer la même animation partout.
- Valider ensuite les compositions à 375/390, 768, 1024 et 1440 px.

[Valeurs structurées : kraussmaffei-design-tokens.json](kraussmaffei-design-tokens.json). Ce fichier est un relevé de référence, pas un thème déjà appliqué à l’interface.

## Sources et limites

[Accueil](https://www.kraussmaffei.com/en), [activité](https://www.kraussmaffei.com/en/injection-molding-machinery), [produit](https://www.kraussmaffei.com/en/products/px-series), [contact](https://www.kraussmaffei.com/en/contact), [CSS commun](https://www.kraussmaffei.com/build/app.1dca8243.css), [module principal](https://www.kraussmaffei.com/build/app.313eefaf.js), [carrousels](https://www.kraussmaffei.com/build/214.ccce868d.js).

SHA-256 CSS commun : dd7193fa38339d1f530247025d76acd4057fe1503692c0068b707c2be7a2e2be.

Le manifeste local .tmp/kraussmaffei-design/manifest.json conserve URL et empreinte de neuf ressources. Les archives de trois pages secondaires ont été supprimées pour libérer l’espace nécessaire au rapport ; les autres copies restent compressées sans perte. Ce dossier temporaire est ignoré par Git.

Couverture : quatre gabarits vérifiés dans les sources ; styles calculés et captures sur l’accueil à trois tailles et la fiche produit à deux tailles ; menu mobile ouvert ; état de survol et initialisation des carrousels observés. Restent **non vérifiés** : gestes tactiles complets, focus et navigation clavier exhaustifs, avance automatique réelle, lecture du hero vidéo, couverture complète de réduction des animations et autres gabarits du site entier. Le profil Chrome temporaire a été supprimé après fermeture ; les mesures et captures sont conservées. L’interface Plastera n’a pas été modifiée par cet audit.


## Intégration à Plastera, 3 décembre 2026

Le système a été adapté aux composants et contenus Plastera : palette marine/orange, navigation marine, encarts diagonaux, tailles distinctes par rôle, boutons rectangulaires et footer mobile compact. Les médias Shibaura et polymères sont conservés. Le hero propose trois onglets manuels accessibles au clavier et un fondu de 500 ms, sans parcours de défilement artificiellement long.

La police intégrée est Barlow locale, graisses 300/400/500/700, sous licence OFL. Elle constitue une substitution explicite à DINPro ; les fichiers DINPro de la référence ne sont pas distribués.

Validation : compilation de production et typage réussis ; 25 tests fonctionnels existants passent. Les 13 pages répondent en HTTP 200 et ont été contrôlées dans Chrome à 390 et 1440 px. Accueil, catalogue, matières et contact ont aussi été contrôlés à 320 et 1024 px. Aucun débordement horizontal ou erreur console détecté dans ces parcours. Navigation clavier des onglets et ouverture/fermeture du menu mobile vérifiées. Les captures et résultats techniques locaux se trouvent dans .tmp/plastera-theme-check, ignoré par Git.
