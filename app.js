
// Socks of Destiny v6 (wheel + whizz picker + dice anim + trivia + endgame vote + gameover)
const DEFAULT_PLAYERS = ["Mike", "Emma", "Charlotte", "Harriet", "Callum", "Ethan", "Alina", "Isobelle", "Ben", "Tyler", "Chloe", "Keira", "Dan", "Kelly", "Fiona", "Nick", "Joe", "Jamie", "Abby"];
const SOCK_PHRASES = ["Choose your socks like you’re defusing a bomb.", "Select your socks. Regret will follow shortly.", "Pick a pair. Lie to everyone about how good they are.", "Choose wisely. Or don’t. This is Christmas.", "Pick your socks. Pretend it was always your plan.", "Choose a pair and act confident. Nobody can tell.", "Grab your socks. Smile like you didn’t just choose chaos.", "Pick a pair. You’re one step closer to betrayal.", "Choose socks. Hide your emotions. Weaponise your face.", "Select your pair. The table is judging you already.", "Pick socks. Commit. And remember: no refunds.", "Choose a pair. Your dignity is on layaway.", "Pick your socks. Then act like they’re designer.", "Choose a pair. This is the start of your villain arc.", "Pick socks. Christmas spirit, but make it feral.", "Choose your socks like you’re auditioning for drama.", "Pick a pair. Whisper “worth it” to yourself.", "Choose socks. You’re basically gambling with fabric.", "Pick a pair. Keep eye contact. Assert dominance.", "Choose a pair. The fate of the spot prizes *may* be inside."];
const NEXT_CONTENDER = ["Tap to summon the next contender.", "Tap to unleash the next victim.", "Tap for the next brave soul.", "Tap to rotate the chaos.", "Tap to pick who suffers next.", "Tap to roll the next human into the arena.", "Tap to continue the nonsense.", "Tap to nominate the next legend.", "Tap to drag another name into the spotlight.", "Tap to feed the wheel another sacrifice.", "Tap to pick the next sock goblin.", "Tap for the next contestant. May the odds be rude.", "Tap to send someone else into the storm.", "Tap to proceed. Apologies in advance.", "Tap to continue. Christmas is cancelled anyway.", "Tap to call the next one up.", "Tap to pick who’s about to get stitched up.", "Tap for the next turn. No whining.", "Tap to choose the next contender. Try not to laugh.", "Tap to continue. Somebody’s about to get robbed."];
const TURN_PHRASES = ["The Dice Decides. Step up.", "Time to roll. Consequences pending.", "Roll the dice. Choose violence.", "Your turn. Try not to embarrass the family.", "Roll it. Let fate do the dirty work.", "Roll the dice. Pretend you’re innocent.", "Your move. The socks are watching.", "Roll up. Betray someone politely.", "Roll the dice. No takesies-backsies.", "Your turn. May your poker face survive.", "Roll it. Christmas spirit is optional.", "Roll the dice. Chaos is mandatory.", "Step up. The dice wants drama.", "Roll. Then act shocked at the result.", "Your turn. The table demands entertainment.", "Roll the dice. Be someone’s origin story.", "Roll it. Fabric-based warfare begins.", "Your turn. Don’t be nice.", "Roll the dice. Make it iconic.", "Roll it. May your socks be… suspicious."];
const ADULT_TRIVIA = [{"q": "What does NHS stand for?", "choices": ["National Health Service", "Northern Health System", "National Help Scheme", "New Health Standards"], "a": 0}, {"q": "Which motorway circles London?", "choices": ["M25", "M1", "M6", "M4"], "a": 0}, {"q": "What do you call the day after Christmas Day in the UK?", "choices": ["Boxing Day", "Second Christmas", "Gift Day", "Leftovers Day"], "a": 0}, {"q": "How many pounds are in a stone?", "choices": ["14", "12", "10", "16"], "a": 0}, {"q": "In the UK, which side of the road do people drive on?", "choices": ["Left", "Right", "Either", "Middle"], "a": 0}, {"q": "Which band sang 'Wonderwall'?", "choices": ["Oasis", "Blur", "Pulp", "The Verve"], "a": 0}, {"q": "What is the capital of Scotland?", "choices": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"], "a": 0}, {"q": "Which city is known as 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the capital of Wales?", "choices": ["Cardiff", "Swansea", "Newport", "Wrexham"], "a": 0}, {"q": "What temperature does water boil at (°C)?", "choices": ["100", "90", "80", "110"], "a": 0}, {"q": "Which planet is known as the Red Planet?", "choices": ["Mars", "Venus", "Jupiter", "Mercury"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 9 × 9?", "choices": ["81", "72", "99", "90"], "a": 0}, {"q": "What is the capital of France?", "choices": ["Paris", "Madrid", "Canberra", "Ankara"], "a": 0}, {"q": "What is the capital of Germany?", "choices": ["Warsaw", "Ankara", "Vienna", "Berlin"], "a": 3}, {"q": "What is the capital of Spain?", "choices": ["Lisbon", "Canberra", "Madrid", "Warsaw"], "a": 2}, {"q": "What is the capital of Italy?", "choices": ["Berlin", "Rome", "Wellington", "Dublin"], "a": 1}, {"q": "What is the capital of Portugal?", "choices": ["Vienna", "Brussels", "Bern", "Lisbon"], "a": 3}, {"q": "What is the capital of Netherlands?", "choices": ["Amsterdam", "Berlin", "Lisbon", "Budapest"], "a": 0}, {"q": "What is the capital of Belgium?", "choices": ["Brussels", "Budapest", "Canberra", "Prague"], "a": 0}, {"q": "What is the capital of Sweden?", "choices": ["Stockholm", "Ottawa", "Rome", "Amsterdam"], "a": 0}, {"q": "What is the capital of Norway?", "choices": ["Ankara", "Amsterdam", "Copenhagen", "Oslo"], "a": 3}, {"q": "What is the capital of Denmark?", "choices": ["Prague", "Copenhagen", "Paris", "Bern"], "a": 1}, {"q": "What is the capital of Greece?", "choices": ["Berlin", "Madrid", "Athens", "Ottawa"], "a": 2}, {"q": "What is the capital of Poland?", "choices": ["Berlin", "Wellington", "Lisbon", "Warsaw"], "a": 3}, {"q": "What is the capital of Austria?", "choices": ["Copenhagen", "Bern", "Vienna", "Paris"], "a": 2}, {"q": "What is the capital of Switzerland?", "choices": ["Oslo", "Bern", "Wellington", "Stockholm"], "a": 1}, {"q": "What is the capital of Czechia?", "choices": ["Washington, D.C.", "Prague", "Canberra", "Dublin"], "a": 1}, {"q": "What is the capital of Hungary?", "choices": ["Ankara", "Bern", "Madrid", "Budapest"], "a": 3}, {"q": "What is the capital of Turkey?", "choices": ["Ankara", "Washington, D.C.", "Ottawa", "Amsterdam"], "a": 0}, {"q": "What is the capital of Ireland?", "choices": ["Paris", "Copenhagen", "Dublin", "Berlin"], "a": 2}, {"q": "What is the capital of USA?", "choices": ["Lisbon", "Washington, D.C.", "Amsterdam", "Oslo"], "a": 1}, {"q": "What is the capital of Canada?", "choices": ["Ottawa", "Bern", "Athens", "Copenhagen"], "a": 0}, {"q": "What is the capital of Australia?", "choices": ["Rome", "Canberra", "Athens", "Brussels"], "a": 1}, {"q": "What is the capital of New Zealand?", "choices": ["Washington, D.C.", "Wellington", "Stockholm", "Rome"], "a": 1}, {"q": "Which element has the symbol Fe?", "choices": ["Iron", "Fluorine", "Lead", "Silver"], "a": 0}, {"q": "Who wrote '1984'?", "choices": ["George Orwell", "Aldous Huxley", "Ray Bradbury", "J.K. Rowling"], "a": 0}, {"q": "What is the largest mammal?", "choices": ["Blue whale", "Elephant", "Giraffe", "Great white shark"], "a": 0}, {"q": "Which gas do plants absorb?", "choices": ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which river runs through London?", "choices": ["Thames", "Seine", "Danube", "Rhine"], "a": 0}, {"q": "What is the currency of the UK?", "choices": ["Pound sterling", "Euro", "Dollar", "Yen"], "a": 0}, {"q": "Which sport uses a 'stump'?", "choices": ["Cricket", "Rugby", "Tennis", "Golf"], "a": 0}, {"q": "How many players on a football team on the pitch?", "choices": ["11", "10", "12", "9"], "a": 0}, {"q": "What is 5 × 9?", "choices": ["52", "40", "45", "44"], "a": 2}, {"q": "What is 15 × 6?", "choices": ["90", "87", "91", "100"], "a": 0}, {"q": "What is 4 × 8?", "choices": ["22", "34", "25", "32"], "a": 3}, {"q": "What is 5 - 3?", "choices": ["7", "1", "-5", "2"], "a": 3}, {"q": "What is 6 - 7?", "choices": ["-2", "-3", "-1", "1"], "a": 2}, {"q": "What is 11 - 8?", "choices": ["3", "13", "-4", "0"], "a": 0}, {"q": "What is 8 - 8?", "choices": ["0", "10", "-7", "1"], "a": 0}, {"q": "What is 10 + 4?", "choices": ["17", "24", "14", "16"], "a": 2}, {"q": "What is 3 - 2?", "choices": ["2", "4", "11", "1"], "a": 3}, {"q": "What is 14 - 9?", "choices": ["12", "5", "6", "3"], "a": 1}, {"q": "What is 13 × 9?", "choices": ["112", "124", "122", "117"], "a": 3}, {"q": "What is 14 + 6?", "choices": ["20", "27", "19", "13"], "a": 0}, {"q": "What is 12 - 8?", "choices": ["7", "4", "14", "1"], "a": 1}, {"q": "What is 8 - 15?", "choices": ["-4", "-7", "0", "-17"], "a": 1}, {"q": "What is 9 + 6?", "choices": ["16", "17", "12", "15"], "a": 3}, {"q": "What is 15 - 9?", "choices": ["7", "6", "-4", "9"], "a": 1}, {"q": "What is 11 - 10?", "choices": ["2", "-6", "-2", "1"], "a": 3}, {"q": "What is 10 × 11?", "choices": ["115", "120", "110", "105"], "a": 2}, {"q": "What is 12 + 15?", "choices": ["27", "32", "30", "28"], "a": 0}, {"q": "What is 6 × 3?", "choices": ["21", "16", "13", "18"], "a": 3}, {"q": "What is 15 × 7?", "choices": ["98", "112", "105", "107"], "a": 2}, {"q": "What is 5 - 8?", "choices": ["-4", "0", "-1", "-3"], "a": 3}, {"q": "What is 14 + 13?", "choices": ["27", "29", "17", "20"], "a": 0}, {"q": "What is 13 + 2?", "choices": ["12", "15", "8", "20"], "a": 1}, {"q": "What is 10 - 11?", "choices": ["2", "-1", "-8", "0"], "a": 1}, {"q": "What is 2 - 13?", "choices": ["-14", "-4", "-12", "-11"], "a": 3}, {"q": "What is 8 + 4?", "choices": ["12", "5", "11", "17"], "a": 0}, {"q": "What is 14 + 12?", "choices": ["25", "36", "26", "21"], "a": 2}, {"q": "What is 7 - 9?", "choices": ["-2", "-1", "-9", "-4"], "a": 0}, {"q": "What is 13 + 14?", "choices": ["37", "27", "26", "30"], "a": 1}, {"q": "What is 8 - 10?", "choices": ["-12", "-9", "-2", "-7"], "a": 2}, {"q": "What is 7 - 6?", "choices": ["-9", "-1", "1", "-2"], "a": 2}, {"q": "What is 9 × 2?", "choices": ["18", "21", "13", "28"], "a": 0}, {"q": "What is 6 - 2?", "choices": ["3", "-6", "7", "4"], "a": 3}, {"q": "What is 3 - 6?", "choices": ["-3", "-10", "2", "-1"], "a": 0}, {"q": "What is 13 × 11?", "choices": ["143", "146", "144", "133"], "a": 0}, {"q": "What is 8 + 10?", "choices": ["19", "11", "8", "18"], "a": 3}, {"q": "What is 11 + 8?", "choices": ["17", "19", "26", "12"], "a": 1}, {"q": "What is 4 - 4?", "choices": ["2", "-7", "1", "0"], "a": 3}, {"q": "What is 8 + 2?", "choices": ["10", "13", "12", "3"], "a": 0}, {"q": "What is 13 × 5?", "choices": ["65", "70", "64", "58"], "a": 0}, {"q": "What is 12 × 8?", "choices": ["97", "96", "99", "91"], "a": 1}, {"q": "What is 8 - 14?", "choices": ["-16", "4", "-6", "-11"], "a": 2}, {"q": "What is 7 × 4?", "choices": ["35", "28", "33", "30"], "a": 1}, {"q": "What is 11 + 6?", "choices": ["10", "19", "17", "14"], "a": 2}, {"q": "What is 15 - 4?", "choices": ["4", "11", "1", "6"], "a": 1}, {"q": "What is 6 + 3?", "choices": ["8", "-1", "7", "9"], "a": 3}, {"q": "What is 8 + 3?", "choices": ["1", "8", "9", "11"], "a": 3}, {"q": "What is 4 - 9?", "choices": ["5", "-5", "-8", "0"], "a": 1}, {"q": "What is 12 - 7?", "choices": ["2", "12", "0", "5"], "a": 3}, {"q": "What is 8 + 6?", "choices": ["15", "14", "11", "7"], "a": 1}, {"q": "What is 10 - 10?", "choices": ["-1", "2", "1", "0"], "a": 3}, {"q": "What is 4 - 5?", "choices": ["-1", "2", "-11", "-6"], "a": 0}, {"q": "What is 10 - 9?", "choices": ["1", "2", "-2", "0"], "a": 0}, {"q": "What is 3 + 3?", "choices": ["16", "1", "6", "5"], "a": 2}, {"q": "What is 8 - 8?", "choices": ["1", "0", "-3", "-2"], "a": 1}, {"q": "What is 13 - 15?", "choices": ["-9", "-2", "-12", "-4"], "a": 1}, {"q": "What is 6 × 13?", "choices": ["73", "75", "78", "83"], "a": 2}, {"q": "What is 2 + 3?", "choices": ["15", "10", "0", "5"], "a": 3}, {"q": "What is 2 - 2?", "choices": ["-7", "10", "3", "0"], "a": 3}, {"q": "What is 5 - 15?", "choices": ["-8", "-15", "-3", "-10"], "a": 3}, {"q": "What is 6 + 3?", "choices": ["12", "6", "9", "11"], "a": 2}, {"q": "What is 5 × 11?", "choices": ["62", "54", "55", "60"], "a": 2}, {"q": "What is 6 × 9?", "choices": ["54", "47", "49", "61"], "a": 0}, {"q": "What is 14 - 15?", "choices": ["-1", "0", "9", "6"], "a": 0}, {"q": "What is 8 × 6?", "choices": ["53", "47", "48", "50"], "a": 2}, {"q": "What is 11 × 8?", "choices": ["89", "83", "88", "91"], "a": 2}, {"q": "What is 3 × 10?", "choices": ["30", "32", "25", "40"], "a": 0}, {"q": "What is 12 - 9?", "choices": ["1", "3", "0", "6"], "a": 1}, {"q": "What is 3 - 4?", "choices": ["-3", "2", "-1", "-6"], "a": 2}, {"q": "What is 10 + 8?", "choices": ["15", "23", "25", "18"], "a": 3}, {"q": "What is 9 × 13?", "choices": ["117", "124", "120", "127"], "a": 0}, {"q": "What is 15 × 4?", "choices": ["60", "55", "70", "63"], "a": 0}, {"q": "What is 11 × 2?", "choices": ["22", "17", "29", "24"], "a": 0}, {"q": "What is 12 × 13?", "choices": ["156", "149", "155", "151"], "a": 0}, {"q": "What is 5 + 4?", "choices": ["9", "11", "6", "12"], "a": 0}, {"q": "What is 13 - 8?", "choices": ["3", "5", "7", "10"], "a": 1}, {"q": "What is 3 - 10?", "choices": ["-6", "-4", "-10", "-7"], "a": 3}, {"q": "What is 6 × 13?", "choices": ["79", "77", "68", "78"], "a": 3}, {"q": "What is 14 - 5?", "choices": ["6", "9", "16", "7"], "a": 1}, {"q": "What is 5 + 11?", "choices": ["16", "6", "13", "9"], "a": 0}, {"q": "What is 13 × 15?", "choices": ["188", "200", "197", "195"], "a": 3}, {"q": "What is 9 + 7?", "choices": ["21", "16", "26", "15"], "a": 1}, {"q": "What is 2 × 11?", "choices": ["24", "27", "22", "29"], "a": 2}, {"q": "What is 12 + 8?", "choices": ["17", "20", "15", "23"], "a": 1}, {"q": "What is 14 + 11?", "choices": ["25", "35", "23", "15"], "a": 0}, {"q": "What is 14 × 7?", "choices": ["98", "101", "105", "96"], "a": 0}, {"q": "What is 15 + 9?", "choices": ["22", "34", "19", "24"], "a": 3}, {"q": "What is 15 + 15?", "choices": ["28", "30", "23", "37"], "a": 1}, {"q": "What is 9 + 4?", "choices": ["13", "3", "12", "18"], "a": 0}, {"q": "What is 14 × 15?", "choices": ["217", "213", "210", "208"], "a": 2}, {"q": "What is 4 - 14?", "choices": ["-17", "-10", "-13", "-15"], "a": 1}, {"q": "What is 7 × 14?", "choices": ["95", "98", "88", "93"], "a": 1}, {"q": "What is 9 + 15?", "choices": ["19", "21", "24", "23"], "a": 2}, {"q": "What is 12 × 4?", "choices": ["38", "58", "48", "41"], "a": 2}, {"q": "What is 9 - 5?", "choices": ["4", "-6", "5", "6"], "a": 0}, {"q": "What is 6 - 11?", "choices": ["-12", "-8", "-2", "-5"], "a": 3}, {"q": "What is 13 × 8?", "choices": ["106", "104", "102", "103"], "a": 1}, {"q": "What is 14 - 3?", "choices": ["11", "12", "21", "8"], "a": 0}, {"q": "What is 5 + 11?", "choices": ["16", "21", "15", "19"], "a": 0}, {"q": "What is 10 + 13?", "choices": ["23", "26", "20", "21"], "a": 0}, {"q": "What is 12 - 12?", "choices": ["-3", "0", "1", "7"], "a": 1}, {"q": "What is 11 + 9?", "choices": ["30", "20", "27", "19"], "a": 1}, {"q": "What is 10 - 5?", "choices": ["5", "-5", "0", "-2"], "a": 0}, {"q": "What is 6 × 15?", "choices": ["97", "80", "83", "90"], "a": 3}, {"q": "What is 12 × 9?", "choices": ["111", "109", "108", "98"], "a": 2}, {"q": "What is 10 + 12?", "choices": ["22", "32", "17", "20"], "a": 0}, {"q": "What is 2 + 6?", "choices": ["5", "8", "10", "7"], "a": 1}, {"q": "What is 4 × 6?", "choices": ["31", "27", "14", "24"], "a": 3}, {"q": "What is 11 - 4?", "choices": ["5", "0", "17", "7"], "a": 3}, {"q": "What is 7 + 5?", "choices": ["12", "10", "14", "11"], "a": 0}, {"q": "What is 6 - 10?", "choices": ["3", "-7", "-14", "-4"], "a": 3}, {"q": "What is 13 × 7?", "choices": ["86", "90", "91", "92"], "a": 2}, {"q": "What is 9 - 14?", "choices": ["2", "-5", "-8", "-10"], "a": 1}, {"q": "What is 13 × 10?", "choices": ["133", "135", "127", "130"], "a": 3}, {"q": "What is 2 × 9?", "choices": ["21", "18", "8", "17"], "a": 1}, {"q": "What is 12 + 10?", "choices": ["15", "32", "22", "24"], "a": 2}, {"q": "What is 2 - 8?", "choices": ["-6", "-7", "-11", "4"], "a": 0}, {"q": "What is 5 - 2?", "choices": ["-2", "8", "-4", "3"], "a": 3}, {"q": "What is 4 × 2?", "choices": ["8", "3", "13", "10"], "a": 0}, {"q": "What is 10 × 9?", "choices": ["80", "87", "90", "91"], "a": 2}, {"q": "What is 2 - 14?", "choices": ["-2", "-12", "-15", "-11"], "a": 1}, {"q": "What is 13 + 7?", "choices": ["17", "25", "20", "15"], "a": 2}, {"q": "What is 4 - 15?", "choices": ["-14", "-11", "-16", "-12"], "a": 1}, {"q": "What is 14 - 5?", "choices": ["9", "11", "14", "-1"], "a": 0}, {"q": "What is 7 + 14?", "choices": ["21", "22", "23", "20"], "a": 0}, {"q": "What is 14 × 4?", "choices": ["63", "53", "55", "56"], "a": 3}, {"q": "What is 3 - 3?", "choices": ["-5", "5", "0", "-2"], "a": 2}, {"q": "What is 5 - 5?", "choices": ["3", "0", "-7", "-5"], "a": 1}, {"q": "What is 5 + 3?", "choices": ["9", "8", "11", "6"], "a": 1}, {"q": "What is 4 + 8?", "choices": ["22", "5", "13", "12"], "a": 3}, {"q": "What is 10 + 5?", "choices": ["5", "13", "15", "25"], "a": 2}, {"q": "What is 13 - 4?", "choices": ["9", "8", "11", "14"], "a": 0}, {"q": "What is 14 + 10?", "choices": ["25", "17", "14", "24"], "a": 3}, {"q": "What is 15 × 13?", "choices": ["188", "196", "205", "195"], "a": 3}, {"q": "What is 5 + 15?", "choices": ["20", "23", "18", "15"], "a": 0}, {"q": "What is 4 × 15?", "choices": ["63", "60", "58", "67"], "a": 1}, {"q": "What is 5 + 8?", "choices": ["13", "23", "15", "3"], "a": 0}, {"q": "What is 8 - 2?", "choices": ["13", "11", "6", "-4"], "a": 2}, {"q": "What is 11 + 2?", "choices": ["14", "6", "11", "13"], "a": 3}, {"q": "What is 11 × 6?", "choices": ["76", "66", "63", "56"], "a": 1}, {"q": "What is 9 × 3?", "choices": ["27", "24", "20", "34"], "a": 0}, {"q": "What is 6 - 7?", "choices": ["-1", "2", "-4", "-8"], "a": 0}, {"q": "What is 12 × 12?", "choices": ["144", "145", "151", "143"], "a": 0}, {"q": "What is 4 + 3?", "choices": ["-3", "14", "2", "7"], "a": 3}, {"q": "What is 12 + 6?", "choices": ["18", "28", "17", "23"], "a": 0}, {"q": "What is 13 - 11?", "choices": ["7", "-5", "12", "2"], "a": 3}, {"q": "What is 14 - 7?", "choices": ["8", "12", "2", "7"], "a": 3}, {"q": "What is 6 + 7?", "choices": ["23", "20", "11", "13"], "a": 3}, {"q": "What is 5 + 2?", "choices": ["2", "7", "14", "17"], "a": 1}, {"q": "What is 4 × 6?", "choices": ["26", "24", "17", "22"], "a": 1}, {"q": "What is 5 - 8?", "choices": ["-10", "7", "-6", "-3"], "a": 3}, {"q": "What is 11 × 12?", "choices": ["132", "139", "130", "135"], "a": 0}, {"q": "What is 7 + 14?", "choices": ["26", "14", "23", "21"], "a": 3}, {"q": "What is 12 + 8?", "choices": ["13", "20", "19", "18"], "a": 1}, {"q": "What is 10 - 3?", "choices": ["6", "7", "10", "12"], "a": 1}, {"q": "What is 11 - 5?", "choices": ["6", "16", "3", "9"], "a": 0}, {"q": "What is 13 × 14?", "choices": ["182", "172", "185", "177"], "a": 0}, {"q": "What is 4 - 10?", "choices": ["-7", "-3", "1", "-6"], "a": 3}, {"q": "What is 14 + 15?", "choices": ["36", "39", "29", "26"], "a": 2}, {"q": "What is 14 × 3?", "choices": ["35", "42", "47", "40"], "a": 1}, {"q": "What is 6 + 7?", "choices": ["13", "14", "3", "18"], "a": 0}, {"q": "What is 6 - 10?", "choices": ["-4", "-2", "-9", "-11"], "a": 0}, {"q": "What is 9 - 11?", "choices": ["-7", "-2", "8", "-5"], "a": 1}, {"q": "What is 14 - 2?", "choices": ["9", "12", "14", "2"], "a": 1}, {"q": "What is 9 × 2?", "choices": ["20", "18", "28", "21"], "a": 1}, {"q": "What is 11 × 9?", "choices": ["94", "106", "99", "101"], "a": 2}, {"q": "What is 12 - 3?", "choices": ["16", "9", "14", "7"], "a": 1}, {"q": "What is 11 × 7?", "choices": ["77", "75", "84", "87"], "a": 0}, {"q": "What is 9 - 15?", "choices": ["-8", "-6", "-7", "-4"], "a": 1}, {"q": "What is 4 - 3?", "choices": ["3", "-6", "4", "1"], "a": 3}, {"q": "What is 11 × 5?", "choices": ["62", "55", "48", "56"], "a": 1}, {"q": "What is 2 + 14?", "choices": ["16", "23", "18", "11"], "a": 0}, {"q": "What is 3 - 4?", "choices": ["-1", "-8", "-4", "-6"], "a": 0}, {"q": "What is 12 - 12?", "choices": ["-3", "0", "-1", "7"], "a": 1}, {"q": "What is 4 - 2?", "choices": ["2", "1", "7", "-8"], "a": 0}, {"q": "What is 10 - 3?", "choices": ["7", "10", "4", "14"], "a": 0}, {"q": "What is 10 + 2?", "choices": ["12", "22", "17", "7"], "a": 0}, {"q": "What is 13 - 15?", "choices": ["-2", "-9", "1", "-5"], "a": 0}, {"q": "What is 6 - 8?", "choices": ["-2", "-3", "-1", "3"], "a": 0}, {"q": "What is 3 × 4?", "choices": ["12", "14", "5", "19"], "a": 0}, {"q": "What is 4 × 11?", "choices": ["41", "44", "39", "42"], "a": 1}, {"q": "What is 10 + 9?", "choices": ["21", "19", "26", "14"], "a": 1}, {"q": "What is 13 - 9?", "choices": ["4", "6", "-3", "5"], "a": 0}, {"q": "What is 7 + 7?", "choices": ["19", "17", "21", "14"], "a": 3}, {"q": "What is 9 × 12?", "choices": ["110", "111", "98", "108"], "a": 3}, {"q": "What is 7 × 5?", "choices": ["25", "33", "35", "38"], "a": 2}, {"q": "What is 7 - 9?", "choices": ["5", "-2", "-4", "-9"], "a": 1}, {"q": "What is 9 × 5?", "choices": ["45", "48", "44", "35"], "a": 0}, {"q": "What is 14 + 5?", "choices": ["19", "21", "26", "16"], "a": 0}, {"q": "What is 5 + 6?", "choices": ["21", "11", "14", "10"], "a": 1}, {"q": "What is 6 × 15?", "choices": ["90", "88", "92", "93"], "a": 0}, {"q": "What is 10 × 7?", "choices": ["68", "63", "70", "75"], "a": 2}, {"q": "What is 3 - 15?", "choices": ["-19", "-12", "-15", "-14"], "a": 1}, {"q": "What is 5 × 9?", "choices": ["55", "50", "45", "42"], "a": 2}, {"q": "What is 15 + 14?", "choices": ["22", "29", "32", "30"], "a": 1}, {"q": "What is 8 - 9?", "choices": ["-6", "-1", "-8", "9"], "a": 1}, {"q": "What is 7 - 10?", "choices": ["-3", "-10", "-4", "0"], "a": 0}, {"q": "What is 9 - 4?", "choices": ["3", "5", "-2", "6"], "a": 1}, {"q": "What is 15 × 12?", "choices": ["170", "180", "190", "178"], "a": 1}, {"q": "What is 6 - 6?", "choices": ["3", "1", "0", "5"], "a": 2}, {"q": "What is 2 × 7?", "choices": ["11", "19", "14", "13"], "a": 2}, {"q": "What is 3 - 8?", "choices": ["-6", "-5", "2", "5"], "a": 1}, {"q": "What is 9 + 5?", "choices": ["24", "15", "16", "14"], "a": 3}, {"q": "What is 13 × 12?", "choices": ["161", "157", "156", "155"], "a": 2}, {"q": "What is 11 - 10?", "choices": ["1", "-4", "6", "-6"], "a": 0}, {"q": "What is 14 - 3?", "choices": ["12", "6", "1", "11"], "a": 3}, {"q": "What is 15 × 12?", "choices": ["181", "178", "180", "179"], "a": 2}, {"q": "What is 4 × 5?", "choices": ["19", "22", "18", "20"], "a": 3}, {"q": "What is 11 + 5?", "choices": ["17", "11", "16", "21"], "a": 2}, {"q": "What is 8 + 6?", "choices": ["12", "14", "16", "24"], "a": 1}, {"q": "What is 14 + 5?", "choices": ["19", "14", "17", "20"], "a": 0}, {"q": "What is 5 × 12?", "choices": ["50", "55", "57", "60"], "a": 3}, {"q": "What is 6 × 11?", "choices": ["64", "65", "66", "73"], "a": 2}, {"q": "What is 8 - 13?", "choices": ["-2", "-12", "-3", "-5"], "a": 3}, {"q": "What is 4 - 3?", "choices": ["4", "11", "1", "8"], "a": 2}, {"q": "What is 11 × 5?", "choices": ["56", "55", "57", "54"], "a": 1}, {"q": "What is 15 + 2?", "choices": ["17", "27", "18", "22"], "a": 0}, {"q": "What is 9 × 2?", "choices": ["18", "20", "23", "11"], "a": 0}, {"q": "What is 5 - 3?", "choices": ["1", "0", "2", "9"], "a": 2}, {"q": "What is 6 + 15?", "choices": ["28", "31", "18", "21"], "a": 3}, {"q": "What is 2 + 4?", "choices": ["16", "-1", "11", "6"], "a": 3}, {"q": "What is 7 × 9?", "choices": ["62", "63", "64", "56"], "a": 1}, {"q": "What is 6 - 11?", "choices": ["-6", "5", "-5", "-15"], "a": 2}, {"q": "What is 3 × 6?", "choices": ["13", "18", "11", "19"], "a": 1}, {"q": "What is 8 + 13?", "choices": ["16", "21", "18", "23"], "a": 1}, {"q": "What is 14 × 15?", "choices": ["210", "207", "208", "212"], "a": 0}, {"q": "What is 7 - 8?", "choices": ["-8", "-1", "6", "-2"], "a": 1}, {"q": "What is 12 + 13?", "choices": ["28", "25", "35", "22"], "a": 1}, {"q": "What is 4 × 13?", "choices": ["55", "57", "52", "51"], "a": 2}, {"q": "What is 7 - 4?", "choices": ["13", "-7", "2", "3"], "a": 3}, {"q": "What is 7 + 7?", "choices": ["7", "21", "14", "4"], "a": 2}, {"q": "What is 15 - 8?", "choices": ["9", "7", "4", "5"], "a": 1}, {"q": "What is 3 × 3?", "choices": ["8", "12", "11", "9"], "a": 3}, {"q": "What is 15 × 10?", "choices": ["150", "151", "143", "160"], "a": 0}, {"q": "What is 6 × 10?", "choices": ["55", "57", "60", "50"], "a": 2}, {"q": "What is 14 + 3?", "choices": ["19", "18", "24", "17"], "a": 3}, {"q": "What is 5 - 5?", "choices": ["-1", "-2", "0", "10"], "a": 2}, {"q": "What is 15 × 10?", "choices": ["147", "150", "143", "152"], "a": 1}, {"q": "What is 11 + 14?", "choices": ["22", "27", "28", "25"], "a": 3}, {"q": "What is 11 - 6?", "choices": ["5", "6", "2", "4"], "a": 0}, {"q": "What is 14 - 3?", "choices": ["4", "11", "13", "9"], "a": 1}, {"q": "What is 12 - 13?", "choices": ["-1", "9", "1", "-2"], "a": 0}, {"q": "What is 12 + 10?", "choices": ["12", "22", "15", "23"], "a": 1}, {"q": "What is 3 - 8?", "choices": ["-2", "-3", "-5", "-10"], "a": 2}, {"q": "What is 9 + 14?", "choices": ["23", "13", "18", "25"], "a": 0}, {"q": "What is 8 × 13?", "choices": ["97", "107", "104", "94"], "a": 2}, {"q": "What is 4 + 8?", "choices": ["15", "12", "9", "11"], "a": 1}, {"q": "What is 9 - 3?", "choices": ["13", "5", "-4", "6"], "a": 3}, {"q": "What is 2 - 15?", "choices": ["-18", "-8", "-13", "-16"], "a": 2}, {"q": "What is 3 - 10?", "choices": ["-7", "-9", "3", "-4"], "a": 0}, {"q": "What is 12 - 2?", "choices": ["10", "11", "20", "7"], "a": 0}, {"q": "What is 10 + 4?", "choices": ["14", "9", "17", "12"], "a": 0}, {"q": "What is 4 × 6?", "choices": ["14", "31", "24", "27"], "a": 2}, {"q": "What is 13 + 5?", "choices": ["18", "21", "13", "17"], "a": 0}, {"q": "What is 9 + 10?", "choices": ["19", "9", "21", "17"], "a": 0}, {"q": "What is 2 × 11?", "choices": ["23", "19", "25", "22"], "a": 3}, {"q": "What is 14 × 6?", "choices": ["81", "79", "83", "84"], "a": 3}, {"q": "What is 3 - 13?", "choices": ["-10", "-9", "-3", "-13"], "a": 0}, {"q": "What is 11 - 10?", "choices": ["4", "-1", "-2", "1"], "a": 3}, {"q": "What is 12 + 8?", "choices": ["20", "22", "13", "30"], "a": 0}, {"q": "What is 12 × 9?", "choices": ["98", "108", "106", "111"], "a": 1}, {"q": "What is 6 × 13?", "choices": ["77", "78", "75", "79"], "a": 1}, {"q": "What is 4 - 3?", "choices": ["0", "6", "8", "1"], "a": 3}, {"q": "What is 13 - 14?", "choices": ["-11", "-1", "1", "0"], "a": 1}, {"q": "What is 14 - 9?", "choices": ["5", "12", "7", "8"], "a": 0}, {"q": "What is 6 × 8?", "choices": ["46", "47", "49", "48"], "a": 3}, {"q": "What is 13 + 8?", "choices": ["23", "19", "21", "18"], "a": 2}, {"q": "What is 12 + 8?", "choices": ["20", "27", "18", "15"], "a": 0}, {"q": "What is 13 × 7?", "choices": ["98", "84", "88", "91"], "a": 3}, {"q": "What is 14 × 2?", "choices": ["30", "27", "28", "31"], "a": 2}, {"q": "What is 6 × 3?", "choices": ["18", "20", "17", "19"], "a": 0}, {"q": "What is 9 × 6?", "choices": ["54", "61", "56", "59"], "a": 0}, {"q": "What is 7 - 4?", "choices": ["3", "10", "0", "-7"], "a": 0}, {"q": "What is 4 - 13?", "choices": ["-7", "-16", "-9", "-2"], "a": 2}, {"q": "What is 13 × 4?", "choices": ["51", "52", "54", "62"], "a": 1}, {"q": "What is 12 - 9?", "choices": ["-7", "-2", "3", "1"], "a": 2}, {"q": "What is 15 - 8?", "choices": ["7", "12", "17", "9"], "a": 0}, {"q": "What is 12 - 3?", "choices": ["8", "7", "9", "19"], "a": 2}, {"q": "What is 15 - 12?", "choices": ["13", "10", "1", "3"], "a": 3}, {"q": "What is 9 × 10?", "choices": ["89", "90", "88", "93"], "a": 1}, {"q": "What is 10 - 7?", "choices": ["8", "2", "3", "0"], "a": 2}, {"q": "What is 7 - 9?", "choices": ["3", "-1", "-3", "-2"], "a": 3}, {"q": "What is 3 - 3?", "choices": ["-3", "-1", "0", "-10"], "a": 2}, {"q": "What is 13 - 3?", "choices": ["9", "10", "13", "0"], "a": 1}, {"q": "What is 10 × 8?", "choices": ["79", "80", "77", "75"], "a": 1}, {"q": "What is 10 × 4?", "choices": ["47", "50", "40", "30"], "a": 2}, {"q": "What is 11 - 6?", "choices": ["4", "2", "5", "10"], "a": 2}, {"q": "What is 7 + 11?", "choices": ["18", "19", "28", "20"], "a": 0}, {"q": "What is 11 + 6?", "choices": ["17", "22", "19", "27"], "a": 0}, {"q": "What is 5 - 4?", "choices": ["1", "11", "0", "-9"], "a": 0}, {"q": "What is 10 + 10?", "choices": ["20", "21", "10", "22"], "a": 0}, {"q": "What is 11 - 8?", "choices": ["2", "4", "3", "-2"], "a": 2}, {"q": "What is 12 × 13?", "choices": ["146", "155", "161", "156"], "a": 3}, {"q": "What is 7 + 5?", "choices": ["2", "10", "5", "12"], "a": 3}, {"q": "What is 3 + 4?", "choices": ["7", "2", "-3", "9"], "a": 0}, {"q": "What is 3 - 2?", "choices": ["1", "8", "4", "-1"], "a": 0}, {"q": "What is 11 × 12?", "choices": ["130", "122", "131", "132"], "a": 3}, {"q": "What is 9 - 6?", "choices": ["2", "-7", "-2", "3"], "a": 3}, {"q": "What is 13 × 10?", "choices": ["132", "135", "130", "123"], "a": 2}, {"q": "What is 8 × 4?", "choices": ["32", "31", "33", "22"], "a": 0}, {"q": "What is 12 × 14?", "choices": ["166", "173", "163", "168"], "a": 3}, {"q": "What is 4 + 10?", "choices": ["4", "14", "9", "15"], "a": 1}, {"q": "What is 5 × 5?", "choices": ["27", "25", "28", "22"], "a": 1}, {"q": "What is 9 × 12?", "choices": ["109", "105", "111", "108"], "a": 3}, {"q": "What is 4 + 7?", "choices": ["1", "12", "16", "11"], "a": 3}, {"q": "What is 15 + 14?", "choices": ["29", "36", "26", "39"], "a": 0}, {"q": "What is 13 + 15?", "choices": ["28", "18", "25", "33"], "a": 0}, {"q": "What is 13 + 10?", "choices": ["20", "22", "30", "23"], "a": 3}, {"q": "What is 8 × 13?", "choices": ["114", "102", "103", "104"], "a": 3}, {"q": "What is 4 × 9?", "choices": ["38", "34", "36", "26"], "a": 2}, {"q": "What is 6 - 7?", "choices": ["4", "-8", "2", "-1"], "a": 3}, {"q": "What is 8 + 12?", "choices": ["27", "20", "15", "10"], "a": 1}, {"q": "What is 2 × 2?", "choices": ["14", "9", "4", "-3"], "a": 2}, {"q": "What is 2 × 11?", "choices": ["17", "22", "24", "27"], "a": 1}, {"q": "What is 6 + 8?", "choices": ["19", "4", "16", "14"], "a": 3}, {"q": "What is 9 × 6?", "choices": ["56", "54", "49", "53"], "a": 1}, {"q": "What is 10 + 12?", "choices": ["19", "20", "22", "29"], "a": 2}, {"q": "What is 13 - 12?", "choices": ["6", "-4", "1", "4"], "a": 2}, {"q": "What is 3 - 15?", "choices": ["-12", "-9", "-10", "-14"], "a": 0}, {"q": "What is 3 - 14?", "choices": ["-21", "-11", "-9", "-18"], "a": 1}, {"q": "What is 12 + 14?", "choices": ["19", "25", "36", "26"], "a": 3}, {"q": "What is 10 + 12?", "choices": ["22", "12", "25", "19"], "a": 0}, {"q": "What is 13 + 6?", "choices": ["29", "20", "19", "16"], "a": 2}, {"q": "What is 12 × 14?", "choices": ["170", "166", "173", "168"], "a": 3}, {"q": "What is 2 × 5?", "choices": ["8", "17", "10", "7"], "a": 2}, {"q": "What is 15 - 6?", "choices": ["-1", "8", "10", "9"], "a": 3}, {"q": "What is 9 - 15?", "choices": ["-8", "-7", "-4", "-6"], "a": 3}, {"q": "What is 4 - 12?", "choices": ["-11", "-8", "-13", "-7"], "a": 1}, {"q": "What is 5 + 12?", "choices": ["24", "14", "17", "10"], "a": 2}, {"q": "What is 3 × 4?", "choices": ["12", "17", "22", "5"], "a": 0}, {"q": "What is 3 - 15?", "choices": ["-12", "-5", "-14", "-9"], "a": 0}, {"q": "What is 13 × 8?", "choices": ["107", "94", "104", "106"], "a": 2}, {"q": "What is 12 × 6?", "choices": ["72", "71", "70", "65"], "a": 0}, {"q": "What is 12 × 15?", "choices": ["185", "173", "177", "180"], "a": 3}, {"q": "What is 10 + 8?", "choices": ["18", "21", "11", "16"], "a": 0}, {"q": "What is 13 + 2?", "choices": ["15", "22", "18", "5"], "a": 0}, {"q": "What is 7 - 6?", "choices": ["11", "-9", "-6", "1"], "a": 3}, {"q": "What is 9 - 5?", "choices": ["6", "4", "-1", "2"], "a": 1}, {"q": "What is 3 + 5?", "choices": ["8", "1", "15", "3"], "a": 0}, {"q": "What is 9 - 3?", "choices": ["13", "6", "-4", "9"], "a": 1}, {"q": "What is 9 × 7?", "choices": ["73", "60", "63", "68"], "a": 2}, {"q": "What is 4 × 6?", "choices": ["25", "26", "24", "23"], "a": 2}, {"q": "What is 8 + 7?", "choices": ["25", "18", "12", "15"], "a": 3}, {"q": "What is 13 - 13?", "choices": ["3", "-10", "7", "0"], "a": 3}, {"q": "What is 12 + 3?", "choices": ["15", "13", "20", "14"], "a": 0}, {"q": "What is 14 - 4?", "choices": ["7", "10", "8", "9"], "a": 1}, {"q": "What is 8 + 7?", "choices": ["20", "15", "10", "16"], "a": 1}, {"q": "What is 12 - 15?", "choices": ["-13", "-3", "-8", "0"], "a": 1}, {"q": "What is 10 + 14?", "choices": ["29", "24", "25", "23"], "a": 1}, {"q": "What is 13 × 11?", "choices": ["138", "140", "143", "148"], "a": 2}, {"q": "What is 10 - 7?", "choices": ["3", "8", "5", "13"], "a": 0}, {"q": "What is 4 - 15?", "choices": ["-16", "-4", "-11", "-13"], "a": 2}, {"q": "What is 4 × 4?", "choices": ["17", "16", "23", "21"], "a": 1}, {"q": "What is 13 + 12?", "choices": ["25", "24", "22", "23"], "a": 0}, {"q": "What is 4 × 13?", "choices": ["51", "42", "59", "52"], "a": 3}, {"q": "What is 10 × 15?", "choices": ["145", "147", "143", "150"], "a": 3}, {"q": "What is 10 - 11?", "choices": ["-1", "-4", "-11", "9"], "a": 0}, {"q": "What is 10 × 13?", "choices": ["127", "125", "130", "128"], "a": 2}, {"q": "What is 2 + 4?", "choices": ["5", "-1", "11", "6"], "a": 3}, {"q": "What is 2 - 2?", "choices": ["-5", "-7", "7", "0"], "a": 3}, {"q": "What is 12 - 4?", "choices": ["10", "8", "6", "18"], "a": 1}, {"q": "What is 11 + 10?", "choices": ["28", "20", "19", "21"], "a": 3}, {"q": "What is 5 - 8?", "choices": ["-6", "0", "-3", "4"], "a": 2}, {"q": "What is 10 - 8?", "choices": ["5", "-1", "12", "2"], "a": 3}, {"q": "What is 7 × 6?", "choices": ["32", "39", "42", "52"], "a": 2}, {"q": "What is 2 - 6?", "choices": ["-3", "-2", "-4", "-6"], "a": 2}, {"q": "What is 2 - 9?", "choices": ["0", "-9", "-12", "-7"], "a": 3}, {"q": "What is 7 × 10?", "choices": ["70", "71", "73", "77"], "a": 0}, {"q": "What is 10 - 2?", "choices": ["8", "6", "18", "10"], "a": 0}, {"q": "What is 2 + 10?", "choices": ["12", "2", "14", "11"], "a": 0}, {"q": "What is 15 × 7?", "choices": ["102", "105", "108", "112"], "a": 1}, {"q": "What is 5 - 4?", "choices": ["3", "1", "-1", "-9"], "a": 1}, {"q": "What is 2 - 12?", "choices": ["-8", "-9", "-12", "-10"], "a": 3}, {"q": "What is 7 - 4?", "choices": ["3", "0", "8", "10"], "a": 0}, {"q": "What is 10 + 6?", "choices": ["15", "9", "6", "16"], "a": 3}, {"q": "What is 7 + 2?", "choices": ["9", "6", "19", "12"], "a": 0}, {"q": "What is 10 + 13?", "choices": ["23", "28", "16", "20"], "a": 0}, {"q": "What is 11 + 8?", "choices": ["19", "20", "14", "21"], "a": 0}, {"q": "What is 4 × 7?", "choices": ["29", "28", "25", "23"], "a": 1}, {"q": "What is 11 × 7?", "choices": ["77", "79", "70", "72"], "a": 0}, {"q": "What is 9 + 12?", "choices": ["31", "21", "20", "22"], "a": 1}, {"q": "What is 10 × 3?", "choices": ["37", "30", "35", "28"], "a": 1}, {"q": "What is 15 × 3?", "choices": ["55", "46", "45", "44"], "a": 2}, {"q": "What is 3 × 14?", "choices": ["42", "44", "37", "52"], "a": 0}, {"q": "What is 7 + 4?", "choices": ["13", "11", "14", "9"], "a": 1}, {"q": "What is 8 × 12?", "choices": ["96", "101", "89", "106"], "a": 0}, {"q": "What is 9 × 2?", "choices": ["8", "25", "15", "18"], "a": 3}, {"q": "What is 15 + 3?", "choices": ["15", "19", "18", "17"], "a": 2}, {"q": "What is 13 - 14?", "choices": ["1", "-11", "-2", "-1"], "a": 3}, {"q": "What is 8 - 14?", "choices": ["-9", "-6", "-3", "-13"], "a": 1}, {"q": "What is 15 + 10?", "choices": ["23", "22", "25", "24"], "a": 2}, {"q": "What is 4 + 6?", "choices": ["5", "10", "20", "11"], "a": 1}, {"q": "What is 2 × 2?", "choices": ["6", "4", "2", "1"], "a": 1}, {"q": "What is 6 × 13?", "choices": ["71", "78", "77", "68"], "a": 1}, {"q": "What is 10 - 12?", "choices": ["5", "-9", "-2", "-12"], "a": 2}, {"q": "What is 2 + 14?", "choices": ["23", "21", "16", "15"], "a": 2}, {"q": "What is 11 + 5?", "choices": ["23", "6", "15", "16"], "a": 3}, {"q": "What is 11 + 14?", "choices": ["35", "23", "25", "26"], "a": 2}, {"q": "What is 6 × 15?", "choices": ["90", "91", "93", "97"], "a": 0}, {"q": "What is 2 × 14?", "choices": ["35", "26", "27", "28"], "a": 3}, {"q": "What is 8 - 14?", "choices": ["-7", "-6", "-13", "-9"], "a": 1}, {"q": "What is 10 - 8?", "choices": ["-3", "1", "2", "7"], "a": 2}];
const KIDS_TRIVIA = [{"q": "How many legs does a spider have?", "choices": ["8", "6", "10", "12"], "a": 0}, {"q": "What colour is the sky on a clear day?", "choices": ["Blue", "Green", "Red", "Purple"], "a": 0}, {"q": "Which animal says 'moo'?", "choices": ["Cow", "Sheep", "Dog", "Cat"], "a": 0}, {"q": "How many days are in a week?", "choices": ["7", "5", "10", "12"], "a": 0}, {"q": "Which planet do we live on?", "choices": ["Earth", "Mars", "Jupiter", "Venus"], "a": 0}, {"q": "What do bees make?", "choices": ["Honey", "Milk", "Cheese", "Jam"], "a": 0}, {"q": "Which shape has 3 sides?", "choices": ["Triangle", "Square", "Circle", "Rectangle"], "a": 0}, {"q": "What is 10 - 3?", "choices": ["7", "6", "8", "5"], "a": 0}, {"q": "What do you call a baby cat?", "choices": ["Kitten", "Puppy", "Calf", "Foal"], "a": 0}, {"q": "Which is a fruit?", "choices": ["Apple", "Carrot", "Potato", "Onion"], "a": 0}, {"q": "What is 5 + 13?", "choices": ["17", "15", "21", "18"], "a": 3}, {"q": "What is 15 + 13?", "choices": ["28", "32", "31", "30"], "a": 0}, {"q": "What is 2 - 13?", "choices": ["-9", "-13", "-12", "-11"], "a": 3}, {"q": "What is 3 - 7?", "choices": ["-4", "-3", "-6", "0"], "a": 0}, {"q": "What is 1 - 18?", "choices": ["-17", "-20", "-13", "-15"], "a": 0}, {"q": "What is 3 - 6?", "choices": ["1", "-3", "0", "-2"], "a": 1}, {"q": "What is 19 - 7?", "choices": ["12", "10", "9", "11"], "a": 0}, {"q": "What is 11 + 1?", "choices": ["14", "10", "12", "13"], "a": 2}, {"q": "What is 3 - 15?", "choices": ["-11", "-12", "-15", "-8"], "a": 1}, {"q": "What is 2 + 17?", "choices": ["20", "21", "18", "19"], "a": 3}, {"q": "What is 16 + 9?", "choices": ["27", "26", "25", "22"], "a": 2}, {"q": "What is 10 - 17?", "choices": ["-7", "-10", "-4", "-8"], "a": 0}, {"q": "What is 16 - 13?", "choices": ["3", "2", "0", "6"], "a": 0}, {"q": "What is 4 - 10?", "choices": ["-5", "-4", "-7", "-6"], "a": 3}, {"q": "What is 14 - 13?", "choices": ["0", "1", "2", "-1"], "a": 1}, {"q": "What is 12 - 16?", "choices": ["-7", "-6", "-4", "-1"], "a": 2}, {"q": "What is 11 + 5?", "choices": ["17", "20", "14", "16"], "a": 3}, {"q": "What is 7 - 8?", "choices": ["-4", "0", "-1", "1"], "a": 2}, {"q": "What is 8 - 4?", "choices": ["7", "3", "4", "5"], "a": 2}, {"q": "What is 18 + 5?", "choices": ["21", "25", "22", "23"], "a": 3}, {"q": "What is 11 + 13?", "choices": ["27", "26", "21", "24"], "a": 3}, {"q": "What is 9 - 7?", "choices": ["4", "6", "3", "2"], "a": 3}, {"q": "What is 20 - 3?", "choices": ["20", "17", "16", "15"], "a": 1}, {"q": "What is 19 - 2?", "choices": ["21", "16", "17", "20"], "a": 2}, {"q": "What is 4 - 7?", "choices": ["-3", "-4", "1", "-5"], "a": 0}, {"q": "What is 4 + 18?", "choices": ["20", "22", "24", "25"], "a": 1}, {"q": "What is 8 + 19?", "choices": ["31", "25", "29", "27"], "a": 3}, {"q": "What is 13 - 7?", "choices": ["3", "10", "4", "6"], "a": 3}, {"q": "What is 15 + 9?", "choices": ["24", "28", "22", "23"], "a": 0}, {"q": "What is 15 + 19?", "choices": ["35", "34", "37", "31"], "a": 1}, {"q": "What is 10 + 19?", "choices": ["31", "26", "30", "29"], "a": 3}, {"q": "What is 8 - 9?", "choices": ["0", "2", "-1", "1"], "a": 2}, {"q": "What is 7 - 13?", "choices": ["-5", "-6", "-2", "-9"], "a": 1}, {"q": "What is 2 + 4?", "choices": ["10", "9", "6", "3"], "a": 2}, {"q": "What is 20 - 13?", "choices": ["11", "7", "4", "8"], "a": 1}, {"q": "What is 20 - 10?", "choices": ["14", "12", "8", "10"], "a": 3}, {"q": "What is 14 + 12?", "choices": ["30", "25", "26", "29"], "a": 2}, {"q": "What is 12 + 4?", "choices": ["16", "19", "18", "13"], "a": 0}, {"q": "What is 10 + 10?", "choices": ["24", "20", "21", "18"], "a": 1}, {"q": "What is 3 + 12?", "choices": ["18", "14", "15", "19"], "a": 2}, {"q": "What is 15 + 11?", "choices": ["24", "29", "25", "26"], "a": 3}, {"q": "What is 1 + 3?", "choices": ["4", "5", "1", "6"], "a": 0}, {"q": "What is 8 + 8?", "choices": ["14", "13", "16", "15"], "a": 2}, {"q": "What is 18 + 9?", "choices": ["27", "29", "31", "28"], "a": 0}, {"q": "What is 20 - 7?", "choices": ["16", "15", "13", "10"], "a": 2}, {"q": "What is 9 + 5?", "choices": ["14", "16", "17", "13"], "a": 0}, {"q": "What is 15 + 6?", "choices": ["20", "19", "24", "21"], "a": 3}, {"q": "What is 14 + 3?", "choices": ["16", "20", "17", "15"], "a": 2}, {"q": "What is 17 + 10?", "choices": ["26", "24", "27", "29"], "a": 2}, {"q": "What is 6 - 9?", "choices": ["-4", "-6", "-3", "-2"], "a": 2}, {"q": "What is 20 + 12?", "choices": ["35", "32", "36", "31"], "a": 1}, {"q": "What is 17 - 16?", "choices": ["-2", "1", "-1", "0"], "a": 1}, {"q": "What is 13 - 8?", "choices": ["9", "5", "6", "4"], "a": 1}, {"q": "What is 9 - 13?", "choices": ["-2", "-4", "-1", "-5"], "a": 1}, {"q": "What is 16 - 17?", "choices": ["-3", "0", "-4", "-1"], "a": 3}, {"q": "What is 13 + 17?", "choices": ["28", "30", "34", "27"], "a": 1}, {"q": "What is 7 + 19?", "choices": ["28", "25", "29", "26"], "a": 3}, {"q": "What is 11 + 19?", "choices": ["30", "29", "27", "34"], "a": 0}, {"q": "What is 11 - 8?", "choices": ["2", "3", "0", "1"], "a": 1}, {"q": "What is 18 + 19?", "choices": ["38", "36", "37", "41"], "a": 2}, {"q": "What is 15 - 17?", "choices": ["2", "0", "-1", "-2"], "a": 3}, {"q": "What is 18 - 16?", "choices": ["0", "-1", "5", "2"], "a": 3}, {"q": "What is 13 + 6?", "choices": ["17", "19", "16", "22"], "a": 1}, {"q": "What is 3 + 13?", "choices": ["13", "14", "16", "18"], "a": 2}, {"q": "What is 5 + 4?", "choices": ["6", "9", "8", "7"], "a": 1}, {"q": "What is 7 + 2?", "choices": ["8", "10", "11", "9"], "a": 3}, {"q": "What is 13 + 10?", "choices": ["22", "23", "21", "20"], "a": 1}, {"q": "What is 12 - 6?", "choices": ["6", "9", "5", "7"], "a": 0}, {"q": "What is 17 + 6?", "choices": ["23", "20", "24", "26"], "a": 0}, {"q": "What is 16 + 19?", "choices": ["35", "39", "32", "38"], "a": 0}, {"q": "What is 4 + 9?", "choices": ["10", "16", "14", "13"], "a": 3}, {"q": "What is 17 + 4?", "choices": ["20", "21", "18", "23"], "a": 1}, {"q": "What is 12 + 20?", "choices": ["36", "34", "32", "29"], "a": 2}, {"q": "What is 4 + 2?", "choices": ["6", "9", "4", "3"], "a": 0}, {"q": "What is 14 + 12?", "choices": ["26", "28", "30", "23"], "a": 0}, {"q": "What is 10 + 3?", "choices": ["15", "17", "16", "13"], "a": 3}, {"q": "What is 2 + 9?", "choices": ["14", "13", "8", "11"], "a": 3}, {"q": "What is 14 - 13?", "choices": ["4", "1", "3", "-1"], "a": 1}, {"q": "What is 15 + 16?", "choices": ["29", "30", "34", "31"], "a": 3}, {"q": "What is 16 - 7?", "choices": ["9", "6", "13", "11"], "a": 0}, {"q": "What is 17 + 5?", "choices": ["24", "25", "22", "21"], "a": 2}, {"q": "What is 12 + 1?", "choices": ["10", "13", "14", "17"], "a": 1}, {"q": "What is 8 + 8?", "choices": ["20", "13", "16", "19"], "a": 2}, {"q": "What is 6 - 9?", "choices": ["-3", "-4", "0", "-6"], "a": 0}, {"q": "What is 9 - 5?", "choices": ["8", "4", "6", "1"], "a": 1}, {"q": "What is 18 - 20?", "choices": ["0", "-1", "1", "-2"], "a": 3}, {"q": "What is 7 + 5?", "choices": ["9", "12", "15", "14"], "a": 1}, {"q": "What is 5 + 2?", "choices": ["9", "7", "10", "4"], "a": 1}, {"q": "What is 7 - 2?", "choices": ["5", "4", "8", "7"], "a": 0}, {"q": "What is 4 + 13?", "choices": ["17", "15", "20", "14"], "a": 0}, {"q": "What is 16 + 1?", "choices": ["17", "20", "18", "21"], "a": 0}, {"q": "What is 5 + 9?", "choices": ["14", "15", "17", "13"], "a": 0}, {"q": "What is 1 - 8?", "choices": ["-7", "-6", "-9", "-8"], "a": 0}, {"q": "What is 15 - 10?", "choices": ["3", "9", "5", "2"], "a": 2}, {"q": "What is 2 + 3?", "choices": ["3", "6", "7", "5"], "a": 3}, {"q": "What is 16 + 6?", "choices": ["25", "22", "24", "23"], "a": 1}, {"q": "What is 12 + 11?", "choices": ["23", "20", "27", "21"], "a": 0}, {"q": "What is 2 + 10?", "choices": ["9", "12", "10", "14"], "a": 1}, {"q": "What is 19 + 12?", "choices": ["28", "32", "34", "31"], "a": 3}, {"q": "What is 13 - 18?", "choices": ["-5", "-3", "-7", "-1"], "a": 0}, {"q": "What is 9 + 1?", "choices": ["13", "12", "8", "10"], "a": 3}, {"q": "What is 20 - 20?", "choices": ["0", "-1", "4", "3"], "a": 0}, {"q": "What is 13 + 11?", "choices": ["23", "25", "21", "24"], "a": 3}, {"q": "What is 10 - 7?", "choices": ["3", "5", "0", "2"], "a": 0}, {"q": "What is 13 + 6?", "choices": ["21", "20", "22", "19"], "a": 3}, {"q": "What is 10 + 9?", "choices": ["16", "23", "19", "22"], "a": 2}, {"q": "What is 19 - 5?", "choices": ["11", "15", "13", "14"], "a": 3}, {"q": "What is 20 - 8?", "choices": ["10", "13", "12", "16"], "a": 2}, {"q": "What is 2 + 13?", "choices": ["12", "15", "13", "18"], "a": 1}, {"q": "What is 16 - 6?", "choices": ["14", "12", "10", "13"], "a": 2}];
const SARCASM = ["Wow. A functioning brain cell. In THIS economy?", "Correct. Someone call Oxford — you’ve arrived.", "Absolutely disgusting levels of competence.", "Look at you… using knowledge like a weapon.", "Correct. The bar was on the floor, but you still cleared it.", "Correct. Your GCSEs have finally paid off.", "That’s correct. Enjoy this brief moment of power.", "Correct. You’re legally allowed to be smug for 5 seconds.", "Correct. The sock gods are… mildly impressed.", "Right answer. You may now commit theft with confidence.", "Correct. Intelligence detected. Cancel Christmas.", "Correct. That was almost suspiciously competent.", "Correct. Congrats — you’ve unlocked CHAOS.", "Correct. Your victim should be very, very afraid.", "Correct. Now go ruin someone’s evening."];

const STATE_KEY = "sod_state_full_v6_trivia_every_roll";
let state = loadState();

const splash = document.getElementById("splash");
const wheelScreen = document.getElementById("wheelScreen");
const turnScreen = document.getElementById("turnScreen");

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spinBtn");
const toTurnsBtn = document.getElementById("toTurnsBtn");
const wheelStatus = document.getElementById("wheelStatus");
const wheelHint = document.getElementById("wheelHint");

const pickTurnBtn = document.getElementById("pickTurnBtn");
const resetTurnsBtn = document.getElementById("resetTurnsBtn");
const turnInfo = document.getElementById("turnInfo");
const turnRemaining = document.getElementById("turnRemaining");

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlaySub = document.getElementById("overlaySub");
const overlayText = document.getElementById("overlayText");
const rollBtn = document.getElementById("rollBtn");
const endTurnBtn = document.getElementById("endTurnBtn");

const diceAnim = document.getElementById("diceAnim");

const triviaBox = document.getElementById("triviaBox");
const triviaQ = document.getElementById("triviaQ");
const triviaTimer = document.getElementById("triviaTimer");
const triviaChoices = document.getElementById("triviaChoices");

const postTrivia = document.getElementById("postTrivia");
const postTriviaMsg = document.getElementById("postTriviaMsg");
const postTriviaContinue = document.getElementById("postTriviaContinue");

const endgameBox = document.getElementById("endgameBox");
const endgameList = document.getElementById("endgameList");
const endgameContinueBtn = document.getElementById("endgameContinueBtn");
const endgameFinishBtn = document.getElementById("endgameFinishBtn");

const gameOverBox = document.getElementById("gameOverBox");
const gameOverRestartBtn = document.getElementById("gameOverRestartBtn");

const drawer = document.getElementById("drawer");
const cogBtn = document.getElementById("cogBtn");
const playerInput = document.getElementById("playerInput");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playerTags = document.getElementById("playerTags");
const resetGameBtn = document.getElementById("resetGameBtn");

let wheelAngle = 0;
let isSpinning = false;
let highlightIndex = -1;
let lastTickIndex = -1;

let typeTimer = null;
let triviaInterval = null;

// ---------- State ----------
function saveState(){ localStorage.setItem(STATE_KEY, JSON.stringify(state)); }

function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
    if (s && Array.isArray(s.players) && s.players.length) return normalize(s);
  }catch(e){}
  return normalize({
    players:[...DEFAULT_PLAYERS],
    wheelPool:[...DEFAULT_PLAYERS],
    stage:"wheel",
    turnPool:[],
    currentPlayer:null,
    lastDice:null,
    stealUnlocked:false,
    pendingAction:null,
    pendingRoll:null,
    scores:{},
    triviaDeckAdult:[],
    triviaDeckKids:[],
    pools:{ sock:[], contender:[], turn:[], sarcasm:[], adultTrivia:[], kidsTrivia:[] }
  });
}

function normalize(s){
  s.players = Array.isArray(s.players) && s.players.length ? s.players : [...DEFAULT_PLAYERS];
  s.wheelPool = Array.isArray(s.wheelPool) ? s.wheelPool : [...s.players];
  s.stage = (s.stage==="wheel"||s.stage==="turns") ? s.stage : "wheel";
  s.turnPool = Array.isArray(s.turnPool) ? s.turnPool : [];
  s.pools = s.pools || { sock:[], contender:[], turn:[], sarcasm:[], adultTrivia:[], kidsTrivia:[] };
  s.scores = s.scores || {};
  s.triviaDeckAdult = Array.isArray(s.triviaDeckAdult)?s.triviaDeckAdult:[];
  s.triviaDeckKids = Array.isArray(s.triviaDeckKids)?s.triviaDeckKids:[];
  s.pendingAction = s.pendingAction || null;
  s.pendingRoll = s.pendingRoll || null;
  return s;
}


function initScores(){
  if(!state.scores) state.scores = {};
  state.players.forEach(p=>{
    if(!state.scores[p]) state.scores[p] = { total:0, correct:0, wrong:0, steals:0, chaos:0, peeks:0, shields:0 };
  });
  saveState();
}
function shuffleInPlace(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function ensureTriviaDeck(isKid){
  const deckKey = isKid ? "triviaDeckKids" : "triviaDeckAdult";
  const bank = isKid ? KIDS_TRIVIA : ADULT_TRIVIA;
  if(!Array.isArray(state[deckKey])) state[deckKey]=[];
  if(state[deckKey].length===0){
    state[deckKey]=shuffleInPlace([...Array(bank.length).keys()]);
    saveState();
  }
  return { deckKey, bank };
}
function drawTrivia(who){
  const isKid=(who==="Charlotte"||who==="Harriet");
  const {deckKey, bank}=ensureTriviaDeck(isKid);
  const idx=state[deckKey].pop();
  saveState();
  return bank[idx];
}
function scoreTrivia(who, ok, remaining){
  initScores();
  if(ok){
    const bonus=Math.max(0, Math.floor(remaining/5)); // 0-3
    const pts=1+bonus; // 1-4
    state.scores[who].total += pts;
    state.scores[who].correct += 1;
  }else{
    state.scores[who].total -= 1;
    state.scores[who].wrong += 1;
  }
  saveState();
}
function scoreAction(who, roll){
  initScores();
  if(roll===1 || roll===2) state.scores[who].peeks += 1;
  if(roll===3 || roll===5){ state.scores[who].steals += 1; state.scores[who].total += 2; }
  if(roll===4){ state.scores[who].chaos += 1; state.scores[who].total += 1; }
  if(roll===6) state.scores[who].shields += 1;
  saveState();
}
function renderScoreTable(){
  initScores();
  const rows=state.players.map(p=>({p, ...state.scores[p]}));
  rows.sort((a,b)=>(b.total-a.total)||(b.correct-a.correct));
  let html='<div style="font-size:22px;font-weight:1100;margin-bottom:10px;">FINAL SCORES</div>';
  html+='<div style="overflow:auto;max-height:55vh;border:1px solid rgba(255,255,255,.18);border-radius:14px;">';
  html+='<table style="width:100%;border-collapse:collapse;font-size:16px;">';
  html+='<thead><tr style="position:sticky;top:0;background:rgba(0,0,0,.55);backdrop-filter:blur(6px);">'
      +'<th style="text-align:left;padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Player</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Total</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">✔</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">✖</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Steals</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Chaos</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Peeks</th>'
      +'<th style="padding:10px;border-bottom:1px solid rgba(255,255,255,.14);">Shields</th>'
      +'</tr></thead><tbody>';
  rows.forEach((r,i)=>{
    const crown=i===0?' 👑':'';
    html+='<tr>'
      +`<td style="text-align:left;padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.p}${crown}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);font-weight:900;">${r.total}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.correct}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.wrong}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.steals}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.chaos}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.peeks}</td>`
      +`<td style="padding:10px;border-bottom:1px solid rgba(255,255,255,.08);">${r.shields}</td>`
      +'</tr>';
  });
  html+='</tbody></table></div>';
  html+='<div style="margin-top:12px;font-size:14px;opacity:.85;">Trivia: +1 to +4 (faster = more). Wrong: -1.</div>';
  return html;
}

// ---------- Utils ----------
function showScreen(which){
  splash.classList.toggle("active", which==="splash");
  wheelScreen.classList.toggle("active", which==="wheel");
  turnScreen.classList.toggle("active", which==="turns");
}

function shuffle(arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function nextFromIndexPool(poolKey, sourceArr){
  if(!state.pools[poolKey] || state.pools[poolKey].length===0){
    state.pools[poolKey] = shuffle(sourceArr.map((_,i)=>i));
  }
  const idx = state.pools[poolKey].pop();
  saveState();
  return sourceArr[idx];
}
function nextUnique(poolKey, source){ return nextFromIndexPool(poolKey, source); }

function playSound(name){
  try{
    const a=new Audio("sounds/"+name+".wav");
    a.volume=0.9;
    a.play().catch(()=>{});
  }catch(e){}
}

// Typewriter (fast-ish + random pauses)
function typeText(el, text){
  if(typeTimer) clearTimeout(typeTimer);
  el.innerHTML="";
  const cursor=document.createElement("span");
  cursor.className="cursor";
  let i=0;
  function step(){
    el.textContent=text.slice(0,i+1);
    el.appendChild(cursor);
    i++;
    if(i<text.length){
      let delay=180;
      if(Math.random()<0.10) delay += 350 + Math.random()*650;
      typeTimer=setTimeout(step, delay);
    }
  }
  step();
}

// ---------- Wheel ----------
function drawWheel(){
  const names=state.wheelPool;
  const n=Math.max(names.length,1);
  const w=canvas.width, h=canvas.height;
  const cx=w/2, cy=h/2;
  const r=Math.min(cx,cy)-10;

  ctx.clearRect(0,0,w,h);
  ctx.beginPath(); ctx.arc(cx,cy,r+6,0,Math.PI*2);
  ctx.strokeStyle="rgba(255,255,255,.10)"; ctx.lineWidth=18; ctx.stroke();

  const step=(Math.PI*2)/n;
  const pointerAngle=-Math.PI/2;
  let rel=(pointerAngle - wheelAngle)%(Math.PI*2); if(rel<0) rel+=Math.PI*2;
  highlightIndex=Math.floor(rel/step);

  for(let i=0;i<n;i++){
    const a0=wheelAngle+i*step, a1=a0+step;
    ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,a0,a1); ctx.closePath();
    const base=(i%2===0)?"#15151b":"#101016";
    ctx.fillStyle=(i===highlightIndex)?"#2a2a33":base; ctx.fill();
    ctx.strokeStyle=(i===highlightIndex)?"rgba(255,77,77,.75)":"rgba(255,255,255,.10)";
    ctx.lineWidth=(i===highlightIndex)?5:2; ctx.stroke();

    const mid=(a0+a1)/2;
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(mid);
    ctx.textAlign="right";
    ctx.fillStyle=(i===highlightIndex)?"rgba(255,255,255,.98)":"rgba(255,255,255,.86)";
    ctx.font=(i===highlightIndex)?"900 36px system-ui":"800 32px system-ui";
    ctx.fillText(names[i]||"", r-18, 12);
    ctx.restore();
  }
}

// ---------- Overlay ----------
function showOverlay(title, sub, text, mode){
  overlay.classList.add("show");
  overlayTitle.textContent=title;
  overlaySub.textContent=sub;

  diceAnim.classList.remove("show");
  endgameBox.classList.remove("show");
  gameOverBox.classList.remove("show");
  postTrivia.classList.remove("show");
  triviaBox.classList.remove("show");
  triviaChoices.innerHTML="";
  if(triviaInterval){ clearInterval(triviaInterval); triviaInterval=null; }

  endTurnBtn.classList.remove("pulse-endturn");
  endTurnBtn.style.display="block";
  rollBtn.style.display=(mode==="turn")?"block":"none";

  typeText(overlayText, text);
}
function hideOverlay(){ overlay.classList.remove("show"); }

function spinWheel(){
  if(isSpinning || state.stage!=="wheel") return;
  const names=state.wheelPool;
  if(!names.length){ wheelStatus.textContent="Wheel empty. Hit Next Stage."; return; }

  isSpinning=true;
  spinBtn.disabled=true;
  wheelStatus.textContent="Spinning…";

  const n=names.length;
  const step=(Math.PI*2)/n;
  const winnerIndex=Math.floor(Math.random()*n);

  const pointerAngle=-Math.PI/2;
  const desired=pointerAngle - (winnerIndex+0.5)*step;
  const fullRot=8+Math.floor(Math.random()*4);
  const start=wheelAngle;
  const target=desired + fullRot*Math.PI*2 + (Math.random()*step*0.2);
  const duration=2800;
  const startTime=performance.now();
  const easeOut=t=>1-Math.pow(1-t,3);

  function frame(now){
    const t=Math.min(1,(now-startTime)/duration);
    wheelAngle=start + (target-start)*easeOut(t);
    drawWheel();
    if(highlightIndex!==lastTickIndex){ lastTickIndex=highlightIndex; playSound("wheel-click"); }
    if(t<1) requestAnimationFrame(frame);
    else{
      isSpinning=false;
      spinBtn.disabled=false;

      const winner=names[winnerIndex];
      state.wheelPool=names.filter((_,i)=>i!==winnerIndex);
      saveState();

      const phrase=nextUnique("sock", SOCK_PHRASES);
      showOverlay("Sock Selection","Keep them paired. Poker face ON.", winner + ": " + phrase, "sock");

      if(!state.wheelPool.length){
        wheelStatus.textContent="Wheel complete ✅";
        wheelHint.textContent="Wheel empty → Next Stage unlocks.";
      }else{
        wheelStatus.textContent="Selected: "+winner;
      }
      drawWheel();
    }
  }
  requestAnimationFrame(frame);
}

// ---------- Turns ----------
function ensureTurnPool(){
  if(!state.turnPool || state.turnPool.length===0){
    state.turnPool=shuffle([...state.players]);
    saveState();
  }
}

function renderTurnRemaining(){
  turnRemaining.innerHTML="";
  state.turnPool.forEach(n=>{
    const d=document.createElement("div");
    d.className="tagP";
    d.textContent=n;
    turnRemaining.appendChild(d);
  });
  turnInfo.textContent=nextUnique("contender", NEXT_CONTENDER);
}

function pickContender(){
  ensureTurnPool();
  if(!state.turnPool.length){
    turnInfo.textContent="Nobody left. Reset Turns.";
    return;
  }

  pickTurnBtn.disabled=true;
  resetTurnsBtn.disabled=true;

  const candidates=[...state.turnPool];
  const finalName=candidates[Math.floor(Math.random()*candidates.length)];

  let ticks=0;
  const total=24+Math.floor(Math.random()*10);
  const startDelay=50, endDelay=160;
  let i=Math.floor(Math.random()*candidates.length);
  const delayFor=t=>{
    const p=Math.min(1,t/(total-1));
    return startDelay + (endDelay-startDelay)*(p*p);
  };

  function tick(){
    const name=candidates[i % candidates.length];
    turnInfo.textContent="Selecting… " + name;
    playSound("wheel-click");
    i++; ticks++;
    if(ticks<total){
      setTimeout(tick, delayFor(ticks));
      return;
    }

    state.turnPool = state.turnPool.filter(n=>n!==finalName);
    state.currentPlayer=finalName;
    state.lastDice=null;
    state.stealUnlocked=false;
    saveState();

    renderTurnRemaining();
    const phrase=nextUnique("turn", TURN_PHRASES);
    showOverlay("The Dice Decides","Roll the dice. Obey the outcome.", finalName + ": " + phrase, "turn");

    pickTurnBtn.disabled=false;
    resetTurnsBtn.disabled=false;
  }
  tick();
}

// ---------- Trivia (STEAL gate) ----------
function startTrivia(who){
  triviaBox.classList.add("show");
  const q = drawTrivia(who);

  triviaQ.textContent=q.q;
  triviaChoices.innerHTML="";

  let remaining=15;
  triviaTimer.textContent=remaining+"s";
  triviaTimer.classList.remove("danger");

  function lock(){ Array.from(triviaChoices.querySelectorAll("button")).forEach(b=>b.disabled=true); }
  function finish(ok,timedOut){
    lock();
    if(triviaInterval){ clearInterval(triviaInterval); triviaInterval=null; }

    state.stealUnlocked=!!ok;
    scoreTrivia(who, !!ok, remaining);
    saveState();

    postTriviaMsg.textContent = ok ? nextUnique("sarcasm", SARCASM) : (timedOut ? "Too slow. The sock gods love a choke." : "Wrong. Sit down and accept it.");
    postTrivia.classList.add("show");
  }

  q.choices.forEach((c,idx)=>{
    const b=document.createElement("button");
    b.className="choiceBtn";
    b.type="button";
    b.textContent=c;
    b.addEventListener("click",()=>{
      const ok=(idx===q.a);
      b.classList.add(ok?"correct":"wrong");
      const corr=triviaChoices.querySelectorAll("button")[q.a];
      if(corr) corr.classList.add("correct");
      finish(ok,false);
    });
    triviaChoices.appendChild(b);
  });

  triviaInterval=setInterval(()=>{
    remaining -= 1;
    triviaTimer.textContent=remaining+"s";
    if(remaining<=3) triviaTimer.classList.add("danger");
    if(remaining<=0) finish(false,true);
  },1000);

  setTimeout(()=>triviaBox.scrollIntoView({ behavior:"smooth", block:"center" }),60);
}


postTriviaContinue.addEventListener("click",()=>{
  postTrivia.classList.remove("show");
  triviaBox.classList.remove("show");
  const who=state.currentPlayer;
  const roll=state.pendingRoll;
  const action=state.pendingAction;

  if(!who || !roll || !action){
    typeText(overlayText, "Something went wrong. END TURN and blame the dice.");
    endTurnBtn.classList.add("pulse-endturn");
    return;
  }

  if(state.stealUnlocked){
    // Trivia passed: allow action and score it
    scoreAction(who, roll);
    typeText(overlayText, action + "\n\nNow do it. Then END TURN.");
  }else{
    typeText(overlayText, who + ": FAILED THE TRIVIA. Action cancelled. END TURN.");
  }
  endTurnBtn.classList.add("pulse-endturn");
});

// ---------- Dice ----------
function rollDice(){
  if(!state.currentPlayer) return;
  if(state.lastDice) return;

  diceAnim.classList.add("show");
  rollBtn.disabled=true;
  playSound("dice-roll");

  const n=1+Math.floor(Math.random()*6);
  state.lastDice=n;
  saveState();

  const who=state.currentPlayer;

  setTimeout(()=>{
    diceAnim.classList.remove("show");
    rollBtn.disabled=false;
    let outcome="";
        // 1-6 outcomes (5 triggers trivia→STEAL gate above)
        if(n===1) outcome = who + ": PEEK (THEIRS) — secretly peek at ONE other person’s socks. No touching.";
        if(n===2) outcome = who + ": PEEK (YOURS) — sneak a peek at your OWN socks. One quick look. Poker face back on.";
                if(n===3) outcome = who + ": STEAL — force a sock exchange with any one player. The dice made you do it.";
                if(n===4) outcome = who + ": CHAOS CARD — draw a physical Chaos Card and unleash it (this turn only).";
        if(n===6) outcome = who + ": SHIELD — immune to ONE steal attempt this round. Announce it.";

    state.pendingRoll=n;
    state.pendingAction=outcome;
    state.stealUnlocked=false;
    saveState();

    rollBtn.style.display="none";
    typeText(overlayText, outcome + "

TRIVIA GATE: Answer correctly to proceed.");
    startTrivia(who);
    return;
  }, 950);
}
rollBtn.addEventListener("click", rollDice);

// ---------- Endgame + Game Over ----------
function showEndgame(){
  endgameList.innerHTML="";
  const names=[...state.players];
  names.forEach(name=>{
    const row=document.createElement("div");
    row.className="tagP";
    row.style.display="flex";
    row.style.alignItems="center";
    row.style.justifyContent="space-between";
    row.style.gap="10px";
    row.style.padding="12px";
    row.style.borderRadius="16px";

    const left=document.createElement("div");
    left.textContent=name;
    left.style.fontWeight="1100";

    const right=document.createElement("label");
    right.style.display="flex";
    right.style.alignItems="center";
    right.style.gap="10px";

    const cb=document.createElement("input");
    cb.type="checkbox";
    cb.checked=true;
    cb.dataset.name=name;

    const lab=document.createElement("span");
    lab.textContent="Continue";

    right.appendChild(cb);
    right.appendChild(lab);
    row.appendChild(left);
    row.appendChild(right);
    endgameList.appendChild(row);
  });

  overlay.classList.add("show");
  overlayTitle.textContent="Endgame Vote";
  overlaySub.textContent="Play again or take your socks and run.";
  typeText(overlayText, "Everyone's had a turn. Decide who stays for another round.");

  rollBtn.style.display="none";
  endTurnBtn.style.display="none";
  triviaBox.classList.remove("show");
  postTrivia.classList.remove("show");
  diceAnim.classList.remove("show");
  gameOverBox.classList.remove("show");
  endgameBox.classList.add("show");

  setTimeout(()=>endgameBox.scrollIntoView({ behavior:"smooth", block:"center" }),60);
}

function showGameOver(){
  overlay.classList.add("show");
  overlayTitle.textContent="Socks of Destiny";
  overlaySub.textContent="The saga ends. The socks remain.";
  rollBtn.style.display="none";
  endTurnBtn.style.display="none";
  triviaBox.classList.remove("show");
  postTrivia.classList.remove("show");
  diceAnim.classList.remove("show");
  endgameBox.classList.remove("show");

  overlayText.innerHTML = renderScoreTable();
  // Also show a feral message under the table
  const p=document.createElement("div");
  p.style.marginTop="12px";
  p.style.fontWeight="1000";
  p.style.color="rgba(255,255,255,.88)";
  p.textContent="Reveal your socks. Lie about how you got them. Blame the dice.";
  overlayText.appendChild(p);
  gameOverBox.classList.add("show");

  setTimeout(()=>gameOverBox.scrollIntoView({ behavior:"smooth", block:"center" }),60);
}

endgameContinueBtn.addEventListener("click",()=>{
  const selected = Array.from(endgameList.querySelectorAll("input[type=checkbox]"))
    .filter(cb=>cb.checked)
    .map(cb=>cb.dataset.name);

  if(selected.length===0){
    showGameOver();
    return;
  }

  state.players = selected;
  state.turnPool = [];
  state.currentPlayer = null;
  state.lastDice = null;
  state.stealUnlocked = false;
  state.stage = "turns";
  saveState();

  endgameBox.classList.remove("show");
  hideOverlay();
  showScreen("turns");
  renderPlayers();
  renderTurnRemaining();
});

endgameFinishBtn.addEventListener("click",()=>{
  // "Finish Game" means FINAL REVEAL screen (not back to turns)
  endgameBox.classList.remove("show");
  showGameOver();
});
gameOverRestartBtn.addEventListener("click",()=>{
  try{ localStorage.removeItem(STATE_KEY); }catch(e){}
  state = loadState();
  wheelAngle=0;
  lastTickIndex=-1;
  drawer.classList.remove("show");
  gameOverBox.classList.remove("show");
  hideOverlay();
  showScreen("splash");
  renderPlayers();
  drawWheel();
  if(state.stage==="turns") renderTurnRemaining();
});

// ---------- End Turn ----------
endTurnBtn.addEventListener("click",()=>{
  if(state.stage==="wheel"){ hideOverlay(); return; }
  state.currentPlayer=null;
  state.lastDice=null;
  state.stealUnlocked=false;
  state.pendingAction=null;
  state.pendingRoll=null;
  saveState();
  hideOverlay();
  if(state.stage==="turns" && (!state.turnPool || state.turnPool.length===0)){
    showEndgame();
  }
});

// ---------- Buttons ----------
spinBtn.addEventListener("click",(e)=>{ e.stopPropagation(); spinWheel(); });
toTurnsBtn.addEventListener("click",()=>{
  if(state.wheelPool.length){
    wheelStatus.textContent="Wheel not empty yet 👀";
    return;
  }
  state.stage="turns";
  saveState();
  showScreen("turns");
  renderTurnRemaining();
});
pickTurnBtn.addEventListener("click", pickContender);
resetTurnsBtn.addEventListener("click",()=>{
  state.turnPool=[];
  state.currentPlayer=null;
  state.lastDice=null;
  state.stealUnlocked=false;
  state.pendingAction=null;
  state.pendingRoll=null;
  saveState();
  renderTurnRemaining();
});

// Tap to start from splash
document.addEventListener("click",()=>{
  if(splash.classList.contains("active")){
    if(state.stage==="wheel" && state.players.length && (!state.wheelPool || state.wheelPool.length===0)){
      state.wheelPool=[...state.players];
      saveState();
    }
    showScreen("wheel");
    drawWheel();
  }
});

// ---------- Config ----------
function renderPlayers(){
  playerTags.innerHTML="";
  state.players.forEach(p=>{
    const t=document.createElement("div");
    t.className="tagP";
    t.textContent=p;
    t.addEventListener("click",()=>{
      state.players = state.players.filter(x=>x!==p);
      state.wheelPool = state.wheelPool.filter(x=>x!==p);
      state.turnPool = state.turnPool.filter(x=>x!==p);
      if(state.currentPlayer===p) state.currentPlayer=null;
      saveState();
      renderPlayers();
      drawWheel();
      renderTurnRemaining();
    });
    playerTags.appendChild(t);
  });
}

addPlayerBtn.addEventListener("click",()=>{
  const name=(playerInput.value||"").trim();
  if(!name) return;
  if(!state.players.includes(name)){
    state.players.push(name);
    if(state.stage==="wheel") state.wheelPool.push(name);
    saveState();
  }
  playerInput.value="";
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

resetGameBtn.addEventListener("click",()=>{
  localStorage.removeItem(STATE_KEY);
  state = loadState();
  wheelAngle=0;
  lastTickIndex=-1;
  drawer.classList.remove("show");
  hideOverlay();
  showScreen("splash");
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

cogBtn.addEventListener("click",(e)=>{
  e.stopPropagation();
  drawer.classList.toggle("show");
  renderPlayers();
});

document.addEventListener("click",(e)=>{
  if(!drawer.classList.contains("show")) return;
  if(drawer.contains(e.target) || e.target===cogBtn || (e.target && e.target.id==="cogBtn")) return;
  drawer.classList.remove("show");
});

// ---------- Boot ----------
(function boot(){
  initScores();
  showScreen("splash");
  renderPlayers();
  drawWheel();
  if(state.stage==="turns") renderTurnRemaining();
})();
