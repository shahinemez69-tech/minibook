 //permet d'afficher la page d'accueil 
function afficherAccueil() {
    const app = document.getElementById("app");
    
    app.innerHTML = `
      <div class="container">
        <div class="card" style="text-align:center">
          <h1>MiniBook</h1>
          <p style="margin:20px 0; color:#a09070">Bienvenue sur le reseau social etudiant</p>
          <button id="btnConnexion">Connexion</button>
          <button id="btnInscription">Inscription</button>
        </div>
      </div>
    `;
    
    document.getElementById("btnConnexion").addEventListener("click", () => afficherConnexion());
    document.getElementById("btnInscription").addEventListener("click", () => afficherInscription());
  }
   
  //permet d'afficher le site 
  function afficherFilActualite() {
    const user = trouverEtudiantParId(session.utilisateurId);
    const app = document.getElementById("app");
    
    app.innerHTML = `
      <div class="header">
        <h1>MiniBook</h1>
        <div class="header-info">
          <span>${user.prenom} ${user.nom}</span>
          <img src="${user.image}" class="avatar">
          <button id="btnProfil">Mon Profil</button>
          <button id="btnDeconnexion" class="btn-danger">Deconnexion</button>
        </div>
      </div>
      <div class="container">
        <div id="zonePublication"></div>
        <div id="zoneRecherche"></div>
        <ul id="listePublications" class="liste-publications"></ul>
      </div>
    `;
    
    afficherFormulairePublication();
    afficherBarreRecherche();
    afficherListePublications();
    
    document.getElementById("btnProfil").addEventListener("click", () => afficherProfil());
    document.getElementById("btnDeconnexion").addEventListener("click", () => deconnecter());
  }