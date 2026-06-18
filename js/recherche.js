 // affiche la barre de recherche 
function afficherBarreRecherche() {
    const zone = document.getElementById("zoneRecherche");
    if (!zone) return;
    
    zone.innerHTML = `
      <div class="card">
        <h3>Rechercher une publication</h3>
        <input type="text" id="recherche" placeholder="Rechercher par contenu ou auteur...">
      </div>
    `;
    
    const champRecherche = document.getElementById("recherche");
    champRecherche.addEventListener("input", function() {
      const texte = champRecherche.value;
      afficherListePublications(texte);
    });
  }