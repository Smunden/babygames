// Spelling words by level. The game and the recording page both read this list, so a word added here shows up in both.
// Tip: skip words that sound like another word (see/sea, night/knight), since kids only hear them.
const SPELL = [
  ['2–3', 'go up me my we it he cat dog big fox run hat bed pig cup bug yes box mom'],
  ['3–4', 'the was you said have they like play jump frog fish duck bike cake ball tree milk book moon hand'],
  ['4–5', 'come give love what when walk talk home make house happy water apple green train snake three black smile lamb'],
  ['5–6', 'could should friend school borrow yellow purple orange garden winter sister light climb white knife mouse little people monkey laugh'],
  ['6–7', 'because please always mother father family animal pencil answer castle listen kitchen rainbow picture evening chicken pumpkin another banana circle'],
  ['7–8', 'birthday children elephant tomorrow together mountain sandwich dinosaur umbrella teacher brother thought outside holiday giraffe special bicycle favorite question surprise'],
].map(([name, w]) => ({ name, words: w.split(' ') }));
// what the matching game says out loud, for the recording page
const MATCH_WORDS = 'red orange yellow green blue purple pink brown circle square triangle star heart diamond moon oval plus arrow cloud drop'.split(' ');
// shapes to draw in the numbers game
const TRACE_SHAPES = 'circle square triangle rectangle oval diamond star heart'.split(' ');
// names for counting by 1s to 10s
const COUNT_NAMES = 'ones twos threes fours fives sixes sevens eights nines tens'.split(' ');
// what a child hears after finishing a song. The clip's name comes from the words: "Well done!" is cheer-well-done
const CHEERS = ['Well done!', 'Great job!', 'Nice work!', 'You did it!', 'Way to go!', 'Bravo!', 'That was beautiful!', 'Awesome playing!', 'I love that song!', 'You’re a star!']
  .map(t => ({ say: t, clip: 'cheer-' + t.toLowerCase().replace(/[^a-z ]/g, '').replace(/ /g, '-') }));
// what the note game says out loud. The clip for "C sharp" is note-c-sharp
const NOTE_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'C sharp', 'D sharp', 'F sharp', 'G sharp', 'A sharp', 'D flat', 'E flat', 'G flat', 'A flat', 'B flat'];
// the music room's funny sound buttons, in order: [name, what to say, what the picture is]. The clip for boing is funny-boing
const FUNNY = [['boing', 'Boing!', 'a bouncy spring'], ['toot', 'Pffffft!', 'a whoopee cushion'], ['duck', 'Quack quack!', 'a duck'], ['cow', 'Mooooo!', 'a cow'], ['robot', 'Beep boop beep!', 'a robot'], ['whoosh', 'Whoooosh!', 'a rocket blasting off'],
  ['pop', 'Pop pop!', 'bubbles popping'], ['honk', 'Honk honk!', 'a clown horn'], ['slide', 'Wooo-OOOP!', 'a slide whistle going up, then down'], ['ghost', 'Oooooooh!', 'a silly ghost'], ['frog', 'Ribbit ribbit!', 'a frog'], ['drum', 'Ba-dum-tss!', 'a drum, like after a joke']];
