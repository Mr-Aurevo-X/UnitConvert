Confidentialité — UnitConvert

Éditeur : Mr-Aurevo-X · Produit : UnitConvert

UnitConvert convertit unités et devises sur votre ordinateur. Pas de compte, pas de statistiques, pas de télémétrie, pas de rapport de plantage. Mr-Aurevo-X n'a aucun serveur et ne reçoit rien de l'app.

1. Réseau
Les conversions d'unités n'utilisent jamais le réseau. L'app elle-même (sa partie Rust, jamais la page) fait seulement ces requêtes :
- Taux de change : la première fois que vous ouvrez l'onglet Devises après le démarrage, puis à chaque clic sur « Actualiser » : GET https://api.frankfurter.dev/v1/latest. Frankfurter (API libre de taux de change, https://frankfurter.dev) reçoit votre adresse IP et l'en-tête « User-Agent: UnitConvert/<version> (+https://github.com/Mr-Aurevo-X/UnitConvert) ». Aucun montant, aucune devise choisie, aucun identifiant.
- Vérification des versions, seulement si « Vérifier les nouvelles versions sur GitHub » est activé dans À propos (activé par défaut) : environ une seconde après le démarrage, GET https://api.github.com/repos/Mr-Aurevo-X/UnitConvert/releases/latest. GitHub (Microsoft) reçoit votre adresse IP et le même en-tête User-Agent. Aucun identifiant.
Décochez l'option dans À propos pour couper la vérification. Si vous n'ouvrez jamais l'onglet Devises, aucun taux n'est demandé.
Les montants et valeurs saisis ne sont jamais envoyés.
Liens cliqués, ouverts dans votre navigateur et soumis à la politique de ces sites : « Ouvrir sur GitHub » (github.com), « Discord » (discord.com). « Dons crypto » n'ouvre rien : l'adresse choisie est copiée dans le presse-papiers.

Source des taux : Banque centrale européenne (BCE), taux de référence de l'euro, via Frankfurter. Publiés une fois par jour ouvré, indicatifs, ce n'est pas un conseil financier. Hors ligne, l'app utilise les derniers taux enregistrés, ou des taux embarqués (datés dans l'app).

2. Ce qui est enregistré sur ce PC
- Langue et choix de vérification des versions (fichier partagé avec les autres apps Mr-Aurevo-X ; UnitConvert y lit aussi la couleur d'accent et le thème) : %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json
- Version ignorée dans le bandeau de mise à jour : %LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json
- Derniers taux reçus (cache hors ligne) : %LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json
- Cache du moteur WebView2 : %LOCALAPPDATA%\be.mraurevo.unitconvert\
- Résultat copié : le presse-papiers Windows
UnitConvert ne garde pas d'historique des conversions. La section « Chemins locaux » d'À propos liste ces emplacements.

3. Tout effacer
1) Désinstaller UnitConvert (Paramètres Windows › Applications) ou supprimer le UnitConvert.exe portable.
2) Supprimer %LOCALAPPDATA%\be.mraurevo.unitconvert\, %LOCALAPPDATA%\Mr-Aurevo-X\unitconvert-settings.json et %LOCALAPPDATA%\Mr-Aurevo-X\deviseconvert-rates.json.
3) Supprimer %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json seulement si aucune autre app Mr-Aurevo-X ne l'utilise.

4. Contact
https://github.com/Mr-Aurevo-X/UnitConvert/issues (public) ; failles de sécurité : SECURITY.md (privé).
