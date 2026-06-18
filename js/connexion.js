 // affiche le doqsier d'inscription
function afficherInscription() {
    const app = document.getElementById("app");
    
    app.innerHTML = `
      <div class="container">
        <div class="card">
          <h2>Inscription</h2>
          <form id="form-inscription">
            <div class="champ">
              <label for="nom">Nom</label>
              <input id="nom" type="text" placeholder="Ex : Dupont">
            </div>
            <div class="champ">
              <label for="prenom">Prenom</label>
              <input id="prenom" type="text" placeholder="Ex : Lina">
            </div>
            <div class="champ">
              <label for="email">Email</label>
              <input id="email" type="email" placeholder="exemple@email.com">
            </div>
            <div class="champ">
              <label for="mdp">Mot de passe</label>
              <input id="mdp" type="password">
            </div>
            <div class="champ">
              <label for="confirmation">Confirmer le mot de passe</label>
              <input id="confirmation" type="password">
            </div>
            <div class="champ">
              <label for="image">Photo de profil</label>
              <input id="image" type="file" accept="image/*">
              <div id="apercuPhoto" style="display:none; margin-top:10px">
                <img id="apercuImg" style="width:80px; height:80px; border-radius:50%; object-fit:cover">
              </div>
            </div>
            <button type="submit">S'inscrire</button>
            <button type="button" id="retourAccueil" class="btn-secondary">Retour</button>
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
          document.getElementById("apercuImg").src = event.target.result;
          document.getElementById("apercuPhoto").style.display = "block";
        };
        reader.readAsDataURL(file);
      }
    });
    
    const form = document.getElementById("form-inscription");
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      traiterInscription();
    });
    
    document.getElementById("retourAccueil").addEventListener("click", () => afficherAccueil());
  }
   // crée un avatar par défaut 
  function getAvatarParDefaut(nom, prenom) {
    const initiales = (prenom.charAt(0) + nom.charAt(0)).toUpperCase();
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect width='100' height='100' fill='%23333'/%3E%3Ctext x='50' y='58' text-anchor='middle' fill='%23c9a03d' font-size='36' font-family='Arial' font-weight='bold'%3E${initiales}%3C/text%3E%3C/svg%3E`;
  }
   //verifie si tous les champ sont remplie 
  function traiterInscription() {
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const mdp = document.getElementById("mdp").value;
    const confirmation = document.getElementById("confirmation").value;
    const fileImage = document.getElementById("image").files[0];
    const erreurDiv = document.getElementById("erreur");
    
    if (nom === "") {
      erreurDiv.textContent = "Le nom est obligatoire.";
      return;
    }
    if (prenom === "") {
      erreurDiv.textContent = "Le prenom est obligatoire.";
      return;
    }
    if (email === "") {
      erreurDiv.textContent = "L'email est obligatoire.";
      return;
    }
    if (email.includes("@") === false) {
      erreurDiv.textContent = "Email invalide (doit contenir @).";
      return;
    }
    if (mdp === "") {
      erreurDiv.textContent = "Le mot de passe est obligatoire.";
      return;
    }
    if (mdp !== confirmation) {
      erreurDiv.textContent = "Les mots de passe ne correspondent pas.";
      return;
    }
    
    for (let i = 0; i < etudiants.length; i++) {
      if (etudiants[i].email === email) {
        erreurDiv.textContent = "Cet email est deja utilise.";
        return;
      }
    }
    // pour mettre une photo de profil et finaliser l'inscription 
    function finaliserInscription(photoBase64) {
      let imageFinale = photoBase64 || getAvatarParDefaut(nom, prenom);
      
      const etudiant = {
        id: Date.now(),
        nom: nom,
        prenom: prenom,
        email: email,
        mdp: mdp,
        image: imageFinale
      };
      etudiants.push(etudiant);
      sauvegarderEtudiants();
      
      erreurDiv.className = "succes";
      erreurDiv.textContent = "Inscription reussie !";
      setTimeout(() => afficherConnexion(), 1500);
    }
    
    if (fileImage) {
      const reader = new FileReader();
      reader.onload = function(e) {
        finaliserInscription(e.target.result);
      };
      reader.readAsDataURL(fileImage);
    } else {
      finaliserInscription(null);
    }
  }
   //affiche la page pour ce connecter 
  function afficherConnexion() {
    const app = document.getElementById("app");
    
    app.innerHTML = `
      <div class="container">
        <div class="card">
          <h2>Connexion</h2>
          <form id="form-connexion">
            <div class="champ">
              <label for="email">Email</label>
              <input id="email" type="email" placeholder="votre@email.com">
            </div>
            <div class="champ">
              <label for="mdp">Mot de passe</label>
              <input id="mdp" type="password">
            </div>
            <button type="submit">Se connecter</button>
            <button type="button" id="retourAccueil" class="btn-secondary">Retour</button>
          </form>
          <div id="erreur" class="erreur"></div>
        </div>
      </div>
    `;
    
    const form = document.getElementById("form-connexion");
    form.addEventListener("submit", function(event) {
      event.preventDefault();
      traiterConnexion();
    });
    
    document.getElementById("retourAccueil").addEventListener("click", () => afficherAccueil());
  }
  // va verifier les donnée  pour ce connecter
  function traiterConnexion() {
    const email = document.getElementById("email").value.trim();
    const mdp = document.getElementById("mdp").value;
    const erreurDiv = document.getElementById("erreur");
    
    if (email === "") {
      erreurDiv.textContent = "Email obligatoire.";
      return;
    }
    if (mdp === "") {
      erreurDiv.textContent = "Mot de passe obligatoire.";
      return;
    }
    
    let utilisateurTrouve = null;
    for (let i = 0; i < etudiants.length; i++) {
      if (etudiants[i].email === email && etudiants[i].mdp === mdp) {
        utilisateurTrouve = etudiants[i];
        break;
      }
    }
    
    if (utilisateurTrouve === null) {
      erreurDiv.textContent = "Email ou mot de passe incorrect.";
      return;
    }
    
    session = {
      utilisateurId: utilisateurTrouve.id,
      email: utilisateurTrouve.email
    };
    sauvegarderEtudiants();
    afficherFilActualite();
  }
   //permet de ce déconnecter 
  function deconnecter() {
    session = null;
    sauvegarderEtudiants();
    afficherAccueil();
  }
  //pour trouver qelqu'un par son  id 
  function trouverEtudiantParId(id) {
    for (let i = 0; i < etudiants.length; i++) {
      if (etudiants[i].id === id) {
        return etudiants[i];
      }
    }
    return null;
  }