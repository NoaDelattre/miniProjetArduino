var maDiv1;
maDiv1=document.getElementById("connexion");

maDiv1.addEventListener('click',FonctionQuiChangeLaCouleur);
function FonctionQuiChangeLaCouleur(click){
    click.maDiv1.innerHTML("Je suis bleu");
}