# Morabaraba

Morabaraba is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://morabaraba.skolappar.org** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/morabaraba

> Morabaraba: kvarnspelet från södra Afrika där pjäserna kallas kor. Tolv kor var, diagonaler på brädet och tre i rad. Lär dig steg för steg, spela mot Kotten eller en kompis. För åk 4–9. Fungerar offline.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Morabaraba: kvarnspelet från södra Afrika där pjäserna kallas kor. Tolv kor var, diagonaler på brädet och tre i rad. Lär dig steg för steg, spela mot Kotten eller en kompis. För åk 4–9. Fungerar offline.

![Morabaraba](https://www.skolappar.org/images/58150e835e69ea7eaa09f8c6515bf183.png)

**Spela:** https://morabaraba.skolappar.org · **På Skolappar:** [skolappar.org/app/morabaraba](https://www.skolappar.org/app/morabaraba) · öppen källkod (MIT)

## Läroplanen

Morabaraba är gjord efter svensk läroplan (Lgr22) men är ännu inte kopplad till ett visst centralt innehåll på Skolappar.

## Om Skolappar

Morabaraba är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Morabaraba körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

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

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
