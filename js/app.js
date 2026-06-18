// affiche le site 
chargerEtudiants();
 
if (session !== null) {
  afficherFilActualite();
} else {
  afficherAccueil();
}