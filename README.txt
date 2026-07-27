HostOffice v0.3.3
==================

Nouveautés :
- champ « Catégorie personnalisée » dans le formulaire des services ;
- les catégories personnalisées sont mémorisées et réutilisables dans la liste déroulante ;
- code HTML, CSS et JavaScript séparé ;
- JavaScript organisé en modules fonctionnels : configuration, utilitaires, stockage, vues, clients, services, documents et application.

Structure :
- index.html
- css/app.css
- js/config.js
- js/utils.js
- js/storage.js
- js/views.js
- js/clients.js
- js/services.js
- js/documents.js
- js/app.js
- assets/entete-dotlink.png
- assets/entete-dotlink.pdf

Compatibilité :
Les scripts restent des modules classiques séparés afin que l'application puisse être ouverte directement par double-clic sur index.html, sans serveur web local.

Données :
Les données existantes restent stockées dans LocalStorage avec les mêmes clés ho_*.
