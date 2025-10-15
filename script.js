let isProcessing = false;
let currentActivityType = null; // Track the selected activity type
let questionnaireStep = 0; // Track the current step in the questionnaire

// Function to query the AI API
async function query(data) {
  const response = await fetch(
    "http://localhost:3000/api/v1/prediction/0256edae-a1e9-4f21-b2d3-05b76bbb782a",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    }
  );
  const result = await response.json();
  return result;
}

// Function to add bot message
function addBotMessage(message) {
  const chatbotBody = document.getElementById('chatbot-body');
  const newMessage = document.createElement('div');
  newMessage.className = 'chatbot-message bot';
  newMessage.innerHTML = message;
  chatbotBody.appendChild(newMessage);
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

// Function to add user message
function addUserMessage(message) {
  const chatbotBody = document.getElementById('chatbot-body');
  const newMessage = document.createElement('div');
  newMessage.className = 'chatbot-message user';
  newMessage.textContent = message;
  chatbotBody.appendChild(newMessage);
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

// Function to show E-Service submenu
function showEServiceSubmenu() {
  const chatbotButtons = document.getElementById('chatbot-buttons');
  chatbotButtons.innerHTML = `
    <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation contribuable</button>
    <button class="chatbot-button" onclick="handleButtonClick('Télédeclaration')">Télédeclaration</button>
    <button class="chatbot-button" onclick="handleButtonClick('DSF')">DSF</button>
    <button class="chatbot-button" onclick="handleButtonClick('IRPP')">IRPP</button>
    <button class="chatbot-button" onclick="handleButtonClick('OTP/E-billing')">OTP/E-billing</button>
    <button class="chatbot-button" onclick="handleButtonClick('Documents fiscaux')">Documents fiscaux</button>
    <button class="chatbot-button" onclick="handleButtonClick('Bénéficiaire effectif')">Bénéficiaire effectif</button>
    <button class="chatbot-button" onclick="handleButtonClick('Doctrine fiscale')">Doctrine fiscale</button>
    <button class="chatbot-button" onclick="handleButtonClick('Help Desk')">Help Desk</button>
    <button class="chatbot-button" onclick="handleButtonClick('Authentifier ACF')">Authentifier ACF</button>
  `;
}

// Function to handle button clicks
function handleButtonClick(option) {
  const chatbotBody = document.getElementById('chatbot-body');
  const chatbotButtons = document.getElementById('chatbot-buttons');

  // Add user message (button text) first
  addUserMessage(option);

  let response = '';
  switch (option) {
    case 'Renseignement':
      response = 'Vous avez sélectionné Renseignement. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Quittance')">Quittance</button>
        <button class="chatbot-button" onclick="handleButtonClick('Fichier des contribuables')">Fichier des contribuables</button>
        <button class="chatbot-button" onclick="handleButtonClick('Calendrier')">Calendrier</button>
        <button class="chatbot-button" onclick="handleButtonClick('Centre des impôts')">Centre des impôts</button>
        <button class="chatbot-button" onclick="handleButtonClick('Centre dappel')">Centre d\'appel</button>
      `;
      addBotMessage(response);
      break;
    case 'E-Service':
      response = 'Êtes-vous un contribuable professionnel ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non')">Non</button>
      `;
      addBotMessage(response);
      break;
    case 'Oui':
      response = 'Quel est votre type d\'activité ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Entreprise')">Entreprise</button>
        <button class="chatbot-button" onclick="handleButtonClick('Artisan/Commerçant')">Artisan/Commerçant</button>
        <button class="chatbot-button" onclick="handleButtonClick('Profession libérale')">Profession libérale</button>
      `;
      addBotMessage(response);
      break;
    case 'Non':
      response = 'Quel est votre statut ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Propriétaire')">Propriétaire</button>
        <button class="chatbot-button" onclick="handleButtonClick('Loueur')">Loueur</button>
        <button class="chatbot-button" onclick="handleButtonClick('Particulier à revenus exceptionnels')">Particulier à revenus exceptionnels</button>
      `;
      addBotMessage(response);
      break;
    // Nouveaux cas pour les types d'activité professionnelle
    case 'Entreprise':
      response = 'Veuillez choisir une obligation :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Télédeclaration')">Télédéclaration</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gérer vos retenus')">Gérer vos retenus</button>
        <button class="chatbot-button" onclick="handleButtonClick('Authentifier ACF')">Authentifier ACF(Hopitaux, marchés publics)</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Suivant')">Suivant</button>
      `;
      addBotMessage(response);
      break;
    case 'Artisan/Commerçant':
      response = 'Veuillez choisir une obligation :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('DSF')">DSF</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
        <button class="chatbot-button" onclick="handleButtonClick('Suivant')">Suivant</button>
      `;
      addBotMessage(response);
      break;
    case 'Profession libérale':
      response = 'Veuillez choisir une obligation :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('IRPP')">IRPP</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Suivant')">Suivant</button>
      `;
      addBotMessage(response);
      break;
    // Options pour les non-professionnels
    case 'Propriétaire':
      response = 'Vous avez sélectionné Propriétaire. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Impôt foncier')">Impôt foncier</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
      `;
      addBotMessage(response);
      break;
    case 'Loueur':
      response = 'Vous avez sélectionné Loueur. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('IRPP foncier')">IRPP foncier</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
      `;
      addBotMessage(response);
      break;
    case 'Particulier à revenus exceptionnels':
      response = 'Vous avez sélectionné Particulier à revenus exceptionnels. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Immatriculation contribuable')">Immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('IRPP sur plus-values')">IRPP sur plus-values</button>
        <button class="chatbot-button" onclick="handleButtonClick('OTP')">OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
      `;
      addBotMessage(response);
      break;
    case 'Suivant':
      questionnaireStep = 1;
      response = 'Avez-vous une comptabilité ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui (Comptabilité)')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non (Comptabilité)')">Non</button>
      `;
      addBotMessage(response);
      break;
    // Nouveau parcours questionnaire
    case 'Oui (Comptabilité)':
      questionnaireStep = 1;
      response = 'Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('DSF')">DSF</button>
        <button class="chatbot-button" onclick="handleButtonClick('Télédeclaration')">Télédéclaration</button>
        <button class="chatbot-button" onclick="handleButtonClick('Notification')">Notification</button>
        <button class="chatbot-button" onclick="handleButtonClick('Continuer (Comptabilité)')">Continuer</button>
      `;
      addBotMessage(response);
      break;
    case 'Non (Comptabilité)':
    case 'Continuer (Comptabilité)':
      questionnaireStep = 2;
      response = 'Avez-vous des salariés ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui (Salariés)')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non (Salariés)')">Non</button>
      `;
      addBotMessage(response);
      break;
    case 'Oui (Salariés)':
      questionnaireStep = 2;
      response = 'Veuillez choisir une option:';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Gérer vos retenus')">Gérer retenus à la source</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des utilisateurs E-Billing')">Gérer utilisateur E-billing</button>
        <button class="chatbot-button" onclick="handleButtonClick('Continuer (Salariés)')">Continuer</button>
      `;
      addBotMessage(response);
      break;
    case 'Non (Salariés)':
    case 'Continuer (Salariés)':
      questionnaireStep = 3;
      response = 'Êtes-vous une société avec plusieurs associés ?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui (Associés)')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non (Associés)')">Non</button>
      `;
      addBotMessage(response);
      break;
    case 'Oui (Associés)':
      questionnaireStep = 3;
      response = 'Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Déclarer les bénéficiaires effectifs')">Déclarer les bénéficiaires effectifs</button>
        <button class="chatbot-button" onclick="handleButtonClick('Continuer (Associés)')">Continuer</button>
      `;
      addBotMessage(response);
      break;
    case 'Non (Associés)':
    case 'Continuer (Associés)':
      questionnaireStep = 4;
      response = 'Avez-vous besoin d\'un justificatif fiscal?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui (Justificatif)')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non (Justificatif)')">Non</button>
      `;
      addBotMessage(response);
      break;
    case 'Oui (Justificatif)':
      questionnaireStep = 4;
      response = 'Veuillez choisir une option:';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Authentifier ACF')">Authentifier ACF(Hopitaux, marchés publics)</button>
        <button class="chatbot-button" onclick="handleButtonClick('Obtenez vos quittances')">Obtenir quittance</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Basculer vos avis sur OTP</button>
        <button class="chatbot-button" onclick="handleButtonClick('Continuer (Justificatif)')">Continuer</button>
      `;
      addBotMessage(response);
      break;
    case 'Non (Justificatif)':
    case 'Continuer (Justificatif)':
      questionnaireStep = 5;
      response = 'Voulez-vous accéder à la doctrine fiscale?';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Oui (Doctrine)')">Oui</button>
        <button class="chatbot-button" onclick="handleButtonClick('Non (Doctrine)')">Non</button>
      `;
      addBotMessage(response);
      break;
    case 'Oui (Doctrine)':
      questionnaireStep = 0;
      handleButtonClick('Doctrine fiscale');
      break;
    case 'Non (Doctrine)':
      questionnaireStep = 0;
      response = 'Revenez à la page principale pour poser votre problème à l\'agent IA.';
      addBotMessage(response);
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Agent IA')">Agent IA</button>
      `;
      break;
    // Fin du nouveau parcours questionnaire
    case 'E-Billing':
      handleButtonClick('OTP/E-billing');
      break;
    case 'ACF':
      handleButtonClick('Authentifier ACF');
      break;
    case 'Impôt foncier':
      handleButtonClick('Payer son Impôt foncier');
      break;
    case 'IRPP foncier':
      handleButtonClick('Payer son IRPP foncier');
      break;
    case 'IRPP sur plus-values':
      handleButtonClick('Payer son IRPP sur plus-values');
      break;
    case 'Déclarer les bénéficiaires effectifs':
      handleButtonClick('Bénéficiaire effectif');
      break;
    case 'Immatriculation':
      response = 'Vous avez sélectionné Immatriculation. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Qui doit simmatriculer')">Qui doit s'immatriculer</button>
        <button class="chatbot-button" onclick="handleButtonClick('Comment simmatriculer')">Comment s'immatriculer</button>
        <button class="chatbot-button" onclick="handleButtonClick('Régularité dune immatriculation')">Régularité d'une immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Sanction dimmatriculation')">Sanction d'immatriculation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Mettre à jour immatriculation')">Mettre à jour immatriculation</button>
      `;
      addBotMessage(response);
      break;
    case 'DSF':
      response = 'Vous avez sélectionné DSF. Cliquer <a href="https://teledeclaration-dgi.cm/?d=DSF">ici</a> pour télédéclarer vos DSF en ligne.';
      addBotMessage(response);
      break;
    case 'OTP':
      response = 'Vous avez sélectionné OTP/E-billing. Cliquer <a href="https://otp.dgi.cm/otp/faces/login.jspx">ici</a> pour payer vos impôts en ligne.';
      addBotMessage(response);
      break;
    case 'Notification':
      response = 'Vous avez sélectionné Notification. Cliquer <a href="https://otp.dgi.cm/otp_notification/">ici</a> pour obtenir vos quittances OTP.';
      addBotMessage(response);
      break;
    case 'Télédeclaration':
      response = 'Vous avez sélectionné Télédeclaration. Cliquer <a href="https://www.impots.cm/fr/teledeclaration">ici</a> pour télédéclarer vos impôts en ligne.';
      addBotMessage(response);
      break;
    case 'IRPP':
      response = 'Vous avez sélectionné IRPP. Cliquer <a href="https://teledeclaration-dgi.cm/?d=IRPP">ici</a> pour télédéclarer vos IRPP en ligne.';
      addBotMessage(response);
      break;
    case 'Avis dimposition':
      response = 'Vous avez sélectionné Avis d\'imposition. Cliquer <a href="https://otp.dgi.cm/avisImposition/avis/">ici</a> pour basculer vos avis sur OTP.';
      addBotMessage(response);
      break;
    case 'Gestion des processus':
      response = 'Vous avez sélectionné Gestion des processus. Cliquer <a href="https://otp.dgi.cm/otp/faces/login.jspx">ici</a> pour la gestion des processus.';
      addBotMessage(response);
      break;
    case 'Payer son Impôt foncier':
      response = 'Vous avez sélectionné Payer son Impôt foncier. Cliquer <a href="https://otp.dgi.cm/otp/faces/login.jspx">ici</a> pour payer votre impôt foncier en ligne.';
      addBotMessage(response);
      break;
    case 'Payer son IRPP foncier':
      response = 'Vous avez sélectionné Payer son IRPP foncier. Cliquer <a href="https://teledeclaration-dgi.cm/?d=IRPP">ici</a> pour payer votre IRPP foncier en ligne.';
      addBotMessage(response);
      break;
    case 'Payer son IRPP sur plus-values':
      response = 'Vous avez sélectionné Payer son IRPP sur plus-values. Cliquer <a href="https://teledeclaration-dgi.cm/?d=IRPP">ici</a> pour payer votre IRPP sur plus-values en ligne.';
      addBotMessage(response);
      break;
    case 'OTP/E-billing':
      response = 'Vous avez sélectionné OTP/E-billing. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Payer vos impôts')">Payer vos impôts</button>
        <button class="chatbot-button" onclick="handleButtonClick('Obtenez vos quittances')">Obtenez vos quittances</button>
        <button class="chatbot-button" onclick="handleButtonClick('Avis dimposition')">Avis d'imposition</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des processus')">Gestion des processus</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gérer vos retenus')">Gérer vos retenus</button>
        <button class="chatbot-button" onclick="handleButtonClick('Gestion des utilisateurs E-Billing')">Gestion des utilisateurs E-Billing</button>
      `;
      addBotMessage(response);
      break;
    case 'Payer vos impôts':
      response = 'Vous avez sélectionné Payer vos impôts. Cliquer <a href="https://otp.dgi.cm/otp/faces/login.jspx">ici</a> pour payer vos impôts en ligne.';
      addBotMessage(response);
      break;
    case 'Obtenez vos quittances':
      response = 'Vous avez sélectionné Obtenez vos quittances. Cliquer <a href="https://otp.dgi.cm/otp_notification/">ici</a> pour obtenir vos quittances OTP.';
      addBotMessage(response);
      break;
    case 'Gérer vos retenus':
      response = 'Vous avez sélectionné Gérer vos retenus à la source. Cliquer <a href="https://otp.dgi.cm/ebilling/faces/welcomepublic.jspx">ici</a> pour gérer vos revenus à la source.';
      addBotMessage(response);
      break;
    case 'Gestion des utilisateurs E-Billing':
      response = 'Vous avez sélectionné Gestion des utilisateurs E-Billing. Cliquer <a href="https://otp.dgi.cm/appgu/faces/login.jspx">ici</a> pour administrer et gérer vos utilisateurs.';
      addBotMessage(response);
      break;
    case 'Immatriculation contribuable':
      response = 'Vous avez sélectionné Immatriculation contribuable. Cliquer <a href="https://teledeclaration-dgi.cm/modules/Common/Account/eregistration.aspx?er=empty">ici</a> pour vous immatriculer en ligne.';
      addBotMessage(response);
      break;
    case 'Documents fiscaux':
      response = 'Vous avez sélectionné Documents fiscaux. Cliquer <a href="https://fanr.harmony2.cm/">ici</a> pour vos documents fiscaux.';
      addBotMessage(response);
      break;
    case 'Bénéficiaire effectif':
      response = 'Vous avez sélectionné Bénéficiaire effectif. Cliquer <a href="https://bef.harmony2.cm/">ici</a> pour accéder au service.';
      addBotMessage(response);
      break;
    case 'Doctrine fiscale':
      response = 'Vous avez sélectionné Doctrine fiscale. Cliquer <a href="https://doctrine.harmony2.cm/">ici</a> pour accéder au service.';
      addBotMessage(response);
      break;
    case 'Help Desk':
      response = 'Vous avez sélectionné Help Desk. Cliquer <a href="https://support.harmony2.cm/">ici</a> pour demande d\'assistance.';
      addBotMessage(response);
      break;
    case 'Authentifier ACF':
      response = 'Vous avez sélectionné Authentifier ACF. Cliquer <a href="https://mesure.dgi.cm:8077/">ici</a> pour authentifier votre ACF.';
      addBotMessage(response);
      break;
    case 'Doc':
      response = 'Vous avez sélectionné Doc. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Bibliothèque')">Bibliothèque</button>
        <button class="chatbot-button" onclick="handleButtonClick('Médiathèque')">Médiathèque</button>
        <button class="chatbot-button" onclick="handleButtonClick('Assistance')">Assistance</button>
      `;
      addBotMessage(response);
      break;
    case 'Bibliothèque':
      response = 'Vous avez sélectionné Bibliothèque. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Charte du contribuable')">Charte du contribuable</button>
        <button class="chatbot-button" onclick="handleButtonClick('Loi et règlement')">Loi et règlement</button>
        <button class="chatbot-button" onclick="handleButtonClick('Convention')">Convention</button>
        <button class="chatbot-button" onclick="handleButtonClick('News')">News</button>
        <button class="chatbot-button" onclick="handleButtonClick('Présentation')">Présentation</button>
        <button class="chatbot-button" onclick="handleButtonClick('Rapports annuels')">Rapports annuels</button>
        <button class="chatbot-button" onclick="handleButtonClick('Statistiques')">Statistiques</button>
      `;
      addBotMessage(response);
      break;
    case 'Charte du contribuable':
      response = 'Vous avez sélectionné Charte du contribuable. Cliquer <a href="https://www.impots.cm/fr/documents/36">ici</a> pour accéder à la charte du contribuable.';
      addBotMessage(response);
      break;
    case 'Loi et règlement':
      response = 'Vous avez sélectionné Loi et règlement. Cliquer <a href="https://www.impots.cm/fr/documents/39">ici</a> pour accéder aux lois et règlements fiscaux.';
      addBotMessage(response);
      break;
    case 'Convention':
      response = 'Vous avez sélectionné Convention. Cliquer <a href="https://www.impots.cm/fr/documents/37">ici</a> pour accéder aux conventions.';
      addBotMessage(response);
      break;
    case 'News':
      response = 'Vous avez sélectionné News. Cliquer <a href="https://www.impots.cm/fr/documents/68">ici</a> pour accéder aux actualités fiscales.';
      addBotMessage(response);
      break;
    case 'Présentation':
      response = 'Vous avez sélectionné Présentation. Cliquer <a href="https://www.impots.cm/fr/documents/45">ici</a> pour accéder aux présentations de la DGI.';
      addBotMessage(response);
      break;
    case 'Rapports annuels':
      response = 'Vous avez sélectionné Rapports annuels. Cliquer <a href="https://www.impots.cm/fr/documents/46">ici</a> pour accéder aux rapports annuels de la DGI.';
      addBotMessage(response);
      break;
    case 'Statistiques':
      response = 'Vous avez sélectionné Statistiques. Cliquer <a href="https://www.impots.cm/fr/documents/79">ici</a> pour accéder aux chiffres clés de la DGI.';
      addBotMessage(response);
      break;
    case 'Médiathèque':
      response = 'Vous avez sélectionné Médiathèque. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Photothèque')">Photothèque</button>
        <button class="chatbot-button" onclick="handleButtonClick('Vidéothèque')">Vidéothèque</button>
        <button class="chatbot-button" onclick="handleButtonClick('Podcast')">Podcast</button>
      `;
      addBotMessage(response);
      break;
    case 'Photothèque':
      response = 'Vous avez sélectionné Photothèque. Cliquer <a href="https://www.impots.cm/fr/phototheque">ici</a> pour découvrir toutes nos animations, en images : séminaires, formations, réunions mensuelles, etc.';
      addBotMessage(response);
      break;
    case 'Vidéothèque':
      response = 'Vous avez sélectionné Vidéothèque. Cliquer <a href="https://www.impots.cm/fr/galerie-video">ici</a> pour découvrir nos vidéos et spots.';
      addBotMessage(response);
      break;
    case 'Podcast':
      response = 'Vous avez sélectionné Podcast. Cliquer <a href="https://www.impots.cm/fr/galerie-audio">ici</a> pour écouter nos podcasts.';
      addBotMessage(response);
      break;
    case 'Assistance':
      response = 'Vous avez sélectionné Assistance. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Manuel et guide')">Manuel et guide</button>
        <button class="chatbot-button" onclick="handleButtonClick('Jurisprudence')">Jurisprudence</button>
        <button class="chatbot-button" onclick="handleButtonClick('Lexique fiscal')">Lexique fiscal</button>
        <button class="chatbot-button" onclick="handleButtonClick('FAQ')">FAQ</button>
        <button class="chatbot-button" onclick="handleButtonClick('Code fiscal 2025')">Code fiscal 2025</button>
        <button class="chatbot-button" onclick="handleButtonClick('Doctrine fiscale')">Doctrine fiscale</button>
      `;
      addBotMessage(response);
      break;
    case 'Manuel et guide':
      response = 'Vous avez sélectionné Manuel et guide. Cliquer <a href="https://www.impots.cm/fr/documents/44">ici</a> pour accéder aux manuels et guides fiscaux.';
      addBotMessage(response);
      break;
    case 'Jurisprudence':
      response = 'Vous avez sélectionné Jurisprudence. Cliquer <a href="https://www.impots.cm/fr/documents/41">ici</a> pour accéder aux jurisprudences fiscales.';
      addBotMessage(response);
      break;
    case 'Lexique fiscal':
      response = 'Vous avez sélectionné Lexique fiscal. Cliquer <a href="https://www.impots.cm/fr/lexiquefiscal">ici</a> pour accéder au lexique fiscal.';
      addBotMessage(response);
      break;
    case 'FAQ':
      response = 'Vous avez sélectionné FAQ. Cliquer <a href="https://www.impots.cm/fr/questions">ici</a> pour accéder aux questions fréquentes.';
      addBotMessage(response);
      break;
    case 'Code fiscal 2025':
      response = 'Vous avez sélectionné Code fiscal 2025. Cliquer <a href="https://www.impots.cm/fr/code-general-des-impots-mis-jour-au-1er-janvier-2025">ici</a> pour accéder au code fiscal 2025.';
      addBotMessage(response);
      break;
    case 'Régularité dune immatriculation':
      response = 'Vous avez sélectionné Régularité d\'une immatriculation. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Info obligatoire')">Info obligatoire</button>
        <button class="chatbot-button" onclick="handleButtonClick('Cas de rejet')">Cas de rejet</button>
        <button class="chatbot-button" onclick="handleButtonClick('Documents nécessaires')">Documents nécessaires</button>
      `;
      addBotMessage(response);
      break;
    case 'Calendrier':
      response = 'Vous avez sélectionné Calendrier. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('La patente')">La patente</button>
        <button class="chatbot-button" onclick="handleButtonClick('Limpôt libératoire')">L'impôt libératoire</button>
        <button class="chatbot-button" onclick="handleButtonClick('La licence')">La licence</button>
        <button class="chatbot-button" onclick="handleButtonClick('Taxe sur la propriété')">Taxe sur la propriété</button>
        <button class="chatbot-button" onclick="handleButtonClick('Acomptes mensuels')">Acomptes mensuels</button>
        <button class="chatbot-button" onclick="handleButtonClick('Redevance superficielle')">Redevance superficielle</button>
      `;
      addBotMessage(response);
      break;
    case 'Acomptes mensuels':
      response = 'Vous avez sélectionné Acomptes mensuels. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Entreprise forestière')">Entreprise forestière</button>
        <button class="chatbot-button" onclick="handleButtonClick('Transporteur Routier')">Transporteur Routier</button>
      `;
      addBotMessage(response);
      break;
    case 'Centre des impôts':
      response = 'Vous avez sélectionné Centre des impôts. Veuillez choisir une option :';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Centres régionaux')">Centres régionaux</button>
        <button class="chatbot-button" onclick="handleButtonClick('Centre moyennes entreprises')">Centre moyennes entreprises</button>
        <button class="chatbot-button" onclick="handleButtonClick('CSIEP-CTD-OPY')">CSIEP-CTD-OPY</button>
        <button class="chatbot-button" onclick="handleButtonClick('CSIPLI')">CSIPLI</button>
        <button class="chatbot-button" onclick="handleButtonClick('CDI')">CDI</button>
      `;
      addBotMessage(response);
      break;
    case 'Centres régionaux':
      response = 'Vous avez sélectionné Centres régionaux. Cliquer <a href="https://www.impots.cm/fr/centre-des-impots#:~:text=Les%20Centres%20R%C3%A9gionaux%20des%20Imp%C3%B4ts%20(CRI)">ici</a> pour plus d\'information sur les centres régionaux.';
      addBotMessage(response);
      break;
    case 'Centre moyennes entreprises':
      response = 'Vous avez sélectionné Centre moyennes entreprises. Cliquer <a href="https://www.impots.cm/fr/centre-des-impots#:~:text=Les%20Centres%20des%20Imp%C3%B4ts%20des%20Moyennes%20Entreprises%20(CIME).%20%C2%A0">ici</a> pour plus d\'information sur le centre des moyennes entreprises.';
      addBotMessage(response);
      break;
    case 'CSIEP-CTD-OPY':
      response = 'Vous avez sélectionné CSIEP-CTD-OPY. Cliquer <a href="https://www.impots.cm/fr/centre-des-impots#:~:text=Publics%20de%20Yaound%C3%A9-,(CSIEP%2DCTD%2DOPY),-Cr%C3%A9%C3%A9%20par%20arr%C3%AAt%C3%A9">ici</a> pour plus d\'information sur le CSIEP-CTD-OPY.';
      addBotMessage(response);
      break;
    case 'CSIPLI':
      response = 'Vous avez sélectionné CSIPLI. Cliquer <a href="https://www.impots.cm/fr/centre-des-impots#:~:text=et%20de%20l%E2%80%99Immobilier-,(CSIPLI),-Mis%20en%20place">ici</a> pour plus d\'information sur le CSIPLI.';
      addBotMessage(response);
      break;
    case 'CDI':
      response = 'Vous avez sélectionné CDI. Cliquer <a href="https://www.impots.cm/fr/centre-des-impots#:~:text=Divisionnaires%20des%20Imp%C3%B4ts-,(CDI),-N%E2%80%99administrant%20plus%20la">ici</a> pour plus d\'information sur le CDI.';
      addBotMessage(response);
      break;
    case 'Entreprise forestière':
      response = 'Vous avez sélectionné Entreprise forestière. Cliquer <a href="https://www.impots.cm/fr/calendrier-fiscal#:~:text=ENTREPRISES%20FORESTIERES">ici</a> pour plus d\'information sur les acomptes de l\'entreprise forestière.';
      addBotMessage(response);
      break;
    case 'Transporteur Routier':
      response = 'Vous avez sélectionné Transporteur Routier. Cliquer <a href="https://www.impots.cm/fr/calendrier-fiscal#:~:text=f)%20du%20CGI.-,TRANSPORTEURS%20ROUTIERS,-N%D6%AF">ici</a> pour plus d\'information sur les acomptes du transporteur routier.';
      addBotMessage(response);
      break;
    case 'La patente':
      response = 'Vous avez sélectionné La patente. Cliquer <a href="https://www.impots.cm/fr/calendrier-fiscal#:~:text=en%20fin%20d%E2%80%99exercice.-,La%20patente,-Les%20contribuables%20assujettis">ici</a> pour plus d\'information sur la patente.';
      addBotMessage(response);
      break;
    case 'Limpôt libératoire':
      response = 'Vous avez sélectionné L\'impôt libératoire. L\'impôt libératoire est acquitté trimestriellement dans les quinze jours qui suivent la fin de chaque trimestre (art C47al.3';
      addBotMessage(response);
      break;
    case 'La licence':
      response = 'Vous avez sélectionné La licence. Cliquer <a href="https://www.impots.cm/fr/calendrier-fiscal#:~:text=art%20C47al.3-,La%20licence,-La%20licence%20est">ici</a> pour plus d\'information sur la licence.';
      addBotMessage(response);
      break;
    case 'Taxe sur la propriété':
      response = 'Vous avez sélectionné Taxe sur la propriété. La taxe sur la propriété foncière est exigible au plus tard le 30 juin de chaque l’année.';
      addBotMessage(response);
      break;
    case 'Redevance superficielle':
      response = 'Vous avez sélectionné Redevance superficielle. Cliquer <a href="https://www.impots.cm/fr/calendrier-fiscal#:~:text=C44%20(1)%20LPFL-,La%20Redevance%20superficielle,-La%20Redevance%20superficielle">ici</a> pour plus d\'information sur la redevance superficielle.';
      addBotMessage(response);
      break;
    case 'Info obligatoire':
      response = 'Vous avez sélectionné Info obligatoire. Les informations requises des contribuables à l’occasion de leur immatriculation sont au minimum celles contenues dans le Décret N°2012/3731/PM du 13 Novembre 2012 fixant les modalités d’application du Code Général des Impôts relatives à l’immatriculation fiscale. Pour plus d\'informations, veuillez cliquer sur le lien suivant : <a href="https://www.impots.cm/fr/immatriculation#:~:text=Les%20informations%20obligatoires">ici</a>';
      addBotMessage(response);
      break;
    case 'Cas de rejet':
      response = 'Vous avez sélectionné Cas de rejet. L’administration fiscale vérifie l’exactitude des informations fournies par le contribuable au moment de son immatriculation. Pour plus d\'informations, veuillez cliquer sur le lien suivant : <a href="https://www.impots.cm/fr/immatriculation#:~:text=Dans%20quels%20cas%20une%20immatriculation%20est%20rejet%C3%A9e%C2%A0%3F">ici</a>';
      addBotMessage(response);
      break;
    case 'Documents nécessaires':
      response = 'Vous avez sélectionné Documents nécessaires. Quels documents utiliser pour l’immatriculation ? Cliquer <a href="https://www.impots.cm/fr/immatriculation#:~:text=Quels%20documents%20utiliser%20pour%20l%E2%80%99immatriculation%C2%A0%3F">ici</a> pour plus d\'informations sur les documents nécessaires à l\'immatriculation.';
      addBotMessage(response);
      break;
    case 'Qui doit simmatriculer':
      response = "Vous avez sélectionné Qui doit s’immatriculer. Toute personne physique ou morale redevable d’un impôt, droit ou taxe au Cameroun est tenue de s’immatriculer dans les 15 jours ouvrables suivant le début de son activité. Pour plus d'informations, veuillez cliquer sur le lien suivant : <a href='https://www.impots.cm/fr/immatriculation#:~:text=Immatriculation-,IMMATRICULATION,-Qui%20doit%20s%E2%80%99immatriculer'>ici</a>";
      addBotMessage(response);
      break;
    case 'Comment simmatriculer':
      response = "Vous avez sélectionné Comment s'immatriculer. L’immatriculation fiscale s’effectue exclusivement en ligne par le contribuable lui-même à travers une page dédiée sur le site web de la DGI. Pour plus d'information cliquer <a href='https://www.impots.cm/fr/immatriculation#:~:text=Comment%20doit%2Don%20s%E2%80%99immatriculer%C2%A0%3F'>ici</a>";
      addBotMessage(response);
      break;
    case 'Sanction dimmatriculation':
      response = 'Vous avez sélectionné Sanction d\'immatriculation. Les immatriculations non conformes à l’issue de la post-vérification font l’objet d’une notification valant mise en demeure par la Division en charge de l’immatriculation au contribuable aux fins de régularisation. Pour plus d\'informations, veuillez cliquer sur le lien suivant : <a href="https://www.impots.cm/fr/immatriculation#:~:text=Quelles%20sont%20les%20sanctions%20en%20cas%20d%E2%80%99immatriculation%20irr%C3%A9guli%C3%A8re%C2%A0%3F">ici</a>';
      addBotMessage(response);
      break;
    case 'Mettre à jour immatriculation':
      response = 'Vous avez sélectionné Mettre à jour immatriculation. L’immatriculation régulièrement validée peut donner lieu à des mises à jour en fonction de l’évolution des informations sur la base desquelles elle a été initialement effectuée. Cliquer <a href="https://www.impots.cm/fr/immatriculation#:~:text=Comment%20mettre%20%C3%A0%20jour%20vos%20donn%C3%A9es%20d%E2%80%99immatriculation">ici</a> pour plus d\'informations.';
      addBotMessage(response);
      break;
    case 'Quittance':
      response = 'Vous avez sélectionné Quittance. Pour plus d\'informations, cliquer <a href="https://www.impots.cm/fr/quittance">ici</a>.';
      addBotMessage(response);
      break;
    case 'Fichier des contribuables':
      response = 'Vous avez sélectionné Fichier des contribuables. Cliquer <a href="http://fiscalis.dgi.cm/modules/immatriculation/Consultation/listecontribuable.aspx">ici</a> pour accéder à la plateforme.';
      addBotMessage(response);
      break;
    case 'Centre dappel':
      response = 'Vous avez sélectionné Centre d\'appel. Cliquer sur le lien <a href="https://www.impots.cm/fr/centre-dappels">ici</a> pour y accéder.';
      addBotMessage(response);
      break;
    case 'Agent IA':
      response = 'Je suis l’assistant IA de la DGI. Comment puis-je vous aider ?';
      addBotMessage(response);
      chatbotButtons.innerHTML = `
        <div id="chatbot-input-container">
          <input type="text" id="chatbot-input" placeholder="Tapez votre message..." />
          <button class="chatbot-button" onclick="handleSendMessage()">Envoyer</button>
        </div>
      `;
      break;
    default:
      response = 'Option non reconnue.';
      addBotMessage(response);
  }
}

// Function to handle sending user input message
async function handleSendMessage() {
  if (isProcessing) return;

  const chatbotInput = document.getElementById('chatbot-input');
  const sendButton = chatbotInput.nextElementSibling;
  const userMessage = chatbotInput.value.trim();

  if (userMessage) {
    isProcessing = true;
    chatbotInput.disabled = true;
    sendButton.disabled = true;

    addUserMessage(userMessage);
    const chatbotBody = document.getElementById('chatbot-body');
    const processingMessage = document.createElement('div');
    processingMessage.className = 'chatbot-message bot';
    processingMessage.textContent = 'Je suis en train de traiter votre demande...';
    chatbotBody.appendChild(processingMessage);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;

    try {
      const response = await query({
        question: userMessage,
        overrideConfig: {
          startInputType: "example",
          formTitle: "example",
          formDescription: "example",
          formInputTypes: "example",
        }
      });
      processingMessage.remove();
      const responseMessage = document.createElement('div');
      responseMessage.className = 'chatbot-message bot';
      responseMessage.textContent = response.text || 'Réponse reçue de l\'IA.';
      chatbotBody.appendChild(responseMessage);

      // Add human contact message
      const humanContactMessage = document.createElement('div');
      humanContactMessage.className = 'chatbot-message human-contact';
      humanContactMessage.innerHTML = 'Si vous n\'êtes pas satisfait de cette réponse, vous pouvez contacter un humain <a href="https://www.impots.cm/fr/contact">ici</a>.';
      chatbotBody.appendChild(humanContactMessage);

      chatbotBody.scrollTop = chatbotBody.scrollHeight;
    } catch (error) {
      processingMessage.remove();
      const errorMessage = document.createElement('div');
      errorMessage.className = 'chatbot-message bot';
      errorMessage.textContent = 'Erreur lors du traitement de votre demande. Veuillez réessayer.';
      chatbotBody.appendChild(errorMessage);

      // Add human contact message
      const humanContactMessage = document.createElement('div');
      humanContactMessage.className = 'chatbot-message human-contact';
      humanContactMessage.innerHTML = 'Si vous n\'êtes pas satisfait de cette réponse, vous pouvez contacter un humain <a href="https://www.impots.cm/fr/contact">ici</a>.';
      chatbotBody.appendChild(humanContactMessage);

      chatbotBody.scrollTop = chatbotBody.scrollHeight;
    } finally {
      isProcessing = false;
      chatbotInput.disabled = false;
      sendButton.disabled = false;
      chatbotInput.focus();
    }

    chatbotInput.value = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatbotButtons = document.getElementById('chatbot-buttons');

    if (chatbot.style.display === 'block') {
      // Reset chatbot when closing
      chatbotBody.innerHTML = '<div class="chatbot-message bot">Comment puis-je vous aider ?</div>';
      chatbotButtons.innerHTML = `
        <button class="chatbot-button" onclick="handleButtonClick('Renseignement')">Renseignement</button>
        <button class="chatbot-button" onclick="handleButtonClick('E-Service')">E-Service</button>
        <button class="chatbot-button" onclick="handleButtonClick('Doc')">Doc</button>
        <button class="chatbot-button" onclick="handleButtonClick('Agent IA')">Agent IA</button>
      `;
      chatbot.style.display = 'none';
      currentActivityType = null; // Reset activity type
      questionnaireStep = 0; // Reset questionnaire step
    } else {
      chatbot.style.display = 'block';
    }
  }

  // Attach event listeners
  document.getElementById('chatbot-close').addEventListener('click', toggleChatbot);
  document.getElementById('chatbot-toggle').addEventListener('click', toggleChatbot);

  // Add event listener for Enter key on input
  document.addEventListener('keydown', (event) => {
    const chatbotInput = document.getElementById('chatbot-input');
    if (event.key === 'Enter' && chatbotInput && document.activeElement === chatbotInput && !isProcessing) {
      handleSendMessage();
    }
  });
});