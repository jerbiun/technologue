/* ============================================================
   Tech2025 — Données du dashboard de correction
   Pour ajouter une correction : passer la question en status:"done"
   et remplir le champ correction (HTML) — le menu, la progression
   et la navigation Précédent/Suivant se mettent à jour tout seuls.
   ============================================================ */
window.TECH2025 = {
  exam: {
    title: "Concours des Technologues — 22-23 décembre 2025",
    subtitle: "Épreuve écrite · Sciences et Techniques Informatiques · 6 heures · 100 points",
  },
  parts: [
    /* ================= I. ALGORITHMIQUE ================= */
    {
      id: "algo",
      num: "I",
      title: "Algorithmique",
      theme: "Le problème des N-Reines (backtracking)",
      points: 24,
      exercises: [
        {
          id: "n-reines",
          title: "Problème des N-Reines",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Qu'est-ce que le backtracking ?",
              status: "done",
              images: ["fb_photo_002.jpg"],
              statement:
                "Partie 1 — Compréhension et modélisation. <strong>Q01 — Qu'est-ce que le backtracking ?</strong> (Contexte : implémenter un algorithme récursif basé sur le backtracking pour placer N reines sur un échiquier N×N, une seule reine par ligne, sans conflit ligne/colonne/diagonale.)",
              correction: `
                <h4>✅ Réponse à recopier le jour de l'examen</h4>
                <blockquote>Le <strong>backtracking</strong> (« retour en arrière ») est une méthode de <strong>recherche exhaustive intelligente</strong> qui construit la solution <strong>étape par étape</strong>. À chaque étape, on essaie un candidat ; s'il respecte les contraintes avec les choix déjà faits, on avance (souvent par <strong>récursivité</strong>) ; sinon, on <strong>annule le dernier choix</strong> et on essaie le candidat suivant. Si toutes les possibilités d'une étape sont épuisées (impasse), on <strong>remonte à l'étape précédente</strong> pour y changer le choix, jusqu'à trouver une solution complète ou prouver qu'il n'en existe aucune.</blockquote>
                <h4>Application aux N-Reines</h4>
                <ol>
                  <li><strong>Construire progressivement :</strong> placer les reines ligne par ligne (ligne 1, puis 2, …).</li>
                  <li><strong>Essayer :</strong> pour la ligne courante, tester chaque colonne de 1 à N.</li>
                  <li><strong>Vérifier :</strong> la case <code>(row, col)</code> ne doit pas être en conflit avec les reines déjà placées : même colonne ou même diagonale — c'est le rôle de <code>Safe(row, col)</code> (Q04).</li>
                  <li><strong>Avancer si valide :</strong> placer la reine et passer récursivement à la ligne suivante.</li>
                  <li><strong>Revenir en arrière si impasse :</strong> retirer la reine de la ligne précédente et essayer sa colonne suivante.</li>
                  <li><strong>Terminer :</strong> N lignes remplies → solution. Tout l'arbre épuisé → pas de solution pour ce N.</li>
                </ol>
                <div class="tip">🧠 <strong>Mots-clés attendus :</strong> essai → vérification → retour en arrière (annulation). Le backtracking « élague » : dès qu'un choix partiel viole une contrainte, on abandonne toute la branche sans la développer.</div>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Compléter les échiquiers : N = 3, N = 4, N = 6",
              status: "done",
              images: ["fb_photo_002.jpg", "fb_photo_003.jpg"],
              statement:
                "Pour <strong>N = 3, N = 4 et N = 6</strong>, proposer une configuration valide en plaçant les reines « Q » dans les grilles fournies. <strong>NB :</strong> en cas d'absence de configuration valide pour un N donné, le mentionner explicitement.",
              correction: `
                <h4>Méthode de vérification (toujours l'utiliser)</h4>
                <p>Une configuration « une reine par ligne » est valide si et seulement si : (1) les <strong>colonnes</strong> sont toutes différentes ; (2) les valeurs <code>ligne − colonne</code> sont toutes différentes (diagonales principales) ; (3) les valeurs <code>ligne + colonne</code> sont toutes différentes (diagonales secondaires).</p>
                <h4>1) N = 3 → ❌ aucune configuration valide</h4>
                <p><strong>Justification par cas (reine de la ligne 2) :</strong> en colonne 2 (centre), toutes les cases des lignes 1 et 3 sont en diagonale avec elle. En colonne 1 (ou 3, symétrique), les colonnes restantes 2 et 3 forcent un conflit diagonal dans les deux ordres possibles.</p>
                <blockquote>➡️ <strong>« Pour N = 3, il n'existe aucune configuration valide. »</strong> (En général : solution seulement pour N = 1 et N ≥ 4.)</blockquote>
                <h4>2) N = 4 → ✅ board = [2, 4, 1, 3]</h4>
                <table class="chess"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
                <tr><th>1</th><td class="dark"></td><td class="q">♛</td><td class="dark"></td><td></td></tr>
                <tr><th>2</th><td></td><td class="dark"></td><td></td><td class="q dark">♛</td></tr>
                <tr><th>3</th><td class="q">♛</td><td class="dark"></td><td class="dark"></td><td></td></tr>
                <tr><th>4</th><td class="dark"></td><td></td><td class="q">♛</td><td class="dark"></td></tr></table>
                <p>Vérification : colonnes 2,4,1,3 · <code>r−c</code> : −1,−2,2,1 · <code>r+c</code> : 3,6,4,7 — tout est distinct ✅</p>
                <h4>3) N = 6 → ✅ board = [2, 4, 6, 1, 3, 5]</h4>
                <table class="chess"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr>
                <tr><th>1</th><td class="dark"></td><td class="q">♛</td><td class="dark"></td><td></td><td class="dark"></td><td></td></tr>
                <tr><th>2</th><td></td><td class="dark"></td><td></td><td class="q dark">♛</td><td></td><td class="dark"></td></tr>
                <tr><th>3</th><td class="dark"></td><td></td><td class="dark"></td><td></td><td class="dark"></td><td class="q">♛</td></tr>
                <tr><th>4</th><td class="q">♛</td><td class="dark"></td><td></td><td class="dark"></td><td></td><td class="dark"></td></tr>
                <tr><th>5</th><td class="dark"></td><td></td><td class="q">♛</td><td class="dark"></td><td></td><td class="dark"></td></tr>
                <tr><th>6</th><td></td><td class="dark"></td><td></td><td class="dark"></td><td class="q">♛</td><td></td></tr></table>
                <p>Vérification : colonnes 2,4,6,1,3,5 · <code>r−c</code> : −1,−2,−3,3,2,1 · <code>r+c</code> : 3,6,9,5,8,11 — tout est distinct ✅</p>
                <div class="tip">📝 <strong>À retenir :</strong> <code>board[i]</code> = colonne de la reine sur la ligne <code>i</code>. C'est la représentation imposée dès la Partie 2 (Q04–Q05).</div>
              `,
            },
            { id: "q03", label: "Q03", title: "Condition de diagonale : formule unique avec abs()", status: "done", images: ["fb_photo_003.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <blockquote><strong>Même diagonale ⟺ abs(r1 − r2) = abs(c1 − c2)</strong><br>Autrement dit : l'écart entre les lignes est égal à l'écart entre les colonnes (en valeur absolue).</blockquote>
                <h4>📝 Déduction (à écrire sur la copie)</h4>
                <ol>
                <li><strong>Diagonale principale :</strong> (r1−c1) = (r2−c2) ⟹ r1−r2 = c1−c2 ⟹ <code>abs(r1−r2) = abs(c1−c2)</code>.</li>
                <li><strong>Diagonale secondaire :</strong> (r1+c1) = (r2+c2) ⟹ r1−r2 = −(c1−c2) ⟹ <code>abs(r1−r2) = abs(c1−c2)</code>.</li>
                </ol>
                <p>Les deux cas donnent la <strong>même formule</strong> : c'est la formule unique cherchée. Réciproquement, si les écarts absolus sont égaux, on a soit r1−r2 = c1−c2 (principale), soit r1−r2 = −(c1−c2) (secondaire).</p>
                <h4>🔍 Exemples de vérification</h4>
                <ul>
                <li>(1,2) et (4,5) : écarts 3 et 3 → ✅ même diagonale principale (r−c = −1 partout).</li>
                <li>(2,5) et (5,2) : écarts 3 et 3 → ✅ même diagonale secondaire (r+c = 7 partout).</li>
                <li>(1,2) et (3,5) : écarts 2 et 3 → ❌ pas sur la même diagonale.</li>
                </ul>
                <div class="tip">🧠 <strong>Lien avec la suite :</strong> c'est cette formule que <code>Safe(row, col)</code> utilisera en Q04 pour tester les diagonales en O(1) par reine déjà placée.</div>
              `,
              statement: "Deux cases (r₁,c₁) et (r₂,c₂) partagent une diagonale principale si (r1−c1) = (r2−c2), une diagonale secondaire si (r1+c1) = (r2+c2). <strong>Déduire une formule unique</strong> permettant de vérifier si deux cases données sont sur la même diagonale (principale ou secondaire). NB : la valeur absolue est notée abs(x)." },
            { id: "q04", label: "Q04", title: "Fonction Safe(row, col)", status: "done", images: ["fb_photo_004.jpg"],
              correction: `
                <h4>✅ Réponse à recopier</h4>
                <p>Les reines des lignes <code>1 … row−1</code> sont dans <code>board[i]</code>. La case <code>(row, col)</code> est en conflit avec la reine de la ligne <code>i</code> si : même colonne (<code>board[i] = col</code>) ou même diagonale (formule Q03). Même ligne impossible puisque <code>i &lt; row</code>.</p>
                <pre>Fonction Safe(row, col) : Booléen
    Var i : entier
    Pour i de 1 à row - 1 faire
        Si board[i] = col Alors
            Retourner Faux            // même colonne
        FinSi
        Si abs(row - i) = abs(col - board[i]) Alors
            Retourner Faux            // même diagonale
        FinSi
    FinPour
    Retourner Vrai
FinFonction</pre>
                <div class="tip">🧠 <strong>Coût :</strong> une boucle sur au plus <code>row − 1 ≤ N</code> reines → <strong>O(N)</strong> (utilisé en Q07).</div>
              `,
              statement: "Les reines sont déjà placées sur les lignes 1 à row−1, représentées par board (board[i] = colonne de la reine sur la ligne i). <strong>Écrire la fonction Safe(row, col)</strong> qui détermine si l'on peut placer une reine en (row, col) sans conflit. NB : utiliser impérativement les variables/structures définies ci-dessus (N, board, row, col numérotés de 1 à N)." },
            { id: "q05", label: "Q05", title: "Fonction SolveNQueens(row) + annulation du backtracking", status: "done", images: ["fb_photo_004.jpg"],
              correction: `
                <h4>a) ✅ Fonction récursive SolveNQueens(row)</h4>
                <pre>Fonction SolveNQueens(row) : Booléen
    Var col : entier
    Si row &gt; N Alors
        Afficher "Solution trouvée : board =", board[1..N]
        Retourner Vrai
    FinSi
    Pour col de 1 à N faire
        Afficher "Essai : ligne ", row, ", colonne ", col
        Si Safe(row, col) Alors
            board[row] ← col
            Afficher "Reine placée en (", row, ",", col, ")"
            Si SolveNQueens(row + 1) Alors
                Retourner Vrai
            FinSi
            board[row] ← 0     // ★ ANNULATION (voir b)
            Afficher "Échec : retour arrière, ligne ", row, " libérée"
        FinSi
    FinPour
    Retourner Faux
FinFonction</pre>
                <h4>b) ✅ Instruction d'annulation du backtracking</h4>
                <blockquote><strong><code>board[row] ← 0</code></strong> — juste après l'appel récursif infructueux, avant d'essayer la colonne suivante : on retire la reine, ce qui annule le choix pour revenir en arrière.</blockquote>
                <div class="tip">🧠 <strong>Variante comptage (Q09–Q10) :</strong> pour compter toutes les solutions au lieu de s'arrêter à la première, remplacer « Retourner Vrai » par « compteur ← compteur + 1 » et ne pas interrompre la boucle.</div>
              `,
              statement: "a) Écrire une fonction <strong>récursive</strong> SolveNQueens(row) qui essaie de placer une reine sur la ligne row, explore toutes les colonnes, utilise le backtracking si nécessaire et affiche des messages de suivi de l'exploration. Variables : N, board, row, col (1 à N). b) Quelle instruction correspond au concept <strong>d'annulation du backtracking</strong> ?" },
            { id: "q06", label: "Q06", title: "Complexité spatiale de l'algorithme", status: "done", images: ["fb_photo_004.jpg", "fb_photo_005.jpg"],
              correction: `
                <h4>✅ Tableau à remplir (complexité spatiale)</h4>
                <table>
                <tr><th>Élément stocké</th><th>Complexité</th><th>Justification</th></tr>
                <tr><td>Tableau <code>board[1..N]</code></td><td><strong>O(N)</strong></td><td>Une colonne par ligne, N lignes</td></tr>
                <tr><td>Pile d'appels récursifs</td><td><strong>O(N)</strong></td><td>Profondeur max = N (row = 1 … N+1)</td></tr>
                <tr><td>Variables locales (row, col, i…)</td><td><strong>O(1)</strong> par appel</td><td>Quelques entiers par niveau (empilés : déjà comptés dans la pile)</td></tr>
                <tr><td>Mémoire utilisée par <code>Safe</code></td><td><strong>O(1)</strong></td><td>Non récursive, une seule variable de boucle i, aucun tableau</td></tr>
                <tr><td><strong>Mémoire totale</strong></td><td><strong>O(N)</strong></td><td>O(N) + O(N) + O(1) = O(N)</td></tr>
                </table>
                <div class="tip">🧠 L'algorithme est très économe en mémoire (linéaire) — c'est sa complexité <strong>temporelle</strong> qui coûte cher (Q07).</div>
              `,
              statement: "Partie 3 — Étude de complexité. <strong>Déterminer la complexité spatiale</strong> (mémoire utilisée) en évaluant séparément : tableau board ; pile d'appels récursifs ; variables locales (row, col, i…) ; appels à Safe ; mémoire totale. (Remplir le tableau du sujet.)" },
            { id: "q07", label: "Q07", title: "Complexité temporelle dans le pire des cas", status: "done", images: ["fb_photo_005.jpg"],
              correction: `
                <h4>✅ Tableau à remplir (complexité temporelle, pire des cas)</h4>
                <table>
                <tr><th>Élément analysé</th><th>Coût estimé</th><th>Justification</th></tr>
                <tr><td>Configurations explorées</td><td><strong>O(N !)</strong></td><td>Bornées par le nombre de permutations (préfixes injectifs de colonnes)</td></tr>
                <tr><td>Coût de <code>Safe(row, col)</code></td><td><strong>O(N)</strong></td><td>Balaye au plus row−1 ≤ N reines déjà placées</td></tr>
                <tr><td>Coût de <code>SolveNQueens(row)</code></td><td><strong>O(N !)</strong></td><td>Explore l'arbre des configurations, une colonne après l'autre</td></tr>
                <tr><td><strong>Complexité temporelle totale</strong></td><td><strong>O(N × N !)</strong></td><td>Configurations × coût de Safe</td></tr>
                </table>
                <div class="tip">⚠️ Complexité <strong>exponentielle</strong> : même avec l'élagage du backtracking, l'algorithme devient impraticable quand N grandit (c'est la motivation de Q08 et de la répartition de Q09).</div>
              `,
              statement: "<strong>Déterminer la complexité temporelle dans le pire des cas</strong> : nombre maximal de configurations explorées ; coût de Safe(row, col) ; coût de SolveNQueens(row) ; complexité globale. (Remplir le tableau du sujet.)" },
            { id: "q08", label: "Q08", title: "Optimisation : réduire la complexité temporelle", status: "done", images: ["fb_photo_005.jpg"],
              correction: `
                <h4>✅ Solution proposée : tableaux booléens d'occupation</h4>
                <p>Au lieu de rebalayer toutes les reines placées à chaque test, on maintient <strong>trois tableaux booléens</strong> mis à jour à chaque placement/retrait :</p>
                <ul>
                <li><code>colOcc[col]</code> : la colonne est-elle déjà occupée ?</li>
                <li><code>diag1[row − col + N]</code> : la diagonale principale (contrainte r−c) est-elle occupée ?</li>
                <li><code>diag2[row + col]</code> : la diagonale secondaire (contrainte r+c) est-elle occupée ?</li>
                </ul>
                <pre>Safe(row, col) : Retourner (Non colOcc[col]
                 Et Non diag1[row - col + N]
                 Et Non diag2[row + col])</pre>
                <p>Placer une reine marque les 3 cases du tableau ; l'annulation du backtracking les démarque — toujours en <strong>O(1)</strong>.</p>
                <div class="tip">📉 <strong>Gain :</strong> le test <code>Safe</code> passe de O(N) à <strong>O(1)</strong>, donc le total de O(N × N !) à <strong>O(N !)</strong> tests. La complexité reste exponentielle (l'arbre de recherche ne change pas), mais chaque nœud coûte N fois moins cher. Variante experte : un <strong>bitmask</strong> (un entier dont les bits = colonnes/diagonales occupées, test par opérations binaires).</div>
              `,
              statement: "Dans la version actuelle, la complexité temporelle a un coût élevé. <strong>Proposer une solution pour réduire cette complexité.</strong>" },
            { id: "q09", label: "Q09", title: "Algorithme réparti pour compter les solutions", status: "done", images: ["fb_photo_006.jpg"],
              correction: `
                <h4>✅ Réponse : l'algorithme MapReduce</h4>
                <p>Le découpage décrit dans l'énoncé correspond au paradigme <strong>MapReduce</strong> (modèle maître-workers) :</p>
                <ol>
                <li><strong>Diviser (phase Map, préparation) :</strong> le coordinateur fixe un préfixe valide, ex. la reine de la ligne 1 en colonne <code>c</code> pour chaque <code>c</code> → N sous-espaces indépendants et disjoints (aucune solution comptée deux fois).</li>
                <li><strong>Attribuer :</strong> chaque sous-problème est envoyé à un worker (tâche Map).</li>
                <li><strong>Résoudre localement :</strong> chaque worker exécute <code>SolveNQueens</code> sur son sous-espace et retourne son compteur local.</li>
                <li><strong>Combiner (phase Reduce) :</strong> le coordinateur additionne les compteurs locaux → nombre total de solutions.</li>
                </ol>
                <div class="tip">🧠 Le travail est <strong>embarrassingly parallel</strong> (parallélisable sans communication pendant le calcul) : les workers ne se parlent pas, seul le résultat final est agrégé. Le temps de calcul est environ divisé par le nombre de workers.</div>
              `,
              statement: "Partie 4 — Résolution répartie du nombre de solutions des N-Reines : diviser l'espace de recherche en sous-espaces indépendants valides, attribuer chaque sous-problème à un worker, résoudre localement, combiner les résultats. <strong>Q09 — Quel algorithme réparti permet de résoudre ce problème ?</strong>" },
            { id: "q10", label: "Q10", title: "Composants du système réparti (tableau Coordonnateur / Worker / Agrégation)", status: "done", images: ["fb_photo_006.jpg"],
              correction: `
                <h4>✅ Tableau complété</h4>
                <table>
                <tr><th>Composant</th><th>Nom dans l'algorithme (Q09)</th><th>Usage de Safe() ?</th><th>Usage de SolveNQueens() ?</th><th>Autres fonctions utilisées</th></tr>
                <tr><td><strong>Coordonnateur</strong></td><td><strong>Master</strong> (JobTracker)</td><td>Non</td><td>Non</td><td>Diviser l'espace (préfixes ligne 1), distribuer les tâches aux workers, collecter les résultats partiels</td></tr>
                <tr><td><strong>Worker / Unité de calcul</strong></td><td><strong>Mapper</strong> (tâche Map)</td><td><strong>Oui</strong></td><td><strong>Oui</strong> — retourne le nombre de solutions de son sous-espace</td><td>Exécuter la recherche locale (backtracking) sur le préfixe reçu</td></tr>
                <tr><td><strong>Agrégation finale</strong></td><td><strong>Reducer</strong></td><td>Non</td><td>Non</td><td><strong>Additionner</strong> les compteurs locaux (somme) et afficher le total</td></tr>
                </table>
                <div class="tip">🧠 Seul le worker calcule : <code>Safe</code> et <code>SolveNQueens</code> vivent dans la tâche Map. Le Master ne fait que de l'ordonnancement, le Reducer que de l'addition — MapReduce sépare calcul et agrégation.</div>
              `,
              statement: "Compléter le tableau des composants (coordonnateur, worker/unité de calcul, agrégation finale) : nom dans l'algorithme de Q09, usage de Safe() (oui/non), usage de SolveNQueens() (oui/non, sachant qu'elle retourne le nombre de solutions), autres fonctions utilisées." },
          ],
        },
      ],
    },

    /* ================= II. ARCHITECTURES ET SYSTÈMES ================= */
    {
      id: "archi",
      num: "II",
      title: "Architectures et systèmes",
      theme: "Script Linux · Synchronisation · CPU vs GPU",
      points: 24,
      exercises: [
        {
          id: "script-linux",
          title: "Exercice n°1 : Script Linux",
          questions: [
            { id: "q01", label: "Q01", title: "Extraire les noms de services → uniqueservices.txt", status: "done", images: ["fb_photo_006.jpg", "fb_photo_007.jpg"],
              correction: `
                <h4>✅ Commande (tube, sans fichier intermédiaire)</h4>
                <p>Format de <code>/etc/services</code> : <code>nom port/protocole [alias…] [# commentaire]</code> par ligne, lignes de commentaires commençant par <code>#</code>.</p>
                <pre>awk '!/^[[:space:]]*#/ &amp;&amp; NF&gt;0 {print $1}' /etc/services &gt; ~/uniqueservices.txt</pre>
                <ul>
                <li><code>!/^[[:space:]]*#/</code> : exclut les lignes de commentaires ;</li>
                <li><code>NF&gt;0</code> : exclut les lignes vides ;</li>
                <li><code>print $1</code> : garde le <strong>1ᵉʳ champ</strong> = le nom du service.</li>
                </ul>
                <p>Équivalent en pipeline classique :</p>
                <pre>grep -v '^#' /etc/services | grep -v '^[[:space:]]*$' | awk '{print $1}' &gt; ~/uniqueservices.txt</pre>
                <div class="tip">🧠 L'unicité de chaque service sera garantie par le tri/suppression des doublons de Q02 (un même service existe souvent en tcp et en udp).</div>
              `,
              statement: "À partir de /etc/services (sans fichiers intermédiaires, tubes + redirections), <strong>extraire tous les noms de services</strong> et enregistrer le résultat dans uniqueservices.txt (répertoire personnel), en supprimant lignes vides et commentaires. Chaque service doit apparaître une seule fois." },
            { id: "q02", label: "Q02", title: "Trier les noms et supprimer les doublons", status: "done", images: ["fb_photo_007.jpg"],
              correction: `
                <h4>✅ Commande</h4>
                <pre>sort -u -o uniqueservices.txt uniqueservices.txt</pre>
                <ul>
                <li><code>sort</code> : trie par ordre alphabétique ;</li>
                <li><code>-u</code> : supprime les doublons (chaque service une seule fois) ;</li>
                <li><code>-o uniqueservices.txt</code> : écrit le résultat <strong>dans le même fichier</strong> — indispensable ici.</li>
                </ul>
                <div class="tip">⚠️ <strong>Piège classique :</strong> ne jamais écrire <code>sort -u uniqueservices.txt &gt; uniqueservices.txt</code> : le shell tronque le fichier <strong>avant</strong> que sort ne le lise → résultat vide. L'option <code>-o</code> de sort lit d'abord, écrit ensuite. (Alternative : passer par un fichier temporaire puis <code>mv</code>.)</div>
              `,
              statement: "<strong>Trier</strong> les noms de services contenus dans uniqueservices.txt par ordre alphabétique <strong>en supprimant les doublons</strong>." },
            { id: "q03", label: "Q03", title: "Supprimer les lignes vides", status: "done", images: ["fb_photo_007.jpg"],
              correction: `
                <h4>✅ Commande</h4>
                <pre>sed -i '/^[[:space:]]*$/d' uniqueservices.txt</pre>
                <ul>
                <li><code>sed -i</code> : édition <strong>en place</strong> du fichier ;</li>
                <li><code>[[:space:]]*</code> : zéro ou plusieurs espaces/début de ligne à fin de ligne = ligne vide ;</li>
                <li><code>d</code> : supprimer (delete) la ligne correspondante.</li>
                </ul>
                <p>Équivalent avec redirection (fichier temporaire obligatoire, même piège qu'en Q02) :</p>
                <pre>grep -v '^[[:space:]]*$' uniqueservices.txt &gt; tmp.txt &amp;&amp; mv tmp.txt uniqueservices.txt</pre>
              `,
              statement: "<strong>Supprimer les lignes vides</strong> du fichier uniqueservices.txt." },
            { id: "q04", label: "Q04", title: "Compter les lignes (structure conditionnelle)", status: "done", images: ["fb_photo_007.jpg"],
              correction: `
                <h4>✅ Script (comptage + structure conditionnelle)</h4>
                <pre>nb=$(wc -l &lt; uniqueservices.txt)
if [ "$nb" -gt 0 ]; then
    echo "$nb service(s) trouvé(s)"
else
    echo "aucun service trouvé"
fi</pre>
                <ul>
                <li><code>wc -l &lt; fichier</code> : nombre de lignes, redirection d'entrée (pas de nom de fichier dans le résultat) ;</li>
                <li><code>$( … )</code> : substitution de commande → le nombre est stocké dans <code>nb</code> ;</li>
                <li><code>[ "$nb" -gt 0 ]</code> : test conditionnel « supérieur à 0 » ; branche <code>else</code> si le fichier est vide.</li>
                </ul>
                <div class="tip">🧠 Sur l'extrait du sujet, la commande <code>wc uniqueservices.txt</code> affiche « 340 » : la condition est vraie, on affichera donc « 340 service(s) trouvé(s) ».</div>
              `,
              statement: "<strong>Compter les lignes</strong> de uniqueservices.txt en utilisant une structure conditionnelle qui affiche le nombre de services trouvés ou « aucun service trouvé »." },
            { id: "q05", label: "Q05", title: "Rendre extract_services.sh exécutable et l'exécuter", status: "done", images: ["fb_photo_007.jpg"],
              correction: `
                <h4>✅ Commandes</h4>
                <pre>chmod +x extract_services.sh
./extract_services.sh</pre>
                <ul>
                <li><code>chmod +x</code> : ajoute le droit d'<strong>exécution</strong> (permission x) au script — sans lui, Linux refuse de l'exécuter directement ;</li>
                <li><code>./extract_services.sh</code> : exécute le script dans le répertoire courant (le <code>./</code> est nécessaire : le répertoire courant n'est pas dans le PATH par défaut).</li>
                </ul>
                <div class="tip">🧠 Alternative possible : <code>bash extract_services.sh</code> (interpréteur explicite, dispense du droit x) — mais la réponse attendue est <strong>chmod +x puis ./</strong>. Pensez aussi à la 1ʳᵉ ligne <code>#!/bin/bash</code> dans le script lui-même.</div>
              `,
              statement: "Le script extract_services.sh contient les commandes des questions 1, 2, 3 et 4. <strong>Donner les commandes pour rendre le script exécutable, puis pour l'exécuter.</strong>" },
          ],
        },
        {
          id: "synchronisation",
          title: "Exercice 2 : Synchronisation (robots)",
          questions: [
            { id: "q06", label: "Q06", title: "Compléter le pseudo-code des robots (segments AB, BC, BD)", status: "done", images: ["fb_photo_007.jpg", "fb_photo_008.jpg"],
              correction: `
                <h4>✅ Principe</h4>
                <p>Un <strong>sémaphore par segment</strong>, initialisé à <strong>1</strong> (exclusion mutuelle) : <code>P(seg)</code> avant de traverser, <code>V(seg)</code> après. Le point crucial : le segment <strong>AB</strong> est partagé en sens opposés (A→B pour RobotAC, B→A pour RobotDA) → sans verrou, collision frontale possible.</p>
                <h4>/*0*/ Déclaration et initialisation</h4>
                <pre>semaphore segAB = 1 ;   // segment AB (partagé)
semaphore segBC = 1 ;   // segment BC
semaphore segBD = 1 ;   // segment BD</pre>
                <h4>Processus RobotAC (A → B → C)</h4>
                <pre>{
    P(segAB) ;            // /*1*/
    TraverserSegAB() ;
    V(segAB) ;            // /*2* partie 1 : libérer AVANT de prendre le suivant
    P(segBC) ;            // /*2* partie 2
    TraverserSegBC() ;
    V(segBC) ;            // /*3*/
}</pre>
                <h4>Processus RobotDA (D → B → A)</h4>
                <pre>{
    P(segBD) ;            // /*4*/
    TraverserSegBD() ;
    V(segBD) ;            // /*5* partie 1
    P(segAB) ;            // /*5* partie 2
    TraverserSegAB() ;
    V(segAB) ;            // /*6*/
}</pre>
                <div class="tip">🧠 <strong>Ordre des verrous :</strong> on <strong>libère le segment courant avant</strong> d'acquérir le suivant (jamais deux segments détenus à la fois) — c'est ce qui évite l'inter-blocage en Q07. Les robots restent parallèles : un RobotAC peut être sur BC pendant qu'un RobotDA traverse BD.</div>
              `,
              statement: "Deux processus RobotAC (A→B→C) et RobotDA (D→B→A) partagent les segments AB, BC et BD : chaque segment ne doit être utilisé que par <strong>un seul robot à la fois</strong>. <strong>Compléter le pseudo-code</strong> (blocs /*0*/ à /*6*/) pour respecter cette règle." },
            { id: "q07", label: "Q07", title: "Famine ? Inter-blocage ? Justifier", status: "done", images: ["fb_photo_008.jpg"],
              correction: `
                <h4>✅ Inter-blocage (deadlock) : NON</h4>
                <p>Conditions du deadlock : exclusion mutuelle, <strong>hold-and-wait</strong> (détenir une ressource en attendant une autre), pas de préemption, attente circulaire. Ici la 2ᵉ condition est <strong>absente</strong> : chaque robot ne détient <strong>jamais qu'un seul segment</strong> et le libère (<code>V</code>) <strong>avant</strong> le <code>P</code> suivant. Aucun robot n'attend un segment détenu par un robot qui attendrait un segment qu'il détient → pas d'attente circulaire possible. De plus, les traversées sont finies : le détenteur libère toujours son segment.</p>
                <h4>✅ Famine (starvation) : risques écartés dans le modèle de l'exercice</h4>
                <p>Chaque robot effectue <strong>une seule traversée finie</strong> par segment : le détenteur finit toujours et exécute son <code>V</code>, donc aucun robot n'attend indéfiniment dans le scénario à un robot par type.</p>
                <div class="tip">⚠️ <strong>Nuance qui rapporte des points :</strong> avec un flot <em>continu</em> de robots et un sémaphore <strong>non équitable</strong> (réveil arbitraire), un robot en attente sur AB pourrait être contourné indéfiniment par les arrivées suivantes (famine possible en théorie). La garantie formelle d'absence de famine exige un sémaphore <strong>équitable / file FIFO</strong> sur les <code>P</code> en attente.</div>
              `,
              statement: "La solution proposée en Q06 présente-t-elle un problème de <strong>famine</strong> ? D'<strong>inter-blocage</strong> ? Justifier." },
          ],
        },
        {
          id: "cpu-gpu",
          title: "Exercice 3 : CPU vs GPU",
          questions: [
            { id: "q08", label: "Q08", title: "Pourquoi les GPUs sacrifient-ils la taille des caches ?", status: "done", images: ["fb_photo_010.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>C'est un <strong>arbitrage de surface (budget de transistors)</strong> : le GPU consacre l'essentiel de sa puce à des <strong>milliers d'ALU/cœurs</strong> et au débit, pas à nourrir quelques threads séquentiels.</p>
                <ul>
                <li><strong>Objectif différent :</strong> le cache géant du CPU sert à masquer la latence pour quelques threads au parcours imprévisible. Le GPU obtient le même effet par le <strong>foisonnement de warps</strong> (Q15) et un accès mémoire à <strong>haute bande passante</strong>, pas par la taille du cache.</li>
                <li><strong>Coût du cache :</strong> chaque Ko de cache consomme de la surface et de l'énergie qui pourraient être des unités de calcul. Par SM, le L2 partagé est donc petit (tableau 2.3 : 0,075 Mo/SM contre 1 Mo/cœur côté CPU, pas de L3).</li>
                <li><strong>Réutilisation ailleurs :</strong> les données réutilisées sont logées dans les <strong>registres</strong> (énormes par SM : 256 Ko) et la <strong>mémoire partagée</strong> explicite, programmée par l'utilisateur — pas dans un cache transparent géant.</li>
                </ul>
                <div class="tip">🧠 Formule à retenir : <strong>CPU = latence (cache), GPU = débit (parallélisme + bande passante + registres).</strong></div>
              `,
              statement: "D'après le tableau comparatif CPU/GPU (cœurs, horloge, cache, unité de contrôle, UALs, interface mémoire, threads) : <strong>pourquoi les GPUs sacrifient-ils la taille des caches ?</strong>" },
            { id: "q09", label: "Q09", title: "Trois types de tâches où CPU et GPU excellent", status: "done", images: ["fb_photo_010.jpg"],
              correction: `
                <h4>✅ Réponse (3 + 3 exemples)</h4>
                <table>
                <tr><th>CPU excellent pour…</th><th>GPU excellent pour…</th></tr>
                <tr><td><strong>1. Codes séquentiels / riche en contrôles :</strong> système d'exploitation, logique métier, branchements et dépendances imprévisibles (prédiction de branchement, exécution hors séquence).</td><td><strong>1. Calculs réguliers massivement parallèles :</strong> algèbre linéaire, deep learning (entraînement de réseaux de neurones), simulations scientifiques (CFD, dynamique des fluides).</td></tr>
                <tr><td><strong>2. Faible parallélisme disponible :</strong> chaînes de dépendances courtes à optimiser une par une, traitements à <strong>faible latence</strong> sur données irrégulières (pointeurs, graphes).</td><td><strong>2. Même instruction sur des millions de données :</strong> traitement d'image/vidéo, rendu 3D, cryptage, addition/traitement vectoriel (modèle SIMT).</td></tr>
                <tr><td><strong>3. Petit volume, accès aléatoires :</strong> bases de données transactionnelles, prétraitement, code d'orchestration (c'est le CPU qui <em>lance</em> les kernels GPU).</td><td><strong>3. Gros flux de données réguliers :</strong> calcul haute performance (HPC), big data vectoriel — là où la bande passante compte plus que la latence.</td></tr>
                </table>
                <div class="tip">🧠 Critère de choix : <strong>beaucoup de données + calcul uniforme → GPU</strong> ; <strong>logique complexe + latence critique → CPU</strong>. Les deux sont complémentaires (hôte CPU + accélérateur GPU).</div>
              `,
              statement: "<strong>Donner trois (3) types de tâches où CPU et GPU excellent respectivement.</strong>" },
            { id: "q10", label: "Q10", title: "Pourquoi la fréquence d'horloge GPU est-elle plus basse ?", status: "done", images: ["fb_photo_010.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Parce que le GPU ne cherche pas la vitesse d'<strong>un</strong> thread, mais le <strong>débit total</strong> sous une enveloppe thermique limitée :</p>
                <ul>
                <li><strong>Puissance = nombre d'unités actives × fréquence :</strong> des milliers de cœurs fonctionnent <em>simultanément</em>. Monter la fréquence de 1,5 à 4 GHz multiplierait la consommation (qui croît vite avec la fréquence et la tension) au-delà du TDP refroidissable de la puce.</li>
                <li><strong>Compensation par la quantité :</strong> débit ≈ cœurs × fréquence × instructions/cycle. Le GPU perd sur la fréquence (1–2 GHz contre 3–5 GHz) mais gagne largement sur le nombre de cœurs (milliers contre des dizaines).</li>
                <li><strong>Unités simples et pipelines courts :</strong> moins de logique de contrôle par unité → moins de retards critiques à compenser par une horloge élevée ; l'efficacité énergétique prime.</li>
                </ul>
                <div class="tip">🧠 Analogie : le CPU = quelques coureurs très rapides ; le GPU = une armée de marcheurs. Sur une tâche parallélisable, l'armée gagne malgré sa faible vitesse individuelle.</div>
              `,
              statement: "<strong>Pourquoi la fréquence d'horloge d'un GPU est-elle plus basse</strong> que celle d'un CPU (1–2 GHz contre 3–5 GHz) ?" },
            { id: "q11", label: "Q11", title: "Compromis architecturaux : polyvalence CPU vs spécialisation GPU", status: "done", images: ["fb_photo_011.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>La surface d'une puce est un budget fixe : <strong>chaque transistor va soit à la complexité de contrôle, soit au nombre d'unités de calcul</strong>.</p>
                <table>
                <tr><th>Compromis CPU (polyvalence)</th><th>Compromis GPU (spécialisation)</th></tr>
                <tr><td>Peu de cœurs <strong>complexes</strong> : prédiction de branchement, exécution hors séquence, gros caches privés, unité de contrôle sophistiquée → excellent sur <em>tout</em> type de code, y compris séquentiel et irrégulier.</td><td>Des milliers d'unités <strong>simples</strong> : contrôle simplifié et partagé par warp (SIMT), pas de prédiction coûteuse par thread → excellent uniquement sur les calculs réguliers et parallélisables.</td></tr>
                <tr><td>Le prix : peu de cœurs, fréquence élevée, coût/transistor de contrôle élevé → mauvais débit par watt sur le traitement de millions de données uniformes.</td><td>Le prix : divergences de branchement coûteuses, modèle de programmation contraignant (grilles/blocs/threads), dépendances hôte–GPU → mauvais sur le code séquentiel.</td></tr>
                </table>
                <div class="tip">🧠 <strong>Polyvalence = investir dans le contrôle ; spécialisation = investir dans le calcul.</strong> C'est le même arbitrage surface/puissance qui explique caches, fréquences et coûts de threads des Q08, Q10, Q20–Q21.</div>
              `,
              statement: "<strong>Quels compromis architecturaux expliquent la différence entre la polyvalence des CPUs et la spécialisation des GPUs ?</strong>" },
            { id: "q12", label: "Q12", title: "Différences CPU/GPU et optimisation du cloud computing", status: "done", images: ["fb_photo_011.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Dans le cloud, on <strong>loue</strong> la puissance à l'heure — et une instance GPU coûte beaucoup plus cher qu'une instance CPU. Mal affecter une charge = payer cher pour rien, ou pire, accélérer... au ralenti :</p>
                <ul>
                <li><strong>Choisir le bon type d'instance par charge :</strong> entraînement IA / calcul scientifique → GPU ; service web, base de données, logique métier → CPU. Comprendre latence vs débit, parallélisme et localité mémoire permet ce placement.</li>
                <li><strong>Éviter les gaspillages :</strong> GPU qui attend des données (transferts hôte–GPU non maîtrisés, Q17), instances surdimensionnées laissées tourner, kernels mal adaptés (accès non coalescés, Q14).</li>
                <li><strong>Pipeline hétérogène optimal :</strong> prétraitement et orchestration sur CPU, calculs parallèles sur GPU, données résidentes sur le GPU entre les étapes — chaque étage là où il est le plus efficace.</li>
                <li><strong>Coût énergétique et scalabilité :</strong> le débit/watt du GPU ne se justifie que si la charge s'y prête ; sinon le CPU (ou des instances CPU en nombre) est moins cher à résultat égal.</li>
                </ul>
                <div class="tip">🧠 En résumé : les différences CPU/GPU (cœurs, caches, latence/bande passante, threads) sont la <strong>grille de lecture</strong> pour décider <em>où</em> exécuter chaque étape d'un workflow cloud — c'est le cœur de l'optimisation des coûts et des délais.</div>
              `,
              statement: "<strong>Pourquoi la compréhension des différences CPU/GPU est-elle cruciale pour optimiser les flux de travail dans le cloud computing ?</strong>" },
            { id: "q13", label: "Q13", title: "Latence faible (CPU) vs bande passante globale faible", status: "done", images: ["fb_photo_012.jpg"],
              correction: `
                <h4>✅ Réponse (d'après le tableau 2.4)</h4>
                <p>Chiffres du sujet : latence L1 = <strong>4 cycles (CPU)</strong> contre 28 (GPU) ; bande passante mémoire globale = 1,9–2,5 B/cycle par cœur (CPU) contre <strong>7,4 B/cycle par SM (GPU)</strong>. Les deux architectures optimisent des métriques opposées :</p>
                <ul>
                <li><strong>CPU optimisé pour la latence :</strong> peu de cœurs, chacun avec des caches <strong>privés et proches</strong> (L1/L2 dédiés, gros L3 par cœur), interface mémoire conçue pour répondre <em>vite</em> à un thread séquentiel qui attend sa donnée avant l'instruction suivante.</li>
                <li><strong>GPU optimisé pour la bande passante :</strong> des centaines de SM/ALU tirent simultanément sur une mémoire globale à <strong>bus très large</strong> (bande passante agrégée énorme) ; la latence de chaque accès est élevée, mais le <em>volume</em> livré par cycle est maximal.</li>
                <li><strong>Pourquoi la bande passante par cœur du CPU est faible :</strong> ses quelques contrôleurs mémoire/DRAM sont dimensionnés pour la latence ; la bande passante totale est partagée entre les cœurs, alors que le GPU la multiplie par le nombre d'unités en vol.</li>
                </ul>
                <div class="tip">🧠 <strong>Latence ≠ bande passante :</strong> le CPU répond vite à <em>une</em> demande ; le GPU sert <em>énormément</em> de demandes à la fois, chacune plus lente. D'où les tableaux 2.3/2.4 presque inversés entre les deux colonnes.</div>
              `,
              statement: "D'après le tableau 2.4 (latence et bande passante par SM/cœur) : <strong>expliquer pourquoi le CPU affiche une latence plus faible dans les caches proches du cœur mais une bande passante plus faible à la mémoire globale que le GPU.</strong>" },
            { id: "q14", label: "Q14", title: "Accès mémoire aléatoires sans localité : CPU ou GPU souffre le plus ?", status: "done", images: ["fb_photo_012.jpg"],
              correction: `
                <h4>✅ Réponse : le GPU (de loin)</h4>
                <ul>
                <li><strong>Pas de localité = pas de hit cache :</strong> chaque accès aléatoire rate le L1/L2 et part vers la mémoire globale (latence GPU 220–350 cycles, tableau 2.4). Le CPU amortit avec ses <strong>gros caches privés L1/L2/L3</strong> (2.3) qui capturent une partie du hasard.</li>
                <li><strong>Coalescence détruite :</strong> les 32 threads d'un warp doivent accéder à des adresses <em>contiguës</em> pour fusionner en une transaction. En accès aléatoire, un warp génère jusqu'à 32 transactions séparées → bande passante gaspillée (on charge des lignes entières pour quelques octets utiles).</li>
                <li><strong>Masquage insuffisant :</strong> le truc du GPU (changer de warp, Q15) suppose un flux continu d'accès ; ici <em>tous</em> les warps attendent la mémoire en même temps → les unités de calcul tournent au ralenti.</li>
                <li>Le CPU souffre aussi (misses, faible bande passante par cœur), mais sa conception <strong>latence d'abord</strong> + caches généreux + préchargement matériel limite la casse.</li>
                </ul>
                <div class="tip">🧠 Règle de grammaire GPU : <strong>accès réguliers et coalescés ou rien</strong> — c'est pour cela que les tris, graphes et accès aléatoires restent souvent sur CPU.</div>
              `,
              statement: "Algorithme avec de nombreux accès mémoire aléatoires, faible localité spatiale et temporelle : <strong>quelle architecture — CPU ou GPU — risque le plus d'en souffrir, et pourquoi ?</strong>" },
            { id: "q15", label: "Q15", title: "Pourquoi la latence globale élevée du GPU n'est pas forcément critique", status: "done", images: ["fb_photo_012.jpg"],
              correction: `
                <h4>✅ Réponse : elle est masquée par le parallélisme</h4>
                <ul>
                <li><strong>Beaucoup de warps prêts :</strong> pendant qu'un warp attend sa donnée en mémoire globale (220–350 cycles), l'ordonnanceur matériel du SM exécute <em>un autre warp</em> déjà prêt. Le temps d'attente est rempli par du calcul utile ailleurs.</li>
                <li><strong>Changement de warp quasi gratuit :</strong> le contexte du warp (registres) est déjà sur la puce (Q22) — basculer ne coûte pratiquement rien, contrairement à un thread CPU qui stallerait son pipeline.</li>
                <li><strong>Le débit plutôt que la latence individuelle :</strong> ce qui compte pour un kernel, c'est le nombre d'opérations terminées par seconde. Avec suffisamment de threads (occupation) et des accès coalescés, la bande passante atteinte sature avant que la latence ne devienne le goulot.</li>
                </ul>
                <div class="tip">🧠 Condition de validité : il faut <strong>suffisamment de parallélisme</strong>. Un kernel à 1 seul thread sur GPU subirait la pleine latence, sans aucun masquage — d'où l'importance de l'occupation (occupancy) en programmation GPU.</div>
              `,
              statement: "<strong>Expliquer pourquoi la latence élevée de la mémoire globale du GPU n'est pas forcément un problème critique.</strong>" },
            { id: "q16", label: "Q16", title: "Conséquences du passage obligatoire par le cache L2 (GPU)", status: "done", images: ["fb_photo_012.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Sur GPU, le L1 est <strong>privé par SM et non cohérent</strong> entre SM : les accès à la mémoire globale <strong>passent donc obligatoirement par le L2 partagé</strong>, seul niveau cohérent de la hiérarchie (tableau 2.4 : L2 partagé = 193 cycles, 17,6 B/cycle par SM).</p>
                <ul>
                <li><strong>Coût en latence :</strong> même un hit de « premier niveau » coûte une latence L2 (~193 cycles) contre 14 cycles pour le L2 <em>privé</em> du CPU. Toute réutilisation fréquente doit donc être organisée ailleurs : <strong>registres</strong> et <strong>mémoire partagée</strong> du bloc.</li>
                <li><strong>Point d'étranglement potentiel :</strong> tous les SM convergent sur le même L2 → contention et bande passante par SM bien inférieure au L1 (17,6 contre 128 B/cycle). Les kernels doivent viser des accès coalescés et une bonne localité L2.</li>
                <li><strong>Bénéfice attendu :</strong> le L2 partagé assure la <strong>cohérence</strong> des données vues par tous les SM et sert de filet pour les réutilisations <em>entre</em> blocs — un rôle que le L1 privé ne peut pas jouer.</li>
                </ul>
                <div class="tip">🧠 Conséquence pratique pour le programmeur : <strong>ne compte pas sur le cache transparent</strong> comme sur CPU ; la hiérarchie de réutilisation se pilote explicitement (registre → mémoire partagée → L2).</div>
              `,
              statement: "<strong>Analyser les conséquences du passage obligatoire par le cache L2 pour le GPU.</strong>" },
            { id: "q17", label: "Q17", title: "Risques si les transferts hôte–GPU ne sont pas maîtrisés", status: "done", images: ["fb_photo_012.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <ul>
                <li><strong>Le transfert domine le calcul :</strong> la liaison hôte–GPU (PCIe) est bien plus lente que la mémoire interne du GPU. Si chaque kernel exige d'envoyer/recevoir ses données, le temps de copie écrase le gain de calcul — le GPU peut devenir <em>plus lent</em> que le CPU seul.</li>
                <li><strong>GPU en attente :</strong> copies synchrones = le GPU attend les données, puis le CPU attend le résultat : les deux ressources sont alternativement inactives (pipeline cassé, pas de recouvrement copie/calcul).</li>
                <li><strong>Petits transferts répétés :</strong> chaque transfert (surtout en mémoire pageable) ajoute un surcoût fixe ; mille petits envois coûtent bien plus qu'un seul gros bloc.</li>
                </ul>
                <h4>🛠️ Parade (à citer si le temps le permet)</h4>
                <ul>
                <li><strong>Garder les données résidentes</strong> sur le GPU entre les kernels ; ne transférer que les entrées/sorties finales.</li>
                <li><strong>Regrouper</strong> les transferts (gros blocs), utiliser la <strong>mémoire pinned (épinglée)</strong> et des <strong>copies asynchrones par streams</strong> pour recouvrir copie et calcul.</li>
                </ul>
                <div class="tip">🧠 Règle d'or des workflows accélérés : <strong>le calcul doit être sur le GPU, les données aussi</strong> — la frontière hôte–GPU se traverse le moins souvent possible.</div>
              `,
              statement: "<strong>Quels risques de dégradation de performances surviennent si les transferts hôte–GPU ne sont pas maîtrisés ?</strong>" },
            { id: "q18", label: "Q18", title: "Parallélisme massif, SIMT et boucle d'addition vectorielle", status: "done", images: ["fb_photo_012.jpg", "fb_photo_013.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Sur CPU, l'addition vectorielle <code>c[i] = a[i] + b[i]</code> est une <strong>boucle séquentielle</strong> : un cœur visite les indices <code>0, 1, 2…</code> l'un après l'autre. Sur GPU, le modèle est renversé :</p>
                <ul>
                <li><strong>Un thread par élément :</strong> le <em>kernel</em> est écrit pour <strong>un seul élément</strong> ; l'indice <code>i</code> n'est pas produit par une boucle mais calculé par chaque thread (<code>blockIdx, threadIdx</code> → identifiant global unique).</li>
                <li><strong>Le parallélisme remplace l'itération :</strong> lancer 1 million de threads, c'est exécuter le corps <em>une fois par thread</em>, simultanément par warps. La « boucle » devient spatiale (dans l'espace des threads) au lieu de temporelle.</li>
                <li>Il n'y a donc <strong>rien à séquentialiser</strong> : les éléments sont indépendants, aucun ordre d'exécution n'est nécessaire entre eux.</li>
                </ul>
                <div class="tip">🧠 On ne supprime pas la boucle par magie : on la <strong>déplie dans le matériel</strong> (des milliers d'unités exécutent l'itération suivante pendant que les précédentes se terminent). Une boucle <em>dans</em> le kernel reste possible (ex. grid-stride loop), mais chaque thread n'y traite qu'une fraction des données.</div>
              `,
              statement: "Le modèle d'exécution des GPU est basé sur le <strong>parallélisme massif</strong> : chaque élément d'un calcul parallèle (ex. une addition vectorielle) est assigné à un thread distinct (SIMT, warps de 32 threads). <strong>Pourquoi la boucle séquentielle d'addition vectorielle n'existe-t-elle pas sur GPU ?</strong>" },
            { id: "q19", label: "Q19", title: "Le modèle SIMT assimilé à un « SIMD géant »", status: "done", images: ["fb_photo_013.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <ul>
                <li><strong>SIMD :</strong> <em>Single Instruction, Multiple Data</em> — une même instruction appliquée simultanément à plusieurs données (les « voies » d'un registre vectoriel).</li>
                <li><strong>SIMT :</strong> <em>Single Instruction, Multiple Threads</em> — un <strong>warp de 32 threads</strong> exécute la <strong>même instruction au même cycle</strong>, chacun sur sa propre donnée, son propre registre et sa propre adresse. C'est exactement le schéma SIMD, mais porté à l'échelle du warp…</li>
                <li><strong>…puis du GPU entier :</strong> des centaines de SM exécutant chacun plusieurs warps → la « largeur vectorielle » effective atteint des milliers de voies de calcul : un <strong>SIMD géant</strong>.</li>
                </ul>
                <div class="tip">🧠 La différence avec le SIMD classique : chaque thread a son <strong>identifiant et ses registres indépendants</strong>, et les warps peuvent diverger sur un branchement (les chemins divergents sont alors sérialisés dans le warp) — d'où une flexibilité logicielle supérieure au SIMD pur, pour un principe d'exécution identique.</div>
              `,
              statement: "Le modèle d'exécution GPU repose sur le parallélisme massif (SIMT, warps de 32 threads). <strong>Pourquoi le modèle SIMT d'un GPU peut-il être assimilé à un SIMD géant ?</strong> (Et pourquoi la boucle séquentielle d'addition vectorielle n'existe-t-elle pas sur GPU ?)" },
            { id: "q20", label: "Q20", title: "Création/planification des threads GPU peu coûteuse", status: "done", images: ["fb_photo_013.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <ul>
                <li><strong>Création matérielle :</strong> lancer un kernel crée des <em>milliers/millions</em> de threads par simple génération d'identifiants (compteurs de blocs/threads) — aucun appel système, aucune allocation de pile par thread comme pour un thread OS.</li>
                <li><strong>Ordonnancement matériel :</strong> chaque SM choisit <em>chaque cycle</em> un warp prêt à exécuter ; la sélection est faite par le matériel, pas par un ordonnanceur logiciel du système d'exploitation.</li>
                <li><strong>Commute quasi gratuite :</strong> tous les contextes (registres) des warps sont <strong>résidents dans le fichier de registres</strong> (Q22) : changer de warp = changer de compteur d'instructions, sans sauvegarder/restaurer de contexte en mémoire.</li>
                </ul>
                <div class="tip">🧠 Résultat : on peut lancer des millions de threads « presque gratuitement » — c'est ce qui rend viable le masquage de latence de Q15.</div>
              `,
              statement: "<strong>Qu'est-ce qui rend la création et la planification de threads GPU très peu coûteuses ?</strong>" },
            { id: "q21", label: "Q21", title: "Thread GPU vs thread POSIX : des coûts différents", status: "done", images: ["fb_photo_013.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <table>
                <tr><th>Aspect</th><th>Thread POSIX (CPU)</th><th>Thread GPU</th></tr>
                <tr><td><strong>Création</strong></td><td>Appel système (<code>pthread_create</code>) géré par l'OS</td><td>Matérielle, par lancement de kernel (identifiants)</td></tr>
                <tr><td><strong>Contexte</strong></td><td>Pile complète (Mo virtuels), registres à sauver/restaurer</td><td>Registres résidents sur la puce, pas de pile profonde propre</td></tr>
                <tr><td><strong>Ordonnancement</strong></td><td>Logiciel (OS), quantum de quelques ms, commutation coûteuse</td><td>Matériel, à chaque cycle, commutation quasi gratuite</td></tr>
                <tr><td><strong>Nombre simultané</strong></td><td>Des dizaines/centaines de threads actifs</td><td>Des milliers/millions de threads (par warps)</td></tr>
                <tr><td><strong>Blocage</strong></td><td>Peut bloquer sur E/S, verrous, appels système</td><td>Ne bloque jamais l'OS : en attente mémoire, un <em>autre warp</em> prend le relais</td></tr>
                </table>
                <div class="tip">🧠 Le thread GPU n'est pas un « petit thread POSIX » : c'est une <strong>voie d'exécution matérielle éphémère</strong>, sans existence OS propre — d'où un coût de création/planification négligeable, mais aussi l'impossibilité d'y faire des E/S ou des appels système.</div>
              `,
              statement: "<strong>Expliquer pourquoi un thread GPU n'a pas le même coût qu'un thread POSIX.</strong>" },
            { id: "q22", label: "Q22", title: "Importance du rôle des registres (threads GPU)", status: "done", images: ["fb_photo_013.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Les registres sont le <strong>support même de l'exécution GPU</strong> : le contexte d'un thread = ses registres + son compteur d'instructions, et ils vivent en permanence dans le <strong>fichier de registres du SM</strong> (256 Ko par SM sur le V100 du tableau 2.3, contre 10,5 Ko par cœur CPU — environ 25× plus).</p>
                <ul>
                <li><strong>Commute instantanée :</strong> tant de warps peuvent être « en vol » parce que leur contexte n'a jamais besoin d'être sauvegardé en mémoire : basculer prend un cycle.</li>
                <li><strong>Masquage de latence (Q15) :</strong> quand un warp attend la mémoire, ses registres sont déjà là pour reprendre dès l'arrivée de la donnée, et un autre warp calcule entre-temps.</li>
                <li><strong>Ressource limitante (occupation) :</strong> le fichier de registres est partagé entre tous les warps résidents du SM. Plus un kernel utilise de registres par thread, moins il peut garder de threads actifs simultanément ; en dépassant le budget → <em>spill</em> vers la mémoire locale, très coûteux. D'où l'attention portée au nombre de registres par thread en optimisation GPU.</li>
                </ul>
                <div class="tip">🧠 Formule à retenir : sur GPU, <strong>les registres sont la mémoire de travail des threads</strong> — leur abondance rend la commutation gratuite et la latence invisible, mais leur nombre par thread plafonne le parallélisme réellement actif.</div>
              `,
              statement: "<strong>Quelle est l'importance du rôle des registres dans l'exécution des threads GPU ?</strong>" },
          ],
        },
      ],
    },

    /* ================= BASES DE DONNÉES ================= */
    {
      id: "bdd",
      num: "III",
      title: "Bases de données",
      theme: "Service National d'Archéologie (SNA)",
      points: 20,
      exercises: [
        {
          id: "sna",
          title: "Schéma relationnel SNA et requêtes SQL",
          questions: [
            { id: "q01", label: "Q01", title: "Participation_Visiteur non en 2FN : montrer et corriger", status: "done", images: ["fb_photo_014.jpg"],
              correction: `
                <h4>✅ Démonstration : dépendances partielles</h4>
                <p>Clé primaire composite : <code>(id_visite, id_visiteur)</code>. Or deux attributs ne dépendent que d'<strong>une partie</strong> de la clé :</p>
                <ul>
                <li><code>id_visite → date_debut_visite</code> : la date/heure est celle de la <strong>visite</strong>, elle ne dépend pas du visiteur → <strong>dépendance partielle</strong>.</li>
                <li><code>id_visiteur → email_visiteur</code> : l'e-mail est celui du <strong>visiteur</strong>, il ne dépend pas de la visite → <strong>dépendance partielle</strong>.</li>
                <li><code>date_inscription, commentaire</code> ne dépendent, eux, que du <strong>couple complet</strong> (ils sont corrects ici).</li>
                </ul>
                <p>La 2FN exige que tout attribut non-clé dépende de <strong>toute</strong> la clé → la relation proposée <strong>n'est pas en 2FN</strong> ❌ (redondances : même date répétée pour chaque participant d'une visite, même e-mail répété à chaque participation).</p>
                <h4>✅ Correction (déplacer chaque attribut dans sa table d'origine)</h4>
                <pre>Visite(id_visite, ..., date_heure, ...)
Visiteur(id_visiteur, ..., email, ...)
Participation_Visiteur(#id_visite, #id_visiteur,
                       date_inscription, commentaire)</pre>
                <p>La relation nettoyée ne garde que des attributs dépendant de la clé <strong>complète</strong> → <strong>2FN respectée</strong> ✅ (c'est exactement la relation du schéma fourni page 14).</p>
              `,
              statement: "Montrer que la relation Participation_Visiteur(#id_visite, #id_visiteur, date_inscription, commentaire, date_debut_visite, email_visiteur) <strong>n'est pas en 2FN</strong> et proposer la correction pour qu'elle le soit." },
            { id: "q02", label: "Q02", title: "Spécialisation visiteurs nationaux / internationaux", status: "done", images: ["fb_photo_014.jpg"],
              correction: `
                <h4>✅ Solution retenue : supergénéralisation + tables des spécialisations</h4>
                <p>Mapping classique d'une spécialisation EER <strong>disjointe et totale</strong> : la table mère garde les attributs communs, chaque sous-type a sa table dont la clé est <strong>à la fois PK et FK</strong> vers la mère.</p>
                <pre>Visiteur(id_visiteur PK, nom, prenom, email, telephone,
         nationalite, type_visiteur,
         CHECK (type_visiteur IN ('NATIONAL','INTERNATIONAL')),
         UNIQUE (id_visiteur, type_visiteur))

Visiteur_National(id_visiteur PK, type_visiteur,
         ville_residence NOT NULL,
         CHECK (type_visiteur = 'NATIONAL'),
         FK (id_visiteur, type_visiteur)
           → Visiteur(id_visiteur, type_visiteur))

Visiteur_International(id_visiteur PK, type_visiteur,
         pays_residence NOT NULL,
         CHECK (type_visiteur = 'INTERNATIONAL'),
         FK (id_visiteur, type_visiteur)
           → Visiteur(id_visiteur, type_visiteur))</pre>
                <ul>
                <li><strong>Disjointe :</strong> un visiteur NATIONAL ne peut pas avoir de ligne dans la table INTERNATIONAL (et inversement) grâce à la clé étrangère composite + les <code>CHECK</code> sur <code>type_visiteur</code>.</li>
                <li><strong>Totale :</strong> tout visiteur doit être dans exactement une sous-table — contrainte applicative/trigger différé (le SQL standard ne peut pas l'exprimer déclarativement, la FK garantit la réciproque).</li>
                <li><strong>Aucun NULL</strong> : <code>ville_residence</code>/<code>pays_residence</code> sont NOT NULL dans leur table ; extensible (une 3ᵉ catégorie = une nouvelle table, sans modifier l'existant).</li>
                </ul>
                <div class="tip">🧠 Alternative écartée (table unique + colonnes nullables + CHECK exclusif) : plus simple mais fragile en NOT NULL et peu extensible. La solution PK=FK est la réponse « modèle logique relationnel » complète attendue.</div>
              `,
              statement: "Distinguer les visiteurs <strong>nationaux</strong> (ville de résidence) et <strong>internationaux</strong> (pays de résidence). Proposer une modification du modèle logique relationnel prenant en compte cette spécialisation, en justifiant le choix (structure des tables, clés, contraintes)." },
            { id: "q03", label: "Q03", title: "CREATE TABLE Site (unicité composite + validation)", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Requête de création</h4>
                <pre>CREATE TABLE Site (
    id_site            INTEGER GENERATED ALWAYS AS IDENTITY,
    nom                VARCHAR(100) NOT NULL,
    latitude           DECIMAL(9,6) NOT NULL,
    longitude          DECIMAL(9,6) NOT NULL,
    periode_historique VARCHAR(100),
    superficie_m2      DECIMAL(12,2) NOT NULL,
    statut_protection  VARCHAR(50),

    CONSTRAINT pk_site PRIMARY KEY (id_site),
    -- Unicité composite : le COUPLE (latitude, longitude) est unique
    CONSTRAINT uq_site_coordonnees
        UNIQUE (latitude, longitude),
    -- Validation : superficie strictement positive
    CONSTRAINT ck_site_superficie_positive
        CHECK (superficie_m2 &gt; 0)
);</pre>
                <div class="tip">🧠 Piège à éviter : <code>UNIQUE(latitude, longitude)</code> garantit l'unicité du <strong>couple</strong> — deux sites peuvent partager la même latitude si les longitudes diffèrent. Ne pas confondre avec deux contraintes UNIQUE séparées.</div>
              `,
              statement: "Écrire une requête SQL pour <strong>créer la table Site</strong> avec une contrainte d'unicité composite sur les coordonnées géographiques et une contrainte de validation garantissant une superficie strictement positive." },
            { id: "q04", label: "Q04", title: "Visiteurs ayant participé à plus d'une visite (JOIN)", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Requête (jointure + agrégation)</h4>
                <pre>SELECT v.nom, v.prenom, v.email
FROM Visiteur v
JOIN Participation_Visiteur p
  ON p.id_visiteur = v.id_visiteur
GROUP BY v.id_visiteur, v.nom, v.prenom, v.email
HAVING COUNT(DISTINCT p.id_visite) &gt; 1;</pre>
                <ul>
                <li><code>JOIN</code> sur la clé étrangère <code>id_visiteur</code> : relie chaque visiteur à ses participations.</li>
                <li><code>GROUP BY</code> visiteur, puis <code>HAVING COUNT(DISTINCT id_visite) &gt; 1</code> : le filtre porte sur l'<strong>agrégat</strong>, donc <code>HAVING</code> (pas <code>WHERE</code>, qui filtre les lignes avant regroupement).</li>
                </ul>
                <div class="tip">🧠 <code>COUNT(DISTINCT …)</code> protège contre d'éventuels doublons d'inscription ; avec la PK composite stricte, <code>COUNT(*)</code> donnerait le même résultat.</div>
              `,
              statement: "Écrire une requête SQL pour lister les visiteurs (nom, prénom, email) qui ont participé à <strong>plus d'une visite</strong>. (UTILISER LA JOINTURE.)" },
            { id: "q05", label: "Q05", title: "Visites complètes (JOIN)", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Requête (visites où inscrits = capacité)</h4>
                <pre>SELECT v.id_visite, v.date_heure, v.type_visite,
       s.nom AS nom_site,
       COUNT(p.id_visiteur) AS nb_inscrits,
       v.nb_places_max
FROM Visite v
JOIN Site s
  ON s.id_site = v.id_site
JOIN Participation_Visiteur p
  ON p.id_visite = v.id_visite
GROUP BY v.id_visite, v.date_heure, v.type_visite,
         s.nom, v.nb_places_max
HAVING COUNT(p.id_visiteur) = v.nb_places_max;</pre>
                <ul>
                <li>Le <code>JOIN</code> avec <code>Participation_Visiteur</code> permet de compter les inscrits par visite.</li>
                <li>Le critère « complète » est une comparaison entre un <strong>agrégat</strong> (<code>COUNT</code>) et une colonne (<code>nb_places_max</code>) → <code>HAVING</code>, pas <code>WHERE</code>.</li>
                </ul>
                <div class="tip">🧠 Une visite sans aucun inscrit n'apparaît pas (JOIN interne) — sans impact ici puisque <code>nb_places_max &gt; 0</code> : elle ne serait de toute façon pas « complète ».</div>
              `,
              statement: "Écrire une requête SQL pour afficher les <strong>visites complètes</strong> (nombre d'inscrits = nb_places_max). (UTILISER LA JOINTURE.)" },
            { id: "q06", label: "Q06", title: "Guides ayant animé plus de 5 visites en 2025 (JOIN)", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Requête (double jointure + filtre année + HAVING)</h4>
                <pre>SELECT g.nom, g.prenom,
       COUNT(DISTINCT a.id_visite) AS nb_visites_2025
FROM Guide g
JOIN Animation_Guide a
  ON a.id_guide = g.id_guide
JOIN Visite v
  ON v.id_visite = a.id_visite
WHERE YEAR(v.date_heure) = 2025
GROUP BY g.id_guide, g.nom, g.prenom
HAVING COUNT(DISTINCT a.id_visite) &gt; 5;</pre>
                <ul>
                <li>Deux jointures : <code>Guide → Animation_Guide → Visite</code> (le guide n'est lié aux visites que via la table d'animation).</li>
                <li><code>YEAR(v.date_heure) = 2025</code> : indication fournie par le sujet pour filtrer l'année.</li>
                <li><code>COUNT(DISTINCT id_visite) &gt; 5</code> dans <code>HAVING</code> : « plus de 5 » est strict.</li>
                </ul>
                <div class="tip">🧠 Forme équivalente <em>sargable</em> (exploite les index, cf. Q08) : <code>v.date_heure &gt;= '2025-01-01' AND v.date_heure &lt; '2026-01-01'</code> — à préférer en optimisation, <code>YEAR()</code> reste la réponse directe attendue.</div>
              `,
              statement: "Écrire une requête SQL pour afficher les noms des guides qui ont animé <strong>plus de 5 visites en 2025</strong>. (UTILISER LA JOINTURE.) Indication : YEAR(date_heure) = 2025." },
            { id: "q07", label: "Q07", title: "Vue matérialisée Statistiques_Frequentation_Mensuelle", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Définition de la vue matérialisée</h4>
                <pre>CREATE MATERIALIZED VIEW Statistiques_Frequentation_Mensuelle AS
SELECT s.id_site,
       s.nom AS nom_site,
       DATE_TRUNC('month', v.date_heure) AS mois,
       COUNT(*) AS nb_visiteurs
FROM Site s
JOIN Visite v              ON v.id_site  = s.id_site
JOIN Participation_Visiteur p ON p.id_visite = v.id_visite
GROUP BY s.id_site, s.nom, DATE_TRUNC('month', v.date_heure);</pre>
                <p><code>DATE_TRUNC('month', …)</code> ramène chaque visite au 1ᵉʳ du mois (ex. <code>2025-11-29 15:42:10 → 2025-11-01</code>) : le regroupement site × mois désiré.</p>
                <h4>✅ Rafraîchissement nocturne</h4>
                <pre>-- Index unique indispensable pour CONCURRENTLY
CREATE UNIQUE INDEX uq_stats_site_mois
    ON Statistiques_Frequentation_Mensuelle (id_site, mois);

-- Job de nuit (cron / ordonnanceur du SGBD), ex. à 02h00 :
REFRESH MATERIALIZED VIEW CONCURRENTLY
    Statistiques_Frequentation_Mensuelle;</pre>
                <div class="tip">⚠️ <strong>Vrai incrémental :</strong> le <code>REFRESH</code> de PostgreSQL recalcule <em>toute</em> la vue. Pour un rafraîchissement réellement incrémental, le job nocturne ne recalcule que les <strong>mois touchés par les nouvelles données</strong> (delta du jour écoulé : <code>DELETE</code> de la statistique du mois concerné puis <code>INSERT</code> du groupe recalculé, ou table de statistiques maintenue par <code>INSERT … ON CONFLICT DO UPDATE</code> avec le delta). Les SGBD comme Oracle (fast refresh) ou les agrégats continus le font nativement.</div>
              `,
              statement: "Implémenter une <strong>vue SQL matérialisée</strong> Statistiques_Frequentation_Mensuelle calculant le nombre de visiteurs par site et par mois, avec <strong>rafraîchissement incrémental toutes les nuits</strong>. Indication : DATE_TRUNC('month', date_heure)." },
            { id: "q08", label: "Q08", title: "Analyse/optimisation de la requête de fréquentation annuelle", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>🔍 Analyse de la requête d'origine</h4>
                <ul>
                <li><code>YEAR(v.date_heure)</code> dans le <code>SELECT</code>/<code>GROUP BY</code> : fonction sur la colonne → prédicats non <em>sargables</em> sur cette colonne dans sa forme d'origine, index sur <code>date_heure</code> inutilisables pour le filtre par année.</li>
                <li>Aucun index composite sur <code>Visite(id_site, date_heure)</code> : jointure + filtre <code>&gt;= '2024-01-01'</code> en balayage séquentiel probable.</li>
                <li><code>GROUP BY s.id_site, s.nom</code> : <code>nom</code> est déterminé par la PK <code>id_site</code> (dépendance fonctionnelle) → regroupement redondant.</li>
                </ul>
                <h4>✅ Plan d'optimisation (les 3 axes demandés)</h4>
                <p><strong>1. Index composites :</strong></p>
                <pre>CREATE INDEX idx_visite_site_date
    ON Visite (id_site, date_heure, id_visite);   -- index couvrant
-- Participation_Visiteur(id_visite, id_visiteur) : PK déjà utilisable en couvrant</pre>
                <p><strong>2. Réécriture :</strong> filtre <em>sargable</em> sur un intervalle (<code>date_heure &gt;= '2024-01-01' AND date_heure &lt; '2025-01-01'</code> pour l'année 2024, ou borne haute explicite), regroupement sur <code>s.id_site</code> seul (récupérer <code>s.nom</code> par jointure après agrégation), et <code>COUNT(p.id_visiteur)</code> → <code>COUNT(*)</code> (la PK garantit NOT NULL) sauf si l'on veut des visiteurs <em>distincts</em> (<code>COUNT(DISTINCT …)</code>, plus coûteux).</p>
                <p><strong>3. Partition pruning :</strong> partitionner <code>Visite</code> par <code>RANGE(date_heure)</code> (mois ou années) : le prédicat d'intervalle écarte d'emblée toutes les partitions hors 2024 → seul le segment utile est lu. Combiné à l'index couvrant, on obtient un <em>Index Only Scan</em> + <em>Hash Join/Aggregate</em> (vérifiable par <code>EXPLAIN ANALYZE</code>).</p>
                <div class="tip">🧠 Réutiliser la vue matérialisée de Q07 (stats mensuelles pré-agrégées) rend cette requête quasi gratuite : sommer les mois par site au lieu de rebalayer toutes les participations.</div>
              `,
              statement: "Analyser la requête qui calcule la fréquentation annuelle par site et proposer un <strong>plan d'optimisation : index composites, réécriture et partition pruning</strong>." },
            { id: "q09", label: "Q09", title: "EXCEPT et INTERSECT : visites guidées oui, visites libres non", status: "done", images: ["fb_photo_015.jpg"],
              correction: `
                <h4>✅ Principe ensembliste</h4>
                <p>« Toutes les visites guidées » = <strong>intersection</strong> des ensembles de participants de chaque visite guidée (<code>INTERSECT</code> répété) ; « aucune visite libre » = <strong>différence</strong> avec l'ensemble des participants aux visites libres (<code>EXCEPT</code>).</p>
                <h4>✅ Écriture générale (division relationnelle + EXCEPT)</h4>
                <p>Le nombre de visites guidées variant, l'intersection est écrite sous sa forme équivalente : un visiteur a participé à <em>toutes</em> les visites guidées du site en 2025 ssi son nombre de visites guidées distinctes égale leur total.</p>
                <pre>WITH toutes_guidees AS (
    SELECT p.id_visiteur
    FROM Participation_Visiteur p
    JOIN Visite v ON v.id_visite = p.id_visite
    WHERE v.id_site = :id_site
      AND v.type_visite = 'guidée'
      AND YEAR(v.date_heure) = 2025
    GROUP BY p.id_visiteur
    HAVING COUNT(DISTINCT p.id_visite) = (
        SELECT COUNT(*) FROM Visite v2
        WHERE v2.id_site = :id_site
          AND v2.type_visite = 'guidée'
          AND YEAR(v2.date_heure) = 2025)
),
visites_libres AS (
    SELECT p.id_visiteur
    FROM Participation_Visiteur p
    JOIN Visite v ON v.id_visite = p.id_visite
    WHERE v.id_site = :id_site
      AND v.type_visite = 'libre'
      AND YEAR(v.date_heure) = 2025
)
SELECT id_visiteur FROM toutes_guidees
EXCEPT
SELECT id_visiteur FROM visites_libres;</pre>
                <div class="tip">🧠 Forme « INTERSECT littérale » si le site a <em>exactement deux</em> visites guidées en 2025 : <code>(participants visite A INTERSECT participants visite B) EXCEPT participants libres</code>. La division ci-dessus est sa généralisation à N visites. Garde-fou : exiger un total &gt; 0 pour éviter le cas vide « vacuously true ».</div>
              `,
              statement: "Écrire une requête SQL utilisant <strong>EXCEPT et INTERSECT</strong> pour identifier les visiteurs ayant participé à <strong>toutes les visites guidées d'un site donné en 2025, mais aucune visite libre</strong> à ce site." },
            { id: "q10", label: "Q10", title: "Sous-requête corrélée : budget par artefact « rentable »", status: "done", images: ["fb_photo_016.jpg"],
              correction: `
                <h4>✅ Requête (sous-requêtes corrélées dans le SELECT)</h4>
                <pre>SELECT cf.id_campagne,
       s.nom AS nom_site,
       ( cf.budget / NULLIF(
           (SELECT COUNT(*) FROM Artefact a
             WHERE a.id_campagne = cf.id_campagne), 0)
       ) AS budget_par_artefact,
       (SELECT CASE
                  WHEN COUNT(a.id_artefact) = 0 THEN 'sans artefact'
                  WHEN cf.budget / COUNT(a.id_artefact)
                       &lt; (SELECT AVG(ratio) FROM (
                               SELECT c2.budget / COUNT(a2.id_artefact) AS ratio
                               FROM Campagne_Fouille c2
                               JOIN Artefact a2
                                 ON a2.id_campagne = c2.id_campagne
                               GROUP BY c2.id_campagne) m)
                       THEN 'rentable'
                  ELSE 'non rentable'
               END
        FROM Artefact a
        WHERE a.id_campagne = cf.id_campagne
       ) AS indication
FROM Campagne_Fouille cf
JOIN Site s ON s.id_site = cf.id_site;</pre>
                <ul>
                <li><strong>Sous-requête corrélée :</strong> elle référence <code>cf.id_campagne</code> de la requête externe → réévaluée <strong>pour chaque campagne</strong> (c'est la définition d'une sous-requête corrélée).</li>
                <li><code>NULLIF(…, 0)</code> : protège de la division par zéro pour une campagne sans artefact (ratio = NULL).</li>
                <li><strong>Moyenne nationale :</strong> sous-requête scalaire non corrélée calculant la moyenne, sur toutes les campagnes ayant découvert au moins un artefact, du ratio budget ÷ nombre d'artefacts.</li>
                </ul>
                <div class="tip">🧠 « Rentable » = dépense <strong>par artefact découvert</strong> inférieure à la moyenne nationale : moins d'argent dépensé par trouvaille. (En SQL à division entière, forcer <code>CAST(cf.budget AS DECIMAL)</code>.)</div>
              `,
              statement: "Écrire une <strong>sous-requête corrélée dans le SELECT</strong> pour afficher, pour chaque campagne de fouilles, le nom du site, le budget par artefact découvert (budget / COUNT(artefacts)) et l'indication « <strong>rentable</strong> » si ce ratio est inférieur à la moyenne nationale." },
            { id: "q11", label: "Q11", title: "FULL OUTER JOIN Site–Organisation via Partenariat", status: "done", images: ["fb_photo_016.jpg"],
              correction: `
                <h4>✅ Requête (FULL OUTER JOIN chaînés via la table de liaison)</h4>
                <pre>SELECT s.id_site,   s.nom AS site,
       o.id_organisation, o.nom AS organisation,
       p.date_debut, p.date_fin,
       CASE
           WHEN p.id_site IS NULL THEN 'absent'
           WHEN CURRENT_DATE BETWEEN p.date_debut
                 AND COALESCE(p.date_fin, DATE '9999-12-31')
                THEN 'actif'
           ELSE 'expiré'
       END AS statut_partenariat
FROM Site s
FULL OUTER JOIN Partenariat p
  ON p.id_site = s.id_site
FULL OUTER JOIN Organisation o
  ON o.id_organisation = p.id_organisation;</pre>
                <ul>
                <li><strong>Gestion des NULL :</strong> site sans partenariat → <code>p.*</code> et <code>o.*</code> sont NULL (lignes « étendues » du FULL JOIN) ; organisation sans partenariat → <code>s.*</code> et <code>p.*</code> NULL. Le <code>CASE</code> détecte l'absence via <code>p.id_site IS NULL</code>.</li>
                <li><strong>Actif/expiré :</strong> partenariat actif si aujourd'hui ∈ [date_debut, date_fin] ; <code>date_fin NULL</code> = partenariat en cours (remplacée par une date lointaine via <code>COALESCE</code>).</li>
                <li><strong>Robustesse :</strong> un site et une organisation apparaissent <em>toujours</em>, même sans liaison — c'est exactement l'intérêt du FULL OUTER JOIN ici.</li>
                </ul>
                <div class="tip">🧠 À noter : le FULL OUTER JOIN est supporté par PostgreSQL, Oracle, SQL Server — pas par MySQL (à émuler par un <code>LEFT JOIN … UNION … RIGHT JOIN</code>).</div>
              `,
              statement: "Écrire une requête avec <strong>FULL OUTER JOIN</strong> entre Site et Organisation via la table de liaison Partenariat (id_site, id_organisation, date_debut, date_fin) pour lister tous les sites et toutes les organisations, en indiquant les partenariats actifs, expirés ou absents, avec <strong>gestion des NULL</strong>." },
            { id: "q12", label: "Q12", title: "Stratégie de sauvegarde incrémentielle (SNA)", status: "done", images: ["fb_photo_016.jpg"],
              correction: `
                <h4>✅ Stratégie proposée (4 éléments demandés)</h4>
                <p><strong>1. Fréquence et logique :</strong> sauvegarde <strong>complète hebdomadaire</strong> (dimanche nuit, faible activité) + <strong>incrémentielle quotidienne</strong> du lundi au samedi (seuls les blocs modifiés depuis la dernière sauvegarde) + <strong>archivage continu des journaux</strong> (WAL/archivelog) pour un PITR à la minute. RPO visé : quelques minutes ; chaîne de restauration = dernière complète + tous les incrémentiels + rejeu des journaux.</p>
                <p><strong>2. Outils/fonctionnalités du SGBD :</strong> PostgreSQL → <strong>pgBackRest/Barman</strong> (full+différentiel+incrémental, WAL archiving, restauration PITR) ; MySQL → Percona XtraBackup + binlogs ; SQL Server → sauvegardes différentielles + log ; Oracle → RMAN incrémental. Choix guidé par le SGBD en place, jamais un simple copier-coller de fichiers à chaud.</p>
                <p><strong>3. Vérification d'intégrité :</strong> sommes de contrôle (checksums) des sauvegardes, validation du catalogue (<code>restore --list</code>/verify), et surtout <strong>restauration de test périodique</strong> (mensuelle, sur instance isolée) : une sauvegarde non testée n'existe pas.</p>
                <p><strong>4. Rétention et stockage (règle 3-2-1) :</strong> <strong>3</strong> copies, <strong>2</strong> supports différents, <strong>1</strong> copie hors site (cloud/objet avec verrouillage d'immutabilité). Rétention type GFS : incrémentielles 14 jours, complètes hebdomadaires 4 semaines, complète mensuelle archivée 12 mois (valeur patrimoniale du SNA). Chiffrement au repos et en transit.</p>
                <div class="tip">🧠 Point de vigilance : l'incrémentiel forme une <strong>chaîne fragile</strong> (un maillon perdu = restauration impossible au-delà) — d'où la complète hebdomadaire qui borne la chaîne à 6 maillons.</div>
              `,
              statement: "Proposer une <strong>stratégie de sauvegarde incrémentielle</strong> de la base SNA en expliquant : fréquence et logique sous-jacente ; outils/fonctionnalités du SGBD recommandés ; méthode de vérification d'intégrité ; stratégie de rétention et de stockage." },
            { id: "q13", label: "Q13", title: "Restauration sélective après suppression (Bulla Regia, oct. 2025)", status: "done", images: ["fb_photo_016.jpg"],
              correction: `
                <h4>✅ Principe : restaurer dans un bac à sable, extraire seulement les lignes perdues</h4>
                <p><strong>Il ne faut surtout pas restaurer la production</strong> (complète du 30 septembre + différentielles reviendrait à perdre toutes les transactions des autres sites postérieures). Stratégie :</p>
                <ol>
                <li><strong>Identifier l'instant de la suppression</strong> dans les journaux de transactions (horodatage, utilisateur, n° de transaction du DELETE fautif).</li>
                <li><strong>Restaurer une copie isolée (staging)</strong> : complète du 30 septembre + différentielle du jour de la suppression, puis <strong>rejeu des logs jusqu'à juste avant la transaction fautive</strong> (PITR ciblé). La copie staging contient les participations Bulla Regia d'octobre intactes.</li>
                <li><strong>Extraire sélectivement</strong> depuis le staging uniquement les lignes perdues — les participations aux visites de <strong>BULLA REGIA entre le 1ᵉʳ et le 31 octobre 2025</strong> :</li>
                </ol>
                <pre>INSERT INTO Participation_Visiteur
SELECT p.*
FROM staging.Participation_Visiteur p
JOIN staging.Visite v ON v.id_visite = p.id_visite
JOIN staging.Site s   ON s.id_site = v.id_site
WHERE s.nom = 'BULLA REGIA'
  AND v.date_heure &gt;= '2025-10-01'
  AND v.date_heure &lt;  '2025-11-01'
ON CONFLICT DO NOTHING;</pre>
                <ol start="4">
                <li><strong>Préserver l'intégrité référentielle :</strong> les visites et visiteurs parents existent toujours en production (seules les participations ont été supprimées) → les FK passent ; si une visite avait été créée après le 30 septembre et manquait, l'insérer d'abord (parents avant enfants), le tout dans <strong>une seule transaction</strong> avec les FK activées.</li>
                <li><strong>Minimiser la perte des autres sites :</strong> la production n'est jamais écrasée — les transactions des autres sites antérieures <em>et postérieures</em> à la suppression sont intégralement conservées. On ne « répare » que le trou ciblé.</li>
                <li><strong>Valider :</strong> comparer les comptes (nb de participations Bulla Regia en octobre staging vs production après insertion), contrôle d'intégrité FK, puis lever le gel éventuel.</li>
                </ol>
                <div class="tip">🧠 Le rejeu de logs est <strong>séquentiel</strong> : on ne peut pas « sauter » une transaction en production. D'où la méthode PITR-en-staging + extraction ciblée — c'est la réponse attendue.</div>
              `,
              statement: "Suppression accidentelle de toutes les participations aux visites du site <strong>BULLA REGIA entre le 1ᵉʳ et le 31 octobre 2025</strong>. Avec une sauvegarde complète du 30 septembre, des différentielles quotidiennes et les journaux de transactions intacts, proposer une <strong>stratégie de restauration sélective</strong> minimisant la perte pour les autres sites, en préservant l'intégrité référentielle (Visite, Participation_Visiteur)." },
            { id: "q14", label: "Q14", title: "JSONB vs NoSQL documents (descriptions multilingues)", status: "done", images: ["fb_photo_016.jpg"],
              correction: `
                <h4>✅ Comparaison sur les 3 critères demandés</h4>
                <table>
                <tr><th>Critère</th><th>Table SQL + JSONB (PostgreSQL)</th><th>Collection NoSQL orientée documents (MongoDB)</th></tr>
                <tr><td><strong>Flexibilité du schéma</strong></td><td>Colonne JSONB libre (champs ajoutés sans migration) <em>mais</em> cœur relationnel typé et contraint (id, site, campagne…) ; schéma JSON validable par CHECK si besoin.</td><td>Schéma totalement libre document par document : ajouts de champs/langues sans migration — mais aucune garantie d'homogénéité, gouvernance laissée aux applications.</td></tr>
                <tr><td><strong>Indexation multilingue</strong></td><td>Index <strong>GIN</strong> sur tout le JSONB + index d'expression par langue : <code>(descriptions→'fr')</code> en B-tree, recherches <code>@&gt;</code>, <code>jsonb_path_query</code> — indexation fine par langue/métadonnée.</td><td>Index sur champs nommés précis (un index multilingue à créer par langue ou index wildcard <code>$**</code> coûteux) ; les métadonnées hétérogènes sont mal indexables en masse.</td></tr>
                <tr><td><strong>Requêtes analytiques / cohérence</strong></td><td>Jointures natives avec Site/Campagne/Visite, SQL/BI matures, <strong>ACID complet</strong>, contraintes FK : parfait pour les rapports statistiques du SNA.</td><td>Pipeline d'agrégation puissant mais jointures limitées (<code>$lookup</code>), transactions multi-documents plus lourdes, analytique inter-collections plus faible.</td></tr>
                </table>
                <div class="tip">🧠 <strong>Conclusion (hybride recommandée) :</strong> cœur relationnel SQL pour les entités liées (artefact ↔ site ↔ campagne) + colonne <strong>JSONB</strong> pour les descriptions multilingues évolutives. MongoDB ne devient préférable que si les descriptions sont massivement hétérogènes et les jointures rares — ce n'est pas le cas du SNA, très relationnel.</div>
              `,
              statement: "Comparer une <strong>table SQL avec JSONB</strong> versus une <strong>collection NoSQL orientée documents</strong> pour stocker des descriptions d'artefacts multilingues à métadonnées évolutives : flexibilité du schéma, performances d'indexation multilingue, cohérence des requêtes analytiques." },
            { id: "q15", label: "Q15", title: "MongoDB : collection sites avec sous-documents", status: "done", images: ["fb_photo_017.jpg"],
              correction: `
                <h4>✅ Modèle (un document par site, artefacts et campagnes en sous-documents)</h4>
                <pre>{
  _id: ObjectId("..."),
  nom: "Bulla Regia", latitude: 36.56, longitude: 8.76,
  periode_historique: "Romaine", superficie_m2: 250000,
  statut_protection: "Classé",

  campagnes: [
    { _id: ObjectId("..."),
      date_debut: ISODate("2025-03-01"), date_fin: ISODate("2025-06-30"),
      directeur_sci: "Dr X", budget: 85000, nb_participants: 14,
      artefact_ids: [ObjectId("..."), ObjectId("...")] }
  ],
  artefacts: [
    { _id: ObjectId("..."),
      description: { fr: "…", en: "…", ar: "…" },
      datation_estimee: "IIᵉ siècle", materiau: "Marbre",
      etat_conservation: "Bon", localisation: "Sur site",
      campagne_ref: ObjectId("...") }   // lien vers la campagne découvreuse
  ]
}</pre>
                <h4>✅ Atomicité d'une mise à jour de campagne</h4>
                <p>La campagne est un <strong>sous-document du même document</strong> que le site : toute modification d'une campagne (budget, dates…) est une <strong>écriture sur un seul document</strong>, donc <strong>atomique</strong> en MongoDB (tout-ou-rien sur le document, sans transaction multi-documents) :</p>
                <pre>db.sites.updateOne(
  { _id: siteId, "campagnes._id": campagneId },
  { $set: { "campagnes.$.budget": 92000 } }
)</pre>
                <p>De même, enregistrer un nouvel artefact découvert par la campagne = un seul <code>updateOne</code> qui <code>$push</code> le sous-document artefact <em>et</em> son id dans <code>campagne.artefact_ids</code> : les deux écritures touchent le <strong>même document</strong> → atomiques ensemble, jamais d'état intermédiaire incohérent.</p>
                <div class="tip">🧠 Index utile : <code>campagnes._id</code> et <code>artefacts.campagne_ref</code> (index multi-clés sur sous-documents). Limite à mentionner : document ≤ 16 Mo — pour des sites à l'inventaire énorme, on basculerait les artefacts en collection séparée référencée.</div>
              `,
              statement: "Dans un SGBD NoSQL orienté documents (MongoDB), <strong>modéliser la collection sites</strong> en intégrant les artefacts et les campagnes de fouilles comme <strong>sous-documents</strong>, tout en garantissant l'<strong>atomicité des mises à jour d'une campagne</strong>." },
          ],
        },
      ],
    },

    /* ================= RÉSEAUX ET SÉCURITÉ ================= */
    {
      id: "reseaux",
      num: "IV",
      title: "Réseaux et sécurité",
      theme: "LAN d'entreprise, VLANs, routage, pare-feu, IDS/IPS et ACL",
      points: 20,
      exercises: [
        {
          id: "reseaux-p1",
          title: "Partie 1 : Commutation, VLANs et routage",
          questions: [
            { id: "q01", label: "Q01", title: "Commutateurs non-bloquants A et B : throughput et capacité", status: "done", images: ["fb_photo_018.jpg"],
              correction: `
                <h4>✅ Méthode (commutateur non-bloquant)</h4>
                <p>Non-bloquant = tous les ports transmettent <strong>simultanément à pleine vitesse sans perte</strong>. Deux grandeurs :</p>
                <ul>
                <li><strong>Capacité de commutation</strong> = somme des débits des ports × <strong>2</strong> (full-duplex : émission + réception simultanées).</li>
                <li><strong>Throughput (Mpps)</strong> pour des trames de 64 octets : sur le fil, chaque trame occupe 64 + 20 octets d'overhead (8 de préambule/SFD + 12 d'IFG) = <code>84 octets = 672 bits</code>. Débit d'un port 1 Gb/s : 10⁹ ÷ 672 ≈ <strong>1,488 Mpps</strong> ; port 10 Gb/s ≈ <strong>14,881 Mpps</strong>.</li>
                </ul>
                <h4>✅ Résultats</h4>
                <table>
                <tr><th>Commutateur</th><th>Somme des ports (1 sens)</th><th>Capacité de commutation (×2)</th><th>Throughput mini. 64 o</th></tr>
                <tr><td><strong>A</strong> — 24×1G cuivre + 2×10G fibre</td><td>24 + 20 = <strong>44 Gb/s</strong></td><td><strong>88 Gb/s</strong></td><td>24×1,488 + 2×14,881 = <strong>65,48 Mpps</strong></td></tr>
                <tr><td><strong>B</strong> — 16×10G + 16×1G</td><td>160 + 16 = <strong>176 Gb/s</strong></td><td><strong>352 Gb/s</strong></td><td>16×14,881 + 16×1,488 = <strong>261,90 Mpps</strong></td></tr>
                </table>
                <div class="tip">🧠 Le fabric interne doit soutenir au minimum la capacité duplex ci-dessus pour être « non-bloquant » : tout flux entrant peut sortir immédiatement, même avec toutes les trames à 64 octets (cas le plus exigeant en paquets/seconde).</div>
              `,
              statement: "Un commutateur non-bloquant permet à tous ses ports de fonctionner simultanément à pleine capacité sans perte. Pour les commutateurs <strong>A</strong> (24 ports cuivre 1 Gb/s + 2 ports fibre) et <strong>B</strong> (16 ports 10 Gb/s + 16 ports 1 Gb/s), calculer le <strong>débit utile total (throughput) minimal</strong> et les <strong>capacités de commutation</strong>, pour des paquets de 64 octets." },
            { id: "q02", label: "Q02", title: "Découpage de 172.16.0.0/23 en 8 sous-réseaux (VLANs 10 à 80)", status: "done", images: ["fb_photo_018.jpg", "fb_photo_019.jpg"],
              correction: `
                <h4>✅ Calcul</h4>
                <p><code>172.16.0.0/23</code> = 512 adresses (2⁹). Pour 8 sous-réseaux identiques : 8 = 2³ → on emprunte <strong>3 bits</strong> aux hôtes → masque <strong>/26</strong> (255.255.255.192), soit <strong>64 adresses</strong> par sous-réseau (62 hôtes utilisables). Blocs espacés de 64.</p>
                <table>
                <tr><th>N°</th><th>VLAN</th><th>Nom</th><th>Sous-réseau</th><th>Masque</th><th>Hôtes (1ʳᵉ → dernière unicast)</th><th>Diffusion</th></tr>
                <tr><td>1</td><td>10</td><td>DIRECTION</td><td>172.16.0.0</td><td>/26</td><td>.1 → .62</td><td>172.16.0.63</td></tr>
                <tr><td>2</td><td>20</td><td>SERVEURS</td><td>172.16.0.64</td><td>/26</td><td>.65 → .126</td><td>172.16.0.127</td></tr>
                <tr><td>3</td><td>30</td><td>COMPT-FINANCE</td><td>172.16.0.128</td><td>/26</td><td>.129 → .190</td><td>172.16.0.191</td></tr>
                <tr><td>4</td><td>40</td><td>IT-SUPPORT</td><td>172.16.0.192</td><td>/26</td><td>.193 → .254</td><td>172.16.0.255</td></tr>
                <tr><td>5</td><td>50</td><td>ADMIN-EQ</td><td>172.16.1.0</td><td>/26</td><td>.1 → .62</td><td>172.16.1.63</td></tr>
                <tr><td>6</td><td>60</td><td>SRV-CLI</td><td>172.16.1.64</td><td>/26</td><td>.65 → .126</td><td>172.16.1.127</td></tr>
                <tr><td>7</td><td>70</td><td>SRV-PROD</td><td>172.16.1.128</td><td>/26</td><td>.129 → .190</td><td>172.16.1.191</td></tr>
                <tr><td>8</td><td>80</td><td>SRV-Q</td><td>172.16.1.192</td><td>/26</td><td>.193 → .254</td><td>172.16.1.255</td></tr>
                </table>
                <div class="tip">🧠 Astuce examen : chaque bloc /26 démarre sur un multiple de 64 (.0, .64, .128, .192) et se termine à +63. La passerelle de chaque VLAN = <strong>dernière adresse unicast</strong> (Q03).</div>
              `,
              statement: "Segmenter <strong>172.16.0.0/23</strong> en <strong>huit (08) sous-réseaux de tailles identiques</strong> (VLAN 10 DIRECTION, 20 SERVEURS, 30 COMPT-FINANCE, 40 IT-SUPPORT, 50 ADMIN-EQ, 60 SRV-CLI, 70 SRV-PROD, 80 SRV-Q). Pour chaque sous-réseau : adresse du sous-réseau, masque, adresse de diffusion, 1ʳᵉ et dernière adresses unicast." },
            { id: "q03", label: "Q03", title: "Tables de routage pare-feu et commutateur d'agrégation", status: "done", images: ["fb_photo_019.jpg"],
              correction: `
                <h4>✅ Adresses de passerelle (dernière unicast de Q02)</h4>
                <ul>
                <li><strong>Pare-feu :</strong> VLANIF10 = 172.16.0.62 · VLANIF20 = .0.126 · VLANIF30 = .0.190 · VLANIF40 = .0.254 · VLANIF50 = 172.16.1.62</li>
                <li><strong>Commutateur d'agrégation L3 :</strong> VLANIF60 = 172.16.1.126 · VLANIF70 = .1.190 · VLANIF80 = .1.254</li>
                <li><strong>VLAN 200 d'interconnexion :</strong> 200.0.0.0/30 → agrégation = <strong>200.0.0.1</strong> (1ʳᵉ IP), pare-feu = <strong>200.0.0.2</strong>.</li>
                </ul>
                <h4>✅ Table de routage du pare-feu [destination]:[nœud suivant]:[interface]</h4>
                <pre>172.16.0.0/26    : direct        : VLANIF10
172.16.0.64/26   : direct        : VLANIF20
172.16.0.128/26  : direct        : VLANIF30
172.16.0.192/26  : direct        : VLANIF40
172.16.1.0/26    : direct        : VLANIF50
200.0.0.0/30     : direct        : VLANIF200 (vers agrégation)
172.16.1.64/26   : 200.0.0.1     : VLANIF200
172.16.1.128/26  : 200.0.0.1     : VLANIF200
172.16.1.192/26  : 200.0.0.1     : VLANIF200
0.0.0.0/0        : 41.220.31.21  : interface WAN (routeur opérateur)</pre>
                <h4>✅ Table de routage du commutateur d'agrégation</h4>
                <pre>172.16.1.64/26   : direct        : VLANIF60
172.16.1.128/26  : direct        : VLANIF70
172.16.1.192/26  : direct        : VLANIF80
200.0.0.0/30     : direct        : lien vers pare-feu (XGE0/1)
172.16.0.0/26    : 200.0.0.2     : lien vers pare-feu
172.16.0.64/26   : 200.0.0.2     : lien vers pare-feu
172.16.0.128/26  : 200.0.0.2     : lien vers pare-feu
172.16.0.192/26  : 200.0.0.2     : lien vers pare-feu
172.16.1.0/26    : 200.0.0.2     : lien vers pare-feu
0.0.0.0/0        : 200.0.0.2     : lien vers pare-feu (Internet via FW)</pre>
                <div class="tip">🧠 Logique : les VLAN 60–80 sont <strong>routés chez l'agrégation</strong> puis le trafic est « poussé » vers le pare-feu par le VLAN 200 pour le contrôle de sécurité et l'accès Internet ; les VLAN 10–50 ont leur passerelle directement sur le pare-feu. La route par défaut de l'agrégation (0.0.0.0/0 → pare-feu) couvre à elle seule les destinations non connectées locales.</div>
              `,
              statement: "Dernière adresse unicast = passerelle. VLANs 10–50 sur le <strong>pare-feu</strong> (VLANIF10…50), VLANs 60–80 sur le <strong>commutateur d'agrégation L3</strong> (VLANIF60…80), interconnexion VLAN 200 (200.0.0.0/30, 1ʳᵉ IP sur l'agrégation), Internet via 41.220.31.21. <strong>Donner les tables de routage des deux équipements</strong> au format [destination]:[nœud suivant]:[interface de sortie]." },
            { id: "q04", label: "Q04", title: "ONG (VLAN 300, VFW) : nouvelles routes vers le Cloud", status: "done", images: ["fb_photo_020.jpg"],
              correction: `
                <h4>✅ Nouvelles routes du pare-feu virtuel (VFW) de l'ONG</h4>
                <p>Le VFW a sa <strong>propre table de routage, isolée</strong> de celle du pare-feu physique (aucune route vers les VLANs de l'entreprise). Passerelle ONG : <code>VLANIF300 = 192.168.10.1/24</code> ; sortie via <code>VLAN350</code> vers le routeur ONG <code>10.10.0.1/24</code>.</p>
                <pre>192.168.10.0/24 : direct     : VLANIF300   (réseau ONG connecté)
10.10.0.0/24    : direct     : VLANIF350   (lien vers le routeur ONG)
0.0.0.0/0       : 10.10.0.1  : VLANIF350   (défaut → routeur ONG → Internet)</pre>
                <div class="tip">🧠 Tout ce qui n'est pas le réseau ONG part par <strong>défaut vers le routeur de l'ONG</strong> : c'est lui qui donne accès à ses services Cloud, via sa propre connexion Internet — sans jamais toucher aux routes des VLANs d'entreprise.</div>
              `,
              statement: "L'ONG loue le dernier étage, utilise le pare-feu de l'entreprise via un <strong>pare-feu virtuel (VFW)</strong> : VLAN300, passerelle VLANIF300 = 192.168.10.1/24, trafic sortant via VLAN350 vers le routeur 10.10.0.1/24. <strong>Quelles sont les nouvelles routes du pare-feu virtuel pour garantir l'accès aux services Cloud ?</strong> Format : ([destination]:[nœud suivant]:[interface de sortie])." },
            { id: "q05", label: "Q05", title: "VLANs autorisés sur le lien agrégation–pare-feu (10 Gb/s)", status: "done", images: ["fb_photo_020.jpg"],
              correction: `
                <h4>✅ VLANs à autoriser (trunk XGEthernet0/8 ↔ XGEthernet0/1)</h4>
                <p><strong>10, 20, 30, 40, 50, 200</strong> — et, avec l'arrivée de l'ONG (Q04) : <strong>+ 300, 350</strong>.</p>
                <ul>
                <li><strong>VLANs 10–50 :</strong> leurs passerelles sont sur le pare-feu (VLANIF10–50) : le trafic étiqueté depuis les étages transite par l'agrégation (simple commutateur pour ces VLANs) jusqu'au pare-feu.</li>
                <li><strong>VLAN 200 :</strong> interconnexion routée agrégation ↔ pare-feu qui achemine vers le pare-feu le trafic des VLANs 60–80 (routé chez l'agrégation) et le retour.</li>
                <li><strong>VLANs 300 et 350 (ONG)</strong> : 300 amène le trafic ONG jusqu'au VFW ; 350 ramène le trafic routé vers le routeur ONG.</li>
                </ul>
                <div class="tip">⚠️ <strong>Ni 60/70/80 en tagués sur ce lien :</strong> ces VLANs sont terminés (routés) sur l'agrégation — leurs paquets repartent vers le pare-feu <em>encapsulés dans le VLAN 200</em>, pas avec leur tag d'origine. Principe de moindre privilège : on n'autorise sur un trunk que les VLANs qui y transitent réellement.</div>
              `,
              statement: "Liaison fibre 10 Gb/s entre pare-feu (XGEthernet0/8) et commutateur d'agrégation (XGEthernet0/1) : <strong>quels VLANs doivent être autorisés sur cette liaison ?</strong>" },
            { id: "q06", label: "Q06", title: "XGEthernet0/1 : port access, trunk ou hybrid ?", status: "done", images: ["fb_photo_020.jpg"],
              correction: `
                <h4>✅ Réponse : port trunk</h4>
                <ul>
                <li><strong>Trunk</strong> : lien <strong>inter-commutateurs/pare-feu</strong> transportant <strong>plusieurs VLANs étiquetés</strong> (802.1Q) sur une même fibre — exactement le rôle de XGEthernet0/1 vers le pare-feu (Q05).</li>
                <li><strong>Access</strong> : pour un équipement final (PC, imprimante) — <strong>un seul VLAN, trames non étiquetées</strong>. Sans rapport avec un lien d'agrégation.</li>
                <li><strong>Hybrid</strong> (Huawei) : mélange — plusieurs VLANs étiquetés <em>plus un VLAN non étiqueté</em> (PVID) ; utile en cas d'équipement final derrière un petit switch, pas pour une interconnexion purement étiquetée comme ici.</li>
                </ul>
                <pre>interface XGigabitEthernet0/1
  port link-type trunk
  port trunk allow-pass vlan 10 20 30 40 50 200 300 350</pre>
                <div class="tip">🧠 Règle simple : <strong>vers un hôte → access ; entre équipements réseau → trunk</strong> (hybrid = cas mixte, à éviter sur les liens cœur sauf besoin précis).</div>
              `,
              statement: "L'interface XGEthernet0/1 du commutateur doit-elle être configurée en port <strong>access, trunk ou hybrid</strong> ? Pourquoi ?" },
            { id: "q07", label: "Q07", title: "Encapsulation 802.1Q et VLAN natif : rôles", status: "done", images: ["fb_photo_021.jpg"],
              correction: `
                <h4>✅ Rôle de l'encapsulation 802.1Q</h4>
                <p>Sur un lien trunk, plusieurs VLANs partagent la même fibre physique : il faut indiquer <strong>à quel VLAN appartient chaque trame</strong>. 802.1Q insère un <strong>tag de 4 octets</strong> (TPID + VID sur 12 bits : VLAN 1–4094) entre les adresses MAC et le type EtherType. Chaque commutateur lit le VID pour commuter la trame <strong>uniquement vers les ports du même VLAN</strong> — les domaines de diffusion restent isolés sur un support partagé.</p>
                <h4>✅ Rôle du VLAN natif (PVID du trunk)</h4>
                <ul>
                <li>Par défaut, les trames <strong>non étiquetées</strong> reçues sur le trunk sont rattachées au <strong>VLAN natif</strong> (PVID) ; en sortie, les trames de ce VLAN repartent <strong>sans tag</strong>.</li>
                <li>Les deux extrémités du trunk doivent utiliser le <strong>même VLAN natif</strong>, sinon une trame non étiquetée « fuit » dans le mauvais VLAN de l'autre côté.</li>
                <li>Bonnes pratiques : VLAN natif dédié et <strong>jamais</strong> un VLAN utilisateur (ni VLAN 1 par défaut) — sinon trafic banalisé et risque de VLAN hopping.</li>
                </ul>
                <div class="tip">🧠 802.1Q = <strong>l'étiquette sur la trame</strong> ; VLAN natif = <strong>l'étiquette par défaut des trames sans étiquette</strong>. Sur notre lien agrégation–pare-feu, tout le trafic est étiqueté : le natif n'y transporte idéalement rien.</div>
              `,
              statement: "L'encapsulation <strong>802.1Q</strong> devra être supportée par les deux équipements. <strong>Quel est son rôle ? Quel est le rôle du VLAN natif ?</strong>" },
            { id: "q08", label: "Q08", title: "VLANs autorisés sur chaque liaison du chemin ONG → Cloud", status: "done", images: ["fb_photo_021.jpg"],
              correction: `
                <h4>✅ Tableau complété (chemin des paquets ONG)</h4>
                <table>
                <tr><th>Liaison</th><th>VLAN(s) autorisé(s)</th><th>Pourquoi</th></tr>
                <tr><td>Routeur (ONG) GE0/0 — Commutateur d'accès (ONG) GE0/24</td><td><strong>350</strong></td><td>Le routeur ONG est la passerelle 10.10.0.1/24 du VLAN 350 : tout le trafic VFW→routeur y est étiqueté 350 (sous-interface du routeur).</td></tr>
                <tr><td>Commutateur d'accès (ONG) GE0/5 — Commutateur d'agrégation GE0/24</td><td><strong>300 et 350</strong></td><td><strong>300</strong> : trafic montant des utilisateurs ONG vers le VFW (passerelle 192.168.10.1) ; <strong>350</strong> : trafic routé par le VFW redescendant vers le routeur ONG.</td></tr>
                <tr><td>Commutateur d'agrégation XGE0/1 — Pare-feu XGE0/8</td><td><strong>300 et 350</strong> (pour le flux ONG)</td><td>300 arrive au VFW ; 350 repart du VFW vers le routeur. Sur ce trunk, on autorise aussi les VLANs d'entreprise 10–50 et le 200 (Q05).</td></tr>
                </table>
                <p>Chemin complet d'un paquet ONG vers le Cloud : <code>PC (VLAN 300) → accès → agrégation → pare-feu/VFW → agrégation → accès → routeur ONG (VLAN 350) → Internet</code>.</p>
                <div class="tip">🧠 Le même câble transporte l'aller (300) et le retour (350) en sens opposés : le trunk les distingue par leur tag 802.1Q (Q07), sans collision de diffusion.</div>
              `,
              statement: "Chemin des paquets de l'ONG vers les services Cloud : <strong>énumérer les VLANs autorisés</strong> sur chaque liaison (Routeur ONG – Commutateur d'accès ONG ; Commutateur d'accès – Commutateur d'agrégation ; Commutateur d'agrégation – pare-feu)." },
            { id: "q09", label: "Q09", title: "Table de commutation vide : apprentissage MAC (flooding)", status: "done", images: ["fb_photo_021.jpg"],
              correction: `
                <h4>✅ Traitement de la trame (table vide)</h4>
                <ol>
                <li><strong>Apprentissage sur la source :</strong> le commutateur associe l'adresse MAC source <code>0019.8CD5.8D39</code> au port d'arrivée <code>GEthernet0/10</code> (dans le VLAN du port) → nouvelle ligne dans la table MAC.</li>
                <li><strong>Destination inconnue :</strong> <code>0016.0105.EF99</code> n'est pas dans la table (unicast inconnu) → le commutateur <strong>inonde (flooding)</strong> : il émet la trame sur <strong>tous les ports du même VLAN sauf GE0/10</strong>, comme un broadcast confiné au VLAN.</li>
                <li>Le destinataire répondra avec sa MAC en source : le commutateur apprendra alors aussi son port, et les trames suivantes seront commitées <strong>directement</strong> vers le bon port (plus de flooding).</li>
                </ol>
                <h4>✅ Contenu de la table après mise à jour</h4>
                <table>
                <tr><th>Adresse MAC</th><th>VLAN</th><th>Port sortant</th></tr>
                <tr><td><strong>0019.8CD5.8D39</strong></td><td>(VLAN du port GE0/10)</td><td><strong>GEthernet0/10</strong></td></tr>
                </table>
                <div class="tip">🧠 Règles à retenir : on apprend <strong>toujours la source</strong>, jamais la destination d'une trame reçue ; destination inconnue = flooding dans le VLAN ; les entrées expirent (aging, ex. 300 s par défaut) si la station redevient silencieuse.</div>
              `,
              statement: "Table de commutation du commutateur d'accès ONG <strong>vide au démarrage</strong>. Le port GEthernet0/10 reçoit une trame MAC source 0019.8CD5.8D39, destination 0016.0105.EF99. <strong>Comment le commutateur traite-t-il la trame, et quel est le contenu de sa table d'adresses MAC après mise à jour ?</strong>" },
            { id: "q10", label: "Q10", title: "NAT pour le trafic de l'ONG : quel équipement ?", status: "done", images: ["fb_photo_021.jpg"],
              correction: `
                <h4>✅ Réponse : le routeur ONG (sa frontière Internet)</h4>
                <p>Le trafic ONG (192.168.10.0/24, adresses privées) sort vers Internet <strong>par la connexion propre de l'ONG</strong>, dont le point de sortie est le <strong>routeur ONG</strong> (10.10.0.1 côté LAN, interface WAN publique de l'autre). C'est donc lui qui assure la <strong>NAT/PAT source</strong> :</p>
                <pre>192.168.10.x:port (privé)
   → routeur ONG → IP publique du routeur :port (PAT, état conservé)
   → réponse ramenée à 192.168.10.x:port grâce à la table de traduction</pre>
                <ul>
                <li>Le <strong>VFW</strong> (pare-feu virtuel partagé) ne fait que <strong>filtrer et router</strong> le trafic ONG vers le VLAN 350 — pas de NAT à sa sortie, sinon le routeur ONG ne verrait jamais les adresses de ses utilisateurs.</li>
                <li>À titre de comparaison : le trafic <em>de l'entreprise</em>, lui, est NATé par le <strong>pare-feu physique</strong> sur son interface WAN (41.220.31.21, Q03).</li>
                </ul>
                <div class="tip">🧠 Principe général : la NAT se fait <strong>au dernier équipement avant le réseau public</strong> — pour l'ONG, c'est son routeur ; pour l'entreprise, son pare-feu.</div>
              `,
              statement: "Pour le trafic de l'ONG, <strong>quel équipement assure la translation d'adresse NAT ?</strong>" },
            { id: "q11", label: "Q11", title: "Service DHCP pour le réseau de l'ONG : quel équipement ?", status: "done", images: ["fb_photo_021.jpg"],
              correction: `
                <h4>✅ Réponse : sur le VFW, interface VLANIF300</h4>
                <p>Les utilisateurs ONG (60 postes) sont dans le <strong>VLAN 300</strong>, dont la passerelle est <code>VLANIF300 = 192.168.10.1</code> sur le pare-feu virtuel. DHCP est un protocole de <strong>diffusion (broadcast) confiné au VLAN</strong> : le serveur DHCP doit donc être <strong>dans le même domaine de diffusion que les clients</strong>, c'est-à-dire sur l'interface de passerelle du VLAN 300.</p>
                <pre>VFW : service DHCP activé sur VLANIF300
      plage   : 192.168.10.100 – 192.168.10.200 (ex.)
      passerelle (option 3) : 192.168.10.1
      DNS (option 6) : serveur DNS configuré</pre>
                <ul>
                <li>Le <strong>commutateur d'accès ONG</strong> est un équipement L2 : il ne peut pas être serveur DHCP.</li>
                <li>Le <strong>routeur ONG</strong> (10.10.0.1) est dans un <em>autre</em> VLAN (350) : les DISCOVER des postes ne l'atteignent pas directement — sauf à configurer un <strong>relais DHCP (dhcp relay / IP helper)</strong> sur le VFW vers un serveur central, variante acceptable si l'ONG impose son infrastructure.</li>
                </ul>
                <div class="tip">🧠 Règle générale : <strong>serveur DHCP sur l'interface passerelle du VLAN des clients</strong> (ou relais vers un serveur central) — jamais « au hasard » dans le réseau.</div>
              `,
              statement: "<strong>Sur quel équipement et éventuellement sur quelle interface peut-on activer le service DHCP</strong> pour le réseau de l'ONG ?" },
          ],
        },
        {
          id: "reseaux-p2",
          title: "Partie 2 : Sécurité (IDS/IPS, ACL)",
          questions: [
            { id: "q12", label: "Q12", title: "Identifier trois vulnérabilités de l'architecture", status: "done", images: ["fb_photo_022.jpg", "fb_photo_023.jpg"],
              correction: `
                <h4>✅ Trois vulnérabilités (celles du scénario)</h4>
                <ol>
                <li><strong>RDP exposé sur Internet :</strong> le port 3389 du serveur web en DMZ répond aux scans externes (scénario : port scanning + alerte RDP). Un service d'administration sensible ne doit jamais être joignable depuis Internet — porte d'entrée privilégiée des ransomwares.</li>
                <li><strong>Angle mort de détection :</strong> l'IDS n'écoute <strong>que la DMZ</strong>, en mode promiscuous. Tout le trafic <strong>LAN ↔ SRV</strong> (dont l'accès direct à la base de données) est <strong>invisible</strong> : une attaque interne ne déclenche aucune alerte.</li>
                <li><strong>Contournement de la politique d'accès :</strong> le routeur <code>R1</code> route LAN→SRV <strong>sans filtrage</strong> : n'importe quel poste du LAN peut joindre directement la base de données (port 1433), alors que la politique impose de passer par le serveur d'applications. Un poste compromis = accès direct à la donnée critique, sans passer par la couche censée contrôler.</li>
                </ol>
                <div class="tip">🧠 Le défaut commun : des zones (<code>LAN/DMZ/SRV</code>) dessinées sur le papier mais <strong>non enforced</strong> — ni pare-feu entre LAN et SRV, ni IPS inline, ni filtrage du RDP entrant. D'où les sections B/C (ACL sur R1, 2ᵉ IDS/IPS, Zero Trust).</div>
              `,
              statement: "Architecture : LAN 192.168.10.0/24, DMZ 172.16.1.0/24 (web + DNS), SRV 10.0.0.0/24 (BD, applications, messagerie), FW1, routeur interne R1, IDS en mode promiscuous sur la DMZ. Scénario : port scanning sur le serveur web, trafic RDP (3389) suspect, accès direct des employés à la BD (1433). <strong>Identifier trois (3) vulnérabilités ou faiblesses de conception.</strong>" },
            { id: "q13", label: "Q13", title: "IDS vs IPS : différence et réponse de l'IDS en mode écoute", status: "done", images: ["fb_photo_023.jpg"],
              correction: `
                <h4>✅ IDS vs IPS</h4>
                <table>
                <tr><th>Critère</th><th>IDS — Détection d'intrusion</th><th>IPS — Prévention d'intrusion</th></tr>
                <tr><td><strong>Position</strong></td><td>Hors bande (port miroir/SPAN, tap) : reçoit une <em>copie</em> du trafic, en mode promiscuous/écoute</td><td><strong>En ligne</strong> (inline, « bump in the wire ») : tout le trafic le traverse</td></tr>
                <tr><td><strong>Action</strong></td><td>Analyse (signatures + heuristiques), <strong>alerte et journalise</strong> — ne bloque rien</td><td>Analyse <strong>et rejette</strong> le trafic malveillant en temps réel (drop/reset de session)</td></tr>
                <tr><td><strong>Impact</strong></td><td>Aucun sur le réseau, aucune latence ; détection a posteriori</td><td>Peut bloquer une vraie attaque, mais ajoute latence et risque de panne/faux positifs en ligne</td></tr>
                </table>
                <h4>✅ Réponse de l'IDS actuel face au RDP suspect</h4>
                <p>En mode écoute, l'IDS peut <strong>détecter et alerter</strong> (le trafic RDP vers le serveur web est anormal : protocole non exposé en DMZ) et <strong>journaliser</strong> l'événement pour l'équipe de sécurité. Mais il ne peut <strong>ni bloquer, ni fermer la connexion</strong> : le trafic continue de passer, et l'exploitation peut réussir <em>avant</em> toute réaction humaine. D'où l'intérêt d'un IPS inline (Q18) aux points critiques.</p>
              `,
              statement: "<strong>Expliquer la différence entre un IDS et un IPS.</strong> Quel type de réponse l'IDS actuel (en mode écoute) peut-il fournir face à l'alerte de trafic RDP suspect ?" },
            { id: "q14", label: "Q14", title: "Trafic LAN ↔ SRV suffisamment contrôlé ?", status: "done", images: ["fb_photo_023.jpg"],
              correction: `
                <h4>✅ Non — le trafic LAN ↔ SRV n'est pas contrôlé</h4>
                <ul>
                <li>Entre le LAN (192.168.10.0/24) et le réseau serveurs (10.0.0.0/24), tout transite par le <strong>routeur interne R1</strong>… qui ne fait que <strong>router</strong> : aucune ACL, aucune règle de filtrage n'y est configurée dans l'architecture actuelle.</li>
                <li>Conséquence du scénario : les employés <strong>accèdent directement au serveur de base de données (port 1433)</strong>, alors que la politique de sécurité exige que <strong>toutes les requêtes passent par le serveur d'applications</strong>. La règle existe sur le papier, rien ne l'applique.</li>
                </ul>
                <h4>✅ Équipement qui devrait gérer ce contrôle</h4>
                <p>Un <strong>pare-feu interne (inter-zones)</strong> placé <strong>entre le LAN et le SRV</strong>, appliquant une politique stateful par défaut-deny : seuls le serveur d'applications → BD (1433) et l'administration SSH depuis la station dédiée sont autorisés. À défaut immédiat, des <strong>ACL étendues sur R1</strong> (section B, Q15) constituent le contrôle minimal — mais un vrai pare-feu interne reste la cible (filtrage stateful, journalisation, IPS intégrable).</p>
                <div class="tip">🧠 Un routeur ne filtre pas par conception : « ça route, donc ça passe ». Sans ACL/pare-feu entre deux zones, la segmentation n'est que visuelle sur le schéma.</div>
              `,
              statement: "Le trafic entre le Réseau Interne (LAN) et le Réseau Serveurs (SRV) est-il <strong>suffisamment contrôlé</strong> ? Justifier en citant l'équipement qui devrait idéalement gérer ce contrôle." },
            { id: "q15", label: "Q15", title: "ACL étendues sur R1 (règles 1 et 2)", status: "done", images: ["fb_photo_024.jpg"],
              correction: `
                <h4>✅ Séquence d'ACL étendues pour R1</h4>
                <p><strong>Application :</strong> en <strong>sortie (outbound)</strong> sur l'interface de R1 connectant le réseau Serveurs (SRV) — on filtre tout ce qui s'apprête à <em>entrer</em> dans SRV en provenance du LAN. Le « port » est le <strong>port de destination</strong> du flux.</p>
                <table>
                <tr><th>[N°ACL]</th><th>[Action]</th><th>[Protocole]</th><th>[Adresse source]</th><th>[Port destination]</th><th>[Description]</th></tr>
                <tr><td>10</td><td><strong>Permit</strong></td><td>TCP</td><td>10.0.0.10 (serveur d'applications)</td><td>1433</td><td>Règle 1 : seul le serveur d'applications peut parler à la BD 10.0.0.20 (TCP/1433)</td></tr>
                <tr><td>20</td><td><strong>Permit</strong></td><td>TCP</td><td>192.168.10.50 (station d'administration)</td><td>22</td><td>Règle 2 (exception) : SSH de gestion vers tous les serveurs 10.0.0.0/24</td></tr>
                <tr><td>30</td><td><strong>Deny</strong></td><td>IP (tous)</td><td>any (toute source)</td><td>any</td><td>Règle 2 : tout autre trafic LAN ↔ SRV interdit</td></tr>
                </table>
                <pre>access-list 100 permit tcp host 10.0.0.10 host 10.0.0.20 eq 1433
access-list 100 permit tcp host 192.168.10.50 10.0.0.0 0.0.0.255 eq 22
access-list 100 deny   ip any any
! (en Cisco, le deny final implicite existe déjà : la ligne 30 le rend explicite et journalisable)</pre>
                <div class="tip">🧠 Syntaxe Cisco équivalente ci-dessus ; la forme tableau demandée par le sujet (sans destination explicite) est remplie dans le tableau. L'essentiel : <strong>permits spécifiques d'abord, deny général en dernier</strong> (Q16).</div>
              `,
              statement: "Politique : (1) seul le serveur d'applications 10.0.0.10 → BD 10.0.0.20 sur TCP 1433 ; (2) tout autre trafic LAN→SRV interdit, sauf SSH (22) depuis la station d'administration 192.168.10.50 vers tous les serveurs. <strong>Proposer une séquence d'ACL étendues pour R1</strong> (inbound/outbound sur l'interface SRV) au format [N°ACL]:[Action]:[Protocole]:[source]:[Port]:[description]." },
            { id: "q16", label: "Q16", title: "Importance de l'ordre des règles ACL", status: "done", images: ["fb_photo_024.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Une ACL est traitée <strong>séquentiellement, de haut en bas</strong>, et la <strong>première règle qui correspond au paquet décide</strong> de son sort (permit/deny) — les règles suivantes ne sont jamais évaluées pour ce paquet.</p>
                <ul>
                <li><strong>Ordre correct (spécifique → général) :</strong> 10 (app→BD:1433), 20 (SSH admin:22), 30 (deny any). Les flux autorisés correspondent aux permits <em>avant</em> d'atteindre le deny général.</li>
                <li><strong>Si le deny général est placé en premier :</strong> <em>tout</em> paquet LAN↔SRV correspond immédiatement à <code>deny any any</code> → les permits 10 et 20 deviennent <strong>du code mort, jamais atteint</strong>. Résultat : le serveur d'applications ne peut plus joindre la BD et l'admin ne peut plus faire de SSH — panne totale du service légitime, en plus d'une ACL qui a l'air correcte « en la lisant ». C'est l'erreur classique d'ACL.</li>
                </ul>
                <div class="tip">🧠 Règle d'or des ACL : <strong>du plus spécifique au plus général</strong>, et le deny final en dernier (il ne sert qu'à bloquer ce qui n'a rien autorisé avant).</div>
              `,
              statement: "<strong>Expliquer l'importance de l'ordre des règles</strong> dans l'ACL proposée. Que se passerait-il si la règle d'interdiction générale était placée avant les règles d'autorisation spécifiques ?" },
            { id: "q17", label: "Q17", title: "Pourquoi une ACL standard n'est pas appropriée", status: "done", images: ["fb_photo_024.jpg"],
              correction: `
                <h4>✅ Réponse</h4>
                <p>Une ACL <strong>standard</strong> ne filtre que sur l'<strong>adresse source</strong> (et rien d'autre). Or la politique à appliquer parle de <strong>destinations et de ports</strong> :</p>
                <ul>
                <li>Autoriser le serveur d'applications <strong>vers la BD sur TCP/1433 uniquement</strong> — une ACL standard autorisant la source 10.0.0.10 l'autoriserait vers <em>tous</em> les serveurs et <em>tous</em> les ports : beaucoup trop permissif.</li>
                <li>Autoriser le SSH (port <strong>22 de destination</strong>) depuis la station d'administration — impossible à exprimer sans critère de port.</li>
                <li>Bloquer les accès directs du LAN à <strong>10.0.0.20:1433</strong> tout en laissant passer le reste — impossible sans adresse <strong>destination</strong> et protocole.</li>
                </ul>
                <p>Il faut donc une ACL <strong>étendue (extended)</strong> : source + destination + protocole + ports. C'est pour cela que le sujet impose des « ACL étendues » en Q15.</p>
                <div class="tip">🧠 Standard = « qui peut parler » ; étendue = « <strong>qui peut parler à qui, comment (protocole/port)</strong> ». Dès qu'un port ou une destination entrent en jeu, la standard est disqualifiée.</div>
              `,
              statement: "<strong>Pourquoi l'utilisation d'une ACL standard ne serait-elle pas appropriée</strong> pour ce scénario ?" },
            { id: "q18", label: "Q18", title: "Emplacement supplémentaire pour un second IDS/IPS", status: "done", images: ["fb_photo_024.jpg"],
              correction: `
                <h4>✅ Emplacement recommandé : entre le Réseau Interne (LAN) et le Réseau Serveurs (SRV)</h4>
                <p>Placer le second IDS/IPS <strong>sur la liaison LAN ↔ SRV</strong> (en <strong>inline-mode IPS</strong> si possible, derrière le futur pare-feu interne ; à défaut IDS sur port miroir du switch SRV) — c'est-à-dire exactement à l'endroit du trafic aujourd'hui invisible (Q12).</p>
                <ul>
                <li><strong>Attaques désormais détectées/prévenues :</strong> accès direct d'un poste compromis à la BD (1433) contournant le serveur d'applications, scans internes vers les serveurs, mouvements latéraux et téléchargements de malware depuis le LAN vers SRV.</li>
                <li><strong>Complémentarité :</strong> l'IDS existant couvre la DMZ (menaces externes) ; ce nouvel équipement couvre la menace <em>interne</em> — les deux angles morts du scénario sont enfin instrumentés.</li>
                <li><strong>En mode IPS inline</strong> à cet endroit, on ne se contente pas d'alerter : les flux interdits (ex. LAN→BD:1433 direct) sont <strong>bloqués en temps réel</strong>, ce que l'IDS en écoute de la DMZ ne peut pas faire (Q13).</li>
                </ul>
                <div class="tip">🧠 Positionner la détection <strong>là où la politique doit être appliquée</strong> : entre les zones LAN et SRV, pas dans la DMZ déjà couverte. (Alternative acceptable : sur le segment SRV via SPAN, en détection seule.)</div>
              `,
              statement: "<strong>Recommander un emplacement supplémentaire</strong> pour le déploiement d'un second IDS/IPS, justifier le choix et expliquer quel type d'attaque cet emplacement permettrait de mieux détecter ou prévenir." },
            { id: "q19", label: "Q19", title: "Alerte RDP sur le serveur web : deux actions immédiates", status: "done", images: ["fb_photo_024.jpg"],
              correction: `
                <h4>✅ Deux actions immédiates (sur le serveur web lui-même)</h4>
                <ol>
                <li><strong>Fermer le service RDP :</strong> arrêter/désactiver le service <em>Bureau à distance</em> sur le serveur web (le RDP n'a pas à être exposé en DMZ), fermer toutes les sessions RDP actives, et ne le réactiver — si un besoin d'administration subsiste — que depuis le réseau interne ou une station d'administration/VPN, jamais depuis Internet.</li>
                <li><strong>Investiguer et assainir le serveur :</strong> examiner les journaux de sécurité (connexions RDP réussies/échouées, comptes utilisés), vérifier les comptes administrateurs et sessions ouvertes, déconnecter tout compte inconnu, <strong>réinitialiser les mots de passe</strong> suspects, appliquer les correctifs et lancer un scan EDR/antimalware complet pour écarter une compromission (le trafic 3389 peut être une tentative… ou la trace d'une prise de main déjà réussie).</li>
                </ol>
                <div class="tip">🧠 Le pare-feu (barrière réseau) est nécessaire mais pas suffisant : si le service tourne encore et que des identifiants ont fuité, l'attaquant entre par une autre règle mal fermée. On <strong>éteint le service et on vérifie le système</strong>, puis seulement on rouvre proprement.</div>
              `,
              statement: "Le serveur web de la DMZ a généré une alerte RDP (port 3389) : <strong>décrire deux (2) actions immédiates</strong> à prendre sur le serveur web lui-même pour mitiger ce risque, en plus de la configuration du pare-feu." },
            { id: "q20", label: "Q20", title: "Recommandation stratégique long terme (Zero Trust…)", status: "done", images: ["fb_photo_025.jpg"],
              correction: `
                <h4>✅ Recommandation : Zero Trust + micro-segmentation</h4>
                <p>Sortir du modèle « périmètre de confiance » (dedans = trusted, dehors = hostile) — précisément ce qui a échoué ici : un poste du LAN « interne » atteignait la BD sans contrôle. Le <strong>Zero Trust</strong> pose le principe inverse : <strong>« ne jamais faire confiance, toujours vérifier »</strong>, quel que soit l'endroit d'où vient la connexion.</p>
                <ul>
                <li><strong>Micro-segmentation :</strong> politiques par application/identité plutôt que par grands réseaux — seul le serveur d'applications (identifié) peut joindre la BD sur 1433 ; l'administration passe par un bastion avec MFA ; le serveur web DMZ ne peut rien initier vers le LAN/SRV.</li>
                <li><strong>Vérification systématique :</strong> authentification forte (MFA), état de l'appareil (EDR, conformité), contexte — à <em>chaque</em> accès, plus de « déjà dedans donc OK ».</li>
                <li><strong>Supervision continue :</strong> journalisation centralisée (SIEM/SOC), IDS/IPS aux points de convergence, gestion des correctifs et des identités privilégiées.</li>
                </ul>
                <div class="tip">🧠 <strong>Avantage décisif :</strong> même si un poste du LAN ou le serveur web DMZ est compromis, l'attaquant ne peut pas <strong>rebondir latéralement</strong> vers la BD — chaque saut est ré-authentifié et autorisé par la politique. La compromission reste contenue à la zone touchée, au lieu de la faille actuelle où tout le réseau interne est un boulevard.</div>
              `,
              statement: "<strong>Proposer une recommandation stratégique à long terme</strong> pour améliorer la posture de sécurité, au-delà des ACL et des IDS/IPS (ex. : Zero Trust, micro-segmentation…). Développer brièvement l'avantage de cette approche." },
          ],
        },
      ],
    },

    /* ================= IA ET DEVOPS ================= */
    {
      id: "ia-devops",
      num: "V",
      title: "IA et DevOps",
      theme: "Pipeline DevOps + MLOps, détection d'anomalies dans les logs",
      points: 12,
      exercises: [
        {
          id: "ia",
          title: "Pipeline d'inférence anomaly_detector.py (GitHub Actions, pytest)",
          questions: [
            { id: "q01", label: "Q01", title: "Étapes typiques d'un pipeline CI/CD", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Pipeline type pour ce projet (GitHub → GitHub Actions → déploiement du modèle)</h4>
                <ol>
                <li><strong>Commit / Pull Request :</strong> le développeur pousse son code sur GitHub ; l'événement déclenche le workflow GitHub Actions.</li>
                <li><strong>Checkout + environnement :</strong> récupération du code (<code>actions/checkout</code>), installation de Python et des dépendances figées (<code>pip install -r requirements.txt</code> / lockfile), cache des dépendances.</li>
                <li><strong>Qualité &amp; tests (CI) :</strong> linting éventuel, puis <code>pytest</code> (tests unitaires Q04 + test d'intégration Q06). Échec = pipeline rouge, rien ne continue.</li>
                <li><strong>Build :</strong> création de l'artefact déployable (package / image Docker) incluant le <strong>modèle versionné</strong> (<code>models/log_anomaly_model.pkl</code> référencé par sa version, Q02).</li>
                <li><strong>Merge protégé :</strong> la PR n'est fusionnable dans <code>main</code> que si tous les jobs passent (protection de branche).</li>
                <li><strong>Déploiement (CD) :</strong> sur push vers <code>main</code> : déploiement en recette/staging, smoke test (<code>predict_anomaly</code> charge le modèle et prédit), puis promotion en production.</li>
                <li><strong>Supervision :</strong> logs du modèle déployé (version chargée), dérive des données/performance, rollback vers l'artefact précédent si anomalie.</li>
                </ol>
                <div class="tip">🧠 Chaîne à retenir : <strong>commit → CI (tests) → build artefact+modèle → merge → CD (staging→prod) → monitoring</strong>. Aucune étape manuelle entre le push et la mise en production.</div>
              `,
              statement: "<strong>Indiquer les étapes typiques d'un pipeline CI/CD</strong> pour ce projet (de la phase de commit jusqu'au déploiement du modèle)." },
            { id: "q02", label: "Q02", title: "Reproductibilité et traçabilité du modèle (MLOps)", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Amélioration proposée : versionner code + données + modèle + environnement (MLflow + DVC)</h4>
                <p>Le piège actuel : <code>models/log_anomaly_model.pkl</code> est un fichier sans identité — impossible de savoir <em>quel code, quelles données, quels paramètres</em> l'ont produit, ni de le reproduire. Correctif MLOps en 4 verrous :</p>
                <ol>
                <li><strong>Code :</strong> commit Git tagué (SHA = version du code d'entraînement).</li>
                <li><strong>Données :</strong> versionnées avec <strong>DVC</strong> (empreinte/hash du dataset dans Git, gros fichiers dans un stockage d'artefacts) — on peut restaurer <em>exactement</em> les logs d'entraînement.</li>
                <li><strong>Modèle :</strong> chaque entraînement enregistré dans <strong>MLflow</strong> (run id, hyperparamètres, métriques, artefact <code>.pkl</code> horodaté/versionné) ; le déploiement référence une version de modèle précise, jamais « le fichier courant ».</li>
                <li><strong>Environnement :</strong> dépendances figées (<code>requirements.txt</code> verrouillé / <code>poetry.lock</code>, version de Python épinglée) + <strong>graines aléatoires fixées</strong> (<code>random_state</code>) → réentraîner depuis le même tag donne le même modèle (aux tolérances numériques près).</li>
                </ol>
                <div class="tip">🧠 En production, journaliser la <strong>version du modèle</strong> à chaque prédiction : en cas d'incident, on peut rejouer, comparer et revenir arrière (<em>rollback</em>) sur la version fautive. Traçabilité = <strong>git SHA + hash données + run MLflow + lockfile</strong>, attachés à chaque modèle.</div>
              `,
              statement: "<strong>Proposer une amélioration DevOps pour garantir la reproductibilité et la traçabilité du modèle</strong> (dans un contexte MLOps)." },
            { id: "q03", label: "Q03", title: "Intégrer le test automatique dans le pipeline CI/CD", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Intégration : job <code>pytest</code> déclenché par push/PR, bloquant pour le déploiement</h4>
                <ul>
                <li><strong>Type de test :</strong> tests <strong>unitaires</strong> sur <code>preprocess()</code> (Q04) et <code>load_model()</code> (fichier absent → exception), plus le test <strong>d'intégration</strong> <code>predict_anomaly()</code> (Q06) avec un mini-CSV et un modèle de test.</li>
                <li><strong>Déclencheur :</strong> <code>on: [push, pull_request]</code> dans GitHub Actions — chaque proposition de code est testée <em>avant</em> le merge.</li>
                <li><strong>Outil :</strong> <code>pytest</code> dans un job <code>test</code> dédié ; les jobs suivants (<code>build</code>, <code>deploy</code>) déclarent <code>needs: test</code> → déploiement <strong>impossible si les tests échouent</strong>.</li>
                </ul>
                <pre>name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: '3.11' }
      - run: pip install -r requirements.txt pytest
      - run: pytest tests/
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    # ... déploiement du modèle uniquement si les tests passent</pre>
                <div class="tip">🧠 Le verrou de branche GitHub (<em>required status checks</em>) transforme ce job en <strong>porte obligatoire</strong> : pas de merge dans <code>main</code> tant que <code>pytest</code> n'est pas vert.</div>
              `,
              statement: "<strong>Expliquer comment vous intégreriez le test automatique de ce script dans le pipeline CI/CD</strong> (type de test, déclencheur, outil)." },
            { id: "q04", label: "Q04", title: "Test unitaire pytest pour preprocess() / error_rate", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Test unitaire pytest</h4>
                <p>Rappel de la fonction : <code>error_rate = errors / (requests + 1)</code>, et <code>preprocess</code> retourne les colonnes <code>cpu, memory, error_rate</code>.</p>
                <pre>import pytest
import pandas as pd
from anomaly_detector import preprocess


def test_preprocess_calcule_error_rate():
    # Jeu de test : 1 erreur / (9+1) requêtes = 0.1 ; 0 erreur = 0.0
    df = pd.DataFrame({
        'cpu':      [10, 20],
        'memory':   [50, 60],
        'errors':   [1, 0],
        'requests': [9, 4],
    })

    resultat = preprocess(df)

    # 1) Les bonnes colonnes, dans le bon ordre
    assert list(resultat.columns) == ['cpu', 'memory', 'error_rate']
    # 2) Le taux d'erreur est correctement calculé
    assert resultat['error_rate'].tolist() == pytest.approx([0.1, 0.0])


def test_preprocess_sans_requete_pas_de_division_par_zero():
    # requests = 0 → dénominateur (0 + 1) = 1 → error_rate = errors
    df = pd.DataFrame({
        'cpu': [30], 'memory': [70], 'errors': [2], 'requests': [0],
    })
    assert preprocess(df)['error_rate'].iloc[0] == pytest.approx(2.0)</pre>
                <div class="tip">🧠 Un bon test unitaire vérifie le <strong>cas nominal</strong> (valeurs calculées à la main) <strong>et un cas limite</strong> (ici <code>requests = 0</code>, la raison d'être du <code>+ 1</code> anti-division-par-zéro). Exécution : <code>pytest tests/test_preprocess.py -v</code>.</div>
              `,
              statement: "<strong>Écrire un test unitaire (pytest)</strong> pour vérifier que la fonction preprocess() calcule correctement le taux d'erreur error_rate." },
            { id: "q05", label: "Q05", title: "Deux faiblesses qualité logicielle / testabilité", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Faiblesse 1 : fonctions couplées au système de fichiers (chemins en dur)</h4>
                <p><code>MODEL_PATH = "models/log_anomaly_model.pkl"</code> est une constante globale, <code>load_model()</code> lit ce chemin, et le <code>main</code> lit <code>data/server_log.csv</code> en dur. Conséquences : impossible d'injecter un <strong>modèle factice (mock)</strong> ou un <strong>chemin temporaire</strong> dans un test sans modifier le code ou utiliser <code>monkeypatch</code> ; le code est couplé à l'arborescence du poste du développeur.</p>
                <div class="tip">🛠️ Correctif : injection de dépendances — <code>def predict_anomaly(log_df, model=None, model_path=MODEL_PATH)</code> : par défaut le comportement actuel, en test on passe un modèle factice. Même remarque pour le <code>load_model()</code> appelé <em>à chaque</em> <code>predict_anomaly()</code> : rechargement du pickle à chaque appel (coût E/S) alors qu'un chargement unique/cache suffirait.</div>
                <h4>✅ Faiblesse 2 : <code>preprocess()</code> mute son entrée et ne valide rien</h4>
                <p><code>log_df['error_rate'] = …</code> <strong>modifie le DataFrame de l'appelant</strong> (effet de bord caché : un test qui réutilise son DataFrame est pollué) et suppose que <code>errors/requests/cpu/memory</code> existent — sinon <code>KeyError</code> brut, sans message exploitable. Difficile à tester proprement et fragile en production.</p>
                <div class="tip">🛠️ Correctif : travailler sur une <strong>copie</strong> (<code>log_df = log_df.copy()</code>), valider les colonnes attendues avec un message d'erreur explicite. (Bonus : <code>raise Exception(…)</code> dans <code>load_model</code> perd le type <code>FileNotFoundError</code> d'origine — préférer <code>raise … from e</code>.)</div>
              `,
              statement: "<strong>Identifier deux faiblesses dans ce code</strong> du point de vue de la qualité logicielle / testabilité." },
            { id: "q06", label: "Q06", title: "Scénario de test d'intégration (predict_anomaly)", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Scénario de test d'intégration de bout en bout</h4>
                <p><strong>Given (préparation, en répertoire temporaire isolé) :</strong> un mini-CSV de logs (<code>server_log.csv</code> de test) contenant une ligne <em>normale</em> (cpu/memory faibles, peu d'erreurs) et une ligne <em>anormale</em> (cpu/memory très élevés, taux d'erreurs massif) ; un <strong>modèle de test</strong> entraîné sur les mêmes 3 features (<code>cpu, memory, error_rate</code>) déposé au chemin attendu <code>models/log_anomaly_model.pkl</code>.</p>
                <p><strong>When (exécution) :</strong> <code>preds = predict_anomaly(pd.read_csv("data/server_log.csv"))</code> — ou en vraie intégration CLI : <code>python anomaly_detector.py</code>.</p>
                <p><strong>Then (assertions) :</strong></p>
                <ul>
                <li>Aucune exception ; sortie = <strong>une prédiction par ligne</strong> du CSV (longueur cohérente) ;</li>
                <li>Valeurs dans <strong>{0, 1}</strong> (classes du modèle), sans NaN ;</li>
                <li>La ligne anormale est classée <strong>1</strong> et la normale <strong>0</strong> ;</li>
                <li><strong>Déterminisme :</strong> un second appel donne exactement le même résultat.</li>
                </ul>
                <div class="tip">🧠 Ce test <strong>intègre tout</strong> : lecture du modèle (joblib), <code>preprocess</code> (création de <code>error_rate</code>), compatibilité des features avec le modèle entraîné (<em>feature drift</em> = l'erreur classique du ML en prod). Il tourne dans le job CI <code>pytest</code> (Q03) à chaque PR.</div>
              `,
              statement: "<strong>Décrire un scénario de test d'intégration pertinent</strong> pour l'ensemble du pipeline (predict_anomaly())." },
            { id: "q07", label: "Q07", title: "Apprentissage supervisé, non supervisé ou semi-supervisé ?", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Réponse : apprentissage non supervisé (détection d'anomalies)</h4>
                <ul>
                <li><strong>Pas d'étiquettes :</strong> les logs historiques ne disent pas « ceci était une anomalie » — des incidents réels ne sont étiquetés que rarement, et l'on ne peut pas entraîner un classifieur supervisé (anomalie vs normal) sans exemples annotés des deux classes.</li>
                <li><strong>Les anomalies sont rares et nouvelles :</strong> le prochain incident ne ressemblera probablement pas aux précédents ; un modèle supervisé n'apprendrait que les anomalies <em>déjà vues</em>.</li>
                <li><strong>Approche non supervisée :</strong> apprendre le comportement <em>normal</em> du système (majorité des logs) puis signaler les écarts — <strong>Isolation Forest, One-Class SVM, auto-encodeurs</strong> sur (<code>cpu, memory, error_rate</code>). C'est exactement la tâche du script : <em>« détecter des anomalies »</em>.</li>
                </ul>
                <div class="tip">🧠 Ni supervisé (pas de labels fiables) ni vraiment semi-supervisé ici : l'approche <strong>non supervisée « normal-only »</strong> est la référence en détection d'anomalies opérationnelle. Si des incidents <em>annotés</em> devenaient disponibles en quantité, le <strong>semi-supervisé (PU-learning)</strong> deviendrait un raffinement possible — mais la base reste l'apprentissage du normal.</div>
              `,
              statement: "Le modèle détecte les anomalies à partir de variables (cpu, memory, error_rate). <strong>Quelle approche d'apprentissage serait la plus appropriée : supervisée, non supervisée ou semi-supervisée ? Pourquoi ?</strong>" },
            { id: "q08", label: "Q08", title: "Deux indicateurs d'évaluation du modèle", status: "done", images: ["fb_photo_026.jpg"],
              correction: `
                <h4>✅ Deux indicateurs adaptés (classes très déséquilibrées)</h4>
                <p>Les anomalies sont <strong>rares</strong> (ex. 1 % des logs) : l'<em>accuracy</em> est trompeuse (prédire « normal » partout donne 99 % sans détecter aucune anomalie). Il faut des métriques centrées sur la classe rare :</p>
                <table>
                <tr><th>Indicateur</th><th>Définition</th><th>Lecture opérationnelle</th></tr>
                <tr><td><strong>F1-score</strong></td><td>Moyenne harmonique de la <strong>précision</strong> (<code>TP/(TP+FP)</code> : les alertes sont-elles justifiées ?) et du <strong>rappel</strong> (<code>TP/(TP+FN)</code> : les vraies anomalies sont-elles captées ?)</td><td>Un seul chiffre d'équilibre alerte fiable / anomalie ratée ; à optimiser en choisissant le seuil du modèle (en ops, on privilégie souvent un <strong>rappel élevé</strong> : rater une anomalie coûte plus cher qu'une fausse alerte)</td></tr>
                <tr><td><strong>Aire sous la courbe Precision-Recall (PR-AUC)</strong></td><td>Intégrale précision/rappel sur tous les seuils ; variante adaptée aux classes rares (contrairement à ROC-AUC, gonflée par les vrais négatifs)</td><td>Compare les modèles indépendamment du seuil choisi ; le critère de sélection de modèle le plus pertinent ici</td></tr>
                </table>
                <div class="tip">🧠 À bannir dans ce contexte : l'<strong>accuracy</strong>. À rapporter toujours avec la <strong>matrice de confusion</strong> (TP/FP/FN/TN) sur un jeu de test annoté (échantillon étiqueté par des experts pour l'évaluation — même si l'entraînement est non supervisé, Q07).</div>
              `,
              statement: "<strong>Proposer deux indicateurs d'évaluation adaptés</strong> pour mesurer les performances de ce modèle." },
          ],
        },
      ],
    },
  ],
};
