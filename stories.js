// Everything kids read in the reading game. Change or add to these lists freely.
const READ = {
  // word on the screen : picture to match
  words: 'cat:cat dog:dog pig:pig cow:cow duck:duck frog:frog fish:fish lamb:lamb bee:bee zebra:zebra box:box bus:bus bed:bed cup:cup hat:party van:van boat:boat drum:drum ball:ball bell:bell bone:bone bow:bow egg:egg jam:jam nest:nest tree:tree sun:joy moon:sleep star:twinkle house:home barn:farm kite:kite cake:cake apple:apple carrot:carrot cookie:cookie crown:crown flower:flower ghost:ghost guitar:guitar piano:piano queen:queen robot:robot rocket:whoosh scarf:scarf soap:soap yarn:yarn octopus:octopus umbrella:umbrella watermelon:watermelon'.split(' ').map(x => x.split(':')),
  // sentence with a gap | right word | two that look close but don't fit
  fill: `I ride my _.|bike|bake|bite
The _ swims in the pond.|fish|dish|fist
I sleep in my _.|bed|bad|bet
We eat _ at noon.|lunch|bunch|light
The cow says _.|moo|moon|mow
I put a _ on my head.|hat|hut|hit
The frog can _.|jump|junk|lump
A bird can _.|fly|fry|flag
I brush my _.|teeth|tent|three
The _ has a long trunk.|elephant|elbow|eleven
I drink cold _.|milk|mile|mitt
Dad reads me a _.|book|back|boot
It is dark at _.|night|light|nest
I wash my hands with _.|soap|soup|sock
The dog wags its _.|tail|tall|tell
Bees make _.|honey|money|hungry
I open the door with a _.|key|kit|king
The pig rolls in the _.|mud|mad|mop
Snow is _ and white.|cold|gold|call
I can count to _.|ten|tan|tent
Put the toys in the _.|box|fox|bow
Our _ has four wheels.|car|cat|can
I blow out the candles on my _.|cake|lake|cane
The baby is sad and is _.|crying|flying|frying
We fly a _ in the wind.|kite|kit|bite
I hear with my _.|ears|eyes|years
A duck has two _.|feet|feed|free
I was thirsty, so I got a _.|drink|drum|drip
Grass is _.|green|queen|grin
He was sad, so I gave him a _.|hug|hog|hut
The train goes down the _.|track|truck|trick`.split('\n').map(x => x.split('|')),
  // [picture, story, [question, right answer, two wrong ones], ...]
  stories: [
    ['ball', 'Max is a big brown dog. He has a red ball. Max runs to the pond. Splash! The ball is wet.', ['What color is the ball?', 'red', 'brown', 'blue'], ['Where did Max run?', 'to the pond', 'to the park', 'to his bed']],
    ['cat', 'Ana has a pet cat. The cat is named Moon. Moon is black with one white foot. Moon likes to sleep on the bed.', ['What is the name of the cat?', 'Moon', 'Ana', 'Foot'], ['Where does Moon like to sleep?', 'on the bed', 'in a box', 'on a chair']],
    ['carrot', 'It is cold today. Ben puts on his hat and his coat. He makes a snowman. The snowman has a carrot nose.', ['What is the nose made of?', 'a carrot', 'a button', 'a stick'], ['Why did Ben put on a hat?', 'It is cold.', 'It is dark.', 'It is time for bed.']],
    ['flower', 'Rosa plants a seed. She gives it water each day. Soon a green leaf pops up. Then there is a yellow flower!', ['What did Rosa plant?', 'a seed', 'a tree', 'a carrot'], ['What color is the flower?', 'yellow', 'green', 'red']],
    ['duck', 'The duck lost her hat. She looks in the barn. She looks by the pond. The hat is on the pig!', ['Who has the hat?', 'the pig', 'the cow', 'the frog'], ['Where did she look first?', 'in the barn', 'by the pond', 'on the bus']],
    ['cake', 'Sam and Lily bake a cake. Sam mixes the eggs. Lily adds the milk. Oops! The dog eats the cake.', ['Who mixes the eggs?', 'Sam', 'Lily', 'the dog'], ['What happened to the cake?', 'The dog ate it.', 'It fell down.', 'They gave it away.']],
    ['frog', 'A little frog sits on a log. He sees a fly. Hop! He jumps, but the fly is too fast. The frog is still hungry.', ['What did the frog want to eat?', 'the fly', 'the log', 'a fish'], ['How does the frog feel at the end?', 'hungry', 'sleepy', 'full']],
    ['fish', 'Grandpa has an old blue truck. It goes bump, bump, bump. We ride to the lake. We catch three fish.', ['How many fish did we catch?', 'three', 'two', 'five'], ['What color is the truck?', 'blue', 'red', 'green']],
    ['dog', 'Mia lost her shoe. It is not under the bed. It is not in the box. Her puppy has it in his mouth!', ['What did Mia lose?', 'her shoe', 'her puppy', 'her hat'], ['Where was it?', 'in the puppy’s mouth', 'under the bed', 'in the box']],
    ['box', 'It is raining. Leo can not play outside. He gets a big box and some crayons. Now the box is a rocket ship!', ['Why can Leo not play outside?', 'It is raining.', 'He is sick.', 'It is night.'], ['What did the box turn into?', 'a rocket ship', 'a boat', 'a house']],
    ['nest', 'The baby bird is in the nest. Mom bird brings a worm. The baby bird opens his mouth wide. Yum!', ['What did Mom bird bring?', 'a worm', 'a seed', 'a stick'], ['Where is the baby bird?', 'in the nest', 'on a log', 'in the grass']],
    ['bed', 'Kate has a loose tooth. She wiggles it at lunch. Pop! Out it comes. She puts it under her pillow.', ['When did the tooth come out?', 'at lunch', 'at night', 'in the car'], ['Where did Kate put it?', 'under her pillow', 'in a cup', 'on a plate']],
  ],
  // pieces for "do it" sentences
  animals: ['dog', 'cat', 'pig', 'duck', 'frog', 'cow'], colors: ['red', 'blue', 'yellow', 'green'],
  foods: [['bone', 'a bone', 'bones'], ['apple', 'an apple', 'apples'], ['cookie', 'a cookie', 'cookies'], ['carrot', 'a carrot', 'carrots'], ['egg', 'an egg', 'eggs'], ['fish', 'a fish', 'fish']],
  things: ['ball', 'kite', 'drum', 'bell', 'crown', 'guitar'],
  extra: 'put give on in and the hat two three four bed box',
};
// every word a child can tap to hear, for the recording page
READ.all = () => { const s = new Set(); const add = t => (t.toLowerCase().replace(/’s/g, "'s").match(/[a-z']+/g) || []).forEach(w => s.add(w)); READ.words.forEach(w => add(w[0])); READ.fill.forEach(f => { add(f[0]); add(f[1]); }); READ.stories.forEach(t => { add(t[1]); t.slice(2).forEach(q => add(q[0])); }); [...READ.animals, ...READ.colors, ...READ.things, READ.extra].forEach(add); READ.foods.forEach(f => f.forEach(add)); return [...s].sort(); };
