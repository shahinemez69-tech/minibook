let etudiants = [];
let publications = [];
let session = null;
//sauvegarde les données puis le convertie en JSON 
function sauvegarderEtudiants() {
  localStorage.setItem("etudiants", JSON.stringify(etudiants));
  localStorage.setItem("publications", JSON.stringify(publications));
  localStorage.setItem("session", JSON.stringify(session));
}
 // charge les données de localstorage puis les remet en objet JSON
function chargerEtudiants() {
  const dataEtudiants = localStorage.getItem("etudiants");
  if (dataEtudiants !== null) {
    etudiants = JSON.parse(dataEtudiants);
  }
  
  const dataPublications = localStorage.getItem("publications");
  if (dataPublications !== null) {
    publications = JSON.parse(dataPublications);
  }
  
  const dataSession = localStorage.getItem("session");
  if (dataSession !== null) {
    session = JSON.parse(dataSession);
  }
}