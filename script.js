

function afficher(texte, bouton) {
  var detail = document.getElementById("detail");

  if (detail != null) {
    detail.textContent = texte;
  }

  var boutons = document.getElementsByClassName("bouton-competence");

  for (var i = 0; i < boutons.length; i++) {
    boutons[i].classList.remove("actif");
  }

  bouton.classList.add("actif");
}

var front = document.getElementById("front");

if (front != null) {
  front.addEventListener("click", function() {
    afficher("React Native, React.js, Next.js, Flutter, JavaScript, HTML et CSS.", this);
  });
}

var back = document.getElementById("back");

if (back != null) {
  back.addEventListener("click", function() {
    afficher("Java, PHP, Python, C# et API REST.", this);
  });
}

var bdd = document.getElementById("bdd");

if (bdd != null) {
  bdd.addEventListener("click", function() {
    afficher("MySQL, PostgreSQL, SQL, PL/SQL et SQLite.", this);
  });
}

var data = document.getElementById("data");

if (data != null) {
  data.addEventListener("click", function() {
    afficher("Notions de Power BI et de Machine Learning.", this);
  });
}

var outils = document.getElementById("outils");

if (outils != null) {
  outils.addEventListener("click", function() {
    afficher("Git, Docker et environnements Linux.", this);
  });
}


/* 2. CORRIGER LE QUIZ */

var corriger = document.getElementById("corriger-quiz");

if (corriger != null) {
  corriger.addEventListener("click", function() {

    // Les bonnes réponses de chaque question
    var bonnesReponses = ["b", "a", "c", "b", "a", "c", "a", "b", "c", "b"];

    // Les explications des bonnes réponses
    var explications = [
      "L'Italie est considérée comme le berceau de la Renaissance, un mouvement artistique et culturel né au XIVe siècle.",
      "Le détroit de Gibraltar sépare l'Espagne du Maroc et relie la mer Méditerranée à l'océan Atlantique.",
      "Victor Hugo est l'auteur du roman Les Misérables, publié en 1862.",
      "Albert Einstein a développé la théorie de la relativité au début du XXe siècle.",
      "Carthage a été fondée par les Phéniciens, originaires de la région du Liban actuel.",
      "L'océan Pacifique est le plus grand océan du monde.",
      "Le mur de Berlin est tombé en 1989, marquant une étape importante de la fin de la guerre froide.",
      "Fe est le symbole chimique du fer, dont le nom vient du latin Ferrum.",
      "Vincent van Gogh a peint La Nuit étoilée en 1889.",
      "L'Organisation des Nations Unies (ONU) a été fondée en 1945 après la Seconde Guerre mondiale."
    ];

    var score = 0;
    var correction = "";

    // Calcul du score
    for (var i = 0; i < bonnesReponses.length; i++) {

      var numero = i + 1;

      var choix = document.querySelector(
        'input[name="q' + numero + '"]:checked'
      );

      if (choix != null && choix.value == bonnesReponses[i]) {
        score++;
      }
    }

    // Affichage du résultat
    correction += "<h3>Votre résultat : " + score + " / 10</h3>";

    if (score == 10) {
      correction += "<p>Excellent ! Vous avez répondu correctement à toutes les questions.</p>";
    } else if (score >= 7) {
      correction += "<p>Très bien ! Vous avez de bonnes connaissances générales.</p>";
    } else if (score >= 5) {
      correction += "<p>Pas mal ! Vous pouvez encore améliorer vos connaissances.</p>";
    } else {
      correction += "<p>Continuez à apprendre et à découvrir de nouvelles choses !</p>";
    }

    correction += "<h3>Correction des réponses</h3><ul>";

    // Affichage de la correction
    for (var j = 0; j < bonnesReponses.length; j++) {

      var num = j + 1;

      var reponse = document.querySelector(
        'input[name="q' + num + '"]:checked'
      );

      if (reponse != null && reponse.value == bonnesReponses[j]) {

        correction +=
          '<li class="bonne-reponse">Question ' + num +
          ' : Bonne réponse ! ' + explications[j] + '</li>';

      } else {

        correction +=
          '<li class="mauvaise-reponse">Question ' + num +
          ' : Mauvaise réponse ou aucune réponse sélectionnée. ' +
          explications[j] + '</li>';
      }
    }

    correction += "</ul>";

    document.getElementById("resultat-quiz").innerHTML = correction;

  });
}


/* BOUTON RECOMMENCER LE QUIZ */

var resetQuiz = document.getElementById("reinitialiser-quiz");

if (resetQuiz != null) {

  resetQuiz.addEventListener("click", function() {

    document.getElementById("resultat-quiz").innerHTML = "";

  });

}


/* 3. FORMULAIRE DE CONTACT : PRÉPARER UN E-MAIL */

var formulaire = document.getElementById("form-contact");

if (formulaire != null) {

  formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;

    var reponse = document.getElementById("reponse-contact");

    if (nom.trim() == "" || email.trim() == "" || message.trim() == "") {

      reponse.textContent = "Veuillez remplir tous les champs.";
      reponse.style.color = "#ad4654";

    } else {

      var sujet = encodeURIComponent(
        "Message depuis le portfolio de Yosr"
      );

      var contenu = encodeURIComponent(
        "Nom : " + nom +
        "\nE-mail : " + email +
        "\n\nMessage :\n" + message
      );

      reponse.textContent = "Votre application de messagerie va s'ouvrir.";
      reponse.style.color = "#42764e";

      window.location.href =
        "mailto:Bouhlelyoser@gmail.com?subject=" +
        sujet + "&body=" + contenu;

    }

  });

}
