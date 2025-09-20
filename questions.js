// Array of questions grouped by category (25 questions each)

const questions = [
  {
    category: "english",
    questions: [
      {
        question: "Which of the following is a synonym of 'benevolent'?",
        options: ["Cruel", "Kind", "Harsh", "Proud"],
        correctAnswer: 1,
      },
      {
        question: "Choose the correct form: 'She _____ to the market every Saturday.'",
        options: ["go", "goes", "gone", "going"],
        correctAnswer: 1,
      },
      {
        question: "Identify the adjective in the sentence: 'The tall boy ran quickly.'",
        options: ["boy", "ran", "tall", "quickly"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following is a type of noun?",
        options: ["Proper", "Very", "Quick", "Quite"],
        correctAnswer: 0,
      },
      {
        question: "Which of the following sentences is in the passive voice?",
        options: ["The dog chased the cat.", "The cat was chased by the dog.", "The cat is chasing the dog.", "The dog has chased the cat."],
        correctAnswer: 1,
      },
      {
        question: "Which is the correct spelling?",
        options: ["Recieve", "Receive", "Recive", "Receeve"],
        correctAnswer: 1,
      },
      {
        question: "The word 'beautiful' is a(n):",
        options: ["Noun", "Verb", "Adverb", "Adjective"],
        correctAnswer: 3,
      },
      {
        question: "What is the past tense of 'teach'?",
        options: ["Teached", "Teaching", "Taught", "Teachs"],
        correctAnswer: 2,
      },
      {
        question: "Choose the correct word: 'He is better _____ the game than me.'",
        options: ["than", "then", "that", "as"],
        correctAnswer: 0,
      },
      {
        question: "Which of the following is a preposition?",
        options: ["Quickly", "After", "Happy", "Running"],
        correctAnswer: 1,
      },
      {
        question: "Which of these is an antonym of 'ancient'?",
        options: ["Old", "Past", "Modern", "Early"],
        correctAnswer: 2,
      },
      {
        question: "Identify the subject in the sentence: 'The children are playing in the yard.'",
        options: ["are", "in the yard", "children", "playing"],
        correctAnswer: 2,
      },
      {
        question: "Which sentence is punctuated correctly?",
        options: ["Where are you", "Where are you.", "Where are you!", "Where are you?"],
        correctAnswer: 3,
      },
      {
        question: "A group of lions is called a:",
        options: ["Flock", "Pack", "Pride", "Herd"],
        correctAnswer: 2,
      },
      {
        question: "What figure of speech is 'The wind whispered through the trees'?",
        options: ["Simile", "Metaphor", "Personification", "Alliteration"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a declarative sentence?",
        options: ["Please sit down.", "Are you coming?", "What a game!", "I love reading books."],
        correctAnswer: 3,
      },
      {
        question: "Which of the following words is an adverb?",
        options: ["Fast", "Run", "Happy", "Dog"],
        correctAnswer: 0,
      },
      {
        question: "Which is the correct form of the comparative adjective?",
        options: ["More good", "Gooder", "Better", "Best"],
        correctAnswer: 2,
      },
      {
        question: "Identify the correct article: 'He bought _____ umbrella.'",
        options: ["a", "an", "the", "no"],
        correctAnswer: 1,
      },
      {
        question: "What is the plural form of 'child'?",
        options: ["Childs", "Childes", "Children", "Childrens"],
        correctAnswer: 2,
      },
      {
        question: "Choose the correct conjunction: 'I was tired _____ I went to bed early.'",
        options: ["so", "but", "because", "and"],
        correctAnswer: 0,
      },
      {
        question: "Which of the following is NOT a punctuation mark?",
        options: ["Comma", "Apostrophe", "Hyphen", "Capital"],
        correctAnswer: 3,
      },
      {
        question: "Which word completes the sentence? 'The sun rises in the _____.'",
        options: ["west", "east", "north", "south"],
        correctAnswer: 1,
      },
      {
        question: "What is the synonym of 'brave'?",
        options: ["Cowardly", "Timid", "Fearless", "Weak"],
        correctAnswer: 2,
      },
      {
        question: "Which sentence is correct?",
        options: ["Its a sunny day.", "It's a sunny day.", "Its' a sunny day.", "It is' a sunny day."],
        correctAnswer: 1,
      },
    ],
  },

  {
    category: "geography",
    questions: [
      {
        question: "Which is the longest river in the world?",
        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correctAnswer: 1,
      },
      {
        question: "Which country is known as the Land of the Rising Sun?",
        options: ["China", "South Korea", "Japan", "Thailand"],
        correctAnswer: 2,
      },
      {
        question: "What is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: 3,
      },
      {
        question: "Which country has the largest population in the world?",
        options: ["India", "China", "United States", "Indonesia"],
        correctAnswer: 1,
      },
      {
        question: "Which country is known for the Great Barrier Reef?",
        options: ["Australia", "United States", "South Africa", "New Zealand"],
        correctAnswer: 0,
      },
      {
        question: "Which is the smallest country in the world?",
        options: ["Monaco", "Liechtenstein", "Vatican City", "San Marino"],
        correctAnswer: 2,
      },
      {
        question: "Which is the tallest mountain in the world?",
        options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Mount Fuji"],
        correctAnswer: 2,
      },
      {
        question: "What is the capital of Canada?",
        options: ["Ottawa", "Toronto", "Vancouver", "Montreal"],
        correctAnswer: 0,
      },
      {
        question: "Which desert is the largest hot desert in the world?",
        options: ["Gobi Desert", "Atacama Desert", "Sahara Desert", "Karakum Desert"],
        correctAnswer: 2,
      },
      {
        question: "Which country is known as the Land of the Midnight Sun?",
        options: ["Sweden", "Finland", "Norway", "Denmark"],
        correctAnswer: 2,
      },
      {
        question: "What is the longest mountain range in the world?",
        options: ["Himalayas", "Rocky Mountains", "Andes", "Alps"],
        correctAnswer: 2,
      },
      {
        question: "Which river flows through Egypt?",
        options: ["Amazon River", "Yangtze River", "Nile River", "Ganges River"],
        correctAnswer: 2,
      },
      {
        question: "Which is the largest island in the world?",
        options: ["Greenland", "New Guinea", "Borneo", "Madagascar"],
        correctAnswer: 0,
      },
      {
        question: "What is the capital of Japan?",
        options: ["Beijing", "Seoul", "Tokyo", "Hong Kong"],
        correctAnswer: 2,
      },
      {
        question: "Which country has the most time zones?",
        options: ["United States", "Russia", "Canada", "Australia"],
        correctAnswer: 1,
      },
      {
        question: "Which country is known for the Eiffel Tower?",
        options: ["Germany", "Italy", "Spain", "France"],
        correctAnswer: 3,
      },
      {
        question: "Which is the most populous city in the world?",
        options: ["Tokyo", "Shanghai", "New York City", "Delhi"],
        correctAnswer: 0,
      },
      {
        question: "Which mountain range is located in South America?",
        options: ["Himalayas", "Rocky Mountains", "Appalachian Mountains", "Andes"],
        correctAnswer: 3,
      },
      {
        question: "Which continent is known as the 'Dark Continent'?",
        options: ["Asia", "Africa", "South America", "Europe"],
        correctAnswer: 1,
      },
      {
        question: "What is the capital of Brazil?",
        options: ["Buenos Aires", "Rio de Janeiro", "Brasília", "Sao Paulo"],
        correctAnswer: 2,
      },
      {
        question: "What is the official language of Brazil?",
        options: ["Spanish", "English", "Portuguese", "French"],
        correctAnswer: 2,
      },
      {
        question: "Which country has the most volcanoes?",
        options: ["Japan", "Indonesia", "United States", "Italy"],
        correctAnswer: 1,
      },
      {
        question: "Which city is known as the Big Apple?",
        options: ["Los Angeles", "New York City", "Chicago", "San Francisco"],
        correctAnswer: 1,
      },
      {
        question: "Which ocean is located to the east of Africa?",
        options: ["Indian Ocean", "Pacific Ocean", "Southern Ocean", "Atlantic Ocean"],
        correctAnswer: 3,
      },
      {
        question: "Which is the second largest continent by area?",
        options: ["Asia", "Africa", "North America", "Europe"],
        correctAnswer: 1,
      },
    ],
  },

  {
    category: "mathematics",
    questions: [
      {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        correctAnswer: 2,
      },
      {
        question: "What is 15 × 13?",
        options: ["180", "185", "195", "200"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 8³?",
        options: ["512", "216", "256", "128"],
        correctAnswer: 0,
      },
      {
        question: "What is 48 ÷ 6?",
        options: ["7", "8", "9", "10"],
        correctAnswer: 1,
      },
      {
        question: "What is the value of 3 + 5 × 4?",
        options: ["20", "22", "24", "23"],
        correctAnswer: 3,
      },
      {
        question: "What is the sum of the angles in a triangle?",
        options: ["180°", "360°", "90°", "270°"],
        correctAnswer: 0,
      },
      {
        question: "What is the perimeter of a square with a side length of 4 cm?",
        options: ["12 cm", "16 cm", "20 cm", "24 cm"],
        correctAnswer: 1,
      },
      {
        question: "What is 11²?",
        options: ["121", "131", "141", "111"],
        correctAnswer: 3,
      },
      {
        question: "What is 9 × 12?",
        options: ["105", "110", "108", "120"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 16 ÷ 4?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2,
      },
      {
        question: "What is 25% of 200?",
        options: ["30", "40", "50", "60"],
        correctAnswer: 2,
      },
      {
        question: "What is the area of a rectangle with length 5 cm and width 8 cm?",
        options: ["40 cm²", "50 cm²", "55 cm²", "60 cm²"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 10 ÷ 2 + 3?",
        options: ["8", "7", "9", "6"],
        correctAnswer: 1,
      },
      {
        question: "What is 3 × 7 + 2?",
        options: ["20", "21", "22", "23"],
        correctAnswer: 1,
      },
      {
        question: "What is the greatest common divisor (GCD) of 24 and 36?",
        options: ["4", "6", "8", "12"],
        correctAnswer: 3,
      },
      {
        question: "What is the least common multiple (LCM) of 6 and 8?",
        options: ["24", "32", "48", "56"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 2³ × 3?",
        options: ["12", "15", "18", "24"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of 10 × (5 + 3)?",
        options: ["80", "70", "60", "50"],
        correctAnswer: 1,
      },
      {
        question: "What is the value of 14 × 14?",
        options: ["186", "196", "206", "216"],
        correctAnswer: 1,
      },
      {
        question: "What is the sum of the first 10 positive integers?",
        options: ["50", "55", "60", "65"],
        correctAnswer: 1,
      },
      {
        question: "What is 12 × 15?",
        options: ["150", "160", "170", "180"],
        correctAnswer: 3,
      },
      {
        question: "What is the area of a circle with a radius of 3 cm? (Use π = 3.14)",
        options: ["28.26 cm²", "31.42 cm²", "36.14 cm²", "39.14 cm²"],
        correctAnswer: 0,
      },
      {
        question: "What is the value of (8 + 2) × 3?",
        options: ["30", "32", "34", "28"],
        correctAnswer: 3,
      },
      {
        question: "What is the value of 50% of 80?",
        options: ["30", "35", "40", "45"],
        correctAnswer: 2,
      },
      {
        question: "What is the value of 25 ÷ 5 × 3?",
        options: ["12", "15", "18", "20"],
        correctAnswer: 1,
      },
    ],
  },

  {
    category: "history",
    questions: [
      {
        question: "Who was the first emperor of the Roman Empire?",
        options: ["Julius Caesar", "Augustus Caesar", "Nero", "Constantine"],
        correctAnswer: 1,
      },
      {
        question: "What year did World War I begin?",
        options: ["1914", "1918", "1939", "1945"],
        correctAnswer: 0,
      },
      {
        question: "The Renaissance began in which country?",
        options: ["France", "England", "Italy", "Germany"],
        correctAnswer: 2,
      },
      {
        question: "What empire was ruled by Genghis Khan?",
        options: ["Roman Empire", "Ottoman Empire", "Mongol Empire", "Byzantine Empire"],
        correctAnswer: 2,
      },
      {
        question: "What was the name of the ship on which the Pilgrims traveled to America in 1620?",
        options: ["Santa Maria", "Titanic", "Mayflower", "Endeavour"],
        correctAnswer: 2,
      },
      {
        question: "Who discovered the sea route to India around the Cape of Good Hope?",
        options: ["Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama", "Hernán Cortés"],
        correctAnswer: 2,
      },
      {
        question: "What event started the French Revolution in 1789?",
        options: ["Execution of Louis XVI", "Storming of the Bastille", "Battle of Waterloo", "Napoleonic Wars"],
        correctAnswer: 1,
      },
      {
        question: "Who was the British Prime Minister during most of World War II?",
        options: ["Neville Chamberlain", "Winston Churchill", "Tony Blair", "Margaret Thatcher"],
        correctAnswer: 1,
      },
      {
        question: "What wall was torn down in 1989, symbolizing the end of the Cold War?",
        options: ["Great Wall of China", "Wall of Jericho", "Berlin Wall", "Iron Curtain"],
        correctAnswer: 2,
      },
      {
        question: "What ancient civilization built the pyramids?",
        options: ["Greeks", "Mesopotamians", "Egyptians", "Romans"],
        correctAnswer: 2,
      },
      {
        question: "Which war was fought between the North and South regions of the United States?",
        options: ["World War I", "American Revolutionary War", "Civil War", "Korean War"],
        correctAnswer: 2,
      },
      {
        question: "Who led India to independence through nonviolent protest?",
        options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Indira Gandhi", "Mahatma Gandhi"],
        correctAnswer: 3,
      },
      {
        question: "In what year did the United Nations officially form?",
        options: ["1919", "1939", "1945", "1950"],
        correctAnswer: 2,
      },
      {
        question: "Which empire was known for its use of road systems and its capital at Cuzco?",
        options: ["Roman Empire", "Inca Empire", "Aztec Empire", "Ottoman Empire"],
        correctAnswer: 1,
      },
      {
        question: "What treaty ended World War I?",
        options: ["Treaty of Versailles", "Treaty of Tordesillas", "Treaty of Paris", "Treaty of Ghent"],
        correctAnswer: 0,
      },
      {
        question: "Who was the leader of Nazi Germany during World War II?",
        options: ["Joseph Stalin", "Adolf Hitler", "Benito Mussolini", "Winston Churchill"],
        correctAnswer: 1,
      },
      {
        question: "What civilization used cuneiform writing?",
        options: ["Egyptians", "Greeks", "Sumerians", "Romans"],
        correctAnswer: 2,
      },
      {
        question: "The Cold War was primarily between which two superpowers?",
        options: ["USA and China", "USA and Germany", "USA and USSR", "USA and Japan"],
        correctAnswer: 2,
      },
      {
        question: "The 'Iron Curtain' was a term used to describe the division between:",
        options: ["Europe and Asia", "East and West Germany", "Communist Eastern Europe and the West", "China and Russia"],
        correctAnswer: 2,
      },
      {
        question: "The Protestant Reformation was led by:",
        options: ["Martin Luther", "John Calvin", "Henry VIII", "Thomas Aquinas"],
        correctAnswer: 0,
      },
      {
        question: "Who was assassinated to spark World War I?",
        options: ["Woodrow Wilson", "Archduke Franz Ferdinand", "Adolf Hitler", "Kaiser Wilhelm II"],
        correctAnswer: 1,
      },
      {
        question: "The Great Depression began in what year?",
        options: ["1914", "1929", "1941", "1954"],
        correctAnswer: 1,
      },
      {
        question: "Who was the first man to step on the moon?",
        options: ["Buzz Aldrin", "John Glenn", "Yuri Gagarin", "Neil Armstrong"],
        correctAnswer: 3,
      },
      {
        question: "Which ancient city was destroyed by a volcanic eruption in AD 79?",
        options: ["Athens", "Rome", "Pompeii", "Carthage"],
        correctAnswer: 2,
      },
      {
        question: "Which empire fell in 1453 with the capture of Constantinople?",
        options: ["Roman Empire", "Ottoman Empire", "Byzantine Empire", "Persian Empire"],
        correctAnswer: 2,
      },
    ],
  },

  {
    category: "civic education",
    questions: [
      {
        question: "Which of the following is a civic responsibility of a citizen?",
        options: ["Paying taxes", "Getting married", "Owning property", "Driving a car"],
        correctAnswer: 0,
      },
      {
        question: "The system of government in which citizens vote directly is called:",
        options: ["Monarchy", "Dictatorship", "Democracy", "Oligarchy"],
        correctAnswer: 2,
      },
      {
        question: "The highest law in a country is known as the:",
        options: ["Act", "Bill", "Constitution", "Charter"],
        correctAnswer: 2,
      },
      {
        question: "Rule of law means:",
        options: ["The police must be obeyed", "Everyone is subject to the law", "Leaders can make any law", "Judges have absolute power"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is an agent of political socialization?",
        options: ["Factories", "Family", "Markets", "Transport agencies"],
        correctAnswer: 1,
      },
      {
        question: "Which arm of government interprets the law?",
        options: ["Legislature", "Executive", "Judiciary", "Local Government"],
        correctAnswer: 2,
      },
      {
        question: "Human rights are:",
        options: ["Privileges given to adults", "Benefits of education", "Inalienable rights of individuals", "Government policies"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is NOT a characteristic of democracy?",
        options: ["Periodic elections", "Military rule", "Majority rule", "Respect for human rights"],
        correctAnswer: 1,
      },
      {
        question: "A constitution can best be described as:",
        options: ["A school rule", "A bill passed by parliament", "A political campaign", "The fundamental law of a nation"],
        correctAnswer: 3,
      },
      {
        question: "Which of the following is a right of a Nigerian citizen?",
        options: ["Right to join cults", "Right to education", "Right to steal", "Right to violence"],
        correctAnswer: 1,
      },
      {
        question: "Citizenship by birth means:",
        options: ["Being born in another country", "Being born by citizens of a country", "Being a guest in a country", "Being a foreign resident"],
        correctAnswer: 1,
      },
      {
        question: "The act of being loyal and devoted to one’s country is called:",
        options: ["Citizenship", "Patriotism", "Federalism", "Politics"],
        correctAnswer: 1,
      },
      {
        question: "Which of these best promotes national unity?",
        options: ["Tribalism", "Nepotism", "Inter-ethnic marriages", "Discrimination"],
        correctAnswer: 2,
      },
      {
        question: "A pressure group is formed to:",
        options: ["Oppose the government", "Influence government policy", "Create laws", "Rule the country"],
        correctAnswer: 1,
      },
      {
        question: "Which of these is a value that promotes good leadership?",
        options: ["Corruption", "Honesty", "Greed", "Favoritism"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is a consequence of electoral malpractice?",
        options: ["Fairness", "Peace", "Voter apathy", "Stability"],
        correctAnswer: 2,
      },
      {
        question: "Which body organizes elections in Nigeria?",
        options: ["INEC", "EFCC", "FRSC", "NYSC"],
        correctAnswer: 0,
      },
      {
        question: "Franchise is the:",
        options: ["Right to protest", "Right to education", "Right to vote and be voted for", "Right to own a business"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following best describes public service?",
        options: ["Private business activities", "Government employment to serve the public", "Voluntary charity work", "Entrepreneurship"],
        correctAnswer: 1,
      },
      {
        question: "Ethnic loyalty can lead to:",
        options: ["National unity", "Peaceful coexistence", "Religious tolerance", "Disunity and conflict"],
        correctAnswer: 3,
      },
      {
        question: "Traffic regulations are enforced to:",
        options: ["Punish drivers", "Generate revenue", "Ensure order and safety", "Reduce taxes"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following promotes discipline in society?",
        options: ["Bribery", "Justice", "Lawlessness", "Corruption"],
        correctAnswer: 1,
      },
      {
        question: "An act of ignoring one's civic duties is called:",
        options: ["Civic engagement", "Responsibility", "Civic apathy", "Democracy"],
        correctAnswer: 2,
      },
      {
        question: "The Nigerian national pledge is a declaration of:",
        options: ["Obedience to parents", "Political views", "Loyalty to the nation", "Religious beliefs"],
        correctAnswer: 2,
      },
      {
        question: "Which of these encourages obedience to laws?",
        options: ["Greed", "Good governance", "Injustice", "Tyranny"],
        correctAnswer: 1,
      },
    ],
  },

  {
    category: "commerce",
    questions: [
      {
        question: "What is commerce primarily concerned with?",
        options: ["Manufacturing of goods", "Exchange and distribution of goods and services", "Agricultural production", "Extraction of raw materials"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is an aid to trade?",
        options: ["Banking", "Manufacturing", "Farming", "Mining"],
        correctAnswer: 0,
      },
      {
        question: "The movement of goods from producer to consumer is known as:",
        options: ["Production", "Transportation", "Distribution", "Consumption"],
        correctAnswer: 2,
      },
      {
        question: "What type of trade is buying and selling within a country?",
        options: ["Foreign trade", "Retail trade", "Import trade", "Home trade"],
        correctAnswer: 3,
      },
      {
        question: "Wholesalers serve as a link between:",
        options: ["Retailers and consumers", "Manufacturers and consumers", "Manufacturers and retailers", "Consumers and producers"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following is a function of a retailer?",
        options: ["Buying in bulk", "Providing goods in small quantities", "Manufacturing products", "Exporting goods"],
        correctAnswer: 1,
      },
      {
        question: "An example of an extractive occupation is:",
        options: ["Teaching", "Mining", "Hairdressing", "Retailing"],
        correctAnswer: 1,
      },
      {
        question: "A cheque dishonoured due to insufficient funds is referred to as:",
        options: ["Stale cheque", "Post-dated cheque", "Dishonoured cheque", "Open cheque"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a feature of a sole proprietorship?",
        options: ["Limited liability", "Easy to establish", "Shares are sold to the public", "Difficult decision making"],
        correctAnswer: 1,
      },
      {
        question: "Which of these is a document issued by a seller to demand payment?",
        options: ["Invoice", "Receipt", "Quotation", "Credit note"],
        correctAnswer: 0,
      },
      {
        question: "Which organization protects consumer rights?",
        options: ["Manufacturer's Association", "Chamber of Commerce", "Consumer Protection Council", "Export Promotion Board"],
        correctAnswer: 2,
      },
      {
        question: "Insurance is best described as:",
        options: ["Aid to trade", "A way to avoid loss", "Risk transfer mechanism", "Investment scheme"],
        correctAnswer: 2,
      },
      {
        question: "The reward for risk bearing in business is called:",
        options: ["Wages", "Salary", "Rent", "Profit"],
        correctAnswer: 3,
      },
      {
        question: "Division of labour increases:",
        options: ["Conflicts", "Unemployment", "Productivity", "Wages"],
        correctAnswer: 2,
      },
      {
        question: "What is the basic function of money in commerce?",
        options: ["To store goods", "To measure wealth", "To facilitate exchange", "To pay taxes"],
        correctAnswer: 2,
      },
      {
        question: "A document that shows the description and price of goods sold is:",
        options: ["Quotation", "Receipt", "Invoice", "Debit note"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following is an example of a public enterprise?",
        options: ["Dangote Cement", "Nigerian National Petroleum Corporation", "Nestle", "Shoprite"],
        correctAnswer: 1,
      },
      {
        question: "Visible trade involves:",
        options: ["Import of services", "Export of services", "Exchange of goods", "Financial transactions"],
        correctAnswer: 2,
      },
      {
        question: "The central bank does all the following except:",
        options: ["Issues currency", "Lends to the public", "Acts as lender of last resort", "Regulates commercial banks"],
        correctAnswer: 1,
      },
      {
        question: "Which transport system is most suitable for heavy goods over long distances?",
        options: ["Air", "Road", "Rail", "Pipeline"],
        correctAnswer: 2,
      },
      {
        question: "Which of the following types of partners contributes only capital?",
        options: ["Active partner", "Dormant partner", "Nominal partner", "Sleeping partner"],
        correctAnswer: 3,
      },
      {
        question: "Which of these is not a function of advertising?",
        options: ["Creating demand", "Increasing sales", "Reducing cost of production", "Providing information"],
        correctAnswer: 2,
      },
      {
        question: "The rights of consumers include all except:",
        options: ["Right to be informed", "Right to choose", "Right to be heard", "Right to exploit"],
        correctAnswer: 3,
      },
      {
        question: "Barter trade is best defined as:",
        options: ["Use of currency", "Exchange of services", "Exchange of goods for goods", "Cashless buying"],
        correctAnswer: 2,
      },
      {
        question: "A trade discount is usually given to:",
        options: ["Wholesalers", "Retailers", "Consumers", "Importers"],
        correctAnswer: 1,
      },
    ],
  },

  {
    category: "biology",
    questions: [
      {
        question: "What is the basic unit of life?",
        options: ["Atom", "Cell", "Tissue", "Organ"],
        correctAnswer: 1,
      },
      {
        question: "Which organelle is known as the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"],
        correctAnswer: 2,
      },
      {
        question: "Which gas is produced during photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
        correctAnswer: 1,
      },
      {
        question: "What is the primary function of red blood cells?",
        options: ["Fight infection", "Transport oxygen", "Clot blood", "Digest nutrients"],
        correctAnswer: 1,
      },
      {
        question: "What is the genetic material found in cells?",
        options: ["RNA", "Protein", "DNA", "Enzyme"],
        correctAnswer: 2,
      },
      {
        question: "Which system controls body activities with hormones?",
        options: ["Digestive system", "Endocrine system", "Nervous system", "Respiratory system"],
        correctAnswer: 1,
      },
      {
        question: "Which part of the brain controls balance and coordination?",
        options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
        correctAnswer: 1,
      },
      {
        question: "What is the process by which green plants make their food?",
        options: ["Respiration", "Transpiration", "Photosynthesis", "Fermentation"],
        correctAnswer: 2,
      },
      {
        question: "Which blood vessels carry blood away from the heart?",
        options: ["Veins", "Capillaries", "Arteries", "Lymph vessels"],
        correctAnswer: 2,
      },
      {
        question: "Which vitamin is produced when the skin is exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correctAnswer: 3,
      },
      {
        question: "Which organ is responsible for filtering blood in the human body?",
        options: ["Heart", "Liver", "Kidney", "Lungs"],
        correctAnswer: 2,
      },
      {
        question: "What is the name of the process that converts glucose into energy in cells?",
        options: ["Digestion", "Photosynthesis", "Respiration", "Diffusion"],
        correctAnswer: 2,
      },
      {
        question: "What is the largest organ in the human body?",
        options: ["Liver", "Skin", "Heart", "Lungs"],
        correctAnswer: 1,
      },
      {
        question: "Which type of blood cells help in fighting infections?",
        options: ["Red blood cells", "White blood cells", "Platelets", "Plasma cells"],
        correctAnswer: 1,
      },
      {
        question: "What are the building blocks of proteins?",
        options: ["Nucleotides", "Amino acids", "Fatty acids", "Monosaccharides"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is a sexually transmitted disease?",
        options: ["Tuberculosis", "Hepatitis", "HIV/AIDS", "Malaria"],
        correctAnswer: 2,
      },
      {
        question: "What is the function of chlorophyll in plants?",
        options: ["Water absorption", "Food storage", "Photosynthesis", "Protection"],
        correctAnswer: 2,
      },
      {
        question: "Which part of the plant is responsible for photosynthesis?",
        options: ["Root", "Stem", "Leaf", "Flower"],
        correctAnswer: 2,
      },
      {
        question: "How many chambers does the human heart have?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2,
      },
      {
        question: "What is the function of the ribosomes in a cell?",
        options: ["Produce energy", "Make proteins", "Store nutrients", "Transport waste"],
        correctAnswer: 1,
      },
      {
        question: "Which kingdom do mushrooms belong to?",
        options: ["Plantae", "Animalia", "Fungi", "Protista"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a non-communicable disease?",
        options: ["Flu", "Diabetes", "Measles", "Tuberculosis"],
        correctAnswer: 1,
      },
      {
        question: "Which organ in the human body produces insulin?",
        options: ["Liver", "Pancreas", "Stomach", "Kidney"],
        correctAnswer: 1,
      },
      {
        question: "What is the term for animals that eat both plants and animals?",
        options: ["Herbivores", "Carnivores", "Omnivores", "Insectivores"],
        correctAnswer: 2,
      },
      {
        question: "What is the name of the process where cells divide to form two identical cells?",
        options: ["Meiosis", "Replication", "Mitosis", "Fertilization"],
        correctAnswer: 2,
      },
    ],
  },

  {
    category: "science",
    questions: [
      {
        question: "What is the boiling point of water at standard atmospheric pressure?",
        options: ["50°C", "90°C", "100°C", "120°C"],
        correctAnswer: 2,
      },
      {
        question: "Which subatomic particle has a negative charge?",
        options: ["Proton", "Neutron", "Electron", "Nucleus"],
        correctAnswer: 2,
      },
      {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Gd", "Go"],
        correctAnswer: 0,
      },
      {
        question: "Which of the following is not a state of matter?",
        options: ["Solid", "Liquid", "Gas", "Plasma"],
        correctAnswer: 3,
      },
      {
        question: "What is the primary source of energy for the Earth?",
        options: ["Electricity", "The Moon", "The Sun", "Wind"],
        correctAnswer: 2,
      },
      {
        question: "Which gas is essential for human respiration?",
        options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
        correctAnswer: 2,
      },
      {
        question: "What is the unit of electric current?",
        options: ["Volt", "Watt", "Ampere", "Ohm"],
        correctAnswer: 2,
      },
      {
        question: "Which process involves a change from liquid to gas?",
        options: ["Condensation", "Evaporation", "Freezing", "Melting"],
        correctAnswer: 1,
      },
      {
        question: "Which metal is liquid at room temperature?",
        options: ["Iron", "Aluminum", "Mercury", "Zinc"],
        correctAnswer: 2,
      },
      {
        question: "What is the center of an atom called?",
        options: ["Electron", "Proton", "Nucleus", "Neutron"],
        correctAnswer: 2,
      },
      {
        question: "What is the formula for water?",
        options: ["CO2", "H2O", "NaCl", "O2"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is a conductor of electricity?",
        options: ["Rubber", "Plastic", "Copper", "Glass"],
        correctAnswer: 2,
      },
      {
        question: "What type of energy is stored in a stretched rubber band?",
        options: ["Thermal", "Kinetic", "Elastic potential", "Chemical"],
        correctAnswer: 2,
      },
      {
        question: "What is the main gas found in the air we breathe?",
        options: ["Oxygen", "Carbon dioxide", "Hydrogen", "Nitrogen"],
        correctAnswer: 3,
      },
      {
        question: "Which of these is an acid?",
        options: ["Sodium hydroxide", "Lemon juice", "Water", "Baking soda"],
        correctAnswer: 1,
      },
      {
        question: "What is the name of the force that pulls objects toward the Earth?",
        options: ["Magnetism", "Friction", "Electricity", "Gravity"],
        correctAnswer: 3,
      },
      {
        question: "Which element is needed for combustion to occur?",
        options: ["Oxygen", "Carbon", "Nitrogen", "Hydrogen"],
        correctAnswer: 0,
      },
      {
        question: "What is the function of a fuse in an electrical circuit?",
        options: ["Stores electricity", "Increases current", "Breaks circuit during overload", "Generates electricity"],
        correctAnswer: 2,
      },
      {
        question: "Which organ of the body is responsible for detecting sound?",
        options: ["Nose", "Eye", "Tongue", "Ear"],
        correctAnswer: 3,
      },
      {
        question: "What is the pH value of a neutral substance?",
        options: ["0", "7", "14", "3"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is a chemical change?",
        options: ["Boiling water", "Melting ice", "Burning wood", "Freezing juice"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a renewable source of energy?",
        options: ["Coal", "Oil", "Wind", "Natural gas"],
        correctAnswer: 2,
      },
      {
        question: "What is the device used to measure temperature?",
        options: ["Barometer", "Thermometer", "Hygrometer", "Ammeter"],
        correctAnswer: 1,
      },
      {
        question: "Which of the following is made up of only one kind of atom?",
        options: ["Mixture", "Compound", "Element", "Solution"],
        correctAnswer: 2,
      },
      {
        question: "Which law explains why we wear seatbelts in moving vehicles?",
        options: ["Law of inertia", "Law of gravity", "Law of action-reaction", "Ohm’s law"],
        correctAnswer: 0,
      },
    ],

  },

  {
    category: "principles of accounts",
    questions: [
      {
        question: "Which of the following is classified as a current asset?",
        options: ["Land", "Building", "Inventory", "Machinery"],
        correctAnswer: 2,
      },
      {
        question: "What is the accounting equation?",
        options: [
          "Assets + Liabilities = Capital",
          "Assets = Liabilities - Capital",
          "Assets = Liabilities + Capital",
          "Liabilities = Assets + Capital"
        ],
        correctAnswer: 2,
      },
      {
        question: "Which book is used for recording credit purchases?",
        options: ["Cash book", "Sales day book", "Purchases day book", "Journal"],
        correctAnswer: 2,
      },
      {
        question: "What is the double entry for receiving cash from a debtor?",
        options: ["Debit Debtor, Credit Cash", "Debit Cash, Credit Debtor", "Credit Sales, Debit Cash", "Credit Debtor, Debit Sales"],
        correctAnswer: 1,
      },
      {
        question: "Which financial statement shows a business’s performance over time?",
        options: ["Balance sheet", "Trial balance", "Income statement", "Bank statement"],
        correctAnswer: 2,
      },
      {
        question: "What is the purpose of a trial balance?",
        options: [
          "To prepare financial statements",
          "To detect all types of errors",
          "To check arithmetical accuracy of ledger balances",
          "To calculate profit"
        ],
        correctAnswer: 2,
      },
      {
        question: "Which account is debited when goods are sold on credit?",
        options: ["Sales", "Cash", "Debtors", "Capital"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a liability?",
        options: ["Stock", "Loan", "Machinery", "Prepaid rent"],
        correctAnswer: 1,
      },
      {
        question: "Capital introduced by the owner is recorded as a:",
        options: ["Credit to capital account", "Debit to capital account", "Debit to cash", "Credit to drawings"],
        correctAnswer: 0,
      },
      {
        question: "Depreciation is charged to account for:",
        options: ["Increase in value", "Loss of cash", "Reduction in asset value", "Increase in profit"],
        correctAnswer: 2,
      },
      {
        question: "Which account is affected when rent is paid in advance?",
        options: ["Prepaid rent", "Accrued rent", "Rent income", "Capital"],
        correctAnswer: 0,
      },
      {
        question: "An entry in the wrong class of account is called:",
        options: ["Error of omission", "Error of commission", "Error of principle", "Error of original entry"],
        correctAnswer: 2,
      },
      {
        question: "Drawings by the owner reduce:",
        options: ["Assets", "Liabilities", "Capital", "Income"],
        correctAnswer: 2,
      },
      {
        question: "A credit balance in the bank column of the cash book means:",
        options: ["Overdraft", "Cash available", "No transaction", "Error in posting"],
        correctAnswer: 0,
      },
      {
        question: "Which of the following is not a real account?",
        options: ["Building", "Machinery", "Debtors", "Cash"],
        correctAnswer: 2,
      },
      {
        question: "Carriage inward is added to:",
        options: ["Sales", "Opening stock", "Purchases", "Closing stock"],
        correctAnswer: 2,
      },
      {
        question: "The term 'net profit' means:",
        options: [
          "Total revenue minus expenses",
          "Total sales minus purchases",
          "Profit before interest and tax",
          "Total income plus drawings"
        ],
        correctAnswer: 0,
      },
      {
        question: "Bank reconciliation is used to:",
        options: ["Check stock", "Reconcile cash and bank balance", "Match ledger accounts", "Calculate depreciation"],
        correctAnswer: 1,
      },
      {
        question: "Which account is not closed at the end of the accounting year?",
        options: ["Sales", "Rent", "Capital", "Wages"],
        correctAnswer: 2,
      },
      {
        question: "Which of these is a capital expenditure?",
        options: ["Stationery", "Electricity", "Repair of motor vehicle", "Purchase of machinery"],
        correctAnswer: 3,
      },
      {
        question: "Petty cash is used for:",
        options: ["Paying large expenses", "Bank deposits", "Minor day-to-day expenses", "Capital investment"],
        correctAnswer: 2,
      },
      {
        question: "Which document shows the details of a credit purchase?",
        options: ["Receipt", "Invoice", "Cheque", "Voucher"],
        correctAnswer: 1,
      },
      {
        question: "The principle of consistency means:",
        options: [
          "Using new accounting methods every year",
          "Changing policies often",
          "Following the same accounting methods each year",
          "Using estimates for all entries"
        ],
        correctAnswer: 2,
      },
      {
        question: "Which type of account is a creditor?",
        options: ["Real", "Personal", "Nominal", "Capital"],
        correctAnswer: 1,
      },
      {
        question: "What is a balance sheet?",
        options: [
          "A record of all cash transactions",
          "A statement showing profit or loss",
          "A snapshot of assets, liabilities, and capital on a given date",
          "A list of income and expenses"
        ],
        correctAnswer: 2,
      },
    ],
  },

];
