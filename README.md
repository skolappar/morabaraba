# Morabaraba

Tolv kor var på ett bräde med diagonaler. Få tre i rad och ta en av motståndarens kor! En app i serien **Världens spel** på Skolappar: lär dig reglerna steg för steg,
spela mot Kotten eller mot en kompis på samma skärm, och se var spelet kommer ifrån.
Adress: https://morabaraba.skolappar.org/ (inte publicerad ännu).

Plain HTML/CSS/JS, inget byggsteg, inga externa anrop när appen körs, fungerar offline (`sw.js`).

- `index.html` – sidan: startvy, spelvy och kortet "Var kommer spelet ifrån?"
- `app.js` – det här spelets regeltexter, övning ("Lär dig"), färger och kulturkortets innehåll
- `kvarn-motor.js` – regelmotorn (delas med Kvarnen: `KVARN.skapa({pieces: 12, diagonals: true})`)
- `ram.js` – seriens gemensamma ram (bräde i SVG, tryck → drag, Kotten, övning, två spelare, slutruta)
- `ai.js` – Kottens sökning (negamax med alfa-beta), `karta.js` – världskarta och tidslinje
- `stil.css` – seriens utseende, `larare.html` – lärarsidan med Lgr22 och källor
- `kotten.js`, `kotten/`, `sma-ljud.js`, `Dockerfile`, `deploy/nginx.conf` – som i de andra apparna

## Regler (så som appen spelar dem)

- Varje spelare har tolv kor. Brädet har tre fyrkanter i varandra med 24 punkter, och diagonaler genom hörnen.
- Två spelare turas om. Ljus börjar.
- Först lägger man ut sina pjäser, en i taget, på tomma punkter där linjerna möts.
- När alla är utlagda flyttar man en pjäs ett steg längs en linje till en tom punkt.
- Tre egna pjäser i rad längs en linje är en kvarn. Den som gör en kvarn tar en av motståndarens pjäser – men inte en som står i en kvarn, om det finns andra att ta.
- Den som bara har tre pjäser kvar får flyga: flytta till vilken tom punkt som helst.
- Den som har färre än tre pjäser kvar, eller inte kan flytta, förlorar.
- Tre i rad längs en diagonal är också en kvarn.
- Blir brädet fullt så att ingen kan flytta, eller har ingen tagit en ko på 50 drag, blir det oavgjort.

## Kotten

Snäll (ett drag framåt och ibland ett slumpdrag – går att slå), Klurig (ser motståndarens svar), Mästare (söker djupare i ungefär en sekund).

## Testkrok

```js
__mb.start(mode, level)  // mode 'kotten' | 'tva' | 'lar'; level 'snall' | 'klurig' | 'mastare' (for 'lar': step number)
__mb.fast(true)          // no animations, Kotten answers at once (for tests)
__mb.state()             // screen, mode, turn, board, prefix, busy, over, winner, reason, tut, errs
__mb.legal()             // the legal moves as tap paths (point numbers)
__mb.click(point)        // tap a point
__mb.play(path)          // tap a whole move
__mb.best(depth)         // the best move for the side to move (alpha-beta, no randomness)
__mb.solve()             // play the move the current tutorial step asks for
__mb.next()              // next tutorial step
```

## AI

Texten, reglerna i appen och spelets uppbyggnad skrevs med AI när spelet byggdes och ligger färdiga
i appen. Kotten är en vanlig sökning i webbläsaren. Inget skickas till någon AI när barnet spelar,
inget barns data lämnar enheten och barnet kan därför aldrig få ett oväntat svar.
