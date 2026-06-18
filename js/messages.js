 // affiche l'endroit ou on écrit notre publication 
function afficherFormulairePublication() {
    const zone = document.getElementById("zonePublication");
    if (!zone) return;
    
    zone.innerHTML = `
      <div class="card">
        <h3>Nouvelle publication</h3>
        <textarea id="contenuPub" rows="3" placeholder="Ecrire un message..."></textarea>
        <input type="file" id="imagePub" accept="image/*">
        <div id="apercuPub" style="display:none; margin-top:10px">
          <img id="apercuPubImg" style="max-width:200px; border-radius:8px">
        </div>
        <div>
          <button id="btnPublier">Publier</button>
          <button id="btnAnnulerPub" class="btn-secondary">Annuler</button>
        </div>
        <div id="erreurPub" class="erreur"></div>
      </div>
    `;
    
    const inputImage = document.getElementById("imagePub");
    const apercuDiv = document.getElementById("apercuPub");
    const apercuImg = document.getElementById("apercuPubImg");
    const texteArea = document.getElementById("contenuPub");
    const inputFichier = document.getElementById("imagePub");
    
    inputImage.addEventListener("change", function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          apercuImg.src = event.target.result;
          apercuDiv.style.display = "block";
        };
        reader.readAsDataURL(file);
      } else {
        apercuDiv.style.display = "none";
      }
    });
    
    document.getElementById("btnPublier").addEventListener("click", function() {
      const contenu = document.getElementById("contenuPub").value.trim();
      const file = document.getElementById("imagePub").files[0];
      const erreurDiv = document.getElementById("erreurPub");
      
      if (contenu === "") {
        erreurDiv.textContent = "Le message ne peut pas être vide.";
        return;
      }
      
      const user = trouverEtudiantParId(session.utilisateurId);
      const nomComplet = user.prenom + " " + user.nom;
      
      function publier(imageData) {
        const nouvellePub = {
          id: Date.now(),
          auteurId: session.utilisateurId,
          auteurNom: nomComplet,
          auteurImage: user.image,
          contenu: contenu,
          image: imageData || null,
          date: new Date().toLocaleString(),
          likes: 0
        };
        publications.unshift(nouvellePub);
        sauvegarderEtudiants();
        
        document.getElementById("contenuPub").value = "";
        document.getElementById("imagePub").value = "";
        document.getElementById("apercuPub").style.display = "none";
        
        const inputRecherche = document.getElementById("recherche");
        const texteRecherche = inputRecherche ? inputRecherche.value : "";
        afficherListePublications(texteRecherche);
      }
      
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) { publier(e.target.result); };
        reader.readAsDataURL(file);
      } else {
        publier(null);
      }
    });
    
    document.getElementById("btnAnnulerPub").addEventListener("click", function() {
      texteArea.value = "";
      inputFichier.value = "";
      apercuDiv.style.display = "none";
      apercuImg.src = "";
      document.getElementById("erreurPub").textContent = "";
    });
  }
   //affiche les publications avec le bouton supprimer et le like 
  function afficherListePublications(recherche = "") {
    const container = document.getElementById("listePublications");
    if (!container) return;
    
    let publicationsFiltrees = [];
    if (recherche === "") {
      publicationsFiltrees = publications;
    } else {
      const texteRecherche = recherche.toLowerCase();
      for (let i = 0; i < publications.length; i++) {
        const pub = publications[i];
        if (pub.contenu.toLowerCase().includes(texteRecherche) || 
            pub.auteurNom.toLowerCase().includes(texteRecherche)) {
          publicationsFiltrees.push(pub);
        }
      }
    }
    
    if (publicationsFiltrees.length === 0) {
      container.innerHTML = '<div class="aucun-resultat">Aucune publication trouvee.</div>';
      return;
    }
    
    container.innerHTML = "";
    
    for (let i = 0; i < publicationsFiltrees.length; i++) {
      const pub = publicationsFiltrees[i];
      const estAuteur = (session !== null && pub.auteurId === session.utilisateurId);
      
      let imageHtml = "";
      if (pub.image) {
        imageHtml = `<div style="margin:10px 0"><img src="${pub.image}" style="max-width:100%; max-height:200px; border-radius:8px"></div>`;
      }
      
      const li = document.createElement("li");
      li.className = "publication";
      li.innerHTML = `
        <div class="publication-header">
          <img src="${pub.auteurImage}" class="avatar">
          <div>
            <strong>${pub.auteurNom}</strong><br>
            <small>${pub.date}</small>
          </div>
        </div>
        <div>${pub.contenu}</div>
        ${imageHtml}
        <div style="margin-top:10px">
          <button class="boutonLike" data-id="${pub.id}">❤️ ${pub.likes}</button>
          ${estAuteur ? `<button class="boutonSupprimer" data-id="${pub.id}">Supprimer</button>` : ''}
        </div>
      `;
      container.appendChild(li);
    }
    
    const boutonsLike = document.querySelectorAll(".boutonLike");
    for (let i = 0; i < boutonsLike.length; i++) {
      boutonsLike[i].addEventListener("click", function() {
        const id = parseInt(this.getAttribute("data-id"));
        for (let j = 0; j < publications.length; j++) {
          if (publications[j].id === id) {
            publications[j].likes++;
            sauvegarderEtudiants();
            break;
          }
        }
        const inputRecherche = document.getElementById("recherche");
        const texteRecherche = inputRecherche ? inputRecherche.value : "";
        afficherListePublications(texteRecherche);
      });
    }
    
    const boutonsSupprimer = document.querySelectorAll(".boutonSupprimer");
    for (let i = 0; i < boutonsSupprimer.length; i++) {
      boutonsSupprimer[i].addEventListener("click", function() {
        const id = parseInt(this.getAttribute("data-id"));
        const bouton = this;
        
        if (bouton.getAttribute("data-confirm") !== "ready") {
          bouton.setAttribute("data-confirm", "ready");
          bouton.textContent = "Confirmer ?";
          bouton.style.background = "#8b3a3a";
          bouton.style.color = "white";
          
          const erreurDiv = document.createElement("div");
          erreurDiv.className = "erreur";
          erreurDiv.textContent = "Cliquez a nouveau pour confirmer la suppression";
          bouton.parentNode.appendChild(erreurDiv);
          
          setTimeout(() => {
            bouton.textContent = "Supprimer";
            bouton.style.background = "";
            bouton.style.color = "";
            bouton.setAttribute("data-confirm", "");
            erreurDiv.remove();
          }, 3000);
          
          return;
        }
        
        const nouvellesPublications = [];
        for (let j = 0; j < publications.length; j++) {
          if (publications[j].id !== id) {
            nouvellesPublications.push(publications[j]);
          }
        }
        publications.length = 0;
        for (let j = 0; j < nouvellesPublications.length; j++) {
          publications.push(nouvellesPublications[j]);
        }
        sauvegarderEtudiants();
        
        const succesDiv = document.createElement("div");
        succesDiv.className = "succes";
        succesDiv.textContent = "Publication supprimee !";
        document.getElementById("listePublications").parentNode.insertBefore(succesDiv, document.getElementById("listePublications"));
        setTimeout(() => succesDiv.remove(), 2000);
        
        const inputRecherche = document.getElementById("recherche");
        const texteRecherche = inputRecherche ? inputRecherche.value : "";
        afficherListePublications(texteRecherche);
      });
    }
  }