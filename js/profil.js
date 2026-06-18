//affiche les information du profil  
function afficherProfil() {
    const user = trouverEtudiantParId(session.utilisateurId);
    
    let mesPublications = [];
    for (let i = 0; i < publications.length; i++) {
      if (publications[i].auteurId === session.utilisateurId) {
        mesPublications.push(publications[i]);
      }
    }
    
    let totalLikes = 0;
    for (let i = 0; i < mesPublications.length; i++) {
      totalLikes += mesPublications[i].likes;
    }
    
    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="header">
        <h1>MiniBook</h1>
        <div class="header-info">
          <span>${user.prenom} ${user.nom}</span>
          <img src="${user.image}" class="avatar">
          <button id="btnRetourFil">Fil d'actualite</button>
          <button id="btnModifierProfil" class="btn-secondary">Modifier</button>
          <button id="btnDeconnexion" class="btn-danger">Deconnexion</button>
        </div>
      </div>
      <div class="container">
        <div class="card profil-grid">
          <img src="${user.image}" class="avatar-large">
          <h2>${user.prenom} ${user.nom}</h2>
          <p>${user.email}</p>
          <div class="profil-stats">
            <div>
              <div class="stat-nombre">${mesPublications.length}</div>
              <div>Publications</div>
            </div>
            <div>
              <div class="stat-nombre">${totalLikes}</div>
              <div>Likes recus</div>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.getElementById("btnRetourFil").addEventListener("click", () => afficherFilActualite());
    document.getElementById("btnModifierProfil").addEventListener("click", () => afficherModifierProfil());
    document.getElementById("btnDeconnexion").addEventListener("click", () => deconnecter());
  }
   // affiche la section pour modifier le profil 
  function afficherModifierProfil() {
    const user = trouverEtudiantParId(session.utilisateurId);
    const app = document.getElementById("app");
    
    app.innerHTML = `
      <div class="header">
        <h1>MiniBook</h1>
        <div class="header-info">
          <span>${user.prenom} ${user.nom}</span>
          <img src="${user.image}" class="avatar">
          <button id="btnRetour" class="btn-secondary">Retour</button>
        </div>
      </div>
      <div class="container">
        <div class="card">
          <h2>Modifier mon profil</h2>
          <form id="form-modification">
            <div class="champ">
              <label for="nom">Nom</label>
              <input id="nom" type="text" value="${user.nom}">
            </div>
            <div class="champ">
              <label for="prenom">Prenom</label>
              <input id="prenom" type="text" value="${user.prenom}">
            </div>
            <div class="champ">
              <label for="email">Email</label>
              <input id="email" type="email" value="${user.email}">
            </div>
            <div class="champ">
              <label for="mdp">Nouveau mot de passe (laisser vide pour ne pas changer)</label>
              <input id="mdp" type="password">
            </div>
            <div class="champ">
              <label for="image">Nouvelle photo de profil</label>
              <input id="image" type="file" accept="image/*">
              <div style="margin-top:10px">
                <img id="apercuModif" src="${user.image}" style="width:80px; height:80px; border-radius:50%; object-fit:cover">
              </div>
            </div>
            <button type="submit">Enregistrer</button>
            <button type="button" id="btnAnnuler" class="btn-secondary">Annuler</button>
          </form>
          <div id="erreur" class="erreur"></div>
        </div>
      </div>
    `;
    
    const inputImage = document.getElementById("image");
    inputImage.addEventListener("change", function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          document.getElementById("apercuModif").src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
    
    const form = document.getElementById("form-modification");
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      traiterModificationProfil();
    });
    
    document.getElementById("btnRetour").addEventListener("click", () => afficherProfil());
    document.getElementById("btnAnnuler").addEventListener("click", () => afficherProfil());
  }
   // verifie que tous les champs sont remplis 
  function traiterModificationProfil() {
    const nouveauNom = document.getElementById("nom").value.trim();
    const nouveauPrenom = document.getElementById("prenom").value.trim();
    const nouvelEmail = document.getElementById("email").value.trim();
    const nouveauMdp = document.getElementById("mdp").value;
    const fileImage = document.getElementById("image").files[0];
    const erreurDiv = document.getElementById("erreur");
    
    if (nouveauNom === "") {
      erreurDiv.textContent = "Le nom est obligatoire.";
      return;
    }
    if (nouveauPrenom === "") {
      erreurDiv.textContent = "Le prenom est obligatoire.";
      return;
    }
    if (nouvelEmail === "") {
      erreurDiv.textContent = "L'email est obligatoire.";
      return;
    }
    if (nouvelEmail.includes("@") === false) {
      erreurDiv.textContent = "Email invalide.";
      return;
    }
    
    for (let i = 0; i < etudiants.length; i++) {
      if (etudiants[i].email === nouvelEmail && etudiants[i].id !== session.utilisateurId) {
        erreurDiv.textContent = "Cet email est deja utilise.";
        return;
      }
    }
    // finalise la modification 
    function finaliserModification(nouvellePhoto) {
      for (let i = 0; i < etudiants.length; i++) {
        if (etudiants[i].id === session.utilisateurId) {
          etudiants[i].nom = nouveauNom;
          etudiants[i].prenom = nouveauPrenom;
          etudiants[i].email = nouvelEmail;
          if (nouveauMdp !== "") etudiants[i].mdp = nouveauMdp;
          if (nouvellePhoto) etudiants[i].image = nouvellePhoto;
          break;
        }
      }
      
      session.email = nouvelEmail;
      
      const nouveauNomComplet = nouveauPrenom + " " + nouveauNom;
      for (let i = 0; i < publications.length; i++) {
        if (publications[i].auteurId === session.utilisateurId) {
          publications[i].auteurNom = nouveauNomComplet;
          if (nouvellePhoto) publications[i].auteurImage = nouvellePhoto;
        }
      }
      //enregistre les modifcations
      sauvegarderEtudiants();
      erreurDiv.className = "succes";
      erreurDiv.textContent = "Profil modifie avec succes !";
      setTimeout(() => afficherProfil(), 1500);
    }
    
    if (fileImage) {
      const reader = new FileReader();
      reader.onload = function(e) {
        finaliserModification(e.target.result);
      };
      reader.readAsDataURL(fileImage);
    } else {
      finaliserModification(null);
    }
  }