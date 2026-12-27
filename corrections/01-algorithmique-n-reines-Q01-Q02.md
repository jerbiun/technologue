# Concours des Technologues 2025 — Sciences et Techniques Informatiques
## Correction progressive — Exercice 1 : Algorithmique (24 points)
### Le problème des N-Reines — Partie 1 : Compréhension et modélisation (Q01–Q02)

> **Épreuve :** 22–23 décembre 2025 · Durée : 6 heures · Documents non autorisés
> **Plan général de l'épreuve (100 points) :**
> I. Algorithmique – N-Reines (24 pts) · II. Architectures et systèmes : Script Linux, Synchronisation, CPU/GPU (24 pts) · Bases de données – SNA (20 pts) · Réseaux et sécurité (20 pts) · IA et DevOps/MLOps (12 pts)
>
> **Progression de nos corrections :** ✅ Q01–Q02 (ce fichier) → Q03 (condition de diagonale) → Q04–Q05 (fonctions `Safe` et `SolveNQueens`) → Q06–Q08 (complexités et optimisation) → Q09–Q10 (résolution répartie) → II, III, IV, V…

---

## Rappel du problème (pages 2–3 du sujet)

Placer **N reines** sur un échiquier **N×N** de sorte qu'**aucune reine ne puisse attaquer une autre**.
Une reine attaque selon :

- **les lignes** (déplacements horizontaux) ;
- **les colonnes** (déplacements verticals) ;
- **les diagonales** principales et secondaires (déplacements diagonaux).

**Stratégie imposée par le sujet :** placer **une seule reine par ligne** (donc N reines sur les N lignes), en évitant tout conflit.
Conséquence immédiate : les colonnes doivent aussi être toutes différentes (une reine par colonne).

Formalisation utilisée ensuite dans le sujet (Partie 2) — à retenir dès maintenant :

- `board[i]` = colonne de la reine placée sur la ligne `i`, pour `1 ≤ i ≤ N` ;
- une case est notée `(row, col)` avec `1 ≤ row, col ≤ N`.

Exemple de lecture : `board = [2, 4, 1, 3]` pour N = 4 signifie :
ligne 1 → colonne 2, ligne 2 → colonne 4, ligne 3 → colonne 1, ligne 4 → colonne 3.

---

## Q01 — Qu'est-ce que le backtracking ?

### ✅ Réponse à recopier le jour de l'examen

> Le **backtracking** (littéralement « retour en arrière ») est une méthode de **recherche exhaustive intelligente** qui construit la solution **étape par étape**.
> À chaque étape, on essaie un candidat ; s'il respecte les contraintes avec les choix déjà faits, on avance (souvent par **récursivité**) ; sinon, on **annule le dernier choix** et on essaie le candidat suivant. Si toutes les possibilités d'une étape sont épuisées sans succès (impasse), on **remonte à l'étape précédente** pour y changer le choix, et ainsi de suite jusqu'à trouver une solution complète ou à démontrer qu'il n'en existe aucune.

### Application au problème des N-Reines (à ajouter pour gagner les points)

1. **Construire progressivement :** placer les reines ligne par ligne (ligne 1, puis ligne 2, …).
2. **Essayer :** pour la ligne courante, tester chaque colonne de 1 à N.
3. **Vérifier (test partiel) :** la case `(row, col)` ne doit pas être en conflit avec les reines déjà placées : même colonne ou même diagonale (même ligne impossible, puisqu'on avance ligne par ligne). C'est le rôle de la fonction `Safe(row, col)` (Q04).
4. **Avancer si valide :** placer la reine et passer récursivement à la ligne suivante.
5. **Revenir en arrière si impasse :** si aucune colonne n'est sûre sur la ligne courante, **retirer** la reine de la ligne précédente et essayer sa colonne suivante, etc. C'est l'**annulation** évoquée en Q05-b.
6. **Terminer :** si les N lignes sont remplies → solution trouvée. Si tout l'arbre de recherche est épuisé → **pas de solution** pour ce N.

### 🧠 À retenir / pièges

- Le backtracking n'est **pas** un simple essai au hasard : c'est une exploration **systématique** de toutes les configurations, avec **élagage** : dès qu'un choix partiel viole une contrainte, on abandonne immédiatement toute la branche, sans la développer.
- Les trois mots-clés attendus par le correcteur : **essai → vérification → retour en arrière (annulation)**.
- Dans le code (Q05), le retour en arrière consistera concrètement à **effacer la reine placée** (`board[row] ← 0` ou équivalent) avant de réessayer.

---

## Q02 — Compléter les échiquiers (N = 3, N = 4, N = 6)

> Pour N = 3, N = 4 et N = 6, proposer une configuration valide en plaçant les reines « Q » dans les grilles fournies.
> **NB du sujet :** en cas d'absence de configuration valide pour un N donné, le mentionner explicitement.

### Méthode de vérification (utilisez-la toujours avant de rendre la copie)

Une configuration « une reine par ligne » est valide si et seulement si :

1. **Colonnes toutes différentes** ;
2. **Diagonales principales toutes différentes** : les valeurs `(ligne − colonne)` sont deux à deux distinctes ;
3. **Diagonales secondaires toutes différentes** : les valeurs `(ligne + colonne)` sont deux à deux distinctes.

(C'est l'analyse géométrique de la question Q03, que nous corrigerons juste après.)

---

### 1) N = 3 → **Aucune configuration valide** ⚠️

C'est le piège de la question : il faut l'écrire explicitement sur la copie, avec une justification.

**Justification (raisonnement par cas sur la reine de la ligne 2) :**

- Si la reine de la ligne 2 est en **colonne 2** (centre) : toute case des lignes 1 et 3, colonnes 1 ou 3, est en diagonale avec elle (écart de ligne = 1, écart de colonne = 1). Impossible.
- Si elle est en **colonne 1** : les colonnes restantes pour les lignes 1 et 3 sont 2 et 3. La reine en colonne 2 (ligne 1 ou 3) serait en diagonale avec elle ; donc la ligne 1 devrait prendre la colonne 3 et la ligne 3 la colonne 2 — mais alors la reine de la ligne 3 (col. 2) est en diagonale avec celle de la ligne 2 (col. 1). Conflit dans tous les cas.
- Si elle est en **colonne 3** : raisonnement symétrique, même conclusion.

➡️ **Conclusion à écrire : « Pour N = 3, il n'existe aucune configuration valide. »**

*(Résultat général à connaître : le problème des N-Reines n'a de solution que pour N = 1 et N ≥ 4.)*

---

### 2) N = 4 → configuration valide ✅

**board = [2, 4, 1, 3]** : ligne 1 → col. 2, ligne 2 → col. 4, ligne 3 → col. 1, ligne 4 → col. 3.

```
      Colonne :  1   2   3   4
  Ligne 1     :  .   Q   .   .
  Ligne 2     :  .   .   .   Q
  Ligne 3     :  Q   .   .   .
  Ligne 4     :  .   .   Q   .
```

**Vérification :**

| Condition | Valeurs | Distinctes ? |
|---|---|---|
| Colonnes | 2, 4, 1, 3 | ✅ oui |
| `ligne − colonne` (diag. principale) | −1, −2, 2, 1 | ✅ oui |
| `ligne + colonne` (diag. secondaire) | 3, 6, 4, 7 | ✅ oui |

---

### 3) N = 6 → configuration valide ✅

**board = [2, 4, 6, 1, 3, 5]** : ligne 1 → col. 2, ligne 2 → col. 4, ligne 3 → col. 6, ligne 4 → col. 1, ligne 5 → col. 3, ligne 6 → col. 5.

```
      Colonne :  1   2   3   4   5   6
  Ligne 1     :  .   Q   .   .   .   .
  Ligne 2     :  .   .   .   Q   .   .
  Ligne 3     :  .   .   .   .   .   Q
  Ligne 4     :  Q   .   .   .   .   .
  Ligne 5     :  .   .   Q   .   .   .
  Ligne 6     :  .   .   .   .   Q   .
```

**Vérification :**

| Condition | Valeurs | Distinctes ? |
|---|---|---|
| Colonnes | 2, 4, 6, 1, 3, 5 | ✅ oui |
| `ligne − colonne` (diag. principale) | −1, −2, −3, 3, 2, 1 | ✅ oui |
| `ligne + colonne` (diag. secondaire) | 3, 6, 9, 5, 8, 11 | ✅ oui |

---

## 📝 Mini-exercice pour vérifier que vous avez compris (à faire avant Q03)

1. Redessinez de mémoire l'échiquier 4×4 et retrouvez `board = [2, 4, 1, 3]` sans regarder.
2. Expliquez en une phrase pourquoi on peut affirmer qu'il n'y a **aucune** solution pour N = 3.
3. *(Ouverte)* L'autre solution pour N = 4 est `board = [3, 1, 4, 2]` : vérifiez-la avec les trois conditions ci-dessus.

## ➡️ Prochaine étape

**Q03 — Déduire une formule unique** permettant de vérifier si deux cases `(r1, c1)` et `(r2, c2)` sont sur la même diagonale, en utilisant la valeur absolue `abs(x)`.
(Indice : les deux conditions sur `(r1−c1) = (r2−c2)` et `(r1+c1) = (r2+c2)` équivalent à une seule égalité avec `abs`.)
