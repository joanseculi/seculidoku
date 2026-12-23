Perfecte. Ara tenim els **10 personatges definitius** i una distribució de la casa més clara.

Hi ha un detall important: si el tauler ha de tenir 10 personatges (inclosa la Lluna), necessitem una quadrícula de **10 × 10**, és a dir, 100 caselles. La distribució arquitectònica de la casa serà independent de les dimensions de la quadrícula.

El saló ocuparà tres blocs consecutius en vertical, un a cada fila.

## **1. Tauler de la casa**

## **SECULIDOKU**

PLÀNOL DE LA CASA

#### **HAB 1**

#### **SALÓ**

#### **HAB 2**

#### **HAB 3**

#### **HAB 4**

#### **SALÓ**

#### **CUINA**

#### **WC**

#### **PATI 1**

#### **SALÓ**

#### **HAB 5**

#### **PATI 2**

Esquema de 3 files × 4 columnes de blocs. El saló és una única estança que ocupa tres blocs.

## **2. Els personatges**

# **👴**

Avi

# **🧔**

Tiet

# **👩**

Anna

# **👩**

Maria

# **👦**

Biel

# **👧**

Antía

# **👨**

Ferrán

# **👦**

Aleix

# **👧**

Aina

# **🐈**

Lluna 🐈

## **3. Fitxer AGENTS.md**

He preparat el document amb les decisions actuals. Una precisió: no podem mantenir simultàniament 10×10 caselles i 12 blocs de 4×4 caselles. Per això, l'agent haurà de tractar els blocs com a distribució arquitectònica i no assumir que cadascun conté 16 caselles.

# AGENTS.md — SECULIDOKU

## 1. Projecte

Desenvolupar un joc web anomenat **Seculidoku**, inspirat en Murdoku.

És un joc de deducció lògica espacial pensat per jugar en família el dia de Nadal.

La història és que la gata Lluna s'ha amagat en algun lloc de la casa. Els jugadors han de reconstruir la posició de tots els membres de la família a partir d'un conjunt de pistes.

Quan tots els personatges estan correctament situats, es descobreix qui comparteix habitació amb la Lluna i, per tant, qui l'ha trobada.

No hi ha assassinats, víctimes humanes ni armes. Es conserva la mecànica de deducció de Murdoku, però amb una temàtica familiar i nadalenca.

## 2. Tecnologies

Utilitzar exclusivament:

- HTML5
- CSS3
- JavaScript vanilla

Restriccions:

- No utilitzar frameworks.
- No utilitzar React, Vue ni Angular.
- No utilitzar jQuery.
- No utilitzar Bootstrap.
- No utilitzar TypeScript.
- No utilitzar dependències externes.
- No utilitzar backend ni bases de dades.
- El joc ha de funcionar directament en un navegador web.

## 3. Estructura del projecte

```
seculidoku/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    └── characters/
```

Mantenir separats HTML, CSS i JavaScript.

## 4. Personatges

El joc té exactament 10 personatges:

1. Avi
2. Tiet
3. Anna
4. Maria
5. Biel
6. Antía
7. Ferrán
8. Aleix
9. Aina
10. Lluna (la gata)

La Lluna compta com un dels 10 ocupants del tauler.

Els personatges han de tenir una representació visual pròpia. Inicialment es poden utilitzar icones o identificadors provisionals.

Els noms s'han de conservar exactament com estan definits.

## 5. Tauler de joc

El tauler és una quadrícula de 10 files i 10 columnes.

Característiques:

- 100 caselles en total.
- 10 ocupants.
- Exactament un ocupant per fila.
- Exactament un ocupant per columna.
- Les caselles no ocupades poden quedar buides.
- Només es poden ocupar les caselles vàlides del mapa.

La Lluna també ocupa una casella i està subjecta a les mateixes restriccions de files i columnes.

El tauler ha de representar una vista superior de la casa.

## 6. Distribució arquitectònica de la casa

La casa té una distribució de 3 files i 4 columnes de blocs.

La distribució és fixa i no s'ha de modificar.

### Primera fila

| Columna 1 | Columna 2 | Columna 3 | Columna 4 |
| --------- | --------- | --------- | --------- |
| HAB1      | SALÓ      | HAB2      | HAB3      |

### Segona fila

| Columna 1 | Columna 2 | Columna 3 | Columna 4 |
| --------- | --------- | --------- | --------- |
| HAB4      | SALÓ      | CUINA     | WC        |

### Tercera fila

| Columna 1 | Columna 2 | Columna 3 | Columna 4 |
| --------- | --------- | --------- | --------- |
| PATI1     | HALL      | HAB5      | PATI2     |

### Estances

- HAB1: habitació 1.
- HAB2: habitació 2.
- HAB3: habitació 3.
- HAB4: habitació 4.
- HAB5: habitació 5.
- SALÓ: una única estança que ocupa dos blocs (columna 2, files 1 i 2).
- CUINA: cuina.
- WC: lavabo.
- PATI1: primer pati.
- PATI2: segon pati.
- HALL: entrada de la casa.
- HALL: Entrada de la casa

Hi ha 10 estances diferents.

**Important:** el saló és una sola habitació, encara que ocupi tres blocs de la distribució arquitectònica.

La distribució arquitectònica de 3 × 4 blocs és independent de la quadrícula lògica de 10 × 10.

No s'ha de convertir cada bloc arquitectònic en una quadrícula independent de 4 × 4, perquè això canviaria les dimensions del tauler.

La representació visual ha de respectar la distribució indicada i permetre identificar clarament els límits de cada estança.

## 7. Regles del joc

Les regles bàsiques són les mateixes que Murdoku:

1. Només pot haver-hi un personatge per fila.
2. Només pot haver-hi un personatge per columna.
3. Els personatges només poden ocupar caselles vàlides.
4. Diversos personatges poden compartir una mateixa habitació.
5. Cada personatge ocupa una casella exacta.
6. La Lluna també ocupa una casella exacta.

### Resolució del misteri

La Lluna està amagada en una casella secreta.

A l'habitació on està amagada la Lluna hi ha exactament un altre personatge.

Aquest personatge és qui ha trobat la Lluna.

El jugador ha de deduir la posició de tots els personatges i de la Lluna a partir de les pistes.

El resultat ha de tenir una única solució vàlida.

## 8. Pistes i deducció

El joc utilitza pistes individuals i regles lògiques per determinar les posicions dels personatges.

Les pistes poden fer referència a:

- La fila o columna d'un personatge.
- La seva posició respecte d'un altre personatge.
- L'habitació on es troba.
- Els mobles o objectes propers.
- La seva proximitat a altres personatges.
- Les característiques de l'estança.

Les pistes s'han de poder combinar per deduir les posicions exactes.

No s'han de generar pistes aleatòries sense comprovar que existeix una única solució.

## 9. Interfície gràfica

La interfície ha de tenir:

- Capçalera amb el nom SECULIDOKU.
- Subtítol: El misteri de la Lluna.
- Tauler central amb el plànol de la casa.
- Zona amb els 10 personatges.
- Zona amb les pistes.
- Indicador del personatge seleccionat.
- Controls per marcar caselles possibles i descartades.

El jugador ha de poder seleccionar un personatge i col·locar-lo en una casella del tauler.

També ha de poder modificar les seves seleccions mentre resol el trencaclosques.

La Lluna ha de tenir un tractament especial: la seva posició no s'ha de revelar abans de completar correctament el joc.

## 10. Estètica

Disseny visual de joc de taula, agradable i familiar.

Característiques:

- Vista superior de la casa.
- Habitacions diferenciades visualment.
- Mobles i objectes decoratius.
- Ambientació nadalenca subtil.
- Colors càlids.
- Personatges recognoscibles.
- Animacions discretes.

El mapa ha de ser el protagonista de la interfície.

## 11. Arquitectura JavaScript

Separar les responsabilitats del codi:

- Configuració del tauler.
- Definició de les estances.
- Definició dels personatges.
- Generació de la quadrícula.
- Estat de la partida.
- Renderització del mapa.
- Col·locació dels personatges.
- Sistema de pistes.
- Validació de les posicions.
- Resolució del misteri.

Les dades han d'estar estructurades per facilitar la modificació posterior.

No duplicar codi per representar les diferents habitacions.

## 12. Desenvolupament per fases

### Fase 1 — Plànol de la casa

- Crear el mapa.
- Respectar la distribució de 3 × 4 blocs.
- Representar les 10 estances.
- Crear el tauler de 10 × 10.
- Preparar les caselles vàlides.

### Fase 2 — Personatges

- Crear els 10 personatges.
- Representar-los visualment.
- Implementar-ne la selecció.
- Permetre col·locar-los al tauler.
- Aplicar les restriccions de files i columnes.

### Fase 3 — Sistema de deducció

- Crear les pistes.
- Implementar les regles.
- Comprovar les combinacions possibles.
- Garantir una única solució.

### Fase 4 — Resolució

- Validar la distribució completa.
- Descobrir qui comparteix habitació amb la Lluna.
- Mostrar el resultat final.
- Incorporar una animació de celebració.

### Fase 5 — Acabats

- Il·lustracions definitives.
- Decoració nadalenca.
- Disseny responsive.
- Millores d'usabilitat.

## 13. Prioritat actual

Implementar únicament la Fase 1.

L'objectiu inicial és aconseguir un plànol de la casa visualment atractiu, amb la distribució arquitectònica correcta i el tauler de 10 × 10 preparat.

No implementar encara el sistema de pistes ni la lògica de deducció.

No inventar mecàniques noves ni modificar les regles establertes.

**Una última decisió abans de programar:** hem de definir com encaixen les 100 caselles dins de les 10 estances. És important perquè no totes les estances necessàriament tindran el mateix nombre de caselles, i el saló ha de continuar sent una sola habitació.


## POSEM OBJECTES

Falta posar objectes, a la hab1 posa un llit i una estanteria, hab2 posa un llit i una altra estanteria, pati, posa armari, ssalo posa 2 sofas, taula i tv, hab3 llit i armari, hab4 llit i armari, cuina armari i taula, hab 5 llit i estanterioa, pati1 i pat1 estanteria i armari, lavvabo estanteria i estanteria, aquestes caselles no es poden posar personatges. I despres els personatges s'han de veure be estan un sobnre l altre, has de pensar que hem de dir on estar cada personatge, es a dir , al costat dell llit, o al costat d una taula, o al costat de una estanteria, etc. hem de idear una posicio per cada un peruque nomes hi hagi una solucio, pensa ho

## SOLUCIO

Personatge	Fila	Columna	Estança
Avi	0	1	HAB1
Tiet	1	5	SALO
Anna	2	7	HAB2
Maria	3	0	HAB1
Biel	4	3	SALÓ
Antía	5	4	WC
Ferrán	6	6	CUINA
Aleix	7	2	PATI1
Aina	8	9	PATI2
Lluna	9	8	PATI2
La Lluna està al PATI2 i comparteix habitació amb Aina (qui l'ha trobat). Cap casella coincideix amb un objecte (llit, armari, estanteria, sofà, taula o TV).


PARTIDA 2 SOLUCIO:
avi r 0 c 1 room HAB1
tiet r 2 c 4 room SALÓ
anna r 6 c 8 room WC
maria r 1 c 0 room HAB1
biel r 4 c 3 room SALÓ
antia r 5 c 5 room SALÓ
ferran r 7 c 7 room HAB5
aleix r 3 c 6 room HAB2
aina r 8 c 2 room PATI1
lluna r 9 c 9 room PATI2


Actualitzat. Les dues solucions ara compleixen: una persona per fila i columna, adjacència ortogonal als objectes (4 caselles al voltant, sense diagonals), cap en casella amb objecte, i màxim 2 persones per habitació.
Partida 1 — cercar la Lluna (joc.html):
Personatge	Fila	Columna	Estança
Avi	0	1	HAB1
Tiet	1	3	SALÓ
Anna	2	8	HAB3
Maria	6	6	CUINA  al costat de la taula
Biel	3	4	SALÓ
Antía	5	7	CUINA
Ferrán	7	5	HALL al costat de la TV, i posa la TV a fila 8 col 5
Aleix	8	0	PATI1
Aina	4	9	WC
Lluna	9	2	PATI1
Lluna és al PATI1 i comparteix amb Aleix (qui l'ha trobat). Màxim 2 per habitació.
Partida 2 — cercar el mòbul d'Anna (partida2.html):
Personatge	Fila	Columna	Estança
Avi	0	1	HAB1
Tiet	2	4	SALÓ  
Anna	6	8	WC (ha de dir al costat de l'estanteria)
Maria	1	0	HAB1
Biel	4	3	SALÓ
Antía	5	7	CUINA
Ferrán	7	5	HALL
Aleix	3	6	HAB2
Aina	8	2	PATI1
Lluna	9	9	PATI2
El mòbul d'Anna està al (2,8) WC; Anna està al WC (6,8), mateixa habitació que el mòbul. Màxim 2 per habitació.
Obriu index.html per triar partida. JavaScript sintaxi OK.