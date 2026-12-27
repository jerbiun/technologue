/* ============================================================
   Tech2025 · Jour 2 — Données du dashboard de correction
   Épreuve d'application « Channel Manager » (8 heures) :
   UML, Java, Scrum, SQL / PL-SQL / NoSQL, IA & reporting,
   Réseaux / DevOps / Cloud.
   Pour ajouter une correction : status:"done" + correction (HTML).
   ============================================================ */
window.TECH2025 = {
  exam: {
    title: "Épreuve d'application — Channel Manager (§ 8 heures)",
    heroTitle: "Jour 2 — Épreuve d'application : Channel Manager",
    subtitle: "Épreuve d'application · Informatique de Gestion · 8 heures · Étude de cas hôtelière : synchroniser chambres, tarifs et réservations entre un hôtel et ses OTA (Booking.com, Expedia…)",
  },
  parts: [
    /* ================= 1. MODÉLISATION & DÉVELOPPEMENT ================= */
    {
      id: "modelisation",
      num: "1",
      title: "Modélisation et développement (80 pts)",
      theme: "UML, puis implémentation Java du Channel Manager",
      points: 80,
      exercises: [
        {
          id: "uml",
          title: "A · Modélisation et conception UML",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Diagramme de cas d'utilisation « gestion des contrats »",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 — Élaborer le diagramme de cas d'utilisation relatif à « la gestion des contrats », avec description textuelle</strong> (acteurs, préconditions, objectif, postconditions, scénario principal, scénarios alternatifs, exceptions). Contexte : le contrat formalise la relation commerciale hôtel ↔ partenaire (période, commission, devise, plans tarifaires, allotement, politique d'annulation).",
              correction: `
                <h4>✅ Acteurs et cas d'utilisation</h4>
                <p><strong>Acteur principal :</strong> <em>Admin Hôtel</em> (responsable opérationnel de l'établissement). <strong>Acteurs secondaires :</strong> <em>Partenaire / OTA</em> (Booking.com, Expedia…) qui reçoit et applique les conditions publiées, et le <em>Système Channel Manager</em> (synchronisation). Le <em>Super Admin</em> peut superviser/consulter l'ensemble.</p>
                <p><strong>Cas d'utilisation :</strong> « Créer un contrat », « Modifier un contrat », « Annuler / résilier un contrat », « Lier des plans tarifaires au contrat », « Définir les conditions commerciales » (commission, devise, allotement, délai d'annulation gratuite), « Publier les tarifs vers le partenaire », « Consulter l'historique des contrats ». Relations : <code>include</code> « Vérifier la disponibilité du partenaire » et « Synchroniser les tarifs » ; <code>extend</code> « Renégocier la commission » (condition : échéance proche) et « Suspendre temporairement la diffusion ».</p>
                <pre>&lt;&lt;include&gt;&gt;  Admin Hôtel ──▶ (Créer un contrat) ──▶ (Vérifier le partenaire)
                    │                      │
                    │                      └─include─▶ (Lier les plans tarifaires)
                    ├─▶ (Modifier un contrat) ──include──▶ (Publier les tarifs) ──▶ OTA
                    ├─▶ (Annuler un contrat)        (extend) Renégocier la commission
                    └─▶ (Consulter les contrats)</pre>
                <h4>Description textuelle (cas « Créer un contrat »)</h4>
                <table>
                  <tr><th style="width:28%">Rubrique</th><th>Contenu</th></tr>
                  <tr><td><strong>Acteurs</strong></td><td>Principal : Admin Hôtel. Secondaire : Partenaire (OTA), Système (synchronisation).</td></tr>
                  <tr><td><strong>Préconditions</strong></td><td>L'administrateur est connecté avec le rôle Admin Hôtel ; l'hôtel et le partenaire existent et sont actifs ; au moins un plan tarifaire est défini pour le type de chambre concerné.</td></tr>
                  <tr><td><strong>Objectif</strong></td><td>Formaliser la collaboration commerciale avec un partenaire : période de validité, commission, devise, plans tarifaires et allotements applicables.</td></tr>
                  <tr><td><strong>Postconditions</strong></td><td>Le contrat est enregistré (statut « Actif »), ses plans tarifaires sont liés, et les tarifs/disponibilités sont publiés vers le partenaire. Les réservations futures appliquent ses conditions.</td></tr>
                </table>
                <h4>Scénario principal</h4>
                <ol>
                  <li>L'Admin Hôtel sélectionne l'hôtel et le partenaire (OTA) avec lesquels il souhaite collaborer.</li>
                  <li>Il saisit la période de validité (date de début / date de fin), la commission (%), la devise et l'allotement (nombre de chambres mis à disposition).</li>
                  <li>Il définit les conditions de vente : délai d'annulation gratuite (ex. 48 h avant l'arrivée), marchés visés (local, maghrébin, européen…).</li>
                  <li>Il associe au contrat un ou plusieurs plans tarifaires (type de chambre × arrangement : logement seul, petit-déjeuner, demi-pension…).</li>
                  <li>Le système vérifie la cohérence (dates valides, pas de chevauchement avec un contrat actif du même couple hôtel/partenaire, partenaire actif).</li>
                  <li>Le système enregistre le contrat et déclenche la <strong>publication des tarifs et disponibilités</strong> vers le partenaire (synchronisation temps réel).</li>
                  <li>Le partenaire confirme la réception ; le contrat apparaît dans la liste des contrats actifs de l'hôtel.</li>
                </ol>
                <h4>Scénarios alternatifs & exceptions</h4>
                <ul>
                  <li><strong>Alternatif 1 :</strong> renégociation — à l'approche de l'échéance, l'Admin modifie la commission (50 % → 18 %) : le système conserve l'historique et republie les conditions.</li>
                  <li><strong>Alternatif 2 :</strong> suspension temporaire — le partenaire est mis en statut « inactif » : la diffusion des tarifs s'arrête mais les réservations existantes restent honorées.</li>
                  <li><strong>Exception 1 :</strong> partenaire inactif ou clé API invalide → création refusée, message explicite.</li>
                  <li><strong>Exception 2 :</strong> période invalide (fin ≤ début) ou contrat concurrent couvrant les mêmes dates → alerte de chevauchement, retour à l'étape 2.</li>
                  <li><strong>Exception 3 :</strong> échec de synchronisation vers l'OTA → le contrat est enregistré mais marqué « en attente de publication », nouvelle tentative automatique + notification à l'administrateur.</li>
                </ul>
                <div class="tip">🧠 <strong>À retenir :</strong> toujours citer les relations <strong>include/extend</strong> dans le diagramme et remplir <em>toutes</em> les rubriques de la description textuelle (acteurs, pré/postconditions, scénario principal, alternatifs, exceptions) — c'est là que se gagnent les points.</div>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Diagramme de séquences « gestion des réservations » via un partenaire",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 — Élaborer le diagramme de séquences relatif à « la gestion des réservations » dans un hôtel via un partenaire.</strong> Le système doit : vérifier le contrat et la disponibilité, calculer le prix selon le plan tarifaire, créer/mettre à jour la réservation, puis propager le nouveau stock à tous les OTA.",
              correction: `
                <h4>✅ Participants (lifelines)</h4>
                <ul>
                  <li><strong>Partenaire (OTA)</strong> — ex. Booking.com, acteur externe qui émet la demande.</li>
                  <li><strong>API Channel Manager</strong> — point d'entrée sécurisé (authentification du partenaire).</li>
                  <li><strong>Contrôleur Réservation</strong> — orchestre le traitement.</li>
                  <li><strong>Contrat / PlanTarifaire</strong> — conditions commerciales et prix applicables.</li>
                  <li><strong>Base de données</strong> — stock de disponibilités et réservations.</li>
                  <li><strong>Autres OTA connectées</strong> — reçoivent la mise à jour de stock.</li>
                </ul>
                <h4>Messages dans l'ordre chronologique</h4>
                <table>
                  <tr><th style="width:6%">N°</th><th style="width:38%">Message</th><th>Explication</th></tr>
                  <tr><td>1</td><td>Partenaire → API : <code>POST /reservations</code> (jeton, type de chambre, dates, pax)</td><td>Demande de réservation authentifiée (clé API / OAuth2 du partenaire).</td></tr>
                  <tr><td>2</td><td>API → Contrôleur : <code>creerReservation(demand)</code></td><td>Validation syntaxique de la demande.</td></tr>
                  <tr><td>3</td><td>Contrôleur → Contrat : <code>verifierContratActif(hôtel, partenaire, dates)</code></td><td>Vérifie qu'un contrat actif couvre les dates (sinon refus).</td></tr>
                  <tr><td>4</td><td>Contrôleur → BD : <code>disponibilites(type, dates)</code></td><td>Stock restant sur la période (chambres physiques libres du type).</td></tr>
                  <tr><td>5</td><td><strong>alt</strong> [stock &gt; 0]</td><td><strong>Bloc « disponible »</strong> :</td></tr>
                  <tr><td>6</td><td>Contrôleur → PlanTarifaire : <code>calculerPrix()</code></td><td>Prix = nuits × (adultes×prix adulte + enfants×prix enfant + bébés×prix bébé) − réductions + suppléments, commission partenaire déduite.</td></tr>
                  <tr><td>7</td><td>Contrôleur → BD : <code>enregistrer(réservation: En attente)</code> puis <code>bloquerStock()</code></td><td>Crée la réservation et décrémente le stock disponible (évite le surbooking entre demandes simultanées).</td></tr>
                  <tr><td>8</td><td>Contrôleur → BD : <code>etat ← Confirmée</code></td><td>Après garantie/paiement selon le contrat, la réservation devient « Confirmée ».</td></tr>
                  <tr><td>9</td><td>Contrôleur → BD / Toutes OTA : <code>diffuserStock()</code></td><td>Propagation <strong>temps réel</strong> : la chambre bloquée disparaît des disponibilités de toutes les OTA (ex. réservation Booking → Expedia voit le stock diminuer).</td></tr>
                  <tr><td>10</td><td>API → Partenaire : <code>201 Created + référence réservation</code></td><td>Confirmation avec identifiant unique multi-canal.</td></tr>
                  <tr><td>11</td><td><strong>alt</strong> [stock = 0]</td><td>Réponse <code>409 / indisponible</code> + proposition d'alternatives (autres types/dates) ; aucun enregistrement.</td></tr>
                  <tr><td>12</td><td><strong>opt</strong> [annulation/modification]</td><td>Le partenaire demande l'annulation → le système vérifie la politique du contrat (gratuite ≥ 48 h avant arrivée, sinon frais) → remet le stock et rediffuse à toutes les OTA.</td></tr>
                </table>
                <blockquote><strong>Idée directrice du diagramme :</strong> un flux principal <em>demande → vérification contrat/stock → calcul tarifaire → blocage → diffusion multi-OTA</em>, encadré par le bloc <strong>alt</strong> (disponible / indisponible) et le bloc <strong>opt</strong> (annulation). En examen, dessiner les lifelines verticales, numéroter les flèches et placer les fragments alt/opt suffit.</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Diagramme de classes global",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 — Élaborer le diagramme de classes global</strong> de la plateforme Channel Manager (classes métier, attributs essentiels, associations et multiplicités).",
              correction: `
                <h4>✅ Les classes et leurs attributs essentiels</h4>
                <pre>ChaîneHôtelière   : idChaîne, nomChaîne
Hôtel             : idHôtel, nomHôtel, catégorie (étoiles), statut, ville, adresse
TypeChambre       : idTypeChambre, codeOTA (STD, DBL…), nomTypeChambre,
                    capacitéMin/MaxTotale, …Adultes, …Enfants, …Bébés
Chambre           : idChambre, nomChambre (n°101…), statut (disponible, occupée…)
Partenaire        : idPartenaire, nomPartenaire, type (OTA, agence…), statut
Contrat           : idContrat, dateDébut, dateFin, commission (%), devise,
                    allotement, délaiAnnulationGratuite
PlanTarifaire     : idPlanTarifaire, prixBaseAdulte, prixBaseEnfant, prixBaseBébé
Arrangement       : idArrangement, nomArrangement (Logement seul, Petit-déjeuner,
                    Demi-pension, Pension complète, All Inclusive)
Réservation       : idRéservation, nomClient, nbAdultes/Enfants/Bébés,
                    dateDébut, dateFin, etatReservation (enum)
Utilisateur       : idUtilisateur, nom, email, motDePasse, rôle
  ├─ SuperAdmin   └─ AdminHôtel (héritage)</pre>
                <h4>Associations et multiplicités</h4>
                <table>
                  <tr><th>Association</th><th>Multiplicité</th><th>Justification métier</th></tr>
                  <tr><td>ChaîneHôtelière — Hôtel</td><td>1 — *</td><td>Un groupe (ex. LuxuryChain) regroupe plusieurs hôtels ; un hôtel appartient à au plus une chaîne.</td></tr>
                  <tr><td>Hôtel — TypeChambre</td><td>1 — *</td><td>Chaque hôtel déclare ses types de chambres (Double Standard, Suite…).</td></tr>
                  <tr><td>TypeChambre — Chambre</td><td>1 — *</td><td>Un type regroupe des chambres physiques identiques (n°101, 102…). Relation de composition : supprimer le type supprime ses chambres.</td></tr>
                  <tr><td>Hôtel — Contrat</td><td>1 — *</td><td>Un hôtel signe plusieurs contrats (un par partenaire et par période).</td></tr>
                  <tr><td>Partenaire — Contrat</td><td>1 — *</td><td>Une OTA collabore avec plusieurs hôtels via plusieurs contrats.</td></tr>
                  <tr><td>Contrat — PlanTarifaire</td><td>* — *</td><td>Via la <strong>classe-association</strong> <code>ContratPlanTarifaire</code> (période de validité du tarif dans le contrat, allotement par marché…) : un contrat référence plusieurs plans, un plan peut être réutilisé par plusieurs contrats.</td></tr>
                  <tr><td>PlanTarifaire — Arrangement</td><td>* — 1</td><td>Chaque plan est défini pour <em>un</em> arrangement (pension).</td></tr>
                  <tr><td>PlanTarifaire — TypeChambre</td><td>* — 1</td><td>Chaque plan fixe le prix d'<em>un</em> type de chambre.</td></tr>
                  <tr><td>Contrat — Réservation</td><td>1 — *</td><td>Une réservation naît toujours dans le cadre d'un contrat hôtel/partenaire (source de la commission).</td></tr>
                  <tr><td>Réservation — Arrangement</td><td>* — 1</td><td>La réservation fige l'arrangement choisi au moment de la commande.</td></tr>
                  <tr><td>Hôtel — Utilisateur (AdminHôtel)</td><td>1 — *</td><td>Un administrateur peut superviser plusieurs hôtels (association * — * en pratique via les droits d'accès).</td></tr>
                </table>
                <h4>Méthodes représentatives</h4>
                <ul>
                  <li><code>TypeChambre::capaciteOk(adultes, enfants, bébés)</code> — teste l'admissibilité d'une occupation.</li>
                  <li><code>PlanTarifaire::calculerPrix(nuits, pax)</code> — prix par personne × nuits.</li>
                  <li><code>Réservation::changerEtat(nouvelÉtat)</code> — transitions contrôlées (cf. Q04).</li>
                  <li><code>Hôtel::calculerRevenuTotal()</code> — somme des réservations « Terminée ».</li>
                </ul>
                <div class="tip">🧠 <strong>Piège classique :</strong> oublier la <strong>classe-association</strong> entre Contrat et PlanTarifaire (relation *—*) et confondre <em>Chambre</em> (physique) et <em>TypeChambre</em> (catégorie normalisée, celle que vendent les OTA).</div>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Diagramme d'états-transitions de l'objet « Réservation »",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 — Élaborer le diagramme d'états-transitions relatif à l'objet « Réservation ».</strong> États possibles : En attente, Confirmée, Annulée, Non-présenté (No-Show), Terminée. L'annulation est conditionnée par la politique du contrat (ex. gratuite jusqu'à 48 h avant l'arrivée).",
              correction: `
                <h4>✅ Machine à états</h4>
                <pre>   ┌────────────┐  validation/garantie   ┌────────────┐
   │ EnAttente  │ ───────────────────────▶ │ Confirmée  │
   └─────┬──────┘                            └─────┬──────┘
         │ annulation avant                        │ fin de séjour
         │ validation                              ▼
         ▼                                        ┌────────────┐
   ┌────────────┐   client absent à l'arrivée     │ Terminée   │ (final)
   │  Annulée   │   (délai ≠ grâce écoulé)        └────────────┘
   └────────────┘        ┌────────────┐
        ▲                │   No-Show  │ (final)
        └────────────────┤ pas de     │
          annulation     │ présentation│
          (politique     └────────────┘
           du contrat)</pre>
                <h4>Table des transitions</h4>
                <table>
                  <tr><th>État source</th><th>Événement</th><th>Garde / condition</th><th>État cible</th><th>Actions</th></tr>
                  <tr><td>— (initial)</td><td>Création de la réservation</td><td>Contrat actif + stock disponible vérifiés</td><td><strong>EnAttente</strong></td><td>Enregistrer ; bloquer provisoirement le stock.</td></tr>
                  <tr><td>EnAttente</td><td>Validation / garantie</td><td>Paiement ou garantie reçue ; stock confirmé</td><td><strong>Confirmée</strong></td><td>Notifier le client et le partenaire ; diffuser le stock restant aux OTA.</td></tr>
                  <tr><td>EnAttente</td><td>Annulation</td><td>Avant validation (ou expiration du délai de garantie)</td><td><strong>Annulée</strong></td><td>Libérer le stock ; notifier les canaux.</td></tr>
                  <tr><td>Confirmée</td><td>Annulation / modification</td><td><strong>Politique du contrat respectée</strong> : gratuite si ≥ 48 h avant arrivée, sinon frais d'annulation appliqués</td><td><strong>Annulée</strong></td><td>Calculer les frais éventuels ; remettre la chambre en vente sur tous les canaux en temps réel.</td></tr>
                  <tr><td>Confirmée</td><td>Fin du séjour</td><td>Date de départ atteinte et séjour réalisé (check-out)</td><td><strong>Terminée</strong></td><td>Clôturer ; comptabiliser le revenu ; libérer la chambre.</td></tr>
                  <tr><td>Confirmée</td><td>Non-présentation</td><td>Client absent à la date d'arrivée (+ délai de grâce écoulé)</td><td><strong>No-Show</strong></td><td>Appliquer les frais no-show du contrat ; libérer la chambre.</td></tr>
                </table>
                <blockquote><strong>États finaux :</strong> Annulée, Terminée, No-Show — aucune transition sortante. <strong>EnAttente</strong> est l'état initial (point d'entrée du diagramme) ; <strong>Confirmée</strong> est l'état central d'où partent les trois transitions de fin de vie.</blockquote>
                <div class="tip">🧠 <strong>Le point qui rapporte :</strong> la garde de la transition <code>Confirmée → Annulée</code> (« selon la politique d'annulation du contrat ») et les <em>actions</em> associées (maj du stock + propagation temps réel aux OTA). Sans ces deux éléments, le diagramme reste incomplet.</div>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Diagramme de déploiement du Channel Manager",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 — Élaborer le diagramme de déploiement du Channel Manager</strong> (nœuds matériels/logiciels, artefacts déployés, protocoles de communication).",
              correction: `
                <h4>✅ Nœuds, artefacts et connexions</h4>
                <table>
                  <tr><th>Nœud</th><th>Artefacts / composants déployés</th><th>Rôle & connexions</th></tr>
                  <tr><td><strong>Poste client</strong> (navigateur web)</td><td>Application web (HTML/JS), HTTPS (TLS 1.3)</td><td>Interface Admin Hôtel / Super Admin. Communique en <strong>HTTPS/REST</strong> avec la passerelle API.</td></tr>
                  <tr><td><strong>Passerelle API</strong> (API Gateway)</td><td>Routeur, authentification JWT/OAuth2, limitation de débit</td><td>Point d'entrée unique ; contrôle l'accès des clients web <em>et</em> des OTA ; journalise les appels.</td></tr>
                  <tr><td><strong>Serveur applicatif</strong> (conteneur Docker / cluster Kubernetes)</td><td>Micro-services : Catalogue (hôtels, chambres), Tarifs, Contrats, Réservations, Synchronisation OTA</td><td>Cœur métier. <strong>JDBC</strong> vers la BD relationnelle ; requêtes vers MongoDB ; publication d'événements dans la file de messages.</td></tr>
                  <tr><td><strong>Base relationnelle</strong> (MySQL/PostgreSQL)</td><td>Schéma Channel Manager (hôtels, contrats, réservations…)</td><td>Données structurées et intégrité transactionnelle. Répliquée (primaire + réplica) pour la haute disponibilité.</td></tr>
                  <tr><td><strong>Base NoSQL</strong> (MongoDB)</td><td>Collections documents (disponibilités par période, catalogues flexibles)</td><td>Volumes élevés et schémas évolutifs (historiques de disponibilité).</td></tr>
                  <tr><td><strong>File de messages</strong> (Kafka / RabbitMQ)</td><td>Topics d'événements réservation/stock/tarifs</td><td>Propagation <strong>asynchrone et fiable</strong> des changements vers tous les connecteurs OTA (découplage, reprise automatique en cas de panne d'une OTA).</td></tr>
                  <tr><td><strong>Connecteurs OTA</strong> (serveurs distants Booking, Expedia…)</td><td>Adaptateurs API (REST/JSON, SOAP/XML)</td><td>Synchronisent prix, stocks et réservations avec chaque partenaire selon son protocole.</td></tr>
                  <tr><td><strong>Cache & supervision</strong></td><td>Redis ; Prometheus/Grafana, ELK (logs)</td><td>Cache des disponibilités (réponses rapides) ; métriques, alertes et traçabilité des synchronisations.</td></tr>
                </table>
                <pre>Navigateur ──HTTPS──▶ API Gateway ──▶ Serveur applicatif ──JDBC──▶ MySQL (répliquée)
                                        │        │
                                        │        └──▶ MongoDB (disponibilités)
                                        └──▶ Kafka ──▶ Connecteurs OTA ──API──▶ Booking.com…
                                                                  └──▶ Expedia…</pre>
                <blockquote><strong>Idée directrice :</strong> déployer le cœur métier en <strong>conteneurs (Docker/Kubernetes) dans le cloud</strong> (scalabilité en haute saison touristique), persister le transactionnel en <strong>relationnel répliqué</strong> et le flexible en <strong>NoSQL</strong>, et découpler la diffusion OTA par une <strong>file de messages</strong> pour garantir qu'aucune mise à jour de stock ne soit perdue.</blockquote>
              `,
            },
          ],
        },
        {
          id: "java",
          title: "B1.1 · Implémentation Java (Java Standard)",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Rôle des packages (couches) de l'architecture",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 — Expliquez la fonction de chacune des couches (packages) dans cette architecture logicielle, puis citez deux avantages majeurs</strong> offerts par une telle organisation. Packages du projet : <code>model</code>, <code>dao</code>, <code>service</code>, <code>utils</code>, <code>application</code>.",
              correction: `
                <h4>✅ Réponse à recopier</h4>
                <table>
                  <tr><th>Package</th><th>Rôle</th><th>Exemples du projet</th></tr>
                  <tr><td><strong>model</strong></td><td>Classes <strong>entités métier</strong> (POJO) : données + constructeurs/getters/setters/<code>toString</code>, aucune logique d'accès ni de traitement.</td><td><code>Hotel</code>, <code>TypeChambre</code>, <code>Contrat</code>, <code>PlanTarifaire</code>, <code>Réservation</code>…</td></tr>
                  <tr><td><strong>dao</strong></td><td><strong>Accès aux données</strong> : tout le SQL/JDBC est isolé ici (CRUD, <code>PreparedStatement</code>, mapping <code>ResultSet</code> → objet).</td><td><code>HotelDAO</code>, <code>RéservationDAO</code>…</td></tr>
                  <tr><td><strong>service</strong></td><td><strong>Logique métier</strong> : règles fonctionnelles, calculs, orchestration des DAO. Aucun SQL ici.</td><td><code>TypeChambreService::capaciteChambreOk</code>, <code>HotelService::calculerRevenuTotal</code></td></tr>
                  <tr><td><strong>utils</strong></td><td><strong>Utilitaires transverses</strong> réutilisés partout (dates, connexion unique).</td><td><code>DateUtils</code>, <code>DBConnection</code> (Singleton)</td></tr>
                  <tr><td><strong>application</strong></td><td><strong>Point d'entrée</strong> : classe <code>MainApp</code> qui assemble objets, DAO et services, et lance les tests.</td><td><code>MainApp.main()</code></td></tr>
                </table>
                <h4>Deux avantages majeurs (parmi lesquels choisir)</h4>
                <ol>
                  <li><strong>Séparation des responsabilités → maintenabilité :</strong> changer de BD (MySQL → PostgreSQL) ne touche que le package <code>dao</code> ; changer une règle tarifaire ne touche que <code>service</code>. Le code est plus lisible et les bugs localisés.</li>
                  <li><strong>Réutilisabilité et testabilité :</strong> les services sont testables unitairement (sans BD, avec des DAO simulés) et les utilitaires (<code>DateUtils</code>) sont réutilisés par toutes les couches — on travaille aussi plus facilement <strong>en équipe</strong> (chacun sur sa couche).</li>
                </ol>
                <div class="tip">🧠 Bonus citables : <strong>faible couplage</strong> (les couches communiquent par des interfaces/méthodes stables) et <strong>évolutivité</strong> (ajouter une entité = nouvelle classe model + DAO + service, sans toucher au reste).</div>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "TypeChambreService.capaciteChambreOk",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 — Dans <code>TypeChambreService</code>, implémenter <code>capaciteChambreOk</code></strong> : tester si un type de chambre peut accueillir un nombre donné de pax (adultes / enfants / bébés). Rappel : <code>capacites[0..7]</code> = [totale min, totale max, adultes min, adultes max, enfants min, enfants max, bébés min, bébés max].",
              correction: `
                <h4>✅ Implémentation</h4>
                <pre>public boolean capaciteChambreOk(TypeChambre type, int adultes,
                                   int enfants, int bebes) {
    // Garde-fous : type absent ou effectifs négatifs
    if (type == null || adultes &lt; 0 || enfants &lt; 0 || bebes &lt; 0) {
        return false;
    }
    int[] c = type.getCapacites();
    int totalDemande = adultes + enfants + bebes;

    // Chaque catégorie doit rester dans [min, max]
    // ET le total doit rester dans [capacite totale min, max]
    return adultes &gt;= c[2] &amp;&amp; adultes &lt;= c[3]
        &amp;&amp; enfants &gt;= c[4] &amp;&amp; enfants &lt;= c[5]
        &amp;&amp; bebes   &gt;= c[6] &amp;&amp; bebes   &lt;= c[7]
        &amp;&amp; totalDemande &gt;= c[0] &amp;&amp; totalDemande &lt;= c[1];
}</pre>
                <h4>Pourquoi ces deux niveaux de contrôle ?</h4>
                <ul>
                  <li><strong>Par catégorie :</strong> un type « Suite » peut exiger au minimum 2 adultes (<code>c[2]=2</code>) — 1 adulte seul doit être refusé même si le total est correct.</li>
                  <li><strong>Sur le total :</strong> les maxima par catégorie additionnés peuvent dépasser la capacité totale maximale (ex. 2 adultes + 2 enfants + 1 bébé = 5 alors que <code>c[1]=3</code>) → refus indispensable.</li>
                </ul>
                <blockquote><strong>Vérification avec l'exemple du sujet</strong> (type STD : capacités {1,3, 1,2, 1,2, 0,1}) pour la demande <strong>2 adultes, 1 enfant, 1 bébé</strong> : adultes 2 ∈ [1,2] ✓, enfants 1 ∈ [1,2] ✓, bébés 1 ∈ [0,1] ✓, mais <strong>total = 4 &gt; 3</strong> ✗ → la méthode retourne <strong><code>false</code></strong>. C'est exactement le cas testé dans <code>MainApp</code> (Q07).</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "TypeChambreService.combinaisonsOccupationChambre",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 — Implémenter <code>combinaisonsOccupationChambre</code></strong> dans <code>TypeChambreService</code> : générer <strong>toutes les combinaisons possibles</strong> d'occupation d'un type de chambre, chacune sous forme de triplet <code>(adultes, enfants, bébés)</code>.",
              correction: `
                <h4>✅ Implémentation (trois boucles imbriquées + filtre sur le total)</h4>
                <pre>public List&lt;int[]&gt; combinaisonsOccupationChambre(TypeChambre type) {
    List&lt;int[]&gt; resultats = new ArrayList&lt;&gt;();
    if (type == null) return resultats;

    int[] c = type.getCapacites();
    // c[2..3] adultes, c[4..5] enfants, c[6..7] bébés, c[0..1] total
    for (int a = c[2]; a &lt;= c[3]; a++) {
        for (int e = c[4]; e &lt;= c[5]; e++) {
            for (int b = c[6]; b &lt;= c[7]; b++) {
                int total = a + e + b;
                if (total &gt;= c[0] &amp;&amp; total &lt;= c[1]) {
                    resultats.add(new int[]{a, e, b});
                }
            }
        }
    }
    return resultats;
}</pre>
                <h4>Exemple du sujet (type STD : {1,3, 1,2, 1,2, 0,1})</h4>
                <p>Boucles : adultes ∈ {1,2}, enfants ∈ {1,2}, bébés ∈ {0,1}, en gardant un total entre 1 et 3. Résultat (<strong>4 combinaisons</strong>) :</p>
                <table>
                  <tr><th>Adultes</th><th>Enfants</th><th>Bébés</th><th>Total</th></tr>
                  <tr><td>1</td><td>1</td><td>0</td><td>2 ✓</td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>3 ✓</td></tr>
                  <tr><td>1</td><td>2</td><td>0</td><td>3 ✓</td></tr>
                  <tr><td>2</td><td>1</td><td>0</td><td>3 ✓</td></tr>
                </table>
                <p>Les autres triplets balayés — (1,2,1)=4, (2,1,1)=4, (2,2,0)=4, (2,2,1)=5 — sont écartés par le filtre sur le <strong>total maximal (3)</strong>.</p>
                <div class="tip">🧠 <strong>Alternative élégante :</strong> réutiliser <code>capaciteChambreOk(type, a, e, b)</code> comme filtre à la place du test manuel sur le total — même résultat, zéro duplication.</div>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "HotelService.calculerRevenuTotal",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 — Implémenter <code>calculerRevenuTotal(Hotel, List&lt;Reservation&gt;)</code></strong> dans <code>HotelService</code> : calculer le revenu total d'un hôtel à partir des réservations associées dont l'état est <strong>« Terminée »</strong>. Rappel : prix de base = par pax / par nuitée / par arrangement ; revenu = nuits × prix.",
              correction: `
                <h4>✅ Implémentation</h4>
                <pre>public double calculerRevenuTotal(Hotel hotel,
                                  List&lt;Reservation&gt; reservations) {
    double revenuTotal = 0.0;
    if (hotel == null || reservations == null) return 0.0;

    for (Reservation r : reservations) {
        // 1) Uniquement les réservations TERMINÉES de CET hôtel
        if (r == null || r.getContrat() == null) continue;
        if (!"Terminée".equalsIgnoreCase(r.getEtatReservation())) continue;
        if (r.getContrat().getHotel() == null
            || r.getContrat().getHotel().getIdHotel() != hotel.getIdHotel()) {
            continue;
        }

        // 2) Retrouver le plan tarifaire de la réservation :
        //    arrangement de la réservation cherché parmi ceux du contrat
        PlanTarifaire plan = null;
        for (PlanTarifaire p : r.getContrat().getPlansTarifaires()) {
            if (p.getArrangement() != null &amp;&amp; r.getArrangement() != null
                &amp;&amp; p.getArrangement().getIdArrangement()
                   == r.getArrangement().getIdArrangement()) {
                plan = p;
                break;
            }
        }
        if (plan == null) continue;   // aucun tarif applicable : on ignore

        // 3) Nuitées × prix par nuit (par pax selon la catégorie)
        long nuits = DateUtils.getNombreDeJours(
                r.getDateDebut(), r.getDateFin());
        double prixParNuit = r.getNbAdultes() * plan.getPrixBaseAdulte()
                           + r.getNbEnfants() * plan.getPrixBaseEnfant()
                           + r.getNbBebes()   * plan.getPrixBaseBebe();
        revenuTotal += nuits * prixParNuit;
    }
    return revenuTotal;
}</pre>
                <h4>Points de méthode attendus</h4>
                <ul>
                  <li><strong>Filtre d'état :</strong> seules les réservations <code>Terminée</code> génèrent un revenu encaissé (les annulations/no-shows éventuels/pénalités sont une autre ligne comptable).</li>
                  <li><strong>Filtre d'hôtel :</strong> on compare l'identifiant du contrat de la réservation à l'hôtel demandé.</li>
                  <li><strong>Prix via le contrat :</strong> la réservation porte l'arrangement ; le plan tarifaire (et ses prix par pax) se retrouve dans les plans liés au contrat.</li>
                  <li><strong>Durée :</strong> <code>DateUtils.getNombreDeJours(début, fin)</code> fournit le nombre de nuits.</li>
                </ul>
                <blockquote><strong>Variante « revenu net hôtel » :</strong> si l'on veut le montant <em>après commission partenaire</em>, multiplier chaque ligne par <code>(1 − commission/100)</code> du contrat. La version ci-dessus calcule le revenu <strong>brut</strong> (celui demandé par l'énoncé : nuits × prix de base).</blockquote>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Singleton DBConnection (utils)",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 — Compléter la classe <code>DBConnection</code></strong> (package utils) pour implémenter le <strong>Singleton</strong> : la base MySQL <code>channel_manager_bd</code> (localhost:3306, root, pilote <code>com.mysql.cj.jdbc.Driver</code>) ne doit être connectée <strong>qu'une seule fois</strong>, même si plusieurs DAO demandent une connexion.",
              correction: `
                <h4>✅ Classe DBConnection complète</h4>
                <pre>package com.channelmanager.utils;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    // ----- Constantes de connexion -----
    private static final String URL      = "jdbc:mysql://localhost:3306/channel_manager_bd";
    private static final String USER     = "root";
    private static final String PASSWORD = "";
    private static final String DRIVER   = "com.mysql.cj.jdbc.Driver";

    // ----- Instance unique + connexion partagée -----
    private static Connection instance = null;

    // ----- Constructeur PRIVÉ : empêche toute instanciation externe -----
    private DBConnection() {
        try {
            Class.forName(DRIVER);                       // charge le pilote JDBC
            instance = DriverManager.getConnection(URL, USER, PASSWORD);
        } catch (Exception e) {
            throw new RuntimeException("Connexion MySQL impossible", e);
        }
    }

    // ----- Point d'accès global : crée l'instance au 1er appel -----
    public static Connection getInstance() throws SQLException {
        if (instance == null || instance.isClosed()) {
            new DBConnection();
        }
        return instance;
    }
}</pre>
                <h4>Les 3 ingrédients du Singleton (à citer)</h4>
                <ol>
                  <li><strong>Constructeur privé</strong> → impossible de faire <code>new DBConnection()</code> depuis les DAO.</li>
                  <li><strong>Attribut statique privé</strong> <code>instance</code> → une seule copie en mémoire.</li>
                  <li><strong>Méthode statique d'accès</strong> <code>getInstance()</code> → création paresseuse au premier appel, puis réutilisation de la <strong>même</strong> connexion par tous les DAO.</li>
                </ol>
                <div class="tip">🧠 <strong>Robustesse :</strong> on re-crée la connexion si elle a été fermée/cassée (<code>instance.isClosed()</code>). En contexte multithread réel, on sécuriserait <code>getInstance()</code> par <code>synchronized</code> ou le motif « holder statique ». Le sujet alterne les noms de packages (<code>com.hotelmanager</code> / <code>com.channelmanager</code>) : garder la cohérence avec le squelette fourni.</div>
              `,
            },
            {
              id: "q06",
              label: "Q06",
              title: "HotelDAO : save() et findAll() en JDBC",
              status: "done",
              images: [],
              statement:
                "<strong>Q06 — Compléter <code>HotelDAO.save()</code> et <code>HotelDAO.findAll()</code></strong> en suivant les bonnes pratiques JDBC : <code>PreparedStatement</code>, récupération des clés générées, mapping <code>ResultSet</code> → objet métier, gestion propre des ressources. Table : <code>hotel(id_hotel, nom_hotel, categorie, statut, nom_chaine)</code>.",
              correction: `
                <h4>✅ save() — insertion avec clé générée récupérée</h4>
                <pre>public void save(Hotel hotel) {
    PreparedStatement pst = null;
    ResultSet rs = null;
    String sql = "INSERT INTO hotel (nom_hotel, categorie, statut, nom_chaine) "
               + "VALUES (?, ?, ?, ?)";
    try {
        pst = DBConnection.getInstance()
                .prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
        pst.setString(1, hotel.getNomHotel());
        pst.setString(2, hotel.getCategorie());
        pst.setString(3, hotel.getStatut());
        pst.setString(4, hotel.getChaine());
        pst.executeUpdate();

        // Récupérer l'id auto-généré et le remettre dans l'entité
        rs = pst.getGeneratedKeys();
        if (rs.next()) {
            hotel.setIdHotel(rs.getInt(1));
        }
    } catch (Exception e) {
        e.printStackTrace();
    } finally {
        try {
            if (rs != null) rs.close();
            if (pst != null) pst.close();
        } catch (Exception e) { e.printStackTrace(); }
    }
}</pre>
                <h4>✅ findAll() — lecture et mapping ResultSet → Hotel</h4>
                <pre>public List&lt;Hotel&gt; findAll() {
    List&lt;Hotel&gt; list = new ArrayList&lt;&gt;();
    PreparedStatement pst = null;
    ResultSet rs = null;

    String sql = "SELECT id_hotel, nom_hotel, categorie, statut, nom_chaine "
               + "FROM hotel";
    try {
        pst = DBConnection.getInstance().prepareStatement(sql);
        rs = pst.executeQuery();
        while (rs.next()) {                    // une ligne = un Hotel
            Hotel h = new Hotel();
            h.setIdHotel(rs.getInt("id_hotel"));
            h.setNomHotel(rs.getString("nom_hotel"));
            h.setCategorie(rs.getString("categorie"));
            h.setStatut(rs.getString("statut"));
            h.setChaine(rs.getString("nom_chaine"));
            list.add(h);
        }
    } catch (Exception e) {
        e.printStackTrace();
    } finally {
        try {
            if (rs != null) rs.close();
            if (pst != null) pst.close();
        } catch (Exception e) { e.printStackTrace(); }
    }
    return list;
}</pre>
                <h4>Pourquoi ces bonnes pratiques ?</h4>
                <ul>
                  <li><strong>PreparedStatement + <code>?</code></strong> : protection contre les <strong>injections SQL</strong> et réutilisation du plan d'exécution.</li>
                  <li><strong><code>RETURN_GENERATED_KEYS</code></strong> : on récupère l'<code>id_hotel</code> auto-incrémenté pour lier ensuite types de chambres, contrats… à cet hôtel.</li>
                  <li><strong>Fermeture des ressources</strong> (<code>ResultSet</code>, <code>PreparedStatement</code>) dans <code>finally</code> — version moderne : <em>try-with-resources</em> <code>try (PreparedStatement pst = …) { … }</code> qui ferme automatiquement.</li>
                  <li><strong>Mapping ligne par ligne</strong> vers l'entité <code>Hotel</code> : la couche DAO parle « objets », la couche service ne voit jamais le SQL.</li>
                </ul>
              `,
            },
            {
              id: "q07",
              label: "Q07",
              title: "Compléter MainApp (programme principal de test)",
              status: "done",
              images: [],
              statement:
                "<strong>Q07 — Compléter <code>MainApp.main()</code></strong> : créer et sauvegarder un hôtel (« Grand Palace », 5*, Open, LuxuryChain), un type de chambre STD (capacités {1,3,1,2,1,2,0,1}), tester <code>capaciteChambreOk</code> (2A/1E/1B) et les combinaisons, créer un arrangement LPD + un plan tarifaire (200/100/50), un partenaire Booking.com, un contrat (commission 15, EUR, aujourd'hui → +3 mois), une réservation « Mohamed ETTOUNSI » (2A/1E/0B, 01/01/2025 → 31/12/2025, Terminée), puis calculer et afficher le revenu.",
              correction: `
                <h4>✅ Corps de main() à compléter (après la création des DAO/services)</h4>
                <pre>// ---------- 1) Hôtel de test ----------
Hotel hotel = new Hotel();
hotel.setNomHotel("Grand Palace");
hotel.setCategorie("5*");
hotel.setStatut("Open");
hotel.setChaine("LuxuryChain");
hotelDAO.save(hotel);                       // id généré récupéré

// ---------- 2) Type de chambre STD ----------
TypeChambre typeSTD = new TypeChambre();
typeSTD.setCodeOTA("STD");
typeSTD.setNomTypeChambre("Chambre Standard");
typeSTD.setCapacites(new int[]{1, 3, 1, 2, 1, 2, 0, 1});
typeSTD.setHotel(hotel);
typeDAO.save(typeSTD);

// ---------- 3) Tests des méthodes métier ----------
boolean ok = typeChambreService.capaciteChambreOk(typeSTD, 2, 1, 1);
System.out.println("2 adultes, 1 enfant, 1 bébé acceptés ? " + ok);

List&lt;int[]&gt; combos = typeChambreService
        .combinaisonsOccupationChambre(typeSTD);
System.out.println("Combinaisons possibles :");
for (int[] c : combos) {
    System.out.println("  (" + c[0] + " adultes, " + c[1]
                     + " enfants, " + c[2] + " bébés)");
}

// ---------- 4) Arrangement LPD + plan tarifaire ----------
Arrangement arrLPD = new Arrangement();
arrLPD.setNomArrangement("LPD");
arrangementDAO.save(arrLPD);

PlanTarifaire plan = new PlanTarifaire();
plan.setPrixBaseAdulte(200);
plan.setPrixBaseEnfant(100);
plan.setPrixBaseBebe(50);
plan.setArrangement(arrLPD);
plan.setTypeChambre(typeSTD);
planDAO.save(plan);

// ---------- 5) Partenaire + contrat ----------
Partenaire booking = new Partenaire();
booking.setNomPartenaire("Booking.com");
partenaireDAO.save(booking);

Contrat contrat = new Contrat();
contrat.setDateDebut(LocalDate.now());
contrat.setDateFin(LocalDate.now().plusMonths(3));
contrat.setCommission(15);
contrat.setDevise("EUR");
contrat.setHotel(hotel);
contrat.setPartenaire(booking);
contrat.getPlansTarifaires().add(plan);     // lier le plan au contrat
contratDAO.save(contrat);

// ---------- 6) Réservation ----------
Reservation resa = new Reservation();
resa.setNomClient("Mohamed ETTOUNSI");
resa.setNbAdultes(2);
resa.setNbEnfants(1);
resa.setNbBebes(0);
resa.setDateDebut(LocalDate.of(2025, 1, 1));
resa.setDateFin(LocalDate.of(2025, 12, 31));
resa.setEtatReservation("Terminée");
resa.setArrangement(arrLPD);
resa.setContrat(contrat);
reservationDAO.save(resa);

// ---------- 7) Revenu total de l'hôtel ----------
double revenu = hotelService.calculerRevenuTotal(
        hotel, reservationDAO.findAll());
System.out.println("Revenu total de l'hôtel : " + revenu + " EUR");</pre>
                <h4>Résultats attendus (affichages)</h4>
                <ul>
                  <li><strong>Test capacité :</strong> 2 adultes + 1 enfant + 1 bébé = 4 personnes &gt; capacité totale max (3) → <code>false</code> (cf. Q02).</li>
                  <li><strong>Combinaisons :</strong> (1,1,0), (1,1,1), (1,2,0), (2,1,0) — les 4 triplets du tableau Q03.</li>
                  <li><strong>Revenu :</strong> prix par nuit = 2×200 + 1×100 + 0×50 = <strong>500</strong> ; nuits du 01/01/2025 au 31/12/2025 = <strong>364</strong> → revenu brut = 500 × 364 = <strong>182 000</strong> (affiché dans la console, avant déduction de la commission de 15 %).</li>
                </ul>
                <div class="tip">🧠 <strong>Ordre imposé par les clés étrangères :</strong> hôtel → type de chambre → arrangement/plan → partenaire → contrat (lié au plan) → réservation. Sauvegarder dans cet ordre, sinon violation de contrainte FK.</div>
              `,
            },
          ],
        },
        {
          id: "oo",
          title: "B1.2 · Améliorations orientées objet (QCM justifiés)",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Réduire la duplication des notifications après confirmation",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 — Plusieurs modules envoient des notifications après la confirmation d'une réservation ; chaque service duplique la même logique.</strong> Quelle solution OO réduit la duplication tout en permettant l'évolution des types de notification ? A. Copier le code · B. Classe abstraite <code>BaseNotificationHandler</code> · C. Des <code>if</code> dans ReservationService · D. Méthodes statiques.",
              correction: `
                <h4>✅ Réponse : B — classe abstraite + méthode template</h4>
                <blockquote>On factorise le <strong>squelette commun</strong> (préparer → envoyer → journaliser) dans une classe abstraite <code>BaseNotificationHandler</code> ; chaque type de notification (email client, SMS, webhook OTA…) hérite et ne fournit que la partie variable via une méthode abstraite.</blockquote>
                <pre>public abstract class BaseNotificationHandler {
    // Squelette FIXE : même enchaînement pour toutes les notifications
    public final void envoyer(Reservation r) {
        valider(r);
        String messageAdapter = construireMessage(r);   // ← variable
        transmettre(messageAdapter);                    // ← variable
        journaliser(r);                                  // trace commune
    }
    protected abstract String construireMessage(Reservation r);
    protected abstract void transmettre(String message);
    // …valider() et journaliser() : implémentées une seule fois ici…
}

public class EmailClientHandler extends BaseNotificationHandler {
    protected String construireMessage(Reservation r) {
        return "Bonséjour " + r.getNomClient() + ", réservation "
             + r.getIdReservation() + " confirmée.";
    }
    protected void transmettre(String m) { /* SMTP */ }
}
// Idem : SmsHandler, WebhookOtaHandler…</pre>
                <h4>Pourquoi pas les autres ?</h4>
                <ul>
                  <li><strong>A (copier-coller) :</strong> duplication maximale — chaque correction doit être répétée partout (maintenance cauchemardesque).</li>
                  <li><strong>C (des if dans ReservationService) :</strong> le service devient un « god class » qui grossit à chaque nouveau canal ; violation du principe <em>Open/Closed</em>.</li>
                  <li><strong>D (méthodes statiques) :</strong> pas de polymorphisme possible → impossible de substituer un canal à un autre ni de tester facilement (mocks).</li>
                </ul>
                <p>Avec <strong>B</strong>, ajouter un canal (ex. notification WhatsApp) = créer une nouvelle sous-classe, <strong>sans modifier</strong> le code existant.</p>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Plusieurs modes de calcul tarifaire sans modifier l'existant",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 — Le Channel Manager doit supporter plusieurs modes de calcul tarifaire</strong> (standard, partenaire, haute saison, promotionnel) ; aujourd'hui le calcul est codé dans un service via des conditions. Quelle approche intègre de nouvelles stratégies <strong>sans modifier le code existant</strong> ? A. Ajouter des if · B. Interface <code>TarifStrategy</code> · C. Champ <code>typeTarif</code> · D. Réécrire PlanTarifaire.",
              correction: `
                <h4>✅ Réponse : B — le patron Strategy (stratégie)</h4>
                <blockquote>On extrait le calcul dans une <strong>interface</strong> <code>TarifStrategy</code> ; chaque mode tarifaire devient une classe qui l'implémente. Le service reçoit la stratégie à utiliser : ajouter un tarif = ajouter une classe, <strong>zéro modification</strong> du service (principe Open/Closed).</blockquote>
                <pre>public interface TarifStrategy {
    double calculerPrix(PlanTarifaire plan, Reservation r, long nuits);
}

public class TarifStandard implements TarifStrategy {
    public double calculerPrix(PlanTarifaire p, Reservation r, long nuits) {
        return nuits * (r.getNbAdultes()*p.getPrixBaseAdulte()
                      + r.getNbEnfants()*p.getPrixBaseEnfant()
                      + r.getNbBebes()*p.getPrixBaseBebe());
    }
}

public class TarifHauteSaison implements TarifStrategy {
    private static final double MAJORATION = 1.30;   // +30 %
    public double calculerPrix(PlanTarifaire p, Reservation r, long nuits) {
        return new TarifStandard().calculerPrix(p, r, nuits) * MAJORATION;
    }
}
// + TarifPartenaire (remise commission), TarifPromotionnel (-20 % code promo)…

// Côté service : injection de la stratégie choisie
public class ReservationService {
    private TarifStrategy strategie;                 // injectée / configurée
    public double prixFinal(Reservation r, long nuits) {
        return strategie.calculerPrix(planDe(r), r, nuits);
    }
}</pre>
                <h4>Pourquoi pas les autres ?</h4>
                <ul>
                  <li><strong>A (if supplémentaires) :</strong> chaque nouveau tarif impose de modifier (et retester) le service → risque de régression, couplage fort.</li>
                  <li><strong>C (champ typeTarif) :</strong> un simple drapeau ne factorise rien : il faudra quand même des <code>if/switch</code> sur sa valeur partout où le prix est calculé.</li>
                  <li><strong>D (réécrire PlanTarifaire) :</strong> solution destructive — perte du code testé, aucun gain de conception.</li>
                </ul>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Imposer un contrat commun à tous les DAO",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 — Tous les DAO doivent fournir au minimum : <code>save()</code>, <code>findById()</code>, <code>findAll()</code>, <code>update()</code>, <code>delete()</code>.</strong> Quelle solution orientée interface est la plus cohérente et évolutive ? A. Copier-coller · B. Interface générique <code>GenericDAO&lt;T&gt;</code> · C. Méthodes dans DBConnection · D. Uniquement dans HotelDAO.",
              correction: `
                <h4>✅ Réponse : B — interface générique GenericDAO&lt;T&gt;</h4>
                <blockquote>Une interface <strong>générique paramétrée par le type d'entité</strong> impose le même contrat à tous les DAO, une seule fois, et reste vérifiable par le compilateur.</blockquote>
                <pre>public interface GenericDAO&lt;T&gt; {
    void save(T entite);
    T findById(int id);
    List&lt;T&gt; findAll();
    void update(T entite);
    void delete(int id);
}

public class HotelDAO implements GenericDAO&lt;Hotel&gt; {
    public void save(Hotel h)          { /* INSERT INTO hotel … */ }
    public Hotel findById(int id)      { /* SELECT … WHERE id_hotel = ? */ }
    public List&lt;Hotel&gt; findAll()       { /* voir Q06 */ }
    public void update(Hotel h)        { /* UPDATE hotel SET … WHERE id_hotel = ? */ }
    public void delete(int id)         { /* DELETE FROM hotel WHERE id_hotel = ? */ }
}

// Même contrat, autre entité — zéro duplication de conception :
public class ReservationDAO implements GenericDAO&lt;Reservation&gt; { … }</pre>
                <h4>Pourquoi pas les autres ?</h4>
                <ul>
                  <li><strong>A (copier-coller) :</strong> rien ne <em>garantit</em> que chaque DAO implémente les 5 opérations (oubli silencieux possible), et toute évolution du contrat exige de retoucher chaque classe.</li>
                  <li><strong>C (méthodes dans DBConnection) :</strong> confusion des rôles — DBConnection gère la <em>connexion</em>, pas les opérations métier ; couplage maximal.</li>
                  <li><strong>D (uniquement HotelDAO) :</strong> les autres DAO restent sans contrat commun → incohérence de l'architecture.</li>
                </ul>
                <div class="tip">🧠 <strong>Bonus :</strong> on peut même fournir une <strong>implémentation abstraite</strong> <code>BaseDAO&lt;T&gt;</code> (le CRUD JDBC commun via réflexion/JDBC générique) et ne laisser aux sous-classes que le nom de table et le mapping — factorisation complète.</div>
              `,
            },
          ],
        },
      ],
    },

    /* ================= 2. CONDUITE DE PROJET ================= */
    {
      id: "projet",
      num: "2",
      title: "Conduite de projet — Scrum (30 pts)",
      theme: "User Stories, INVEST, événements Scrum, burndown chart",
      points: 30,
      exercises: [
        {
          id: "scrum",
          title: "Agilité Scrum appliquée au Channel Manager",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Rôles Scrum et Definition of Done (plan tarifaire)",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 — User Story : « En tant qu'hôtelier, je veux ajouter un nouveau plan tarifaire dans le système afin de le proposer sur les canaux de distribution ».</strong> a) Qui formule et valide cette US ? b) Qui décide de sa priorité dans le Product Backlog ? c) Proposer une Definition of Done adaptée.",
              correction: `
                <h4>✅ a) & b) — Le Product Owner</h4>
                <ul>
                  <li><strong>a.</strong> Le <strong>Product Owner (PO)</strong> : c'est lui qui exprime le besoin métier (avec l'hôtelier/utilisateur), formule la User Story, la valide et définit les critères d'acceptation. Il représente la voix des parties prenantes et maximise la valeur du produit.</li>
                  <li><strong>b.</strong> Toujours le <strong>Product Owner</strong> : il ordonne le Product Backlog (priorités) en fonction de la valeur métier. L'équipe de développement <em>estime</em> l'effort (story points) mais ne décide pas des priorités.</li>
                </ul>
                <h4>✅ c) Definition of Done adaptée à « ajouter un plan tarifaire »</h4>
                <p>Une US est « terminée » (transférable en production) seulement si <strong>toutes</strong> ces cases sont cochées :</p>
                <ul>
                  <li>☐ Fonctionnalité codée (création/modification/suppression d'un plan : prix adulte/enfant/bébé, arrangement, type de chambre).</li>
                  <li>☐ Revue de code par un pair effectuée.</li>
                  <li>☐ Tests unitaires (calcul des prix) et tests d'intégration (persistance en base) verts.</li>
                  <li>☐ Critères d'acceptation de la US validés (ex. un plan créé est visible et sélectionnable dans l'écran des tarifs).</li>
                  <li>☐ Publication simulée vers un canal partenaire de test réussie (pas d'erreur de synchronisation).</li>
                  <li>☐ Documentation utilisateur mise à jour (aide en ligne / guide).</li>
                  <li>☐ Déployée en production sans régression détectée ; validée par le Product Owner.</li>
                </ul>
                <div class="tip">🧠 <strong>Différence clé :</strong> la <em>Definition of Done</em> est un accord <strong>d'équipe</strong> sur la qualité (« quand est-ce fini ? »), alors que les <em>critères d'acceptation</em> décrivent le comportement attendu de <strong>cette</strong> US précise.</div>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Analyser et découper un besoin mal formulé",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 — Besoin initial : « Permettre à l'hôtelier d'avoir une visibilité complète et instantanée sur ses réservations. »</strong> a) Pourquoi ne respecte-t-il pas les critères d'une User Story bien définie ? b) Le découper en au moins trois User Stories cohérentes.",
              correction: `
                <h4>✅ a) Défauts du besoin brut</h4>
                <table>
                  <tr><th>Critère manqué</th><th>Problème</th></tr>
                  <tr><td>Pas de format « En tant que…, je veux…, afin de… »</td><td>L'acteur et le <strong>bénéfice</strong> ne sont pas explicites (« afin de » absent → on ne sait pas <em>pourquoi</em>).</td></tr>
                  <tr><td><strong>Estimable / Petite</strong> (INVEST)</td><td>« Visibilité complète » = énorme périmètre indéfinissable : impossible à estimer en story points ni à livrer en un sprint.</td></tr>
                  <tr><td><strong>Testable</strong></td><td>« Instantanée » et « complète » ne sont pas mesurables : aucun critère d'acceptation vérifiable (une seconde ? une minute ?).</td></tr>
                  <tr><td><strong>Négociable</strong></td><td>Formulé comme une exigence figée plutôt qu'une <em>conversation</em> à enrichir avec l'utilisateur.</td></tr>
                  <tr><td><strong>Valuable</strong></td><td>La valeur métier n'est pas nommée (éviter les overbookings ? répondre plus vite aux clients ?).</td></tr>
                </table>
                <h4>✅ b) Découpage en trois User Stories</h4>
                <ol>
                  <li><strong>US1 — Liste des réservations :</strong> « En tant qu'hôtelier, je veux consulter la liste de mes réservations du jour (client, dates, chambre, statut) <strong>afin de</strong> préparer les arrivées sans ouvrir chaque canal. »</li>
                  <li><strong>US2 — Filtre et recherche :</strong> « En tant qu'hôtelier, je veux filtrer les réservations par statut (En attente, Confirmée, Annulée) et par canal (Booking, Expedia…) <strong>afin de</strong> retrouver rapidement une réservation précise. »</li>
                  <li><strong>US3 — Taux d'occupation temps réel :</strong> « En tant qu'hôtelier, je veux voir le taux d'occupation par type de chambre mis à jour en temps réel <strong>afin d'</strong>éviter les surréservations et d'ajuster mes prix. »</li>
                </ol>
                <blockquote>Chaque US est désormais <strong>petite, estimable et testable</strong> (US1 : la liste s'affiche ; US2 : le filtre renvoie le bon sous-ensemble ; US3 : le taux bouge dès qu'une réservation est créée) et porte sa valeur (« afin de… »).</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Trois User Stories + justification INVEST",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 — Fonctionnalités : F1 Gestion des contrats hôteliers · F2 Gestion des demandes de réservation par un partenaire · F3 Consultation du taux d'occupation.</strong> a) Proposer 3 User Stories (« En tant que…, je veux…, afin de… »). b) Justifier la conformité INVEST de chacune.",
              correction: `
                <h4>✅ a) Les trois User Stories</h4>
                <ul>
                  <li><strong>F1 :</strong> « En tant qu'<strong>administrateur d'hôtel</strong>, je veux <strong>créer un contrat avec un partenaire</strong> (commission, période, plans tarifaires) <strong>afin de</strong> diffuser mes chambres sur ce canal dans des conditions maîtrisées. »</li>
                  <li><strong>F2 :</strong> « En tant que <strong>partenaire (OTA)</strong>, je veux <strong>transmettre une demande de réservation via l'API</strong> du Channel Manager <strong>afin que</strong> ma disponibilité soit vérifiée et la réservation créée automatiquement. »</li>
                  <li><strong>F3 :</strong> « En tant qu'<strong>hôtelier</strong>, je veux <strong>consulter le taux d'occupation</strong> de mes chambres par période <strong>afin d'</strong>ajuster mes tarifs et d'anticiper les pics d'activité. »</li>
                </ul>
                <h4>✅ b) Conformité INVEST</h4>
                <table>
                  <tr><th>Critère</th><th>F1 — Contrat</th><th>F2 — Réservation OTA</th><th>F3 — Taux d'occupation</th></tr>
                  <tr><td><strong>I</strong>ndépendante</td><td>Créable sans F2/F3 (un contrat existe avant toute réservation).</td><td>Testable avec un contrat pré-existant de test ; ne dépend pas de F3.</td><td>Calculable à partir des réservations existantes, sans F1/F2.</td></tr>
                  <tr><td><strong>N</strong>égociable</td><td>Les champs du contrat se discutent (commission fixe ou par tranche…). </td><td>Le format d'échange (REST/JSON) se négocie avec l'OTA.</td><td>La présentation (courbe/barres) est négociable.</td></tr>
                  <tr><td><strong>V</strong>alorisée</td><td>Valeur : ouvrir un nouveau canal de vente.</td><td>Valeur : automatiser les ventes et supprimer la double saisie.</td><td>Valeur : piloter les prix (yield management).</td></tr>
                  <tr><td><strong>E</strong>stimable</td><td>Petit formulaire + règles connues (5 pts).</td><td>API documentée, effort maîtrisable (8 pts).</td><td>Requête d'agrégation simple (3 pts).</td></tr>
                  <tr><td><strong>S</strong>mall (petite)</td><td>Livrable en un sprint.</td><td>Livrable en un sprint (MVP sans paiement).</td><td>Livrable en quelques jours.</td></tr>
                  <tr><td><strong>T</strong>estable</td><td>CA : contrat créé → visible en liste avec ses plans.</td><td>CA : demande valide → réservation « En attente » créée, stock décrémenté.</td><td>CA : taux = chambres vendues / disponibles, vérifiable sur données connues.</td></tr>
                </table>
                <div class="tip">🧠 <strong>Méthode express le jour J :</strong> pour chaque US, écrire la phrase au format imposé, puis passer les 6 lettres INVEST une à une avec une justification <em>concrète</em> (pas « oui/non » sec).</div>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Les quatre événements Scrum (cas « Gestion des réservations »)",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 — L'équipe travaille sur l'itération incluant « Gestion des réservations ».</strong> Décrire le rôle et l'objectif des quatre événements Scrum : participants, durée/fréquence, acteur décideur, exemple concret lié à la fonctionnalité.",
              correction: `
                <h4>✅ Les 4 événements dans le contexte « Gestion des réservations »</h4>
                <table>
                  <tr><th>Événement</th><th>Participants</th><th>Durée / fréquence</th><th>Acteur décideur</th><th>Exemple concret (réservations)</th></tr>
                  <tr><td><strong>Sprint Planning</strong></td><td>Product Owner, Scrum Master, Équipe de développement</td><td>Max 8 h pour un sprint d'1 mois (au début du sprint, proportionnellement moins : ~4 h pour 2 semaines)</td><td>L'équipe décide du <em>comment</em> ; le PO propose le <em>quoi</em> (Sprint Goal)</td><td>Lancement du sprint « Gestion des réservations » : le PO présente les US priorisées (créer une réservation via OTA, annuler selon politique…), l'équipe estime et sélectionne ce qui tient dans la capacité, puis découpe les tâches techniques (API, vérification stock, diffusion OTA).</td></tr>
                  <tr><td><strong>Daily Scrum</strong></td><td>Équipe de développement (+ Scrum Master si utile)</td><td>15 minutes, chaque jour ouvré, à heure fixe</td><td>L'équipe (auto-organisée)</td><td>Chacun répond : fait hier / prévu aujourd'hui / obstacle. Ex. « Hier j'ai fini le contrôle de disponibilité ; aujourd'hui je branche la diffusion du stock vers Expedia ; obstacle : l'API Booking de test ne répond pas » → le SM aide à lever le blocage.</td></tr>
                  <tr><td><strong>Sprint Review</strong></td><td>PO, équipe, Scrum Master, parties prenantes (hôteliers pilotes, partenaires)</td><td>Max 4 h pour 1 mois (proportionnel : ~2 h / 2 semaines, en fin de sprint)</td><td>Le PO (valide/conforme ou non)</td><td><strong>Démo</strong> d'une réservation réelle créée via Booking : disponibilité vérifiée, prix calculé, stock mis à jour sur Expedia en temps réel. Les hôteliers donnent leur retour ; le PO ajuste le Product Backlog (ex. ajouter l'alerte no-show).</td></tr>
                  <tr><td><strong>Sprint Retrospective</strong></td><td>Équipe de développement, PO, Scrum Master</td><td>Max 3 h pour 1 mois (proportionnel, après la Review)</td><td>L'équipe (collectivement)</td><td>Amélioration continue : « les tests de l'API OTA étaient lents → passer sur des mocks ; les annulations testées trop tard → les traiter dès le jour 2 du prochain sprint ». Un plan d'actions concret est inscrit en tête du prochain sprint.</td></tr>
                </table>
                <blockquote><strong>Rôles express :</strong> le <strong>PO</strong> maximise la valeur (quoi), le <strong>Scrum Master</strong> sert l'équipe et lève les obstacles, l'<strong>équipe de développement</strong> livre l'incrément fini (comment). Tous les événements servent les trois piliers Scrum : <em>transparence, inspection, adaptation</em>.</blockquote>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Burndown chart : ajout de 10 points en plein sprint",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 — Sprint 3 estimé à 40 story points. À mi-sprint, 25 points sont terminés, mais 10 points supplémentaires sont ajoutés</strong> (changement de spécifications du partenaire Airbnb). a) Comment est-ce représenté visuellement sur le burndown chart ? b) Est-ce un échec du sprint ? c) Comment l'équipe doit-elle réagir ?",
              correction: `
                <h4>✅ a) Représentation visuelle</h4>
                <p>Le burndown représente le <strong>travail restant</strong> (axe vertical) en fonction du temps (axe horizontal), avec la ligne idéale en diagonale.</p>
                <ul>
                  <li>Départ : 40 pts restants. À mi-sprint : 25 pts faits → <strong>15 pts restants</strong> (la courbe est alors <em>sous</em> la ligne idéale : l'équipe est en avance ✓).</li>
                  <li>Ajout de 10 pts : le total à faire passe de 40 à <strong>50 pts</strong> → le travail restant <strong>remonte brutalement de 15 à 25 pts</strong> : on voit un <strong>segment vertical ascendant</strong> (un « saut ») au milieu du graphique, et la courbe repasse <em>au-dessus</em> de la ligne idéale.</li>
                </ul>
                <pre>Restant
 40 ┤●╲
    │  ╲        · · · ligne idéale (40→0)
 25 ┤···╲····●●●● ← après ajout : 25 restants (25 faits + 10 nouveaux − …)
 15 ┤····╲●●↑↑↑│  ↑ saut vertical = +10 pts (Airbnb)
    └──────────────▶ Temps (mi-sprint au centre)</pre>
                <h4>✅ b) Est-ce un échec du sprint ?</h4>
                <p><strong>Pas automatiquement.</strong> Un sprint n'échoue que si le <strong>Sprint Goal</strong> n'est pas atteint. Si l'équipe absorbe l'ajout et livre l'objectif, le sprint est un succès. En revanche, si elle doit abandonner des items <em>du goal initial</em> ou livrer un incrément incomplet/non testé, c'est un échec. Le vrai problème est la <strong>stabilité du sprint</strong> : Scrum déconseille de modifier le Sprint Backlog en cours de route (sauf accord entre PO et équipe si le goal n'est pas menacé).</p>
                <h4>✅ c) Réaction de l'équipe</h4>
                <ol>
                  <li><strong>Transparence :</strong> visibiliser immédiatement l'ajout sur le burndown et en parler en Daily (PO + équipe).</li>
                  <li><strong>Décider avec le PO :</strong> l'ajout Airbnb est-il indispensable <em>maintenant</em> ? Options : l'accepter en <strong>remplaçant</strong> des items de même valeur déjà planifiés, ou le <strong>reporter au sprint suivant</strong> (solution la plus saine).</li>
                  <li>Si accepté : <strong>ré-estimer</strong> l'effort réel, rééquilibrer le scope en protégeant le Sprint Goal, et suivre la nouvelle trajectoire (la vélocité prévisionnelle augmente, le burnup/burndown reste honnête).</li>
                  <li>Ne jamais sacrifier la qualité (tests, DoD) pour « rentrer » les 10 points : mieux vaut livrer moins, mais fini.</li>
                </ol>
                <div class="tip">🧠 <strong>La phrase modèle :</strong> « Un saut ascendant dans le burndown = ajout de scope en cours de sprint ; ce n'est un échec que si le Sprint Goal est manqué. La bonne réaction : transparence + décision PO/équipe + protéger l'objectif et la qualité. »</div>
              `,
            },
          ],
        },
      ],
    },

    /* ================= 3. BASE DE DONNÉES ================= */
    {
      id: "bdd",
      num: "3",
      title: "Base de données — SQL / PL-SQL / NoSQL (40 pts)",
      theme: "Requêtes sur le modèle relationnel + collections MongoDB",
      points: 40,
      exercises: [
        {
          id: "sql",
          title: "A · Requêtes SQL",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Top 3 des chaînes hôtelières (plus d'hôtels)",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 (SQL) — Trouver les noms des trois plus grandes chaînes hôtelières ayant le plus d'hôtels</strong> (utiliser la jointure). Modèle : <code>Chaine_hoteliere(id_chaine, nom_chaine)</code>, <code>Hotel(…, #id_chaine)</code>.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>SELECT c.nom_chaine,
       COUNT(h.id_hotel) AS nb_hotels
FROM   Chaine_hoteliere c
JOIN   Hotel h ON h.id_chaine = c.id_chaine
GROUP BY c.nom_chaine
ORDER BY nb_hotels DESC
FETCH FIRST 3 ROWS ONLY;      -- variante MySQL : LIMIT 3</pre>
                <h4>Lecture de la requête</h4>
                <ul>
                  <li><code>JOIN … ON h.id_chaine = c.id_chaine</code> : relie chaque hôtel à sa chaîne (la jointure demandée).</li>
                  <li><code>GROUP BY c.nom_chaine</code> + <code>COUNT(*)</code> : on compte les hôtels <strong>par chaîne</strong>.</li>
                  <li><code>ORDER BY nb_hotels DESC</code> puis <code>FETCH FIRST 3 ROWS ONLY</code> : on garde le podium.</li>
                </ul>
                <blockquote>Remarque : si deux chaînes sont ex aequo à la 3ᵉ place, <code>FETCH FIRST 3 ROWS WITH TIES</code> (Oracle/PostgreSQL) renverra les ex aequo — à mentionner si le correcteur est pointilleux.</blockquote>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Hôtels collaborant avec au moins 3 partenaires",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 (SQL) — Trouver les noms des hôtels qui collaborent avec au moins trois partenaires différents.</strong> Un contrat relie un hôtel à un partenaire : <code>Contrat(…, #id_hotel, #id_partenaire)</code>.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>SELECT h.nom_hotel
FROM   Hotel h
JOIN   Contrat ct ON ct.id_hotel = h.id_hotel
GROUP BY h.id_hotel, h.nom_hotel
HAVING COUNT(DISTINCT ct.id_partenaire) &gt;= 3;</pre>
                <h4>Points clés</h4>
                <ul>
                  <li>La <strong>jointure Hotel → Contrat</strong> énumère, pour chaque hôtel, tous ses contrats (donc tous ses partenaires).</li>
                  <li><code>COUNT(DISTINCT ct.id_partenaire)</code> : on compte les partenaires <strong>différents</strong> — un hôtel peut avoir plusieurs contrats avec le même partenaire (plusieurs périodes), il ne doit compter qu'<strong>une</strong> fois.</li>
                  <li><code>HAVING … &gt;= 3</code> filtre les groupes <strong>après</strong> agrégation (c'est <code>WHERE</code> qui filtre les lignes avant agrégation).</li>
                </ul>
                <div class="tip">🧠 <strong>Classique d'examen :</strong> dès qu'une question dit « au moins N … différents », penser directement à <code>GROUP BY + HAVING COUNT(DISTINCT …)</code>.</div>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Nombre de chambres physiques adaptées à 2A + 1E + 1B",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 (SQL) — Trouver le nombre de chambres physiques dont le type permet d'accueillir au moins 2 adultes, 1 enfant et 1 bébé</strong> (utiliser la jointure). Tables : <code>Chambre(id_chambre, nom_chambre, #id_type_chambre)</code>, <code>Type_chambre(…, capacite_max_adultes, capacite_max_enfants, capacite_max_bebes, capacite_max_totale, …)</code>.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>SELECT COUNT(*) AS nb_chambres_compatibles
FROM   Chambre ch
JOIN   Type_chambre tc
       ON tc.id_type_chambre = ch.id_type_chambre
WHERE  tc.capacite_max_adultes  &gt;= 2
  AND  tc.capacite_max_enfants  &gt;= 1
  AND  tc.capacite_max_bebes    &gt;= 1
  AND  tc.capacite_max_totale   &gt;= 4;   -- 2 + 1 + 1 personnes</pre>
                <h4>Lecture</h4>
                <ul>
                  <li>On compte des <strong>chambres physiques</strong> (<code>Chambre</code>) — pas des types : la jointure remonte du type de chaque chambre vers ses capacités, et chaque chambre physique hérite du verdict.</li>
                  <li><strong>Les maxima par catégorie</strong> doivent couvrir la demande : adultes ≥ 2, enfants ≥ 1, bébés ≥ 1.</li>
                  <li><strong>La borne totale</strong> (≥ 4) est indispensable : les maxima par catégorie peuvent être satisfaits séparément (2A, 1E, 1B) alors que le <code>capacite_max_totale</code> du type (ex. 3) interdit d'y loger les 4 personnes ensemble.</li>
                </ul>
                <blockquote>À noter : on raisonne en « le type <em>peut</em> accueillir cette composition » (capacités <strong>max</strong>) ; les minima ne concernent pas cette question.</blockquote>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Revenu total par partenaire (2025, décroissant)",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 (SQL) — Calculer et afficher le revenu total par nom de partenaire pour l'année 2025</strong>, trié par ordre décroissant. Hypothèses : prix de base = par pax / par nuitée / par arrangement ; revenu = nuits × prix, pour les réservations d'état « Terminée » uniquement.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>SELECT p.nom_partenaire,
       SUM( (r.date_fin - r.date_debut)
          * ( r.nbre_adultes * pt.prix_base_adulte
            + r.nbre_enfants * pt.prix_base_enfant
            + r.nbre_bebes   * pt.prix_base_bebe ) ) AS revenu_total
FROM       Reservation r
JOIN       Contrat       ct  ON ct.id_contrat       = r.id_contrat
JOIN       Partenaire    p   ON p.id_partenaire     = ct.id_partenaire
JOIN       Contrats_tarifs ctrt ON ctrt.id_contrat  = ct.id_contrat
JOIN       Plan_tarifaire pt ON pt.id_plan_tarifaire = ctrt.id_plan_tarifaire
                            AND pt.id_arrangement   = r.id_arrangement
WHERE      r.etat_reservation = 'Terminée'
  AND      EXTRACT(YEAR FROM r.date_debut) = 2025
GROUP BY   p.nom_partenaire
ORDER BY   revenu_total DESC;</pre>
                <h4>Lecture (formule de revenu de l'énoncé)</h4>
                <ul>
                  <li><strong>Chaîne de jointures :</strong> Réservation → Contrat (retrouve le partenaire) → Contrats_tarifs → Plan_tarifaire <em>de l'arrangement de la réservation</em> (prix applicables).</li>
                  <li><strong>Prix d'une nuitée</strong> = adultes×prix adulte + enfants×prix enfant + bébés×prix bébé ; <strong>multiplié par les nuits</strong> <code>(date_fin − date_debut)</code>.</li>
                  <li><code>WHERE etat = 'Terminée'</code> + année 2025 ; <code>GROUP BY partenaire</code> + <code>SUM</code> ; tri décroissant.</li>
                </ul>
                <blockquote><strong>Variante MySQL :</strong> <code>DATEDIFF(r.date_fin, r.date_debut)</code> pour les nuits et <code>YEAR(r.date_debut)</code> pour l'année. <strong>Revenu net hôtel</strong> : multiplier chaque ligne par <code>(1 − ct.commission/100)</code> (la commission est un % du revenu revenant au partenaire).</blockquote>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Hôtels « All Inclusive » mais jamais « Demi Pension » (ensembliste)",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 (SQL) — Lister les hôtels ayant accueilli au moins un résident en arrangement « All Inclusive » et aucun résident en « Demi Pension »</strong> (utiliser le(s) opérateur(s) ensembliste(s)).",
              correction: `
                <h4>✅ Requête avec EXCEPT (standard SQL / Oracle : MINUS)</h4>
                <pre>SELECT h.nom_hotel
FROM   Hotel h
JOIN   Contrat ct    ON ct.id_hotel = h.id_hotel
JOIN   Reservation r ON r.id_contrat = ct.id_contrat
JOIN   Arrangement a ON a.id_arrangement = r.id_arrangement
WHERE  a.nom_arrangement = 'All Inclusive'

EXCEPT   -- Oracle : MINUS

SELECT h.nom_hotel
FROM   Hotel h
JOIN   Contrat ct    ON ct.id_hotel = h.id_hotel
JOIN   Reservation r ON r.id_contrat = ct.id_contrat
JOIN   Arrangement a ON a.id_arrangement = r.id_arrangement
WHERE  a.nom_arrangement = 'Demi Pension';</pre>
                <h4>Lecture</h4>
                <ul>
                  <li><strong>Ensemble 1</strong> : hôtels ayant <em>au moins une</em> réservation All Inclusive (ensemble des noms).</li>
                  <li><strong>Ensemble 2</strong> : hôtels ayant <em>au moins une</em> réservation Demi Pension.</li>
                  <li><strong><code>EXCEPT</code></strong> = « ensemble 1 privé de l'ensemble 2 » : il reste exactement les hôtels All Inclusive <strong>et jamais</strong> Demi Pension. (Les deux requêtes doivent retourner le même nombre de colonnes — ici une seule : <code>nom_hotel</code>.)</li>
                </ul>
                <blockquote><strong>Variante portable (sans EXCEPT, ex. MySQL) :</strong> <code>NOT EXISTS</code> — « hôtels All Inclusive pour lesquels il n'existe aucune réservation Demi Pension », avec deux alias sur Reservation/Arrangement. Sémantiquement identique.</blockquote>
              `,
            },
          ],
        },
        {
          id: "plsql",
          title: "B · PL/SQL",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Fonction PL/SQL : prix final d'une chambre pour un partenaire",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 (PL/SQL) — Écrire une fonction cataloguée qui calcule le prix final d'une chambre pour un partenaire</strong> (penser aux exceptions). Le prix final tient compte de la commission du contrat (part du partenaire).",
              correction: `
                <h4>✅ Fonction cataloguée (Oracle PL/SQL)</h4>
                <pre>CREATE OR REPLACE FUNCTION prix_final_contrat (
    p_id_contrat IN NUMBER,
    p_id_plan    IN NUMBER,
    p_nuits      IN NUMBER,
    p_adultes    IN NUMBER,
    p_enfants    IN NUMBER,
    p_bebes      IN NUMBER
) RETURN NUMBER IS
    v_prix_adulte   NUMBER;
    v_prix_enfant   NUMBER;
    v_prix_bebe     NUMBER;
    v_commission    NUMBER;
    v_prix_brut     NUMBER;
    v_prix_final    NUMBER;
    e_parametres_invalides EXCEPTION;
BEGIN
    -- 1) Contrôle des paramètres d'entrée
    IF p_nuits &lt;= 0 OR p_adultes &lt; 0 OR p_enfants &lt; 0 OR p_bebes &lt; 0 THEN
        RAISE e_parametres_invalides;
    END IF;

    -- 2) Récupérer les prix de base du plan tarifaire
    SELECT prix_base_adulte, prix_base_enfant, prix_base_bebe
      INTO v_prix_adulte, v_prix_enfant, v_prix_bebe
      FROM Plan_tarifaire
     WHERE id_plan_tarifaire = p_id_plan;

    -- 3) Récupérer la commission du contrat (et vérifier le lien contrat/plan)
    SELECT ct.commission
      INTO v_commission
      FROM Contrat ct
      JOIN Contrats_tarifs ctrt
        ON ctrt.id_contrat = ct.id_contrat
     WHERE ct.id_contrat = p_id_contrat
       AND ctrt.id_plan_tarifaire = p_id_plan;

    IF v_commission &lt; 0 OR v_commission &gt; 100 THEN
        RAISE e_parametres_invalides;
    END IF;

    -- 4) Prix brut (par pax × nuits), puis prix final net de commission
    v_prix_brut   := p_nuits * (p_adultes * v_prix_adulte
                              + p_enfants * v_prix_enfant
                              + p_bebes   * v_prix_bebe);
    v_prix_final  := v_prix_brut * (1 - v_commission / 100);

    RETURN v_prix_final;

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RAISE_APPLICATION_ERROR(-20001,
            'Contrat ou plan tarifaire introuvable.');
    WHEN e_parametres_invalides THEN
        RAISE_APPLICATION_ERROR(-20002,
            'Paramètres invalides (nuits &gt; 0, pax &gt;= 0, commission 0..100).');
    WHEN TOO_MANY_ROWS THEN
        RAISE_APPLICATION_ERROR(-20003,
            'Doublon de contrat/plan : données incohérentes.');
END prix_final_contrat;
/</pre>
                <h4>Les exceptions demandées (à expliquer)</h4>
                <ul>
                  <li><strong><code>NO_DATA_FOUND</code></strong> : aucun plan/contrat ne correspond aux identifiants → erreur métier claire plutôt qu'un NULL silencieux.</li>
                  <li><strong>Paramètres invalides</strong> (exception personnalisée) : nuits ≤ 0, pax négatifs, commission hors [0,100] → rejet avant tout calcul.</li>
                  <li><strong><code>TOO_MANY_ROWS</code></strong> : le couple contrat/plan devrait être unique dans <code>Contrats_tarifs</code> ; un doublon signale une corruption de données.</li>
                </ul>
                <blockquote><strong>Formule :</strong> prix final = nuits × (adultes×prix<sub>adulte</sub> + enfants×prix<sub>enfant</sub> + bébés×prix<sub>bébé</sub>) × (1 − commission/100). Sans la commission, on obtient le prix brut payé par le client (cf. fonction « prix chambre » de Q01 si l'énoncé est lu en brut : il suffit de retirer l'étape 3/4-net).</blockquote>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Fonction PL/SQL : chiffre d'affaires potentiel hôtel × partenaire",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 (PL/SQL) — Écrire une fonction cataloguée qui calcule le chiffre d'affaires potentiel d'un hôtel pour un partenaire</strong> : somme des revenus (réservations « Terminée », nuits × prix par pax) générés par cet hôtel via ce partenaire sur une période donnée.",
              correction: `
                <h4>✅ Fonction cataloguée</h4>
                <pre>CREATE OR REPLACE FUNCTION ca_potentiel_hotel_partenaire (
    p_id_hotel      IN NUMBER,
    p_id_partenaire IN NUMBER,
    p_debut         IN DATE,
    p_fin           IN DATE
) RETURN NUMBER IS
    v_ca NUMBER := 0;
    v_dummy NUMBER;
    e_parametres_invalides EXCEPTION;
BEGIN
    IF p_id_hotel IS NULL OR p_id_partenaire IS NULL
       OR p_debut IS NULL OR p_fin IS NULL OR p_fin &lt;= p_debut THEN
        RAISE e_parametres_invalides;
    END IF;

    -- Vérifier que l'hôtel et le partenaire existent
    BEGIN
        SELECT 1 INTO v_dummy FROM Hotel WHERE id_hotel = p_id_hotel;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20010, 'Hôtel introuvable.');
    END;
    BEGIN
        SELECT 1 INTO v_dummy FROM Partenaire
         WHERE id_partenaire = p_id_partenaire;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20011, 'Partenaire introuvable.');
    END;

    -- CA = Σ (nuits × prix par pax) des réservations Terminée
    SELECT NVL(SUM( (r.date_fin - r.date_debut)
                  * ( r.nbre_adultes * pt.prix_base_adulte
                    + r.nbre_enfants * pt.prix_base_enfant
                    + r.nbre_bebes   * pt.prix_base_bebe ) ), 0)
      INTO v_ca
      FROM Reservation r
      JOIN Contrat ct          ON ct.id_contrat = r.id_contrat
      JOIN Contrats_tarifs ctrt ON ctrt.id_contrat = ct.id_contrat
      JOIN Plan_tarifaire pt   ON pt.id_plan_tarifaire = ctrt.id_plan_tarifaire
                              AND pt.id_arrangement    = r.id_arrangement
     WHERE ct.id_hotel      = p_id_hotel
       AND ct.id_partenaire = p_id_partenaire
       AND r.etat_reservation = 'Terminée'
       AND r.date_debut &gt;= p_debut
       AND r.date_fin   &lt;= p_fin;

    RETURN v_ca;

EXCEPTION
    WHEN e_parametres_invalides THEN
        RAISE_APPLICATION_ERROR(-20012,
            'Paramètres invalides (ids non nuls, fin &gt; début).');
END ca_potentiel_hotel_partenaire;
/</pre>
                <h4>Lecture</h4>
                <ul>
                  <li>Même formule de revenu que le SQL Q04, mais <strong>filtrée par le couple (hôtel, partenaire)</strong> et bornée par la période <code>[p_debut, p_fin]</code>.</li>
                  <li><code>NVL(SUM(...), 0)</code> : si aucune réservation, le CA vaut <strong>0</strong> (et non NULL) — comportement propre pour un reporting.</li>
                  <li><strong>Exceptions :</strong> paramètres invalides et identifiants inexistants (<code>NO_DATA_FOUND</code>) rejetés avec des messages métier numérotés (<code>RAISE_APPLICATION_ERROR</code>).</li>
                </ul>
                <blockquote><strong>« Potentiel » :</strong> on peut élargir le calcul aux réservations <code>Confirmée</code> + <code>Terminée</code> (CA attendu) — il suffit d'élargir le <code>WHERE</code> sur l'état. L'essentiel pour le correcteur : la formule nuits × prix par pax et la gestion des exceptions.</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "PL/SQL : hôtels de Hammamet avec chambres disponibles (2A + 1E)",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 (PL/SQL) — Lister les hôtels (avec leurs chambres disponibles) pour une demande de réservation de 2 adultes et 1 enfant, au niveau de la ville « Hammamet ».</strong> Une chambre est disponible si son type peut accueillir 2A+1E et si toutes ses chambres physiques ne sont pas déjà réservées sur la période.",
              correction: `
                <h4>✅ Procédure PL/SQL (curseur + contrôle de disponibilité réelle)</h4>
                <pre>CREATE OR REPLACE PROCEDURE chambres_disponibles_hammamet (
    p_debut IN DATE,          -- période demandée (arrivée souhaitée)
    p_fin   IN DATE           -- départ souhaité
) AS
    e_parametres_invalides EXCEPTION;
    -- Nombre de chambres physiques du type / déjà réservées sur la période
    v_nb_chambres   NUMBER;
    v_nb_reservees  NUMBER;
BEGIN
    IF p_debut IS NULL OR p_fin IS NULL OR p_fin &lt;= p_debut THEN
        RAISE e_parametres_invalides;
    END IF;

    FOR rec IN (
        -- Types de Hammamet pouvant accueillir 2 adultes + 1 enfant (3 pers.)
        SELECT h.nom_hotel, tc.id_type_chambre, tc.nom_type_chambre
          FROM Hotel h
          JOIN Type_chambre tc ON tc.id_hotel = h.id_hotel
         WHERE h.ville = 'Hammamet'
           AND tc.capacite_max_adultes &gt;= 2
           AND tc.capacite_max_enfants &gt;= 1
           AND tc.capacite_max_totale  &gt;= 3
         ORDER BY h.nom_hotel, tc.nom_type_chambre
    ) LOOP
        -- Chambres physiques de ce type
        SELECT COUNT(*) INTO v_nb_chambres
          FROM Chambre ch
         WHERE ch.id_type_chambre = rec.id_type_chambre;

        -- Réservations chevauchant la période demandée (actives uniquement)
        SELECT COUNT(*) INTO v_nb_reservees
          FROM Reservation r
          JOIN Contrat ct ON ct.id_contrat = r.id_contrat
          JOIN Contrats_tarifs ctrt ON ctrt.id_contrat = ct.id_contrat
          JOIN Plan_tarifaire pt ON pt.id_plan_tarifaire = ctrt.id_plan_tarifaire
         WHERE pt.id_type_chambre = rec.id_type_chambre
           AND r.etat_reservation IN ('En attente', 'Confirmée')
           AND r.date_debut &lt; p_fin AND r.date_fin &gt; p_debut;

        -- Disponible seulement s'il reste des chambres physiques libres
        IF v_nb_reservees &lt; v_nb_chambres THEN
            DBMS_OUTPUT.PUT_LINE(
                rec.nom_hotel || ' | ' || rec.nom_type_chambre ||
                ' | chambres libres : ' || (v_nb_chambres - v_nb_reservees));
        END IF;
    END LOOP;

EXCEPTION
    WHEN e_parametres_invalides THEN
        RAISE_APPLICATION_ERROR(-20020, 'Période invalide (fin &gt; début requise).');
END chambres_disponibles_hammamet;
/</pre>
                <h4>Les trois contrôles (à expliquer au correcteur)</h4>
                <ol>
                  <li><strong>Capacité du type :</strong> <code>max_adultes ≥ 2</code>, <code>max_enfants ≥ 1</code>, <code>max_totale ≥ 3</code> — le type <em>peut</em> accueillir la demande.</li>
                  <li><strong>Localisation :</strong> <code>h.ville = 'Hammamet'</code>.</li>
                  <li><strong>Disponibilité réelle :</strong> on compare le stock physique du type au nombre de réservations <em>actives chevauchant</em> la période (<code>date_debut &lt; p_fin AND date_fin &gt; p_debut</code>) : s'il reste au moins une chambre libre, le type est proposé.</li>
                </ol>
                <blockquote>Sans dates dans l'énoncé, la version « capacité seule » (étapes 1+2) est acceptée ; la version ci-dessus ajoute le contrôle de stock — c'est ce qui distingue une <em>disponibilité réelle</em> d'une simple compatibilité de capacité.</blockquote>
              `,
            },
          ],
        },
        {
          id: "nosql",
          title: "C · NoSQL — MongoDB",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "MongoDB : hôtels de catégorie ≥ 4",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 (MongoDB) — Rechercher tous les hôtels ayant une catégorie ≥ 4.</strong> Collection <code>hotels</code> : documents avec <code>_id</code>, <code>nom_hotel</code>, <code>categorie</code> (nombre), <code>statut</code>, <code>types_chambres[…]</code>.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>db.hotels.find({ categorie: { $gte: 4 } })</pre>
                <h4>Lecture</h4>
                <ul>
                  <li><code>find()</code> sans projection retourne les documents <strong>complets</strong> des hôtels concernés.</li>
                  <li><code>$gte: 4</code> (« greater than or equal ») compare la valeur numérique du champ <code>categorie</code> — les catégories sont stockées en <strong>entiers</strong> (4, 5) dans les documents fournis, la comparaison numérique est donc directe.</li>
                </ul>
                <blockquote>Sur les données d'exemple : <strong>Hotel du Soleil (5)</strong> et <strong>Hotel Atlantica (4)</strong> sont retournés.</blockquote>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "MongoDB : noms des types de chambres de l'hôtel H001",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 (MongoDB) — Afficher les noms des types de chambres de l'hôtel H001.</strong> Dans les documents, <code>types_chambres</code> est un <strong>tableau de sous-documents</strong> contenant <code>nom_type_chambre</code>.",
              correction: `
                <h4>✅ Requête</h4>
                <pre>db.hotels.find(
  { _id: "H001" },
  { _id: 0, "types_chambres.nom_type_chambre": 1 }
)</pre>
                <h4>Lecture</h4>
                <ul>
                  <li><strong>Filtre</strong> <code>{ _id: "H001" }</code> : l'hôtel visé.</li>
                  <li><strong>Projection</strong> : <code>"types_chambres.nom_type_chambre": 1</code> — la notation à points <em>traverse le tableau</em> <code>types_chambres</code> et ne garde que le champ <code>nom_type_chambre</code> de chaque élément ; <code>_id: 0</code> supprime l'identifiant (sinon MongoDB l'inclut toujours).</li>
                </ul>
                <blockquote><strong>Résultat :</strong> <code>{ types_chambres: [ { nom_type_chambre: "Suite Familiale" } ] }</code>. (Il n'y a qu'un type dans le document d'exemple ; avec plusieurs types, le tableau contiendrait tous leurs noms.)</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "MongoDB : types pouvant accueillir 2A + 1E + 1B (même type)",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 (MongoDB) — Rechercher les noms des hôtels disposant d'au moins un type de chambre pouvant accueillir 2 adultes, 1 enfant et 1 bébé.</strong> Les trois conditions doivent être satisfaites <strong>simultanément au niveau d'un même type de chambre</strong> (champs <code>types_chambres[].capacites.{adultes,enfants,bebes}.max</code>).",
              correction: `
                <h4>✅ Requête avec $elemMatch</h4>
                <pre>db.hotels.find(
  {
    types_chambres: {
      $elemMatch: {
        "capacites.adultes.max":  { $gte: 2 },
        "capacites.enfants.max":  { $gte: 1 },
        "capacites.bebes.max":    { $gte: 1 }
      }
    }
  },
  { _id: 0, nom_hotel: 1 }
)</pre>
                <h4>Pourquoi $elemMatch est-il indispensable ?</h4>
                <ul>
                  <li>Les trois conditions portent sur les <strong>capacités du même élément</strong> du tableau <code>types_chambres</code>. Sans <code>$elemMatch</code>, MongoDB pourrait satisfaire « adultes ≥ 2 » avec le 1ᵉʳ type, « enfants ≥ 1 » avec le 2ᵉ et « bébés ≥ 1 » avec un 3ᵉ — un hôtel serait alors sélectionné à tort alors qu'<strong>aucun</strong> de ses types ne convient seul.</li>
                  <li><code>$elemMatch</code> garantit : <strong>un même élément</strong> du tableau vérifie les trois conditions (adultes.max ≥ 2 ET enfants.max ≥ 1 ET bébés.max ≥ 1).</li>
                  <li>Projection finale : seul le <code>nom_hotel</code> est affiché, comme demandé.</li>
                </ul>
                <blockquote><strong>Sur les données d'exemple :</strong> H001 (« Suite Familiale », max 4A/3E/2B) ✓ ; H002 (« Double Standard », max 2A/1E/0B — bébés insuffisants) ✗ → seul <strong>Hotel du Soleil</strong> est retourné.</blockquote>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "MongoDB : revenu total de l'hôtel H001 (agrégation)",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 (MongoDB) — Calculer le revenu total généré par l'hôtel H001.</strong> Afficher uniquement l'identifiant de l'hôtel et son revenu total. Le revenu total = somme des <code>revenu_total</code> des réservations de l'hôtel (collection <code>reservation</code>).",
              correction: `
                <h4>✅ Pipeline d'agrégation</h4>
                <pre>db.reservation.aggregate([
  { $match: { hotel_id: "H001" } },
  { $group: {
      _id: "$hotel_id",
      revenu_total_hotel: { $sum: "$revenu_total" }
  } },
  { $project: {
      _id: 1,
      revenu_total_hotel: 1
  } }
])</pre>
                <h4>Lecture étape par étape</h4>
                <ol>
                  <li><code>$match</code> : ne garder que les réservations de l'hôtel <code>H001</code>.</li>
                  <li><code>$group</code> : regrouper par <code>hotel_id</code> et additionner (<code>$sum</code>) le champ <code>revenu_total</code> de chaque réservation.</li>
                  <li><code>$project</code> : ne retourner que l'identifiant (<code>_id</code>) et le total — exactement le format demandé.</li>
                </ol>
                <blockquote><strong>Sur les données d'exemple :</strong> une seule réservation (RES001, revenu_total = 1000) → résultat <code>{ _id: "H001", revenu_total_hotel: 1000 }</code>.</blockquote>
                <div class="tip">🧠 <code>$group</code> produit toujours un champ <code>_id</code> (la clé de regroupement) : c'est lui qu'on affiche comme « identifiant de l'hôtel » — ne pas oublier de le projeter.</div>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "MongoDB : TOP 3 des partenaires par revenus",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 (MongoDB) — Trouver le TOP 3 des partenaires qui génèrent le plus de revenus.</strong> Afficher uniquement l'identifiant du partenaire et son revenu total (collection <code>reservation</code>, champ <code>partenaire_id</code>).",
              correction: `
                <h4>✅ Pipeline d'agrégation</h4>
                <pre>db.reservation.aggregate([
  { $group: {
      _id: "$partenaire_id",
      revenu_total: { $sum: "$revenu_total" }
  } },
  { $sort: { revenu_total: -1 } },   // -1 = décroissant
  { $limit: 3 },
  { $project: {
      _id: 1,
      revenu_total: 1
  } }
])</pre>
                <h4>Lecture</h4>
                <ul>
                  <li><code>$group</code> par <code>partenaire_id</code> avec <code>$sum</code> du <code>revenu_total</code> → revenu cumulé par partenaire.</li>
                  <li><code>$sort: { revenu_total: -1 }</code> : tri <strong>décroissant</strong> (le partenaire le plus lucratif en premier).</li>
                  <li><code>$limit: 3</code> : on ne garde que le podium.</li>
                  <li><code>$project</code> : uniquement l'identifiant du partenaire (<code>_id</code>) et son revenu total, comme demandé.</li>
                </ul>
                <blockquote>Avec les données d'exemple (une seule réservation P01 = 1000), le résultat est <code>{ _id: "P01", revenu_total: 1000 }</code> — le pipeline reste identique quelle que soit la taille des données.</blockquote>
              `,
            },
          ],
        },
      ],
    },

    /* ================= 4. IA & REPORTING ================= */
    {
      id: "ia",
      num: "4",
      title: "IA, analyse de données et reporting (30 pts)",
      theme: "Prédiction d'annulation + tableau de bord de l'hôtelier",
      points: 30,
      exercises: [
        {
          id: "ia-ml",
          title: "Partie A · Intelligence artificielle",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Deux opérations de nettoyage des données",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 (IA) — Citez deux opérations courantes de nettoyage</strong> à appliquer au jeu de données (dates de réservation/arrivée, nuits, type de chambre, canal, tarif, historique d'annulations, pays du client) avant l'apprentissage automatique.",
              correction: `
                <h4>✅ Deux opérations détaillées (d'autres sont acceptées)</h4>
                <ol>
                  <li><strong>Traitement des valeurs manquantes :</strong> certaines réservations n'ont pas de pays client ou d'historique d'annulations. On les <em>impute</em> (médiane pour les nombres, mode/catégorie la plus fréquente pour les variables qualitatives) ou on supprime les lignes trop incomplètes — un modèle ne peut pas apprendre sur des <code>NaN</code>.</li>
                  <li><strong>Suppression des doublons et des incohérences :</strong> une même réservation importée deux fois (via Booking <em>et</em> Expedia) fausse les comptages ; on supprime les doublons sur la clé réservation. De même, on corrige les enregistrements impossibles : date d'arrivée <em>avant</em> la date de réservation, nombre de nuits incohérent avec les deux dates, tarif ≤ 0 — ce sont des erreurs de saisie/synchronisation qu'il faut écarter.</li>
                </ol>
                <h4>Autres nettoyages courants (bonus)</h4>
                <ul>
                  <li><strong>Valeurs aberrantes (outliers)</strong> : un séjour de 900 nuits ou un tarif à 1 000 000 € — à borner (winsorisation) ou retirer, sous peine de fausser les statistiques.</li>
                  <li><strong>Harmonisation des formats</strong> : devises différentes (EUR/TND) à convertir, casse des catégories (« booking » vs « Booking »), dates sous plusieurs formats.</li>
                  <li><strong>Cohérence des types</strong> : convertir les dates en type date, les nombres stockés en texte en nombres.</li>
                </ul>
                <div class="tip">🧠 <strong>Règle d'or citée en examen :</strong> en ML, « <em>garbage in, garbage out</em> » — le nettoyage précède toujours la modélisation (phase <em>préparation des données</em> de CRISP-DM, cf. Q03).</div>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Pourquoi sélectionner/transformer les variables ?",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 (IA) — Pourquoi est-il important de sélectionner ou transformer les variables avant d'entraîner un modèle ?</strong> Donner un exemple de variable à transformer dans ce cas (prédiction d'annulation de réservation).",
              correction: `
                <h4>✅ Pourquoi sélectionner / transformer ?</h4>
                <ul>
                  <li><strong>Éviter les variables sans pouvoir prédictif (bruit) :</strong> une variable sans lien avec l'annulation (ex. le numéro de chambre physique) ajoute du bruit et pousse le modèle au <em>surapprentissage</em> (il « apprend » des coïncidences du passé).</li>
                  <li><strong>Rendre les données compatibles avec l'algorithme :</strong> la plupart des modèles exigent des <strong>nombres</strong> — les catégories texte (« Booking », « Expedia », « Direct » ; « France », « Tunisie »…) doivent être <strong>encodées</strong> (one-hot encoding ou ordinal selon la nature).</li>
                  <li><strong>Mettre les échelles sur un pied d'égalité :</strong> le tarif (centaines d'euros) écrase le nombre de nuits (1 à 30) dans les modèles qui calculent des distances ou des gradients → <strong>normalisation/standardisation</strong> nécessaire.</li>
                  <li><strong>Créer des variables plus prédictives que les brutes :</strong> l'information utile est souvent <em>dérivée</em> (voir exemple).</li>
                  <li><strong>Éviter la fuite de données (data leakage)</strong> : une variable connue seulement <em>après</em> l'annulation (ex. « remboursement effectué ») donnerait une précision illusoire en entraînement et zéro en production.</li>
                </ul>
                <h4>✅ Exemple concret dans ce cas</h4>
                <blockquote><strong>Transformer les deux dates brutes en « délai entre réservation et arrivée »</strong> (<code>delai_reservation = date_arrivee − date_reservation</code>, en jours). Une réservation faite à la dernière minute (délai faible) a une probabilité d'annulation bien plus élevée qu'une réservation anticipée : le modèle lit directement cette information au lieu de devoir la déduire de deux dates. Même logique pour <em>traduire le pays/canal en indicatrices</em> (one-hot) et <em>le tarif en tarif par nuit</em> (tarif / nombre de nuits) pour rester comparable entre séjours de durées différentes.</blockquote>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Les 6 phases de CRISP-DM",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 (IA) — Le cycle CRISP-DM comporte 6 phases. Listez-les dans l'ordre</strong> et associez brièvement chacune à une action réalisée (ou à réaliser) dans ce projet de prédiction d'annulation.",
              correction: `
                <h4>✅ Les 6 phases, dans l'ordre, appliquées au projet</h4>
                <table>
                  <tr><th style="width:6%">#</th><th style="width:26%">Phase CRISP-DM</th><th>Action dans ce projet (prédiction d'annulation)</th></tr>
                  <tr><td>1</td><td><strong>Compréhension du métier</strong></td><td>Définir le problème : alerter l'hôtel <em>avant</em> l'arrivée pour relouer la chambre annulée et éviter la perte de revenu ; déterminer ce qu'est un « succès » (ex. prédire les annulations avec un rappel suffisant).</td></tr>
                  <tr><td>2</td><td><strong>Compréhension des données</strong></td><td>Explorer les données de réservations : distribution des variables, taux d'annulation global (12 %), valeurs manquantes, formats hétérogènes selon les canaux.</td></tr>
                  <tr><td>3</td><td><strong>Préparation des données</strong></td><td>Nettoyage (Q01), encodage des catégories, création du <em>délai réservation→arrivée</em>, séparation train/test (Q07…) : la phase la plus longue (≈ 80 % du temps).</td></tr>
                  <tr><td>4</td><td><strong>Modélisation</strong></td><td>Entraîner un classifieur (ex. Random Forest, Q06) sur les données d'apprentissage pour prédire <em>annulée / maintenue</em>.</td></tr>
                  <tr><td>5</td><td><strong>Évaluation</strong></td><td>Mesurer les performances sur le jeu de test jamais vu (précision, rappel, F1 — Q08) et vérifier l'adéquation au besoin métier (les annulations « risquées » sont-elles bien détectées ?).</td></tr>
                  <tr><td>6</td><td><strong>Déploiement</strong></td><td>Mettre le modèle en production dans le Channel Manager : scoring de chaque nouvelle réservation, alerte à l'hôtelier, surveillance des performances (dérive des données) et ré-entraînement périodique.</td></tr>
                </table>
                <blockquote>CRISP-DM est un cycle <strong>itératif</strong> : l'évaluation peut renvoyer à la préparation ou au métier (flèches retour entre phases adjacentes, surtout 3 ↔ 4 et 4 ↔ 5).</blockquote>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Type de problème de Machine Learning",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 (IA) — Quel type de problème de Machine Learning ce cas représente-t-il ? Justifiez.</strong> (Prédire si une réservation sera annulée avant l'arrivée, à partir de l'historique des réservations.)",
              correction: `
                <h4>✅ Réponse : classification supervisée binaire</h4>
                <ul>
                  <li><strong>Supervisée :</strong> on dispose d'<em>exemples étiquetés</em> — les réservations passées sont connues comme « annulées » ou « maintenues » : le modèle apprend à partir de ces couples (variables → étiquette).</li>
                  <li><strong>Classification (et non régression) :</strong> la sortie attendue n'est pas un nombre continu (un prix, une température) mais une <strong>catégorie</strong> : la réservation sera-t-elle annulée, oui ou non ?</li>
                  <li><strong>Binaire :</strong> seulement <strong>deux classes</strong> possibles — Annulée (1) / Maintenue (0). Le modèle produit en pratique une <strong>probabilité d'annulation</strong> que l'on seuil (ex. alerte si p &gt; 0,5).</li>
                </ul>
                <blockquote><strong>Pourquoi pas les autres types ?</strong> Pas de <em>régression</em> (pas de valeur numérique continue à prédire) ; pas de <em>clustering</em>/non-supervisé (on ne cherche pas des groupes, on a déjà les étiquettes) ; pas de renforcement (aucune séquence de décisions/récompenses). C'est la définition textbook de la <strong>classification binaire supervisée</strong>.</blockquote>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Définition et type de la variable cible",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 (IA) — Comment définissez-vous la variable cible (target) ? Quel est son type ?</strong> (Cas : prédire l'annulation d'une réservation hôtelière avant l'arrivée du client.)",
              correction: `
                <h4>✅ Définition</h4>
                <blockquote>La variable cible <strong><code>Annulee</code></strong> vaut <strong>1</strong> si la réservation est <strong>annulée par le client avant la date d'arrivée</strong> (état « Annulée » dans le Channel Manager), et <strong>0</strong> si la réservation est <strong>maintenue/honorée</strong> (le client se présente : états Confirmée → Terminée, ou No-Show).</blockquote>
                <ul>
                  <li><strong>Type :</strong> variable <strong>binaire / catégorielle à 2 modalités</strong> (0/1) — c'est la signature d'un problème de <strong>classification binaire</strong>.</li>
                  <li><strong>Construction :</strong> elle se dérive de l'historique : chaque réservation passée est étiquetée selon son état final (« Annulée » → 1, sinon → 0). Ces étiquettes sont la « vérité terrain » servant à entraîner le modèle.</li>
                  <li><strong>Distribution :</strong> seulement ≈ <strong>12 %</strong> de réservations annulées → classes <strong>déséquilibrées</strong> (impact sur l'évaluation, cf. Q08).</li>
                </ul>
                <div class="tip">🧠 <strong>Point de vigilance :</strong> ne pas inclure dans les <em>variables explicatives</em> des informations connues seulement après l'événement (ex. « date d'annulation ») — ce serait de la <strong>fuite de données</strong> (data leakage) qui rendrait le modèle inutilisable en production.</div>
              `,
            },
            {
              id: "q06",
              label: "Q06",
              title: "Modèle le plus approprié (choix justifié)",
              status: "done",
              images: [],
              statement:
                "<strong>Q06 (IA) — Parmi ces modèles, lequel est le plus approprié pour prédire l'annulation ? Justifiez brièvement :</strong> régression linéaire · K-means · Random Forest · Réseau de neurones profond (DNN).",
              correction: `
                <h4>✅ Réponse : Random Forest</h4>
                <ul>
                  <li><strong>Données tabulaires mixtes</strong> (nombres + catégories : canal, pays, type de chambre) : Random Forest les gère nativement (ou après encodage simple), capture les <strong>relations non linéaires</strong> et les <strong>interactions</strong> (ex. « délai court + canal OTA + hors saison »), robuste aux valeurs aberrantes, sans normalisation obligatoire, et fournit l'<strong>importance des variables</strong> (interprétabilité appréciée par l'hôtelier).</li>
                </ul>
                <h4>Pourquoi écarter les autres</h4>
                <table>
                  <tr><th>Modèle</th><th>Verdict</th></tr>
                  <tr><td><strong>Régression linéaire</strong></td><td>Mauvaise famille : elle prédit une valeur <strong>continue</strong> alors que la cible est <strong>binaire</strong> ; ses relations linéaires sont trop rigides (une annulation dépend de combinaisons de facteurs). (Son cousin logistique serait défendable, mais moins performant ici.)</td></tr>
                  <tr><td><strong>K-means</strong></td><td>Algorithme <strong>non supervisé</strong> de clustering : il ignore les étiquettes (annulée/maintenue) pourtant disponibles — on ne peut pas lui demander de prédire une classe. Inadapté au problème.</td></tr>
                  <tr><td><strong>Réseau de neurones profond (DNN)</strong></td><td>Surdimensionné : excellent sur images/textes, mais sur des données <strong>tabulaires modestes</strong> il apprend moins bien que les forêts, exige beaucoup de données/réglages et reste une <strong>boîte noire</strong> — disproportionné pour ce cas.</td></tr>
                </table>
                <blockquote>En résumé : le problème est une <strong>classification binaire sur données tabulaires</strong> → <strong>Random Forest</strong> est le choix standard, robuste et explicable.</blockquote>
              `,
            },
            {
              id: "q07",
              label: "Q07",
              title: "Pourquoi évaluer sur des données jamais vues ?",
              status: "done",
              images: [],
              statement:
                "<strong>Q07 (IA) — Pourquoi ne peut-on pas évaluer la performance du modèle sur les mêmes données que celles utilisées pour l'entraînement ?</strong> Quelle méthode utiliser pour diviser les données de façon fiable ?",
              correction: `
                <h4>✅ Le danger : le surapprentissage (overfitting) et l'optimisme</h4>
                <p>Un modèle entraîné puis évalué sur les <strong>exactement mêmes</strong> exemples peut simplement <em>mémoriser</em> les données (y compris leur bruit) au lieu d'apprendre la règle générale. Son erreur sur ces données sera <strong>artificiellement basse</strong> (optimiste) et ne reflétera pas sa performance sur les <strong>futures</strong> réservations — celles que l'hôtelier veut réellement prédire. Évaluer sur le train, c'est tricher sans le vouloir.</p>
                <h4>✅ La méthode fiable : séparation train / test (+ validation)</h4>
                <ol>
                  <li><strong>Diviser le jeu en deux (ou trois) parties disjointes avant tout entraînement :</strong>
                    <ul>
                      <li><strong>Train (≈ 70-80 %)</strong> : apprendre les paramètres du modèle.</li>
                      <li><strong>Validation (≈ 10-15 %)</strong> (optionnelle) : régler les hyperparamètres.</li>
                      <li><strong>Test (≈ 15-20 %)</strong> : évaluation <strong>finale, une seule fois</strong>, sur des données <em>jamais utilisées</em> ni pour apprendre ni pour régler.</li>
                    </ul>
                  </li>
                  <li><strong>Stratification :</strong> chaque partie conserve la même proportion d'annulations (≈ 12 %) pour rester représentative.</li>
                  <li><strong>Variante robuste :</strong> la <strong>validation croisée (cross-validation)</strong> — répéter entraînement/test en pivotant les portions pour obtenir une estimation stable.</li>
                </ol>
                <blockquote>Sur le jeu de test, le modèle est dans la même situation qu'en production : des réservations <em>qu'il n'a jamais vues</em>. C'est la seule mesure honnête de sa capacité de <strong>généralisation</strong>.</blockquote>
              `,
            },
            {
              id: "q08",
              label: "Q08",
              title: "Pourquoi l'accuracy est trompeuse (12 % d'annulations)",
              status: "done",
              images: [],
              statement:
                "<strong>Q08 (IA) — L'annulation est un événement rare : seulement 12 % des réservations sont annulées. Pourquoi la précision (accuracy) n'est-elle pas une bonne métrique ? Quelles deux métriques préféreriez-vous ?</strong>",
              correction: `
                <h4>✅ Le piège de l'accuracy en classes déséquilibrées</h4>
                <blockquote>Un modèle <strong>idiot</strong> qui prédit systématiquement « non annulée » obtient <strong>88 % d'accuracy</strong> (100 − 12)… tout en détectant <strong>zéro</strong> annulation ! L'accuracy est gonflée par les « vrais négatifs » majoritaires et masque totalement le ratage de la classe rare — or c'est précisément l'annulation que l'hôtel veut anticiper (sinon la chambre reste vide).</blockquote>
                <h4>✅ Deux métriques adaptées</h4>
                <table>
                  <tr><th>Métrique</th><th>Formule</th><th>Rôle ici</th></tr>
                  <tr><td><strong>Rappel (Recall)</strong></td><td>VP / (VP + FN)</td><td>Parmi les annulations <b>réelles</b>, combien le modèle les a identifiées ? <b>Prioritaire ici</b> : rater une annulation = chambre perdue non relouée (coût élevé).</td></tr>
                  <tr><td><strong>Précision (Precision)</strong></td><td>VP / (VP + FP)</td><td>Parmi les alertes « risque d'annulation », combien sont de vraies annulations ? Évite d'alerter l'hôtelier à tort (charge de travail, surréservation risquée si on relouait une chambre finalement occupée).</td></tr>
                </table>
                <p>On les combine souvent par la <strong>F1-mesure</strong> (moyenne harmonique précision × rappel) ou la <strong>PR-AUC</strong> (aire sous la courbe précision-rappel, adaptée aux classes rares — contrairement à ROC-AUC, gonflée par les vrais négatifs).</p>
                <div class="tip">🧠 <strong>Compromis métier :</strong> en ops hôtelière, on privilégie un <strong>rappel élevé</strong> (mieux vaut quelques fausses alertes qu'une chambre invendue) — toujours en regardant la <strong>matrice de confusion</strong> complète (VP/FP/FN/TN), jamais l'accuracy seule.</div>
              `,
            },
            {
              id: "q09",
              label: "Q09",
              title: "Erreur train 5 % vs erreur test 32 % : diagnostic",
              status: "done",
              images: [],
              statement:
                "<strong>Q09 (IA) — Après entraînement : erreur sur les données d'entraînement = 5 % ; erreur sur les données de test = 32 %. De quel problème s'agit-il ? Proposer une solution technique.</strong>",
              correction: `
                <h4>✅ Diagnostic : surapprentissage (overfitting)</h4>
                <blockquote>Le modèle a <strong>mémorisé</strong> les données d'entraînement (erreur très faible : 5 %) au lieu d'apprendre la régularité générale : il échoue dès qu'on lui présente de nouvelles données (32 % d'erreur sur le test). L'écart train/test béant est la <strong>signature du surapprentissage</strong> — le modèle a appris le bruit et les détails idiosyncrasiques de l'échantillon d'apprentissage.</blockquote>
                <h4>✅ Solutions techniques (au choix, à justifier)</h4>
                <ul>
                  <li><strong>Plus de données d'entraînement</strong> (historique plus long, tous canaux) : le modèle ne peut plus « retenir » chaque cas, il est forcé de généraliser.</li>
                  <li><strong>Validation croisée (cross-validation)</strong> pour détecter/régler l'overfitting et sélectionner les hyperparamètres (ex. profondeur max et nombre d'arbres du Random Forest) sur des performances <em>hors échantillon</em>.</li>
                </ul>
                <p>Compléments acceptés : <strong>régularisation</strong> (limiter la profondeur/complexité — arbres moins profonds, <code>min_samples_leaf</code> plus grand), <strong>simplification du modèle</strong> ou <strong>sélection de variables</strong> (retirer les features « bruit »), <strong>early stopping</strong> pour les modèles itératifs, et ne jamais évaluer/régler sur le jeu de test final.</p>
                <div class="tip">🧠 <strong>Mnémo :</strong> erreur train « trop belle » + erreur test mauvaise = le modèle <em>récite</em> au lieu de <em>comprendre</em> → il faut le contraindre à généraliser (données, régularisation, validation croisée).</div>
              `,
            },
            {
              id: "q10",
              label: "Q10",
              title: "Éviter le surapprentissage lors de la division train/test",
              status: "done",
              images: [],
              statement:
                "<strong>Q10 (IA) — Comment éviter le surapprentissage (overfitting) lors du processus de division entre train et test ? Donner deux éléments.</strong>",
              correction: `
                <h4>✅ Deux éléments attendus (parmi ceux-ci)</h4>
                <ol>
                  <li><strong>Division stratifiée et représentative :</strong> répartir aléatoirement les exemples en conservant dans train et test les <strong>mêmes proportions de classes</strong> (≈ 12 % d'annulations partout) et la diversité des canaux/périodes. Un test « facile » (que des non-annulations) donnerait une illusion de performance et masquerait l'overfitting.</li>
                  <li><strong>Séparation temporelle / sans fuite (leakage) :</strong> entraîner sur le passé et tester sur le <strong>futur</strong> (interdire toute information postérieure à l'événement : pas de variable connue seulement après l'annulation, pas de doublon de la même réservation des deux côtés du split). Ainsi le test mesure une vraie capacité prédictive, pas une mémorisation.</li>
                </ol>
                <h4>Compléments acceptés</h4>
                <ul>
                  <li>Un jeu de <strong>test sanctuarisé</strong> : jamais utilisé pour entraîner ni pour régler les hyperparamètres (sinon on sur-apprend <em>le test</em> lui-même) — une validation séparée ou la <strong>validation croisée</strong> sert aux réglages.</li>
                  <li>Une taille de test <strong>suffisante</strong> pour estimer l'erreur de façon stable (les annulations étant rares, un test trop petit rendait la mesure illisible).</li>
                </ul>
                <blockquote>Idée directrice : <strong>le test doit ressembler à la production future</strong> (même distribution, aucune information « du futur ») — c'est à cette condition que l'écart train/test révèle honestement le surapprentissage (Q09).</blockquote>
              `,
            },
          ],
        },
        {
          id: "reporting",
          title: "Partie B · Analyse de données et reporting",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Quatre KPI essentiels pour un hôtelier",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 (Reporting) — Proposer 4 indicateurs clés (KPI) essentiels pour un hôtelier et justifier leur importance</strong> (pilotage via un Channel Manager).",
              correction: `
                <h4>✅ Les 4 KPI (ceux du tableau Q02) et leur justification</h4>
                <table>
                  <tr><th>KPI</th><th>Ce qu'il mesure</th><th>Pourquoi il est essentiel</th></tr>
                  <tr><td><strong>Taux d'occupation</strong></td><td>Part des chambres vendues dans le parc disponible.</td><td>C'est <b>le</b> thermomètre de l'activité : il détecte les périodes creuses, les surbookings et pilote l'ouverture/fermeture des allotements OTA.</td></tr>
                  <tr><td><strong>ADR</strong> (Average Daily Rate)</td><td>Prix moyen de vente d'une chambre vendue.</td><td>Mesure la <b>politique tarifaire</b> : un taux d'occupation élevé avec un ADR faible peut cacher un bradage inutile des prix.</td></tr>
                  <tr><td><strong>RevPAR</strong></td><td>Revenu généré par chambre <i>disponible</i> (ADR × taux d'occupation).</td><td>L'indicateur roi de l'hôtellerie : il combine prix <b>et</b> occupation en un seul chiffre comparable entre hôtels et périodes — la vraie rentabilité de l'hébergement.</td></tr>
                  <tr><td><strong>Part de la vente directe</strong></td><td>% des réservations/CA réalisés hors OTA (site propre, téléphone…).</td><td>Chaque réservation OTA coûte une <b>commission</b> (souvent 15-25 %) : augmenter la part directe améliore directement la marge nette.</td></tr>
                </table>
                <blockquote><strong>Alternatives recevables</strong> (si le correcteur est ouvert) : chiffre d'affaires total, taux d'annulation, taux de no-show, durée moyenne de séjour, revenu par canal/partenaire. Mais le trio <em>Occupation / ADR / RevPAR</em> + <em>part directe</em> est le quatuor canonique attendu (et celui du tableau Q02).</blockquote>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "KPI : fréquence, formule, visualisation",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 (Reporting) — Pour chaque KPI, préciser : fréquence de mise à jour recommandée, formule de calcul, type de visualisation le plus adapté :</strong> Taux d'occupation · ADR · RevPAR · Part de la vente directe.",
              correction: `
                <h4>✅ Tableau complété</h4>
                <table>
                  <tr><th>KPI</th><th>Fréquence de mise à jour</th><th>Formule de calcul</th><th>Visualisation adaptée</th></tr>
                  <tr><td><strong>Taux d'occupation</strong></td><td><b>Temps réel</b> (à chaque réservation) / quotidienne pour le reporting</td><td>(Chambres vendues ÷ chambres disponibles) × 100</td><td><b>Courbes</b> (évolution dans le temps) ou barres par jour ; idéalement vs objectif/seuil</td></tr>
                  <tr><td><strong>ADR</strong> (Average Daily Rate)</td><td><b>Quotidienne</b> (clôture de journée), hebdomadaire pour le pilotage</td><td>CA hébergement ÷ nombre de chambres vendues</td><td><b>Graphique en barres</b> (comparaison par jour/canal/type)</td></tr>
                  <tr><td><strong>RevPAR</strong></td><td><b>Quotidienne</b> (même clôture que l'ADR)</td><td>CA hébergement ÷ chambres <i>disponibles</i> (= ADR × taux d'occupation)</td><td><b>Courbes</b> (tendance) + comparaison N vs N-1 sur même graphique</td></tr>
                  <tr><td><strong>Part de la vente directe</strong></td><td><b>Hebdomadaire / mensuelle</b> (suivi de tendance)</td><td>(Réservations directes ÷ total des réservations) × 100 — ou en CA direct ÷ CA total</td><td><b>Camembert / anneau</b> (répartition par canal) ou barres empilées</td></tr>
                </table>
                <h4>Justifications rapides</h4>
                <ul>
                  <li><strong>Occupation en temps réel :</strong> le Channel Manager reçoit les réservations en direct — l'hôtelier doit voir le stock se remplir pour éviter overbooking/fermer un allotement.</li>
                  <li><strong>ADR/RevPAR quotidiens :</strong> le CA chambre est arrêté à la clôture journalière ; un suivi plus fin n'a pas de sens comptable.</li>
                  <li><strong>Part directe hebdo/mensuelle :</strong> c'est un indicateur de <em>structure</em> (lent à bouger) — l'actualiser chaque minute n'apporterait rien.</li>
                  <li><strong>Choix graphiques :</strong> séries temporelles → courbes ; comparaisons catégorielles → barres ; répartition d'un tout → camembert/anneau.</li>
                </ul>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Schéma d'organisation du tableau de bord",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 (Reporting) — Proposer un schéma qui organise ces indicateurs dans un tableau de bord</strong> pour une consultation rapide et efficace par l'hôtelier.",
              correction: `
                <h4>✅ Proposition de maquette (vue « manager » en 3 zones)</h4>
                <pre>┌──────────────────────────────────────────────────────────────┐
│ 🎛️  Channel Manager — Tableau de bord        [Filtres :     │
│     Hôtel : ______  Période : [Semaine ▾]  Canal : [Tous ▾]  │
│     Type de chambre : [Tous ▾]          ⟳ maj : il y a 2 min │
├──────────────┬──────────────┬──────────────┬─────────────────┤
│ OCCUPATION   │     ADR      │    RevPAR    │ VENTE DIRECTE   │
│   78 % ▲+4   │   145 € ▲    │   113 € ▲    │     32 % ▲      │
│ (objectif 75%)│ (vs sem. N-1)│              │ (vs 28 % mois -1)│
│  [jauge/barre]│ [barres/jour]│  [courbe]    │ [anneau canaux] │
├──────────────┴──────────────┴──────────────┴─────────────────┤
│ 📈 Occupation vs RevPAR (30 derniers jours, vs N-1 superposé) │
│    + prévisions d'occupation (réservations futures par jour)  │
├────────────────────────────────┬─────────────────────────────┤
│ 🏆 CA par canal / partenaire   │ ⚠️ Alertes : annulations    │
│  Booking 45 % · Expedia 30 %…  │  prévues (modèle IA),       │
│  [barres horizontales]         │  no-shows, stock faible     │
├────────────────────────────────┴─────────────────────────────┤
│ 📅 Calendrier des arrivées/départs · Top chambres · Détail   │
│    par type de chambre (occupation, ADR, RevPAR)             │
└──────────────────────────────────────────────────────────────┘</pre>
                <h4>Principes d'organisation (à énoncer)</h4>
                <ol>
                  <li><strong>Hiérarchie visuelle :</strong> les 4 KPI « vedettes » en cartes en haut (valeur + tendance vs période précédente + écart à l'objectif) — lisibles en 5 secondes.</li>
                  <li><strong>Cœur graphique :</strong> l'évolution temporelle Occupation/RevPAR (comparatif N/N-1) au centre, la vue la plus consultée.</li>
                  <li><strong>Actionnable :</strong> alertes (annulations probables du modèle IA, stock critique) et détail par canal/type de chambre en bas — on descend dans le détail seulement si un KPI dévie.</li>
                  <li><strong>Filtres globaux en en-tête</strong> (période, canal, type de chambre) qui mettent à jour <em>toutes</em> les zones de façon cohérente (cf. Q05) + <b>« daté de mise à jour »</b> visible pour la confiance.</li>
                </ol>
                <blockquote>Adaptation par rôle : la <strong>réception</strong> voit d'abord arrivées/alertes ; la <strong>direction</strong> voit d'abord RevPAR/CA. Un même schéma, des zones prioritaires différentes.</blockquote>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Indicateurs de volume vs indicateurs de valeur",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 (Reporting) — Quelle est la différence entre un indicateur de volume (ex. nombre de réservations) et un indicateur de valeur (ex. revenu généré) ? Pourquoi les deux sont-ils nécessaires dans un reporting complet ?</strong>",
              correction: `
                <h4>✅ Définitions</h4>
                <table>
                  <tr><th></th><th>Indicateur de <b>volume</b></th><th>Indicateur de <b>valeur</b></th></tr>
                  <tr><td><strong>Nature</strong></td><td>Quantité <b>comptée</b> (unités, événements) : nombre de réservations, nuitées vendues, chambres occupées.</td><td>Montant <b>monétaire</b> (ou valorisé) : revenu généré, CA par canal, commission payée.</td></tr>
                  <tr><td><strong>Unité</strong></td><td>Compte (réservations, nuits, % d'occupation…)</td><td>Devise (€, TND…)</td></tr>
                  <tr><td><strong>Exemple</strong></td><td>« 320 réservations ce mois-ci »</td><td>« 46 000 € de revenu ce mois-ci »</td></tr>
                  <tr><td><strong>Ce qu'il révèle</strong></td><td>L'<b>activité</b> et la charge opérationnelle (personnel, ménage, stock).</td><td>La <b>performance financière</b> réelle (ce qui reste après commissions).</td></tr>
                </table>
                <h4>✅ Pourquoi les deux sont indispensables</h4>
                <ul>
                  <li><strong>Le volume seul trompe :</strong> +20 % de réservations obtenues en bradant les prix (promotions agressives OTA) peut <em>réduire</em> le revenu et la marge — l'hôtelier croirait réussir alors qu'il perd de l'argent par chambre.</li>
                  <li><strong>La valeur seule est aveugle :</strong> un CA stable peut cacher une substitution (moins de réservations mais plus chères : clientèle fragile, risque de creux brutal la saison suivante) ; elle ne dit rien de la charge de travail ni du taux d'occupation.</li>
                  <li><strong>Ensemble, ils diagnostiquent :</strong> volume ↑ + valeur ↓ → problème de prix ; volume ↓ + ADR ↑ → montée en gamme assumée ? ; volume stable + valeur ↓ sur un canal → commissions OTA en hausse. C'est le couple <em>volume × prix moyen = valeur</em> (ex. occupation × ADR = RevPAR) qui pilote un hôtel.</li>
                </ul>
                <blockquote>Analogie express : le volume répond à « <em>combien ?</em> », la valeur à « <em>combien ça rapporte ?</em> » — un reporting complet a besoin des deux réponses.</blockquote>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Avantages des filtres (période, canal, type de chambre)",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 (Reporting) — Citer 4 avantages d'inclure des filtres (période, canal, type de chambre) dans un tableau de bord d'analyse</strong>, avec explication pour chacun.",
              correction: `
                <h4>✅ Quatre avantages (avec explication)</h4>
                <table>
                  <tr><th style="width:26%">Avantage</th><th>Explication / exemple hôtelier</th></tr>
                  <tr><td><strong>1. Analyse ciblée et lisibilité</strong></td><td>Filtrer par <b>période</b> (cette semaine vs même semaine N-1) ou par <b>canal</b> (Booking uniquement) réduit le bruit des chiffres globaux : l'hôtelier voit <i>son</i> périmètre au lieu d'une moyenne qui mélange tout.</td></tr>
                  <tr><td><strong>2. Décisions commerciales par segment</strong></td><td>Par <b>type de chambre</b>, on découvre que les Suites affichent un RevPAR double des Standards → on peut augmenter le prix des Standards, fermer un allotement OTA peu rentable ou lancer une promo ciblée sur le type en retard.</td></tr>
                  <tr><td><strong>3. Comparaisons et benchmarks</strong></td><td>La période permet les comparaisons like-for-like (mois courant vs N-1, canal A vs B à période égale) : on distingue l'effet <i>saison</i> de l'effet <i>stratégie</i> avant de conclure qu'une action marketing fonctionne.</td></tr>
                  <tr><td><strong>4. Détection localisée des anomalies</strong></td><td>Un filtre par canal révèle qu'Expedia génère 3× plus d'annulations que le site direct, ou qu'un type de chambre est systématiquement en surbooking — anomalies <b>invisibles</b> dans les totaux agrégés, mais actionnables (renégocier, ajuster l'allotement).</td></tr>
                </table>
                <blockquote><strong>Bonus citable :</strong> la <b>personnalisation par rôle</b> — la réception filtre sur « aujourd'hui / arrivées », la direction sur « mois / tous canaux » avec le même outil ; et la <b>confiance</b> : des chiffres dont on peut vérifier le périmètre sont des chiffres qu'on ose utiliser.</blockquote>
              `,
            },
            {
              id: "q06",
              label: "Q06",
              title: "KPI pertinent ou non pour l'hôtel (via Channel Manager) ?",
              status: "done",
              images: [],
              statement:
                "<strong>Q06 (Reporting) — Pour chaque élément, indiquer s'il s'agit d'un KPI pertinent ou non pour mesurer la performance d'un hôtel via un Channel Manager, et pourquoi :</strong> Taux d'occupation · RevPAR · Temps de chargement du site web · Taux de conversion des demandes de disponibilité en réservations.",
              correction: `
                <h4>✅ Verdicts justifiés</h4>
                <table>
                  <tr><th>Élément</th><th>Pertinent ?</th><th>Pourquoi</th></tr>
                  <tr><td><strong>Taux d'occupation</strong></td><td>✅ <b>Pertinent</b></td><td>Indicateur cœur de l'activité hôtelière : part des chambres vendues, directement actionnable via le Channel Manager (allotements, ouvertures/fermetures de canaux).</td></tr>
                  <tr><td><strong>RevPAR</strong> (revenu moyen par chambre disponible)</td><td>✅ <b>Pertinent</b></td><td>Combine prix (ADR) et occupation en un indicateur de <b>rentabilité</b> comparable dans le temps et entre établissements : c'est LE KPI de performance d'un hôtel.</td></tr>
                  <tr><td><strong>Temps de chargement du site web de l'hôtel</strong></td><td>❌ <b>Non pertinent</b> (comme KPI de performance hôtelière)</td><td>C'est un indicateur <b>technique</b> (qualité du site/IT), pas un KPI de performance commerciale de l'hôtel : il ne mesure ni occupation, ni revenu, ni rentabilité. Il peut être suivi par le service informatique (et influencer indirectement les ventes directes), mais ne doit pas figurer parmi les KPI de pilotage de l'hôtelier.</td></tr>
                  <tr><td><strong>Taux de conversion demandes → réservations</strong></td><td>✅ <b>Pertinent</b></td><td>Mesure l'<b>efficacité commerciale des canaux</b> : part des demandes de disponibilité transformées en réservations. Un taux faible révèle un problème de prix, de contenu (photos/descriptifs) ou de friction dans le tunnel de réservation — directement corrigeable via le Channel Manager.</td></tr>
                </table>
                <div class="tip">🧠 <strong>Critère de tri le jour J :</strong> un KPI de performance hôtelière doit mesurer <b>occupation, prix, revenu ou efficacité commerciale</b> — tout indicateur purement technique (temps de chargement, uptime serveur) relève du <em>monitoring IT</em>, pas du pilotage métier.</div>
              `,
            },
          ],
        },
      ],
    },

    /* ================= 5. RÉSEAUX, DEVOPS & CLOUD ================= */
    {
      id: "reseaux",
      num: "5",
      title: "Réseaux, DevOps et Cloud (20 pts)",
      theme: "Synchronisation OTA, disponibilité, micro-services, CI/CD, sécurité",
      points: 20,
      exercises: [
        {
          id: "cloud",
          title: "Contraintes réseau, disponibilité, DevOps et sécurité",
          questions: [
            {
              id: "q01",
              label: "Q01",
              title: "Quatre contraintes techniques réseau et leurs impacts",
              status: "done",
              images: [],
              statement:
                "<strong>Q01 — Le Channel Manager doit gérer plusieurs contraintes techniques liées au réseau pour assurer la synchronisation hôtel ↔ OTA. Citer quatre contraintes techniques et expliquer leurs impacts</strong> sur le fonctionnement du système.",
              correction: `
                <h4>✅ Quatre contraintes et leurs impacts</h4>
                <table>
                  <tr><th style="width:26%">Contrainte</th><th>Impact sur le système</th></tr>
                  <tr><td><strong>1. Latence réseau</strong> (délai de propagation des mises à jour)</td><td>La promesse du Channel Manager est la synchronisation <b>temps réel</b> : si la baisse de stock met 10 minutes à arriver chez Expedia, la même chambre peut être vendue deux fois → <b>surbooking</b> et clients sans chambre à l'arrivée. La latence détermine donc directement la fiabilité commerciale.</td></tr>
                  <tr><td><strong>2. Bande passante & volumétrie</strong></td><td>Le système échange des milliers de tarifs/stocks par jour (grilles par dates, marchés, canaux) et des catalogues lourds (photos). Une bande passante insuffisante <b>sature les files de synchronisation</b> : les mises à jour arrivent en retard ou par paquets, les OTA affichent des tarifs périmés.</td></tr>
                  <tr><td><strong>3. Disponibilité / fiabilité de la connexion</strong></td><td>Coupures ou pannes d'un lien (hôtel ↔ cloud, cloud ↔ OTA) = <b>désynchronisation</b> : l'hôtel vend en direct une chambre déjà vendue via Booking. Il faut des mécanismes de <b>reprise</b> (files d'attente, rejeu des événements) pour ne perdre aucun message.</td></tr>
                  <tr><td><strong>4. Sécurité & confidentialité du transit</strong></td><td>Les données échangées incluent des <b>données personnelles clients</b> et des informations de paiement : un réseau non protégé expose au vol/interception (fraude, sanctions RGPD). Chiffrement des échanges (TLS), authentification des partenaires et intégrité des messages sont obligatoires.</td></tr>
                </table>
                <blockquote><strong>Contrainte bonus recevable :</strong> <em>hétérogénéité / interopérabilité</em> des systèmes des OTA (protocoles et formats différents) — chaque connecteur doit traduire le modèle interne vers le format du partenaire, ce qui fragilise la chaîne en cas de changement d'API côté OTA.</blockquote>
              `,
            },
            {
              id: "q02",
              label: "Q02",
              title: "Protocoles, standards API et technologies temps réel",
              status: "done",
              images: [],
              statement:
                "<strong>Q02 — Quels protocoles, standards et technologies réseau un Channel Manager moderne doit-il supporter</strong> pour une synchronisation fiable et sécurisée avec les OTA ? Citer deux éléments par catégorie et indiquer leurs avantages.",
              correction: `
                <h4>✅ Réponses par catégorie (2 éléments + avantages)</h4>
                <table>
                  <tr><th style="width:24%">Catégorie</th><th>Élément</th><th>Avantages</th></tr>
                  <tr><td rowspan="2"><strong>Protocoles sécurisés</strong></td><td><strong>HTTPS / TLS 1.3</strong></td><td>Chiffrement de bout en bout des échanges (prix, stocks, données clients), authentification du serveur, intégrité des messages — le standard de facto de toutes les API OTA.</td></tr>
                  <tr><td><strong>VPN / IPsec</strong> (ou SFTP)</td><td>Tunnel chiffré permanent entre l'hôtel et le Channel Manager : utile pour les gros volumes de synchronisation et les accès administrateurs (réseau privé virtuel = confiance renforcée).</td></tr>
                  <tr><td rowspan="2"><strong>Standards API</strong></td><td><strong>REST / JSON</strong> (+ OpenAPI)</td><td>Simple, léger, lisible par toutes les OTA modernes ; documentation OpenAPI générée automatiquement pour les connecteurs.</td></tr>
                  <tr><td><strong>SOAP / XML</strong> (OpenTravel / HTNG)</td><td>Standard historique de l'hôtellerie : messages structurés et validés par schéma, encore indispensable pour les grossistes/OTA qui n'ont pas migré vers REST.</td></tr>
                  <tr><td rowspan="2"><strong>Technologies réseau temps réel & infrastructure</strong></td><td><strong>Webhooks + files de messages (Kafka/RabbitMQ)</strong></td><td>Notification instantanée à chaque changement de stock/prix et <b>rejeu automatique</b> des événements manqués : découplage et fiabilité de la diffusion multi-OTA.</td></tr>
                  <tr><td><strong>WebSocket</strong> (et CDN pour le catalogue)</td><td>Connexion persistante bidirectionnelle pour les mises à jour instantanées côté navigateur (stocks du calendrier) ; le CDN sert photos/catalogues au plus près des clients/partenaires.</td></tr>
                </table>
                <div class="tip">🧠 <strong>Complément à citer si place :</strong> <em>OAuth2 / clés API</em> pour l'authentification des partenaires (sécurité des accès, cf. Q06), et les <em>normes de connectivité OTA</em> (spécifications Booking.com Connectivity / Expedia EPS) qui imposent le format des flux de disponibilité.</div>
              `,
            },
            {
              id: "q03",
              label: "Q03",
              title: "Garantir la disponibilité des données (mesures, risques, contre-mesures)",
              status: "done",
              images: [],
              statement:
                "<strong>Q03 — Quelles mesures mettre en place pour garantir la disponibilité des données échangées via un Channel Manager ?</strong> Pour chaque mesure (4 attendues) : décrire le risque associé et la contre-mesure recommandée.",
              correction: `
                <h4>✅ Quatre mesures (risque → contre-mesure)</h4>
                <table>
                  <tr><th style="width:22%">Mesure</th><th style="width:34%">Risque associé</th><th>Contre-mesure recommandée</th></tr>
                  <tr><td><strong>1. Réplication des bases de données</strong></td><td>Panne ou corruption de la BD primaire → perte d'accès aux réservations en pleine activité (service indisponible).</td><td>Réplica(s) en lecture + bascule automatique (failover) vers une copie synchronisée en temps réel ; réplication multi-zones (plusieurs datacenters).</td></tr>
                  <tr><td><strong>2. Sauvegardes régulières testées + restauration (PITR)</strong></td><td>Suppression accidentelle, ransomware ou bug logiciel corrompant les données → perte définitive d'historique.</td><td>Sauvegardes automatiques fréquentes (dont <b>point-in-time recovery</b> via les journaux), stratégie <b>3-2-1</b> (3 copies, 2 supports, 1 hors site), <b>tests de restauration</b> périodiques (une sauvegarde non testée ne vaut rien).</td></tr>
                  <tr><td><strong>3. Haute disponibilité de l'infrastructure</strong></td><td>Panne d'un serveur applicatif ou d'un lien réseau → interruption de la synchronisation OTA (stocks figés, surbooking).</td><td>Cluster + <b>répartiteur de charge</b> (plusieurs instances des micro-services), déploiement multi-AZ cloud, files de messages avec rejeu pour absorber les coupures temporaires.</td></tr>
                  <tr><td><strong>4. Supervision, alertes et plan de reprise (PCA/PRA)</strong></td><td>Panne silencieuse non détectée (ex. connecteur Booking en échec depuis des heures) → désynchronisation durable sans que personne ne réagisse.</td><td>Monitoring 24/7 (Prometheus/Grafana), seuils d'alerte sur les échecs de synchronisation, <b>RPO/RTO</b> définis et plan de reprise documenté/testé, astreinte.</td></tr>
                </table>
                <blockquote><strong>Vocabulaire à placer :</strong> <em>RPO</em> (point de reprise : perte de données maximale tolérée) et <em>RTO</em> (délai de reprise maximal) chiffrent la disponibilité ; la <strong>redondance</strong> (réplicas, clusters, multi-zones) traite la panne, les <strong>sauvegardes</strong> traitent la perte de données.</blockquote>
              `,
            },
            {
              id: "q04",
              label: "Q04",
              title: "Architecture micro-services cloud : avantages et composants",
              status: "done",
              images: [],
              statement:
                "<strong>Q04 — L'équipe DevOps a retenu une architecture micro-services déployée dans le cloud.</strong> 1) Citer trois avantages majeurs. 2) Donner les éléments clés en précisant le rôle de chaque composant.",
              correction: `
                <h4>✅ 1) Trois avantages majeurs</h4>
                <ol>
                  <li><strong>Déploiement indépendant et rapide :</strong> chaque service (tarifs, réservations, connecteurs OTA) se déploie seul, sans arrêter tout le Channel Manager → livraisons fréquentes et correctifs ciblés (crucial quand une OTA change son API).</li>
                  <li><strong>Scalabilité à la demande :</strong> en haute saison, on scale uniquement le service « Réservations » (pic de demandes) sans surdimensionner tout le système — le cloud paie à l'usage.</li>
                  <li><strong>Résilience et isolation des pannes :</strong> la panne du service « synchronisation Expedia » n'entraîne pas Booking ni le catalogue ; les équipes peuvent aussi choisir la technologie adaptée à chaque service (polyglotte).</li>
                </ol>
                <h4>✅ 2) Éléments clés et rôles</h4>
                <table>
                  <tr><th style="width:28%">Composant</th><th>Rôle / description</th></tr>
                  <tr><td><strong>API Gateway</strong></td><td>Point d'entrée unique : routage vers les services, authentification (OAuth2/JWT), limitation de débit, journalisation des appels des hôtels et des OTA.</td></tr>
                  <tr><td><strong>Micro-services métier</strong></td><td>Services autonomes par domaine : Catalogue/Hôtels, Tarifs, Contrats, Réservations, Synchronisation OTA — chacun déployable indépendamment.</td></tr>
                  <tr><td><strong>Base de données par service</strong></td><td>Chaque service possède sa BD (relationnelle MySQL/PostgreSQL pour les contrats/réservations ; MongoDB pour les disponibilités) — autonomie et schéma adapté au domaine.</td></tr>
                  <tr><td><strong>Message broker (Kafka / RabbitMQ)</strong></td><td>Communication asynchrone par événements (réservation créée, stock modifié…) : diffusion fiable aux connecteurs OTA, découplage entre services.</td></tr>
                  <tr><td><strong>Découverte de services</strong> (Eureka/Consul, Kubernetes DNS)</td><td>Annuaire dynamique : les services retrouvent leurs pairs malgré les redémarrages et le scaling automatique.</td></tr>
                  <tr><td><strong>Conteneurisation & orchestration</strong> (Docker, Kubernetes)</td><td>Empaquette chaque service, le déploie/scale automatiquement dans le cloud, redémarre les instances en panne (auto-réparation).</td></tr>
                  <tr><td><strong>Supervision</strong> (Prometheus/Grafana, ELK)</td><td>Métriques, logs centralisés, alertes : observabilité de bout en bout (latence des syncs, erreurs OTA…).</td></tr>
                </table>
                <div class="tip">🧠 <strong>Le mot-clé à placer :</strong> chaque micro-service est <b>autonome</b> (son code, sa BD, son déploiement) et communique via des <b>APIs/événements</b> — c'est l'opposé du monolithe où tout est lié.</div>
              `,
            },
            {
              id: "q05",
              label: "Q05",
              title: "Pipeline DevOps CI/CD du Channel Manager (8 étapes)",
              status: "done",
              images: [],
              statement:
                "<strong>Q05 — Expliquer en détail le pipeline DevOps (CI/CD) pour le déploiement d'un Channel Manager dans un environnement virtualisé.</strong> Pour chaque étape (8 attendues) : outils associés, étapes critiques, risques en cas d'erreur. Puis : 3 avantages d'un tel pipeline.",
              correction: `
                <h4>✅ Les 8 étapes du pipeline (outils · point critique · risque)</h4>
                <table>
                  <tr><th style="width:16%">Étape</th><th style="width:26%">Outils associés</th><th style="width:28%">Étapes critiques</th><th>Risque en cas d'erreur</th></tr>
                  <tr><td><strong>1. Commit / Pull Request</strong></td><td>Git (GitHub/GitLab), webhook</td><td>Message clair, revue de code (code review), branche protégée sur <code>main</code></td><td>Code fautif fusionné sans relecture → défauts propagés dans tout le pipeline</td></tr>
                  <tr><td><strong>2. Intégration continue — build</strong></td><td>Jenkins / GitLab CI / GitHub Actions ; Maven/Gradle</td><td>Compilation reproductible, dépendances verrouillées</td><td>Build cassé ou non reproductible → impossible de livrer (ou livrable différent du testé)</td></tr>
                  <tr><td><strong>3. Tests automatisés</strong></td><td>JUnit (unitaires), mocks/BD de test, Postman/Newman</td><td>Tests unitaires + d'intégration sur services/BD, tests de non-régression</td><td>Bug non détecté (ex. calcul de prix faux) → réservations tarifées erronées en production</td></tr>
                  <tr><td><strong>4. Qualité & sécurité du code</strong></td><td>SonarQube, SAST, scan de dépendances</td><td>Seuils qualité bloquants, vulnérabilités critiques rejetées</td><td>Faille de sécurité (ex. injection SQL) livrée en production → données clients exposées</td></tr>
                  <tr><td><strong>5. Packaging / conteneurisation</strong></td><td>Docker, registre d'images (Harbor/ECR)</td><td>Image versionnée (tag = SHA du commit), scan d'image</td><td>Image incohérente ou vulnérable déployée ; impossibilité de revenir à la version précédente identifiée</td></tr>
                  <tr><td><strong>6. Déploiement staging + tests E2E</strong></td><td>Kubernetes (Helm/Kustomize), Selenium/Cypress</td><td>Environnement virtualisé identique à la prod ; parcours complet : créer une réservation via un connecteur OTA simulé</td><td>Comportement différent en prod (config, réseau) → incident découvert par les clients</td></tr>
                  <tr><td><strong>7. Déploiement production</strong></td><td>Kubernetes, stratégies blue/green ou canary</td><td>Déploiement progressif, health checks, feature flags</td><td>Coupure de service ou surbooking pendant le déploiement en pleine saison</td></tr>
                  <tr><td><strong>8. Monitoring & rollback</strong></td><td>Prometheus/Grafana, ELK ; rollback K8s/Helm</td><td>Alertes sur erreurs de synchronisation OTA ; rollback en 1 commande vers l'image précédente</td><td>Incident non détecté ou retour arrière impossible → désynchronisation durable avec les OTA</td></tr>
                </table>
                <h4>✅ Trois avantages pour un Channel Manager moderne</h4>
                <ul>
                  <li><strong>Fiabilité des livraisons :</strong> chaque version est testée (unitaires, intégration, E2E, sécurité) avant de toucher la production — or un Channel Manager ne peut pas « tester en vrai » avec des réservations clients.</li>
                  <li><strong>Rapidité + réversibilité :</strong> déploiements fréquents en quelques minutes (réagir vite à un changement d'API Booking) avec <strong>rollback immédiat</strong> en cas d'incident (blue/green), sans coupure pour les hôtels.</li>
                  <li><strong>Traçabilité et conformité :</strong> chaque mise en production est liée à un commit identifié, avec rapports de qualité/sécurité archivés — indispensable pour auditer un système qui manipule paiements et données personnelles.</li>
                </ul>
              `,
            },
            {
              id: "q06",
              label: "Q06",
              title: "Trois risques majeurs de sécurité (conséquences, contre-mesures)",
              status: "done",
              images: [],
              statement:
                "<strong>Q06 — Identifier et expliquer trois risques de sécurité majeurs auxquels un Channel Manager est exposé.</strong> Pour chaque risque : conséquences possibles et contre-mesures recommandées.",
              correction: `
                <h4>✅ Trois risques majeurs</h4>
                <table>
                  <tr><th style="width:22%">Risque</th><th style="width:39%">Conséquences possibles</th><th>Contre-mesures recommandées</th></tr>
                  <tr><td><strong>1. Fuite de données personnelles et de paiement</strong> (clients, cartes bancaires, passeports)</td><td>Usurpation d'identité, fraude à la carte, sanctions <b>RGPD</b> (amendes jusqu'à 4 % du CA mondial), perte de confiance des hôtels et des clients.</td><td>Chiffrement au repos (AES) et en transit (TLS), <b>minimisation</b> des données collectées, conformité <b>PCI-DSS</b> pour les paiements (ou délégation à un prestataire certifié), cloisonnement des accès et journalisation.</td></tr>
                  <tr><td><strong>2. Accès non autorisés / compromission de comptes et clés API</strong> (comptes hôteliers, clés des connecteurs OTA)</td><td>Un attaquant modifie les tarifs, annule des réservations ou détourne les commissions ; des stocks faux sont diffusés à toutes les OTA en quelques minutes.</td><td><b>MFA</b> pour les administrateurs, <b>OAuth2 + rotation régulière des clés API</b>, principe du <b>moindre privilège</b> par rôle, détection d'anomalies (connexions inhabituelles), révocation immédiate des jetons.</td></tr>
                  <tr><td><strong>3. Abus des API publiques</strong> (injection, scraping, déni de service) sur les endpoints de réservation/disponibilité</td><td>Extraction massive des tarifs/stocks (concurrence déloyale), indisponibilité du service en pic de réservation (perte de ventes), injections SQL vers la BD.</td><td><b>WAF</b> et <b>rate limiting</b> par partenaire/IP, validation stricte des entrées (<code>PreparedStatement</code> côté DAO), tests de sécurité/pentests réguliers, CDN + autoscaling anti-DDoS.</td></tr>
                </table>
                <blockquote><strong>Menace connexe recevable :</strong> le <em>ransomware</em> sur l'infrastructure (données chiffrées, service arrêté) → contre-mesures : sauvegardes hors ligne testées (cf. Q03), segmentation réseau, plan de reprise. Dans tous les cas, la réponse suit le schéma <em>prévention → détection → réaction</em>.</blockquote>
              `,
            },
            {
              id: "q07",
              label: "Q07",
              title: "Trois tests essentiels avant production (objectif, impact)",
              status: "done",
              images: [],
              statement:
                "<strong>Q07 — Avant la mise en production, choisir trois tests parmi :</strong> unitaires · intégration · performance/charge · sécurité · fonctionnels E2E · interopérabilité OTA · régression (TNR). Pour chacun : objectif et impact sur la qualité du service.",
              correction: `
                <h4>✅ Trois tests choisis et justifiés (tout trio cohérent est accepté)</h4>
                <table>
                  <tr><th style="width:20%">Test</th><th style="width:40%">Objectif</th><th>Impact sur la qualité du service</th></tr>
                  <tr><td><strong>1. Tests d'intégration</strong></td><td>Vérifier que les services coopèrent correctement : réservation créée via l'API → stock décrémenté en BD → prix issu du bon contrat/plan tarifaire.</td><td><b>Fiabilité</b> des chaînes métier : la plupart des bugs d'un Channel Manager naissent aux frontières (API ↔ service ↔ BD), pas dans une fonction isolée. Sans eux, des incohérences de stock passent en production.</td></tr>
                  <tr><td><strong>2. Tests de performance / charge</strong></td><td>Simuler les pics (haute saison, ouvertures de ventes, milliers de requêtes de disponibilité simultanées) et mesurer temps de réponse, saturation des files de messages et des BD.</td><td><b>Disponibilité</b> au moment où elle compte : un Channel Manager lent en août perd des réservations et se désynchronise des OTA. Ces tests dimensionnent l'autoscaling et détectent les goulots avant les clients.</td></tr>
                  <tr><td><strong>3. Tests de sécurité</strong></td><td>Tester l'authentification des partenaires, l'autorisation par rôle, la validation des entrées (injections), le chiffrement des flux et les clés API (revue + pentest).</td><td><b>Confiance et conformité</b> : le système manipule données personnelles et paiements — une faille = fuite RGPD et amendes. Impact direct sur la crédibilité commerciale du produit.</td></tr>
                </table>
                <h4>Les autres tests de la liste (repères)</h4>
                <ul>
                  <li><strong>Tests unitaires :</strong> valident des fonctions isolées (ex. <code>capaciteChambreOk</code>, calcul de revenu) — base rapide de la pyramide de tests.</li>
                  <li><strong>Tests fonctionnels / E2E :</strong> parcours complet utilisateur (créer un contrat → publier → réserver via OTA simulée → annuler) — vérifie la conformité au besoin métier de bout en bout.</li>
                  <li><strong>Tests d'interopérabilité OTA :</strong> vérifient chaque connecteur contre les spécifications des partenaires (Booking, Expedia…) — indispensables vu l'hétérogénéité des API.</li>
                  <li><strong>Tests de régression (TNR) :</strong> rejeu automatique de la suite de tests à chaque évolution pour garantir qu'aucune fonctionnalité existante n'a été cassée.</li>
                </ul>
              `,
            },
          ],
        },
      ],
    },
  ],
};
