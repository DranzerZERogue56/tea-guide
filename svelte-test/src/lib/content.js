// Static content copied unchanged from app.js (lines 17-464): additives, both quizzes, ailments + the ailment->recipe map.
// Pure data, so there is nothing to rewrite here. The only change: `const` became `export const` so other files can import it.

// â”€â”€â”€ Additives â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const ADDITIVES = [
  { id: 'honey',        name: 'Honey',           emoji: 'ðŸ¯', desc: 'Natural sweetener with antimicrobial properties. Adds floral sweetness without overpowering the tea.' },
  { id: 'lemon',        name: 'Lemon',            emoji: 'ðŸ‹', desc: 'Brightens any tea with citrus acidity. Boosts Vitamin C and helps with iron absorption.' },
  { id: 'milk',         name: 'Whole Milk',       emoji: 'ðŸ¥›', desc: 'Creamy and rich, tames tannins in black tea. The classic addition to British-style teas.' },
  { id: 'oat-milk',     name: 'Oat Milk',         emoji: 'ðŸŒ¾', desc: 'Vegan, naturally sweet and creamy. Froths beautifully for lattes. Pairs especially well with matcha and chai.' },
  { id: 'coconut-milk', name: 'Coconut Milk',     emoji: 'ðŸ¥¥', desc: 'Rich, full-fat dairy alternative with a tropical sweetness. Excellent in chai and turmeric recipes.' },
  { id: 'cond-milk',    name: 'Condensed Milk',   emoji: 'ðŸ«™', desc: 'Sweet, thick milk used in Thai and Malaysian milk teas. Intensely creamy with a caramel note.' },
  { id: 'cream',        name: 'Heavy Cream',      emoji: 'ðŸ¦', desc: 'Luxuriously rich addition for indulgent lattes. Adds velvety texture and floats beautifully on top.' },
  { id: 'cinnamon',     name: 'Cinnamon',         emoji: 'ðŸ«™', desc: 'Warming spice that regulates blood sugar and adds sweet heat. Essential in chai.' },
  { id: 'cardamom',     name: 'Cardamom',         emoji: 'ðŸŒ¿', desc: 'Aromatic spice with floral, citrus notes. Core to chai and Middle-Eastern tea traditions.' },
  { id: 'ginger-raw',   name: 'Fresh Ginger',     emoji: 'ðŸ«š', desc: 'Adds fiery warmth and anti-inflammatory punch. Use sliced or grated.' },
  { id: 'vanilla',      name: 'Vanilla Extract',  emoji: 'ðŸ¶', desc: 'Rounds out bitterness and adds creamy sweetness. A drop transforms a latte.' },
  { id: 'brown-sugar',  name: 'Brown Sugar',      emoji: 'ðŸŸ¤', desc: 'Molasses-rich sweetness with caramel depth. Used in boba and tiger milk teas.' },
  { id: 'mint-fresh',   name: 'Fresh Mint',       emoji: 'ðŸŒ¿', desc: 'Adds bright, cooling freshness. Essential in Moroccan mint tea.' },
  { id: 'orange-peel',  name: 'Orange Peel',      emoji: 'ðŸŠ', desc: 'Dried or fresh zest adds citrus oils and bittersweet depth. Excellent in spiced teas.' },
  { id: 'star-anise',   name: 'Star Anise',       emoji: 'âœ¨', desc: 'Sweet, licorice-flavoured spice used in masala chai and Vietnamese teas.' },
  { id: 'black-pepper', name: 'Black Pepper',     emoji: 'ðŸ«™', desc: 'Enhances curcumin absorption by 2000% when paired with turmeric. Adds gentle heat.' },
  { id: 'rose-petals',  name: 'Rose Petals',      emoji: 'ðŸŒ¹', desc: 'Dried petals add delicate floral aroma. Beautiful in chamomile and white tea blends.' },
  { id: 'lavender-b',   name: 'Dried Lavender',   emoji: 'ðŸ’œ', desc: 'Intensely floral and calming. Use sparingly â€” a little goes a long way.' },
  { id: 'strawberry',   name: 'Fresh Strawberry', emoji: 'ðŸ“', desc: 'Muddled or pureed for natural berry sweetness. Pairs brilliantly with matcha and hibiscus.' },
  { id: 'blueberry',    name: 'Blueberry',        emoji: 'ðŸ«', desc: 'Adds natural purple colour and antioxidant richness. Beautiful in lavender and white tea blends.' },
  { id: 'mango-puree',  name: 'Mango Puree',      emoji: 'ðŸ¥­', desc: 'Tropical sweetness in concentrated form. Perfect in black tea and chilli combinations.' },
  { id: 'peach',        name: 'Fresh Peach',      emoji: 'ðŸ‘', desc: 'Sliced or pureed for juicy summer sweetness. Iconic pairing with green tea.' },
  { id: 'cucumber',     name: 'Cucumber',         emoji: 'ðŸ¥’', desc: 'Adds cooling, watery freshness. No sweetener needed when cucumber is present.' },
  { id: 'chilli',       name: 'Chilli',           emoji: 'ðŸŒ¶ï¸', desc: 'A pinch or slice adds electrifying heat. Pairs surprisingly well with mango and hibiscus.' },
  { id: 'pomegranate',  name: 'Pomegranate Juice',emoji: 'â¤ï¸', desc: 'Tart, ruby juice packed with polyphenols. One of the best antioxidant pairings with hibiscus.' },
];

// â”€â”€â”€ Quiz Questions â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const QUESTIONS = [
  {
    id: 'time', question: 'What time of day is it right now?',
    hint: 'This helps us match the ideal tea to your body clock.',
    options: [
      { value: 'morning',   icon: 'ðŸŒ…', label: 'Morning',   sub: 'Before noon' },
      { value: 'afternoon', icon: 'â˜€ï¸', label: 'Afternoon', sub: 'Noon â€“ 5 PM' },
      { value: 'evening',   icon: 'ðŸŒ‡', label: 'Evening',   sub: '5 PM â€“ 9 PM' },
      { value: 'evening',   icon: 'ðŸŒ™', label: 'Night',     sub: 'After 9 PM' }
    ]
  },
  {
    id: 'goal', question: 'What\'s your main goal right now?',
    hint: 'Different teas serve very different purposes.',
    options: [
      { value: 'focus',  icon: 'ðŸŽ¯', label: 'Focus & Productivity', sub: 'I need to concentrate' },
      { value: 'relax',  icon: 'ðŸ˜Œ', label: 'Relax & Unwind',       sub: 'I want to de-stress' },
      { value: 'energy', icon: 'âš¡', label: 'Energy Boost',         sub: 'I need a pick-me-up' },
      { value: 'relax',  icon: 'ðŸ›Œ', label: 'Prepare for Sleep',    sub: 'I\'m winding down' }
    ]
  },
  {
    id: 'caffeine', question: 'How do you feel about caffeine?',
    hint: 'Caffeine levels vary widely across teas.',
    options: [
      { value: 'caffeine',   icon: 'â˜•',  label: 'Yes please',           sub: 'Give me the boost' },
      { value: 'noCaffeine', icon: 'ðŸŒ¿', label: 'No thanks',             sub: 'I want caffeine-free' },
      { value: 'caffeine',   icon: 'ðŸ¤·', label: 'I don\'t mind either',  sub: 'Whatever works' }
    ]
  },
  {
    id: 'flavor', question: 'What flavour profile sounds most appealing?',
    hint: 'Go with what your taste buds are craving.',
    options: [
      { value: 'bold',   icon: 'ðŸ’ª', label: 'Bold & Robust',     sub: 'Strong, rich, malty' },
      { value: 'floral', icon: 'ðŸŒ¸', label: 'Floral & Light',    sub: 'Delicate, fragrant, sweet' },
      { value: 'warm',   icon: 'ðŸŒ¶ï¸', label: 'Warming & Spicy',  sub: 'Ginger, spice, zesty' },
      { value: 'fresh',  icon: 'ðŸŒ±', label: 'Fresh & Grassy',    sub: 'Clean, vegetal, crisp' },
      { value: 'fruity', icon: 'ðŸ“', label: 'Fruity & Sweet',    sub: 'Berries, citrus, tropical' },
      { value: 'cold',   icon: 'ðŸ§Š', label: 'Cool & Refreshing', sub: 'Minty, iced' }
    ]
  },
  {
    id: 'feel', question: 'How are you feeling right now?',
    hint: 'Your current state helps us fine-tune the recommendation.',
    options: [
      { value: 'tired',    icon: 'ðŸ˜´', label: 'Tired or sluggish',    sub: 'I need to wake up' },
      { value: 'stressed', icon: 'ðŸ˜°', label: 'Stressed or anxious',  sub: 'I need to calm down' },
      { value: 'good',     icon: 'ðŸ˜Š', label: 'Good â€” just want tea', sub: 'No particular issue' },
      { value: 'sick',     icon: 'ðŸ¤§', label: 'Under the weather',    sub: 'Sore throat, cold, etc.' }
    ]
  },
  {
    id: 'temp', question: 'Hot or cold?',
    hint: 'Some teas shine hot, others are brilliant iced.',
    options: [
      { value: 'warm', icon: 'â™¨ï¸', label: 'Hot & Warming',  sub: 'Classic cup, steaming' },
      { value: 'cold', icon: 'ðŸ§Š', label: 'Iced or Cold',   sub: 'Refreshing and chilled' },
      { value: 'warm', icon: 'ðŸ¤·', label: 'Either is fine', sub: 'I\'ll drink whatever' }
    ]
  }
];

// â”€â”€â”€ In-Depth Quiz Questions â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const QUESTIONS_INDEPTH = [
  {
    id: 'time', question: 'What time of day is it right now?',
    hint: 'Your body clock shapes how it processes caffeine and adapts to certain teas.',
    options: [
      { value: 'morning',   icon: 'ðŸŒ…', label: 'Morning',    sub: 'Before noon' },
      { value: 'afternoon', icon: 'â˜€ï¸', label: 'Afternoon',  sub: 'Noon â€“ 5 PM' },
      { value: 'evening',   icon: 'ðŸŒ‡', label: 'Evening',    sub: '5 PM â€“ 9 PM' },
      { value: 'evening',   icon: 'ðŸŒ™', label: 'Late Night', sub: 'After 9 PM â€” boost caffeine-free' }
    ]
  },
  {
    id: 'goal', question: 'What\'s your primary goal right now?',
    hint: 'Different teas serve very different purposes.',
    options: [
      { value: 'focus',    icon: 'ðŸŽ¯', label: 'Focus & Productivity',  sub: 'I need to concentrate' },
      { value: 'relax',    icon: 'ðŸ˜Œ', label: 'Relax & Unwind',        sub: 'I want to de-stress' },
      { value: 'energy',   icon: 'âš¡', label: 'Energy Boost',          sub: 'I need a pick-me-up' },
      { value: 'wellness', icon: 'ðŸ›¡ï¸', label: 'Wellness & Immunity',   sub: 'Support my health' },
      { value: 'relax',    icon: 'ðŸ›Œ', label: 'Prepare for Sleep',     sub: 'I\'m winding down' }
    ]
  },
  {
    id: 'caffeine', question: 'How do you feel about caffeine today?',
    hint: 'Caffeine sensitivity varies day to day â€” trust how you feel right now.',
    options: [
      { value: 'caffeine',   icon: 'â˜•',  label: 'Yes please',          sub: 'Give me the boost' },
      { value: 'noCaffeine', icon: 'ðŸŒ¿',  label: 'No thanks',           sub: 'I want caffeine-free' },
      { value: 'low',        icon: 'ðŸƒ',  label: 'Low caffeine only',   sub: 'Just a little' },
      { value: 'caffeine',   icon: 'ðŸ¤·',  label: 'I don\'t mind',       sub: 'Whatever works' }
    ]
  },
  {
    id: 'temp', question: 'Hot or cold?',
    hint: 'Some teas shine hot, others come alive iced.',
    options: [
      { value: 'warm', icon: 'â™¨ï¸', label: 'Hot & Steaming',  sub: 'Classic cup' },
      { value: 'cold', icon: 'ðŸ§Š', label: 'Iced or Cold',    sub: 'Refreshing and chilled' },
      { value: 'warm', icon: 'ðŸ¤·', label: 'Either is fine',  sub: 'I\'ll drink whatever' }
    ]
  },
  {
    id: 'feel', question: 'How are you feeling right now?',
    hint: 'Your current state helps fine-tune our recommendation.',
    options: [
      { value: 'tired',    icon: 'ðŸ˜´', label: 'Tired or sluggish',    sub: 'I need to wake up' },
      { value: 'stressed', icon: 'ðŸ˜°', label: 'Stressed or anxious',  sub: 'I need to calm down' },
      { value: 'good',     icon: 'ðŸ˜Š', label: 'Good â€” just want tea', sub: 'No particular issue' },
      { value: 'sick',     icon: 'ðŸ¤§', label: 'Under the weather',    sub: 'Sore throat, cold, etc.' },
      { value: 'active',   icon: 'ðŸƒ', label: 'Active or sporty',     sub: 'Just worked out / heading out' }
    ]
  },
  {
    id: 'flavor', question: 'What broad flavour profile appeals to you?',
    hint: 'Think about your taste mood right now.',
    options: [
      { value: 'bold',   icon: 'ðŸ’ª', label: 'Bold & Robust',     sub: 'Strong, rich, malty' },
      { value: 'floral', icon: 'ðŸŒ¸', label: 'Floral & Delicate', sub: 'Fragrant, sweet, light' },
      { value: 'warm',   icon: 'ðŸŒ¶ï¸', label: 'Warming & Spiced', sub: 'Ginger, spice, zesty' },
      { value: 'fresh',  icon: 'ðŸŒ±', label: 'Fresh & Grassy',    sub: 'Clean, vegetal, crisp' },
      { value: 'fruity', icon: 'ðŸ“', label: 'Fruity & Sweet',    sub: 'Berries, citrus, tropical' },
      { value: 'cold',   icon: 'ðŸ§Š', label: 'Cool & Minty',      sub: 'Refreshing, menthol, iced' }
    ]
  },
  {
    id: 'flavorNote', question: 'Which specific flavor notes appeal most to you?',
    hint: 'This helps us match the exact taste character of the tea.',
    options: [
      { value: 'earthy',      icon: 'ðŸŒ', label: 'Earthy & Smoky',     sub: 'Woody, mineral, umami' },
      { value: 'floralnote',  icon: 'ðŸŒº', label: 'Floral & Grassy',    sub: 'Jasmine, rose, vegetal' },
      { value: 'fruitynote',  icon: 'ðŸ‘', label: 'Fruity & Citrus',    sub: 'Berry, peach, lemon, tropical' },
      { value: 'spiced',      icon: 'ðŸ«™', label: 'Spiced & Warming',   sub: 'Cinnamon, ginger, cardamom' },
      { value: 'nutty',       icon: 'ðŸŒ°', label: 'Nutty & Roasted',    sub: 'Toasty, caramel, malty' },
      { value: 'any',         icon: 'ðŸ¤·', label: 'No preference',      sub: 'Surprise me' }
    ]
  },
  {
    id: 'strength', question: 'How strong do you like your tea?',
    hint: 'Body and astringency vary hugely across teas.',
    options: [
      { value: 'strengthLight',  icon: 'ðŸŒ¤ï¸', label: 'Light & Delicate', sub: 'Gentle, barely-there' },
      { value: 'strengthMedium', icon: 'âš–ï¸',  label: 'Medium-Bodied',   sub: 'Balanced and rounded' },
      { value: 'strengthBold',   icon: 'ðŸ’¥',  label: 'Full & Bold',      sub: 'Strong, robust, assertive' },
      { value: 'strengthAny',    icon: 'ðŸ¤·',  label: 'No preference',   sub: 'I\'m open to anything' }
    ]
  },
  {
    id: 'region', question: 'Do you have a regional preference?',
    hint: 'Each region has a completely distinct tea culture and flavour tradition.',
    options: [
      { value: 'regionJapan',  icon: 'ðŸ—¾', label: 'Japanese',              sub: 'Matcha, sencha, gyokuro' },
      { value: 'regionChina',  icon: 'ðŸ‰', label: 'Chinese',               sub: 'Oolongs, pu-erh, white tea' },
      { value: 'regionIndia',  icon: 'ðŸ”ï¸', label: 'Indian / Sri Lankan',  sub: 'Assam, Darjeeling, Ceylon' },
      { value: 'regionHerbal', icon: 'ðŸŒ¿', label: 'Herbal & Botanical',    sub: 'Chamomile, rooibos, hibiscus' },
      { value: 'regionAny',    icon: 'ðŸŒŽ', label: 'No preference',         sub: 'Open to anything' }
    ]
  },
  {
    id: 'health', question: 'Any specific wellness benefit you\'re looking for?',
    hint: 'Some teas are clinically linked to specific health outcomes.',
    options: [
      { value: 'healthImmunity',  icon: 'ðŸ›¡ï¸', label: 'Immunity & Antioxidants', sub: 'Boost my defences' },
      { value: 'healthDigestion', icon: 'ðŸ«ƒ', label: 'Digestion & Gut Health',  sub: 'Settle my stomach' },
      { value: 'healthClarity',   icon: 'ðŸ§ ', label: 'Mental Clarity & Focus',  sub: 'Sharpen my mind' },
      { value: 'healthCalm',      icon: 'ðŸ§˜', label: 'Calm & Sleep Support',    sub: 'Help me relax or sleep' },
      { value: 'healthAny',       icon: 'ðŸ¤·', label: 'No particular focus',     sub: 'General wellness' }
    ]
  },
  {
    id: 'milk', question: 'How do you like your tea served?',
    hint: 'Some teas blossom with milk; others are best drunk pure.',
    options: [
      { value: 'milkPlain',  icon: 'ðŸ«–', label: 'Plain â€” no milk',          sub: 'Just the pure tea' },
      { value: 'milkMilky',  icon: 'ðŸ¥›', label: 'With milk or oat milk',    sub: 'Creamy and soft' },
      { value: 'milkSweet',  icon: 'ðŸ¯', label: 'With honey or sweetener',  sub: 'A touch of sweetness' },
      { value: 'milkLatte',  icon: 'â˜•', label: 'Latte-style',              sub: 'Steamed milk on top' },
      { value: 'milkAny',    icon: 'ðŸ¤·', label: 'No preference',            sub: 'I\'m flexible' }
    ]
  },
  {
    id: 'experience', question: 'How adventurous are you with tea?',
    hint: 'Helps us calibrate whether to suggest familiar classics or exciting discoveries.',
    options: [
      { value: 'expBeginner',     icon: 'ðŸŒ±', label: 'New to specialty tea', sub: 'Keep it familiar' },
      { value: 'expIntermediate', icon: 'ðŸƒ', label: 'Regular tea drinker',  sub: 'Open to exploring' },
      { value: 'expAdvanced',     icon: 'ðŸ«–', label: 'Tea enthusiast',       sub: 'Bring on the unusual' },
      { value: 'expExpert',       icon: 'ðŸ†', label: 'Serious connoisseur',  sub: 'I want something rare' }
    ]
  }
];

// â”€â”€â”€ Ailment Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const AILMENTS = [
  {
    id: 'cold', label: 'Cold & Congestion', emoji: 'ðŸ¤§',
    desc: 'Sneezing, runny nose, blocked sinuses',
    teas: ['peppermint', 'ginger', 'elderflower'],
    reasons: [
      'Menthol in peppermint acts as a natural decongestant, opening blocked airways and clearing sinuses with each sip.',
      'Ginger\'s anti-viral gingerols help fight infection while its warmth eases chills and body aches that come with a cold.',
      'Elderflower reduces mucus production and soothes inflamed nasal passages â€” a centuries-old cold remedy still used in herbal medicine.'
    ]
  },
  {
    id: 'flu', label: 'Flu & Fever', emoji: 'ðŸ¤’',
    desc: 'Body aches, fever, fatigue, chills',
    teas: ['ginger', 'hibiscus', 'rosehip'],
    reasons: [
      'Ginger reduces fever through perspiration, eases muscle aches, and its anti-viral compounds actively support the immune response.',
      'Hibiscus is rich in antioxidants and has been shown to reduce fever and inhibit viral replication in multiple studies.',
      'Rosehip is one of the richest plant sources of Vitamin C â€” giving your immune system a critical boost when fighting flu.'
    ]
  },
  {
    id: 'headache', label: 'Headache', emoji: 'ðŸ¤•',
    desc: 'Tension headaches, pressure, head pain',
    teas: ['peppermint', 'ginger', 'chamomile'],
    reasons: [
      'Peppermint\'s menthol relaxes tense muscles and increases blood flow to the head â€” studies show it rivals acetaminophen for tension headaches.',
      'Ginger inhibits prostaglandins (pain-signalling molecules) via a similar mechanism to aspirin, easing headache pain naturally.',
      'Chamomile relaxes muscle tension and reduces cortisol â€” stress is one of the most common headache triggers.'
    ]
  },
  {
    id: 'migraine', label: 'Migraine', emoji: 'ðŸŒ€',
    desc: 'Intense throbbing pain, light sensitivity, nausea',
    teas: ['peppermint', 'ginger', 'lavender'],
    reasons: [
      'Peppermint has been shown in clinical trials to reduce migraine pain significantly â€” its menthol calms overstimulated nerves.',
      'Ginger blocks prostaglandins that inflame blood vessels during migraines and also combats the accompanying nausea.',
      'Lavender reduces cortisol and anxiety â€” both common migraine triggers â€” and inhaling its aroma alone can shorten migraine duration.'
    ]
  },
  {
    id: 'sleep', label: 'Trouble Sleeping', emoji: 'ðŸ˜´',
    desc: 'Insomnia, restlessness, difficulty winding down',
    teas: ['chamomile', 'valerian', 'passionflower'],
    reasons: [
      'Chamomile contains apigenin which binds to GABA receptors in the brain â€” the same receptors targeted by sleep medications â€” inducing calm without sedation.',
      'Valerian root increases GABA levels and has been shown in clinical studies to reduce the time it takes to fall asleep by up to 15 minutes.',
      'Passionflower significantly improves sleep quality and reduces anxiety-driven wakefulness, especially when stress or racing thoughts are involved.'
    ]
  },
  {
    id: 'stress', label: 'Stress & Anxiety', emoji: 'ðŸ˜°',
    desc: 'Overthinking, tension, feeling overwhelmed',
    teas: ['lavender', 'chamomile', 'rose'],
    reasons: [
      'Lavender reduces cortisol levels and activates the parasympathetic nervous system â€” it\'s been called nature\'s anxiety medication.',
      'Chamomile\'s apigenin binds to benzodiazepine receptors, producing a gentle calming effect without the risk of dependency.',
      'Rose petals contain beta-citronellol which modulates serotonin activity, easing emotional tension and gently lifting mood.'
    ]
  },
  {
    id: 'nausea', label: 'Nausea & Upset Stomach', emoji: 'ðŸ¤¢',
    desc: 'Queasiness, motion sickness, indigestion',
    teas: ['ginger', 'peppermint', 'spearmint'],
    reasons: [
      'Ginger is the gold standard for nausea relief â€” its gingerols block serotonin receptors in the gut that trigger the vomiting reflex.',
      'Peppermint relaxes the stomach\'s smooth muscle, reducing painful spasms and quieting the nausea sensation.',
      'Spearmint provides similar soothing effects to peppermint but is gentler on the stomach â€” ideal if your digestive system feels fragile.'
    ]
  },
  {
    id: 'throat', label: 'Sore Throat', emoji: 'ðŸ« ',
    desc: 'Scratchy, inflamed, or painful throat',
    teas: ['ginger', 'chamomile', 'licorice-root'],
    reasons: [
      'Ginger\'s anti-inflammatory compounds reduce throat swelling while its warmth soothes raw tissue â€” especially effective with a spoonful of honey.',
      'Chamomile coats and lubricates the throat, acting as a mild analgesic and reducing the inflammatory response in irritated tissue.',
      'Licorice root contains glycyrrhizin, a natural compound that coats the throat with a sweet, soothing film and fights bacterial infection.'
    ]
  },
  {
    id: 'fatigue', label: 'Low Energy & Fatigue', emoji: 'ðŸ˜©',
    desc: 'Tiredness, brain fog, lack of motivation',
    teas: ['matcha', 'yerbamate', 'sencha'],
    reasons: [
      'Matcha delivers caffeine alongside L-theanine, providing 4â€“6 hours of focused, jitter-free energy â€” very different from the spike and crash of coffee.',
      'Yerba mate contains caffeine, theobromine, and theophylline for a multi-wave, long-lasting energy boost without the anxiety.',
      'Sencha provides steady caffeine with EGCG antioxidants that have been shown to improve mitochondrial energy production at a cellular level.'
    ]
  },
  {
    id: 'digestion', label: 'Digestive Issues', emoji: 'ðŸ«ƒ',
    desc: 'Bloating, cramps, constipation, IBS',
    teas: ['peppermint', 'ginger', 'dandelion'],
    reasons: [
      'Peppermint relaxes the smooth muscle of the intestinal wall, reducing painful cramping and bloating â€” it is clinically proven for IBS symptom relief.',
      'Ginger stimulates the production of digestive enzymes and bile, speeding up gut transit and significantly reducing bloating after meals.',
      'Dandelion acts as a gentle prebiotic that feeds healthy gut bacteria and mildly stimulates bile flow to ease constipation and sluggish digestion.'
    ]
  },
  {
    id: 'inflammation', label: 'Inflammation & Joint Pain', emoji: 'ðŸ”¥',
    desc: 'Swollen joints, general inflammation, aches',
    teas: ['turmeric', 'ginger', 'green'],
    reasons: [
      'Turmeric\'s curcumin is one of the most potent natural anti-inflammatories known â€” pair it with black pepper to boost absorption by up to 2000%.',
      'Ginger\'s shogaols and gingerols inhibit COX-2 enzymes, sharing the same mechanism as ibuprofen but without the gastrointestinal side effects.',
      'Green tea\'s EGCG blocks multiple inflammatory pathways and has been shown to reduce markers of arthritis in peer-reviewed studies.'
    ]
  },
  {
    id: 'immunity', label: 'Low Immunity', emoji: 'ðŸ›¡ï¸',
    desc: 'Getting sick often, feeling run down',
    teas: ['elderflower', 'hibiscus', 'rosehip'],
    reasons: [
      'Elderflower activates key immune cells and contains quercetin, shown in studies to reduce both the duration and severity of common illnesses.',
      'Hibiscus is loaded with polyphenols and Vitamin C â€” its antioxidant capacity rivals blueberries and actively fights oxidative stress.',
      'Rosehip contains 20Ã— more Vitamin C than oranges, plus bioflavonoids that help the body absorb and utilise that Vitamin C far more effectively.'
    ]
  }
];

// â”€â”€â”€ Ailment â†’ Mixology Recipe Mapping â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const AILMENT_RECIPES = {
  cold: {
    ids: ['honey-lemon-ginger', 'peppermint-honey', 'iced-hibiscus-mint-lemonade'],
    reasons: [
      'Raw honey releases hydrogen peroxide (a natural antimicrobial), ginger\'s gingerols fight viral infection, and lemon provides Vitamin C to support immune response â€” all in one cup.',
      'Peppermint\'s menthol is a proven natural decongestant that opens blocked airways and reduces sinus pressure. The honey soothes any accompanying sore throat.',
      'Hibiscus delivers a powerful Vitamin C hit while mint cools inflamed nasal passages and honey coats the throat. Served cold, it\'s especially soothing when a fever makes hot drinks unappealing.'
    ]
  },
  flu: {
    ids: ['honey-lemon-ginger', 'hibiscus-cooler', 'pomegranate-hibiscus'],
    reasons: [
      'The triple action of ginger\'s antivirals, lemon\'s Vitamin C, and raw honey\'s antimicrobial enzymes makes this one of the most effective flu-fighting drinks you can prepare at home.',
      'Hibiscus has documented antiviral activity and its high anthocyanin and Vitamin C content actively supports the immune response. The orange juice adds further Vitamin C.',
      'Combining hibiscus and pomegranate creates one of the most antioxidant-dense drinks available. Both are rich in Vitamin C and polyphenols that activate immune cell production.'
    ]
  },
  headache: {
    ids: ['peppermint-honey', 'honey-lemon-ginger', 'iced-matcha-mint'],
    reasons: [
      'Studies show peppermint matches acetaminophen for tension headache relief â€” menthol increases blood flow and relaxes constricted blood vessels in the scalp. Breathing the steam amplifies the effect.',
      'Ginger inhibits the same prostaglandin pathways as aspirin, providing natural anti-inflammatory pain relief. Honey delivers glucose which the brain urgently needs under stress.',
      'Matcha\'s L-theanine reduces the cortisol tension that drives most headaches, while fresh mint provides cooling aromatherapy relief â€” a functional two-pronged approach.'
    ]
  },
  migraine: {
    ids: ['peppermint-honey', 'lavender-latte', 'iced-lavender-lemonade'],
    reasons: [
      'Peppermint menthol has been clinically shown to reduce migraine pain intensity within 15 minutes. Holding the cup near your face and breathing in the steam extends the effect.',
      'Lavender\'s linalool modulates glutamate neurotransmission â€” a key driver of migraine aura â€” and reduces cortisol. The oat milk provides tryptophan to calm the nervous system.',
      'Lavender compounds reduce nerve hypersensitivity that triggers migraines. Served cold and tart, lemon also acts as a mild sensory reset during prodrome or early onset.'
    ]
  },
  sleep: {
    ids: ['rose-chamomile', 'lavender-latte', 'iced-peach-chamomile'],
    reasons: [
      'Chamomile\'s apigenin binds directly to GABA receptors (the same target as sleep medications) while rose\'s beta-citronellol gently elevates serotonin. Together they act on two separate sleep pathways.',
      'Lavender\'s linalool raises GABA and reduces excitatory neural activity, while warm oat milk provides tryptophan â€” the dietary precursor to melatonin and serotonin.',
      'Cold-brewed chamomile retains its full apigenin content. The peach provides natural fructose that gently raises blood sugar â€” stabilising it overnight reduces early-morning waking.'
    ]
  },
  stress: {
    ids: ['lavender-latte', 'rose-chamomile', 'iced-lavender-lemonade'],
    reasons: [
      'Lavender directly reduces cortisol and activates the parasympathetic nervous system. The slow ritual of making a latte adds a mindful reset that itself lowers acute stress.',
      'Rose\'s beta-citronellol and chamomile\'s apigenin work through different calming mechanisms â€” together they produce a broader anxiolytic effect than either herb alone.',
      'Something cold and tart acts as an immediate sensory grounding technique. As you sip, lavender\'s linalool steadily reduces cortisol levels over the following 30â€“60 minutes.'
    ]
  },
  nausea: {
    ids: ['honey-lemon-ginger', 'lemongrass-ginger', 'peppermint-honey'],
    reasons: [
      'Ginger\'s gingerols and shogaols block the gut serotonin receptors that trigger the vomiting reflex â€” this is among the most clinically proven herbal remedies for nausea of all types.',
      'Lemongrass relaxes intestinal smooth muscle while ginger blocks nausea signalling. Used across Southeast Asia as a traditional anti-nausea tonic, it works especially well for digestive nausea.',
      'Peppermint relaxes the lower oesophageal sphincter and stomach smooth muscle, quieting the spasms that drive nausea. Best sipped slowly in small amounts.'
    ]
  },
  throat: {
    ids: ['honey-lemon-ginger', 'peppermint-honey', 'rooibos-latte'],
    reasons: [
      'Raw honey coats the throat in a soothing antibacterial film (hydrogen peroxide), ginger reduces inflammation in the tissue, and lemon breaks up mucus. One of the most effective sore throat home remedies.',
      'Honey is clinically proven to soothe sore throat pain and suppress cough â€” it outperformed dextromethorphan in a paediatric study. Menthol adds a numbing, cooling anaesthetic effect.',
      'Rooibos is naturally anti-inflammatory and caffeine-free, making it safe to drink all day when sick. Honey adds soothing antibacterial properties and oat milk coats the throat.'
    ]
  },
  fatigue: {
    ids: ['dirty-chai', 'matcha-latte', 'iced-matcha-latte'],
    reasons: [
      'Double-strength chai caffeine combined with piperine from black pepper (which boosts caffeine and nutrient absorption) delivers the most potent and sustained energy lift in the recipe book.',
      'Matcha\'s caffeine binds with L-theanine, releasing steadily over 4â€“6 hours with no crash. Oat milk provides B vitamins that support the mitochondrial energy cycle.',
      'Iced matcha enters the bloodstream slightly faster than hot preparations and is easier to drink quickly when fatigue makes eating and drinking feel effortful.'
    ]
  },
  digestion: {
    ids: ['honey-lemon-ginger', 'spiced-puerh', 'lemongrass-ginger'],
    reasons: [
      'Ginger dramatically increases gastric motility and bile production, accelerating digestion and reducing bloating. Lemon juice stimulates bile flow from the liver â€” the classic post-meal digestive tonic.',
      'Pu-erh contains beneficial microorganisms that improve gut flora balance. Orange peel stimulates digestive enzymes and ginger accelerates gastric transit â€” this drink was designed as a post-dinner digestif.',
      'Lemongrass relieves intestinal cramping and smooth muscle spasm, while ginger speeds up gastric emptying. Together they address both the cramping and the sluggishness of digestive distress.'
    ]
  },
  inflammation: {
    ids: ['golden-milk', 'pomegranate-hibiscus', 'honey-lemon-ginger'],
    reasons: [
      'Curcumin from turmeric blocks COX-2 inflammation enzymes â€” the same target as ibuprofen. The black pepper in this recipe boosts curcumin bioavailability by 2000%. Coconut milk provides anti-inflammatory lauric acid.',
      'Hibiscus quercetin and pomegranate ellagic acid are two of the most potent natural COX inhibitors studied. Consumed together, their polyphenols show synergistic effects on inflammatory markers.',
      'Ginger\'s shogaols and gingerols directly suppress inflammatory cytokine production â€” providing stomach-friendly, natural anti-inflammatory relief at a cellular level.'
    ]
  },
  immunity: {
    ids: ['honey-lemon-ginger', 'hibiscus-cooler', 'pomegranate-hibiscus'],
    reasons: [
      'A foundational daily immunity drink: ginger\'s antimicrobials, lemon\'s Vitamin C, and raw honey\'s antibacterial enzymes and hydrogen peroxide form one of the most complete natural immune support combinations.',
      'Hibiscus provides more Vitamin C per serving than most citrus fruits and its anthocyanins are shown to activate natural killer cells â€” the frontline immune defence against viral infection.',
      'Two of the world\'s most researched immune-support ingredients in one drink. Hibiscus and pomegranate polyphenols work synergistically on antioxidant capacity and immune cell activation.'
    ]
  }
};


// ─── Added for the Svelte version ────────────────────────────────────────────
// Lookup by id, so a recipe's additive ids ("honey") become full objects with one property read.
export const ADD = Object.fromEntries(ADDITIVES.map(a => [a.id, a]));

// Gear categories. `color` is [light theme, dark theme]; the old CSS had 12 lines (.gear-cat-*) for this.
export const GEAR_CATEGORIES = [
  { id: 'kettles',  label: 'Kettles',      color: ['#c07b3c', '#e09a4f'] },
  { id: 'infusers', label: 'Infusers',     color: ['#3a8a6a', '#5fc09a'] },
  { id: 'brewers',  label: 'Brewers',      color: ['#3a5f9e', '#7da0d8'] },
  { id: 'matcha',   label: 'Matcha gear',  color: ['#6a9a3a', '#9acd5a'] },
  { id: 'tools',    label: 'Tools',        color: ['#8a7560', '#b8a38c'] },
  { id: 'fun',      label: 'Fun stuff',    color: ['#b0577a', '#e08aac'] }
];
