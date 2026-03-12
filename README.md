# TD 1 JavaScript - Explication de mes solutions

Ce projet contient mes solutions du TP JavaScript.

## Fichiers
- index.html : contient les boutons Exercice 1 jusqu'à Exercice 7
- script.js : contient toutes les fonctions

## Ce que j'ai fait dans chaque exercice

### Exercice 1 - degreC
Je demande une temperature en Fahrenheit avec prompt.
Ensuite je calcule :

tempC = (5 / 9) * (tempF - 32)

Puis j'affiche le resultat avec alert.

```js
tempF = prompt("Une temperature en Fahrenheit : ");
tempC = (5 / 9) * (tempF - 32);
alert(`cette temperature ${tempC.toFixed(1)} equivaut a  degres Celsius`);
```

### Exercice 2 - hjms
Je demande un nombre de secondes.
Je calcule jours, heures, minutes et secondes avec des divisions et des modulo.
Dans l'affichage, je ne montre pas les valeurs a 0 et je gere le singulier/pluriel.

```js
s = prompt("nbr seconds : ");
jours = s / 86400;
heurs = (s % 86400) / 3600;
mins = (s % 3600) / 60;
sec = s % 60;
```

### Exercice 3 - rank
Je lis 3 nombres avec une boucle for.
Je les mets dans un tableau puis j'utilise sort() pour les trier.
Je montre les 3 valeurs dans l'ordre croissant.

```js
nums = [];
for (let i = 0; i < 3; i++) {
	nums.push(prompt("nums :"));
}
nums.sort();
```

### Exercice 4 - triangle1
J'utilise while pour afficher des etoiles ligne par ligne dans la console.
La taille est fixee a 7 dans le code.
Chaque ligne ajoute plus d'etoiles que la precedente.

```js
i = 1;
rows = 7;
while (i < 7) {
	console.log(" ".repeat(rows - i) + "*".repeat(i * 2 - 1));
	i++;
}
```

### Exercice 5 - premier
Je demande un entier positif.
Je teste tous les diviseurs de 2 a n-1.
Si je trouve des diviseurs, le nombre n'est pas premier.
Sinon il est premier.

```js
n = prompt("donnez un entier positif :");
divis = [];
for (let i = 2; i < n; i++) {
	if (n % i == 0) divis.push(i);
}
```

### Exercice 6a - Fibo1
Je calcule la suite de Fibonacci avec deux variables (n et n1).
J'ajoute les termes dans un tableau.
A la fin j'affiche la suite.

```js
n = 0;
n1 = 1;
suite = [0, 1];
for (let i = 0; i < user_num; i++) {
	suite.push(n + n1);
	old_n = n;
	n = n1;
	n1 = old_n + n1;
}
```

### Exercice 6b - Fibo1_rang
Je repars de 0 et 1.
Je boucle tant que le prochain terme est inferieur a la valeur donnee.
Quand je sors de la boucle, j'affiche :
- le premier terme superieur a la valeur
- son rang

```js
n = 0;
n1 = 1;
i = 2;
while (n + n1 < user_num) {
	old_n = n;
	n = n1;
	n1 = old_n + n1;
	i++;
}
```

### Exercice 7 - Raca1
Je demande A entre 1 et 100 et je verifie la saisie.
Je prends u = A / 2 au debut.
J'applique la formule :

u = 0.5 * (u + A / u)

Je repete jusqu'a avoir |u*u - A| < 0.0001.
Puis j'affiche la valeur approchee de la racine carree.

```js
A = parseFloat(prompt("Pour un nombre A entre 1 et 100 :"));
u = A / 2;
while (Math.abs(u * u - A) >= 0.0001) {
	u = 0.5 * (u + A / u);
}
alert("Valeur approchee de la racine carree = " + u);
```

## Execution
1. Ouvrir index.html dans le navigateur.
2. Cliquer sur le bouton de l'exercice.
3. Entrer les valeurs demandees.
4. Lire le resultat (alert ou console).
