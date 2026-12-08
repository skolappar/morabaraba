/* Morabaraba – the mill game of southern Africa, in the series "Världens spel" (Skolappar).
   Same engine as Kvarnen (kvarn-motor.js) with twelve cows each and the diagonals.
   Test hook: window.__mb (see README). */
'use strict';
(function () {
  var TEXT = {
    lagg: 'Lägg en ko på en tom punkt. Kvar i handen: {n}.',
    flytta: 'Tryck på en ko som du vill flytta.',
    flyttaVart: 'Tryck dit den ska – ett steg längs en linje.',
    flyg: 'Tre kvar – nu får korna flyga! Tryck på en ko.',
    flygVart: 'Tryck på vilken tom punkt som helst.',
    taMill: 'Kvarn! Tryck på en {o} ko och ta den.',
    skyddad: 'Den står i en kvarn och är skyddad. Ta en annan.',
    upptagen: 'Där står det redan en ko.',
    inteDin: 'Den kon är inte din.',
    fast: 'Den kon är instängd och kan inte flytta.',
    valjForst: 'Tryck först på en av dina kor.',
    bara1: 'Bara ett steg längs en linje, till en tom punkt.',
    ljusFa: 'De ljusa har färre än tre kor kvar.',
    morkFa: 'De mörka har färre än tre kor kvar.',
    ljusFast: 'De ljusa är instängda och kan inte flytta.',
    morkFast: 'De mörka är instängda och kan inte flytta.',
    fullt: 'Brädet är fullt och ingen kan flytta.',
    lugnt: 'Ingen har tagit en ko på 50 drag.'
  };
  var E = KVARN.skapa({ pieces: 12, diagonals: true, quietLimit: 50, text: TEXT });
  var P = E.position;
  var tog = function (m) { return m.take != null; };

  VARLDEN.start({
    id: 'morabaraba', hook: '__mb', motor: E,
    ord: { en: 'ko', flera: 'kor' },
    namn: { 1: 'Ljus', 2: 'Mörk' },
    nivaer: ['snall', 'klurig', 'mastare'],
    bild: [[0, 1], [8, 1], [2, 2], [10, 2], [11, 2], [5, 1], [13, 1], [22, 2], [20, 1], [6, 2], [17, 1], [15, 2]],
    farg: { ljus: ['#fdf8ec', '#cbbd9c'], mork: ['#6a5546', '#221812'], brade: ['#d8c6a6', '#a89276'] },
    text: { kottenTanker: 'Hmm … jag tänker.', kottenTog: 'Kvarn! Jag tog en av dina kor.', dinTur: 'Din tur!' },
    lektion: [
      { text: 'Det här är morabarababrädet. Pjäserna kallas kor. Tryck på en punkt där linjerna möts och lägg din första ko.',
        lage: function () { return P([], [], 12, 12); },
        mal: function (m) { return m.from == null; },
        bra: 'Bra! Ni turas om att lägga ut era tolv kor, en i taget.' },
      { text: 'Brädet har diagonaler. Två av dina kor står på en diagonal. Lägg den tredje på den lysande punkten – tre i rad är en kvarn!',
        hint: [16],
        lage: function () { return P([0, 8], [12, 21], 10, 10); },
        mal: tog,
        fel: 'Lägg kon på den lysande punkten, så blir det tre i rad på diagonalen.',
        bra: 'Kvarn! När du gör en kvarn får du ta en av motståndarens kor.' },
      { text: 'Kottens tre kor högst upp står i en kvarn. De är skyddade! Gör en egen kvarn och ta den ko som står ensam.',
        hint: [6],
        lage: function () { return P([0, 7], [8, 9, 10, 20], 9, 8); },
        mal: tog,
        fel: 'Lägg kon i hörnet nere till vänster, så blir det tre i rad.',
        bra: 'Precis! En ko i en kvarn får man bara ta om alla står i kvarnar.' },
      { text: 'Nu är alla kor utlagda. Korna går ett steg i taget – också snett längs diagonalerna. Flytta kon som lyser upp till hörnet!',
        hint: [10, 2],
        lage: function () { return P([0, 1, 10, 13], [14, 20, 21, 22], 0, 0); },
        mal: tog,
        fel: 'Flytta den lysande kon snett upp till hörnet.',
        bra: 'Kvarn! Diagonalerna ger fler vägar till tre i rad.' },
      { text: 'Du har bara tre kor kvar. Då får de flyga till vilken tom punkt som helst! Flyg till hörnet uppe till höger.',
        hint: [20, 2],
        lage: function () { return P([0, 1, 20], [9, 12, 14, 22], 0, 0); },
        mal: function (m) { return tog(m) && E.adj[m.from].indexOf(m.to) < 0; },
        fel: 'Flyg med kon som lyser, ända upp till hörnet.',
        bra: 'Du flög! Med tre kor kvar kan man överraska.' },
      { text: 'Kotten har bara tre kor kvar. Gör en kvarn och ta en – då har Kotten för få och du vinner!',
        hint: [19, 18],
        lage: function () { return P([16, 17, 19, 5, 13], [0, 6, 12], 0, 0); },
        mal: function (m, after) { return E.result(after).winner === 1; },
        fel: 'Flytta den lysande kon uppåt, så blir det tre i rad.',
        bra: 'Du vann! Den som har färre än tre kor, eller inte kan flytta, förlorar. Nu kan du spela!' }
    ],
    ursprung: {
      plats: [28.0, -26.5],
      platsNamn: 'Södra Afrika – Sydafrika, Lesotho och Botswana',
      varldsdel: 'Afrika',
      ar: { ar: 1220, text: 'Mapungubwe' },
      tidText: 'Ett bräde som kan vara omkring 800 år gammalt har rapporterats från Mapungubwe i norra Sydafrika. I dag spelas morabaraba i hela södra Afrika, och det finns mästerskap.',
      osakert: 'Ibland sägs det att spelet är 3 000 år gammalt och kom från Egypten. Det är en muntlig berättelse – forskarna vet inte om den är sann.',
      fakta: [
        { text: 'Pjäserna kallas kor. Unga herdar spelade morabaraba ute på betet medan de vaktade korna.' },
        { text: 'Sydafrika räknar morabaraba som en sport sedan 1996, och det finns mästerskap.' },
        { text: 'Ett bräde som kan vara 800 år gammalt har rapporterats från Mapungubwe, en gammal stad i norra Sydafrika.' },
        { text: 'Forskare har låtit datorer lösa spelet: de vet hur det slutar om båda spelar perfekt.' }
      ],
      ord: { ord: 'kgomo', lang: 'tn', forklaring: 'Setswana för ko – och pjäserna i morabaraba kallas kor. Setswana är ett av språken där spelet spelas.', uttal: 'kho-mo, med ett hest h-ljud' },
      slakt: 'Kvarnspelen: Morabaraba i södra Afrika och Kvarnen i Europa är syskon – samma idé, men Morabaraba har tolv kor och diagonaler.'
    }
  });
})();
