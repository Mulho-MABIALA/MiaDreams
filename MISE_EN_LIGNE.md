# Mise en ligne : référencement et contenus

Branche à publier : `seo-et-contenus`. Un push sur `main` peut déclencher le déploiement automatique.

## 1. Conditions avant de publier

- [ ] Jokko a rétabli le serveur : <https://mia-dreams.com/api/health> répond (plus de 502).
- [ ] Khady est prévenue et a donné son accord.
- [ ] La base MongoDB est sauvegardée (Atlas ou `mongodump`).
- [ ] Une copie du dossier `uploads` du serveur est faite.

## 2. Publier

```powershell
git switch main
git pull --ff-only origin main
git merge --ff-only seo-et-contenus
git push origin main
```

Dans Plesk, regarder la fin de `deploy.log` :

- « Déploiement réussi » : rien d'autre à faire, l'application redémarre.
- « ÉCHEC » avec `vite: not found` : possible cette fois-ci, car c'est encore l'ancien script qui
  s'exécute. Le code et le site compilé sont déjà en place : Node.js → « Redémarrer l'app ».
- Aucune nouvelle ligne : le webhook n'a pas fonctionné. Récupérer `main` depuis Plesk (Git), puis redémarrer l'app.

## 3. Vérifier aussitôt

- [ ] Accueil, `/boutique`, une fiche produit, `/contact`, `/programmes/fashion-program`, `/confidentialite`.
- [ ] `/sitemap.xml` et `/robots.txt`.
- [ ] Connexion à l'administration et enregistrement d'un contenu.
- [ ] Ajout d'un article au panier jusqu'à la page de paiement (sans payer).
- [ ] Lien envoyé sur WhatsApp : image, titre et description. Facebook : <https://developers.facebook.com/tools/debug/>.

## 4. Changements automatiques dans la base

Au premier démarrage : ajout des 4 chiffres clés de l'accueil, des 12 étapes de la frise et des 6 blocs
Confidentialité ; « Mia Startup » devient « MIA For Startup » (même adresse de page).

## 5. À corriger à la main dans l'administration

Les textes déjà en base ne sont jamais écrasés.

- [ ] À Propos → Notre Histoire : retirer « startup sénégalaise », « Fondée à Dakar » et « Depuis 2018 » s'ils y sont.
      Texte proposé : « MIA DREAMS & CO est une maison de mode africaine née à Paris en 2011, développée à Dakar
      et aujourd'hui installée à Abidjan. De la fibre à la cliente, nous accompagnons la filière mode africaine à
      travers nos collections, nos formations et nos programmes. »
- [ ] À Propos → Statistiques : 2011 (Née à Paris), 3 pays, 160+ personnes formées, 15+ partenaires institutionnels.
- [ ] Accueil → Notre Écosystème : saisir les 5 cartes (Matières, Former, Accompagner, Connecter, Vendre).
      Selon le cahier des charges, c'est Mia Dreams & Co qui s'en charge. D'ici là, les cartes actuelles restent affichées.
- [ ] Accueil : relire les slides et l'intro (bouton « VIEW WORK » → « DÉCOUVRIR NOTRE HISTOIRE », lien `/apropos`).
- [ ] Paramètres : adresse, téléphone, e-mail et lien de la fiche Google.
- [ ] Confidentialité : ajouter l'hébergeur et les informations légales de la société.
- [ ] À Propos : textes et photos de la fondatrice, compétences, engagements, reconnaissances, galerie (masqués tant qu'ils sont vides).

## 6. Après la mise en ligne

- [ ] Google Search Console : envoyer `https://mia-dreams.com/sitemap.xml`.

## 7. Retour en arrière

```powershell
git switch main
git revert --no-edit 533aff2c..HEAD
git push origin main
```

Puis « Redémarrer l'app » si nécessaire. Les contenus ajoutés en base peuvent rester : l'ancienne version les ignore.
« MIA For Startup » garde son nouveau nom.

## 8. Message pour Khady

> Bonjour Khady,
>
> Les modifications demandées dans votre document du 19 décembre sont prêtes et testées, mais pas encore en ligne.
> Le site est actuellement en panne chez l'hébergeur Jokko : nous publierons une fois le serveur rétabli.
>
> Nous confirmez-vous votre accord pour la mise en ligne ?
>
> Nous aurons aussi besoin de votre part :
> 1. des informations légales de la société ;
> 2. du lien de votre fiche Google ;
> 3. des textes et photos de la page À propos (fondatrice, compétences, engagements, reconnaissances, galerie) ;
> 4. des 5 cartes « Notre écosystème », à saisir dans l'administration.
>
> Sans ces éléments, la mise en ligne reste possible : les sections vides d'À propos resteront masquées.
>
> Merci
