// Everything kids read in the reading game. Change or add to these lists freely.
// Three levels: Easy uses words of up to 4 letters, Medium up to 6, and the words to find in Hard have 6 or more.
const READ = {
  levels: ['Easy', 'Medium', 'Hard'],
  // word on the screen : picture to match
  words: [
    'cat:cat dog:dog pig:pig cow:cow duck:duck frog:frog fish:fish lamb:lamb bee:bee box:box bus:bus bed:bed cup:cup hat:party van:van boat:boat drum:drum ball:ball bell:bell bone:bone bow:bow egg:egg jam:jam nest:nest tree:tree sun:joy moon:sleep star:twinkle barn:farm kite:kite cake:cake soap:soap yarn:yarn book:book comb:comb',
    'zebra:zebra house:home apple:apple crown:crown ghost:ghost piano:piano queen:queen robot:robot scarf:scarf phone:phone towel:towel carrot:carrot cookie:cookie flower:flower guitar:guitar rocket:whoosh spider:spider turtle:turtle castle:castle candle:candle pencil:pencil nest:nest kite:kite soap:soap drum:drum moon:sleep',
    'octopus:octopus umbrella:umbrella watermelon:watermelon sunglasses:shades xylophone:xylo elephant:elephant butterfly:butterfly snowman:snowman rainbow:rainbow penguin:penguin pumpkin:pumpkin mushroom:mushroom strawberry:strawberry balloon:balloon spider:spider turtle:turtle castle:castle candle:candle pencil:pencil flower:flower guitar:guitar rocket:whoosh carrot:carrot cookie:cookie',
  ].map(t => t.split(' ').map(x => x.split(':'))),
  // sentence with a gap | right word | two that look close but don't fit
  fill: [`I ride my _.|bike|bake|bite
The _ can swim.|fish|dish|fist
I nap in my _.|bed|bad|bet
The cow says _.|moo|moon|mow
I put a _ on my head.|hat|hut|hit
The frog can _.|jump|junk|lump
A bird can _.|fly|fry|flag
I can sip my _.|milk|mile|mitt
Dad will read me a _.|book|back|boot
I wash up with _.|soap|soup|sock
The dog can wag its _.|tail|tall|tell
I lock up with a _.|key|kit|king
The pig sits in the _.|mud|mad|mop
Ice is _.|cold|gold|call
I can add up to _.|ten|tan|tent
Put the toys in the _.|box|fox|bow
We ride in the _.|car|cat|can
We all ate my _.|cake|lake|cane
We fly a _.|kite|kit|bite
I hear with my _.|ears|eyes|east
A duck has two _.|feet|feed|free
He was sad, so I gave him a _.|hug|hog|hut
The sun is _.|hot|hat|hop`,
  `We eat _ at noon.|lunch|bunch|light
I brush my _.|teeth|teach|three
It is dark at _.|night|light|might
Bees make _.|honey|money|hungry
The baby is sad and is _.|crying|flying|frying
I was hot, so I got a cold _.|drink|drum|drip
Grass is _.|green|queen|grin
The train goes down the _.|track|truck|trick
A spider has eight _.|legs|logs|lets
The _ wears a crown.|queen|quick|quiet
We saw a _ at the zoo.|zebra|zero|extra
She plays the _ with her hands.|piano|plane|paint
I cut the paper into small _.|pieces|places|prices
The _ fell from the tree.|apple|angle|ankle
Please close the _ when you go out.|door|doll|dose
The clown made me _.|laugh|large|lunch
Winter is cold, but _ is hot.|summer|supper|simple
My _ ticks all day.|clock|cloak|click
Two plus one is _.|three|tree|throw
We put a seed in the _.|garden|golden|gather`,
  `The _ has a long trunk.|elephant|elevator|envelope
We opened an _ when it started to rain.|umbrella|uniform|unicorn
After the storm, we saw a _ in the sky.|rainbow|raincoat|railroad
I blow out the candles on my _.|birthday|bathroom|bedspread
The caterpillar turned into a _.|butterfly|buttermilk|buttercup
We borrowed three books from the _.|library|battery|bakery
An _ has eight arms.|octopus|orchestra|October
The _ helps sick people feel better.|doctor|dollar|dolphin
I made a peanut butter _ for lunch.|sandwich|sandbox|sailboat
A year has twelve _.|months|mouths|mothers
The _ flew us across the ocean.|airplane|airport|apartment
She looked in the _ to brush her hair.|mirror|minute|middle
We watched the clowns at the _.|circus|circle|cereal
The farmer feeds the _ every morning.|chickens|checkers|kitchens
The opposite of remember is _.|forget|forest|forgive
Please whisper near the _ baby.|sleeping|slipping|sweeping
We put our dirty clothes in the washing _.|machine|magazine|medicine
The _ shows us how to read.|teacher|feather|weather
Firefighters climb a tall _.|ladder|letter|lizard
A _ carries its shell on its back.|turtle|turkey|temple`].map(t => t.split('\n').map(x => x.split('|'))),
  // [picture, story, [question, right answer, two wrong ones], ...]
  stories: [[
    ['ball', 'Max is a big dog. He has a red ball. Max ran to a pond. Now the ball is wet.', ['What does Max have?', 'a red ball', 'a red hat', 'a big bone'], ['How did the ball get wet?', 'in the pond', 'in the tub', 'in the rain']],
    ['cat', 'Moon is a cat. She is soft and gray. She naps on the bed. She can purr.', ['Who is Moon?', 'a cat', 'a dog', 'a pig'], ['What does Moon nap on?', 'the bed', 'the rug', 'the car']],
    ['frog', 'A frog sat on a log. He saw a bug. Hop! The bug got away.', ['What did the frog see?', 'a bug', 'a fish', 'a duck'], ['What did the bug do?', 'It got away.', 'It sat down.', 'It ate a leaf.']],
    ['duck', 'The duck lost her hat. Is it in the barn? No. Is it on the cow? No. The pig has it on!', ['Who has the hat?', 'the pig', 'the cow', 'the cat'], ['What did the duck lose?', 'her hat', 'her egg', 'her bed']],
    ['cake', 'Sam and Lily bake a cake. Sam adds an egg. Lily adds milk. Yum! It is good.', ['Who adds the milk?', 'Lily', 'Sam', 'Mom'], ['What did they bake?', 'a cake', 'a bun', 'a pie']],
    ['box', 'Leo has a big box. He gets in it. Zoom! Now the box is a fast car.', ['What does Leo have?', 'a big box', 'a red bike', 'a new bed'], ['What is the box now?', 'a fast car', 'a big boat', 'a tree']],
    ['nest', 'Mom bird has a bug. The baby bird is in the nest. He eats the bug. Then he naps.', ['What does Mom bird have?', 'a bug', 'a nut', 'a leaf'], ['What does the baby do last?', 'He naps.', 'He eats.', 'He hops.']],
    ['joy', 'It is hot. Kim has a hat. Dad has a fan. They sit by the pool.', ['Who has the fan?', 'Dad', 'Kim', 'Mom'], ['How is the day?', 'hot', 'cold', 'wet']],
  ], [
    ['ball', 'Max is a big brown dog. He has a red ball. Max runs to the pond. Splash! The ball is wet.', ['What color is the ball?', 'red', 'brown', 'blue'], ['Where did Max run?', 'to the pond', 'to the park', 'to his bed']],
    ['cat', 'Ana has a pet cat. The cat is named Moon. Moon is black with one white foot. Moon likes to sleep on the bed.', ['What is the name of the cat?', 'Moon', 'Ana', 'Foot'], ['Where does Moon like to sleep?', 'on the bed', 'in a box', 'on a chair']],
    ['carrot', 'It is cold today. Ben puts on his hat and his coat. He makes a man out of snow. It has a carrot nose.', ['What is the nose made of?', 'a carrot', 'a button', 'a stick'], ['Why did Ben put on a hat?', 'It is cold.', 'It is dark.', 'It is time for bed.']],
    ['flower', 'Rosa plants a seed. She gives it water each day. Soon a green leaf pops up. Then there is a yellow flower!', ['What did Rosa plant?', 'a seed', 'a tree', 'a carrot'], ['What color is the flower?', 'yellow', 'green', 'red']],
    ['cake', 'Sam and Lily bake a cake. Sam mixes the eggs. Lily adds the milk. Oops! The dog eats the cake.', ['Who mixes the eggs?', 'Sam', 'Lily', 'the dog'], ['Who ate the cake?', 'the dog', 'Lily', 'Sam']],
    ['frog', 'A little frog sits on a log. He sees a fly. Hop! He jumps, but the fly is too fast. The frog is still hungry.', ['What did the frog want to eat?', 'the fly', 'the log', 'a fish'], ['How does the frog feel at the end?', 'hungry', 'sleepy', 'full']],
    ['fish', 'Uncle Joe has an old blue truck. It goes bump, bump, bump. We ride to the lake. We catch three fish.', ['How many fish did we catch?', 'three', 'two', 'five'], ['What color is the truck?', 'blue', 'red', 'green']],
    ['dog', 'Mia lost her shoe. It is not under the bed. It is not in the box. Her puppy has it in his mouth!', ['What did Mia lose?', 'her shoe', 'her puppy', 'her hat'], ['Who has it?', 'the puppy', 'Mia', 'her mom']],
    ['bed', 'Kate has a loose tooth. Pop! It comes out at lunch. She puts it under her pillow. Then she goes to sleep.', ['When did the tooth come out?', 'at lunch', 'at night', 'in the car'], ['Where did Kate put it?', 'under her pillow', 'in a cup', 'on a plate']],
  ], [
    ['box', 'It is raining, so Leo cannot play outside. He finds a giant box and some crayons. After lunch, the box becomes a rocket ship! Leo blasts off to another planet.', ['Why can’t Leo play outside?', 'It is raining.', 'He is sleeping.', 'It is nighttime.'], ['What did the box become?', 'a rocket ship', 'a sailboat', 'a castle']],
    ['snowman', 'Emma and her brother built a snowman. They used buttons for the eyes and a carrot for the nose. By Saturday, the sunshine had melted it.', ['What did they use for the eyes?', 'buttons', 'carrots', 'pebbles'], ['Why did the snowman disappear?', 'The sunshine melted it.', 'The wind blew it away.', 'Her brother pushed it over.']],
    ['turtle', 'A turtle and a rabbit had a race. The rabbit hurried ahead, then stopped for a snack. The turtle kept walking slowly. The turtle finished first!', ['Who finished first?', 'the turtle', 'the rabbit', 'nobody'], ['Why did the rabbit lose?', 'It stopped for a snack.', 'It got lost in the forest.', 'It was walking slowly.']],
    ['pumpkin', 'Grandma planted pumpkin seeds. All summer, Oliver watered them. In October, one pumpkin was bigger than a basketball! They baked delicious pies.', ['What did Oliver do all summer?', 'He watered the plants.', 'He played basketball.', 'He went camping.'], ['What did they make?', 'pumpkin pies', 'pumpkin bread', 'a lantern']],
    ['penguin', 'Pepper the penguin was afraid of the water. A friend showed her how to splash near the edge. Pepper took a deep breath and jumped. Swimming was wonderful!', ['What was Pepper afraid of?', 'the water', 'the thunder', 'the darkness'], ['How did Pepper feel at the end?', 'She loved swimming.', 'She was still afraid.', 'She was angry.']],
    ['umbrella', 'Sophia left her umbrella at school. On the way home, it started pouring! A neighbor shared his purple umbrella. Sophia made him a thank-you card.', ['Where was Sophia’s umbrella?', 'at school', 'on the bus', 'at the library'], ['Who helped Sophia?', 'a neighbor', 'her teacher', 'her brother']],
    ['spider', 'A tiny spider spent all night spinning a web. In the morning, a strong wind broke it. The spider started again. The second web was even stronger.', ['What broke the web?', 'a strong wind', 'a hungry bird', 'a falling branch'], ['What did the spider do next?', 'She started again.', 'She went to sleep.', 'She moved to a barn.']],
    ['castle', 'Hannah and Daniel built a sandcastle. They decorated it with seashells. A big wave came closer and closer. It washed the castle away!', ['What did they put on the castle?', 'seashells', 'feathers', 'flowers'], ['What happened to the castle?', 'A wave washed it away.', 'A puppy stepped on it.', 'They carried it home.']],
  ]],
  // pieces for "do it" sentences: who, hat colors, foods, things, and places ([picture, in or on])
  tasks: [
    { animals: ['dog', 'cat', 'pig', 'duck', 'frog', 'cow'], colors: ['red', 'blue'], nums: [2, 4], foods: [['bone', 'a bone'], ['egg', 'an egg', 'eggs'], ['fish', 'a fish', 'fish'], ['cake', 'a cake'], ['jam', 'jam']], things: ['ball', 'kite', 'drum', 'bell', 'book', 'yarn'], places: [['box', 'in'], ['bed', 'on']], kinds: [0, 1, 2, 3] },
    { animals: ['zebra', 'queen', 'robot', 'ghost', 'duck', 'frog'], colors: ['yellow', 'green', 'purple', 'orange'], nums: [2, 3, 4], foods: [['apple', 'an apple', 'apples'], ['cookie', 'a cookie'], ['bone', 'a bone', 'bones'], ['carrot', 'a carrot']], things: ['crown', 'guitar', 'rocket', 'scarf', 'pencil', 'candle'], places: [['box', 'in'], ['bed', 'on'], ['boat', 'in']], kinds: [0, 1, 2, 3, 4] },
    { animals: ['octopus', 'elephant', 'penguin', 'turtle', 'spider', 'snowman'], colors: ['yellow', 'purple', 'orange'], nums: [2, 3, 4], foods: [['strawberry', 'a strawberry', 'strawberries'], ['watermelon', 'a watermelon', 'watermelons'], ['mushroom', 'a mushroom', 'mushrooms'], ['pumpkin', 'a pumpkin', 'pumpkins'], ['cookie', 'a cookie', 'cookies']], things: ['umbrella', 'xylophone', 'sunglasses', 'guitar', 'balloon', 'candle'], places: [['castle', 'in'], ['box', 'in']], kinds: [1, 2, 4, 4, 5, 5] },
  ],
  pic: { rocket: 'whoosh', xylophone: 'xylo', sunglasses: 'shades' }, // words whose picture has another name
  extra: 'put give on in and the hat two three four',
};
// every word a child can tap to hear, for the recording page
READ.all = () => { const s = new Set(); const add = t => (t.toLowerCase().replace(/’/g, "'").match(/[a-z']+/g) || []).forEach(w => s.add(w)); READ.words.flat().forEach(w => add(w[0])); READ.fill.flat().forEach(f => { add(f[0]); add(f[1]); }); READ.stories.flat().forEach(t => { add(t[1]); t.slice(2).forEach(q => add(q[0])); }); READ.tasks.forEach(T => { [...T.animals, ...T.colors, ...T.things, ...T.places.map(x => x[0])].forEach(add); T.foods.forEach(f => f.forEach(add)); }); add(READ.extra); return [...s].sort(); };
