/*
Exercice 1 : Conversion de températures
*/

function degreC() {
  tempF = prompt("Une température en Fahrenheit : ");
  tempC = (5 / 9) * (tempF - 32);
  alert(`cette température ${tempC.toFixed(1)} équivaut a  degrés Celsius`);
}

document.getElementById("ex1").onclick = () => {
  degreC();
};

/*
Exercice 2 : Conversion de durées
*/

function hjms() {
  s = prompt("nbr seconds : ");
  jours = s / 86400;
  heurs = (s % 86400) / 3600;
  mins = (s % 3600) / 60;
  sec = s % 60;
  alert(
    `cette durée équivaut à ${Math.floor(jours) > 0 ? Math.floor(jours) + " jour" + (Math.floor(jours) > 1 ? "s " : " ") : ""}${Math.floor(heurs) > 0 ? Math.floor(heurs) + " heure" + (Math.floor(heurs) > 1 ? "s " : " ") : ""}${Math.floor(mins) > 0 ? Math.floor(mins) + " minute" + (Math.floor(mins) > 1 ? "s " : " ") : ""}${Math.floor(sec) > 0 ? Math.floor(sec) + " seconde" + (Math.floor(sec) > 1 ? "s" : "") : ""}`,
  );
}

document.getElementById("ex2").onclick = () => {
  hjms();
};

/*
Exercice 2-bis : Améliorer le programme de conversion de durées
*/

function rank() {
  nums = [];
  for (let i = 0; i < 3; i++) {
    nums.push(prompt("nums :"));
  }

  nums.sort();

  prompt(
    `les nombres dans l'ordre croissant : ${nums[0]} ${nums[1]} ${nums[2]} `,
  );
}

document.getElementById("ex3").onclick = () => {
  rank();
};

/*
Exercice 4 : Affichage de motifs - escaliers
*/

function triangle1() {
  i = 1;
  rows = 7;
  while (i < 7) {
    if (i == 1) {
      console.log(" ".repeat(rows - i) + "*");
    } else {
      console.log(" ".repeat(rows - i) + "*".repeat(i * 2 - 1));
    }
    i++;
  }
}

document.getElementById("ex4").onclick = () => {
  triangle1();
};

/* Exercice 5 : Tester si un nombre est premier */

function premier() {
  n = prompt("donnez un entier positif :");
  divis = [];
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      divis.push(i);
    }
  }
  if (divis.length > 0) {
    alert("Pas premier divisible par : " + divis);
  } else {
    alert("Premier");
  }
}

document.getElementById("ex5").onclick = () => {
  premier();
};

/*
Exercice 6 : Suite de Fibonacci
*/

function Fibo1() {
  user_num = prompt("donnez un entier positif :");
  n = 0;
  n1 = 1;
  suite = [0, 1];
  for (let i = 0; i < user_num; i++) {
    suite.push(n + n1);

    old_n = n;
    n = n1;
    n1 = old_n + n1;
  }
  alert(suite);
}

document.getElementById("ex6").onclick = () => {
  Fibo1();
};

/*
Exercice 6 : Suite de Fibonacci (2)
*/

function Fibo1_rang() {
  user_num = prompt("donnez un entier positif :");
  n = 0;
  n1 = 1;
  suite = [0, 1];
  i = 2;
  while (n + n1 < user_num) {
    suite.push(n + n1);

    old_n = n;
    n = n1;
    n1 = old_n + n1;

    i++;
  }
  alert(
    `Le premier terme de Fibonacci supérieur à ${user_num} est ${n + n1} Son rang est : ${i}`,
  );
}

document.getElementById("ex6-1").onclick = () => {
  Fibo1_rang();
};

/*
Exercice 7 : Valeur approchée de la racine carrée
*/

function Raca1() {
  A = parseFloat(prompt("Pour un nombre A entre 1 et 100 :"));

  if (A < 1 || A > 100 || isNaN(A)) {
    alert("Veuillez entrer un nombre valide entre 1 et 100.");
    return;
  }

  u = A / 2;

  while (Math.abs(u * u - A) >= 0.0001) {
    u = 0.5 * (u + A / u);
  }

  alert("Valeur approchée de la racine carrée = " + u);
}

document.getElementById("ex7").onclick = () => {
  Raca1();
};
