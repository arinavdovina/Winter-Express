const STOPS = [
  {
    "title": "The passenger list",
    "module": "1",
    "voice": 0,
    "story": "My ticket has no name! Help me check the passenger list.",
    "ru": "На моём билете нет имени! Помоги сверить список пассажиров.",
    "rule": "Read the clues. Type the missing word.",
    "tip": "Прочитай подсказки. Впиши одно пропущенное слово.",
    "win": "The passenger list is ready. Everyone has a ticket!",
    "items": [
      [
        "Nina is my mum’s sister. Her son Leo has a ticket too.",
        "Leo is my ___.",
        "cousin",
        "Кем тебе приходится сын маминой сестры?",
        "A cousin is your aunt’s or uncle’s child."
      ],
      [
        "Eva has one brother, David. David is my dad.",
        "Eva is my ___.",
        "aunt",
        "Построй цепочку от папы к его сестре.",
        "Your dad’s sister is your aunt."
      ],
      [
        "My mum and Paul are brother and sister. Paul’s ticket is blue.",
        "The blue ticket is for my ___.",
        "uncle",
        "Нужно назвать брата мамы с точки зрения ребёнка.",
        "Your mum’s brother is your uncle."
      ],
      [
        "Alex and Sam are brothers. They have the same parents and the same birthday, including the year.",
        "They are ___.",
        "twins",
        "Ищи одно слово во множественном числе для двух братьев, родившихся в один день.",
        "Two brothers born at the same time are twins."
      ],
      [
        "The register gives family names first. It lists Green, Sofia. Use a word starting with S.",
        "Green is her ___.",
        "surname",
        "Как называется общая часть имени у членов одной семьи? Начни с s.",
        "A surname is a family name."
      ],
      [
        "The form asks for nationality. Marta is from Poland.",
        "Marta is ___.",
        "Polish",
        "От названия страны образуй прилагательное. Вспомни окончание -ish.",
        "Poland is the country. Polish is the nationality."
      ],
      [
        "Inés is from Spain. Her friend Rui comes from Brazil. His form asks for his nationality.",
        "Rui is ___.",
        "Brazilian",
        "Посмотри, о ком спрашивают. Название страны нужно превратить в национальность.",
        "Brazil → Brazilian. Spain → Spanish."
      ],
      [
        "A passenger from the same country as Inés writes “Spanish” under Nationality. Now the form asks for the country.",
        "The passenger is from ___.",
        "Spain",
        "После from нужно название страны, где находится Мадрид.",
        "Spanish is the nationality. Spain is the country."
      ]
    ]
  },
  {
    "title": "The missing parcel",
    "module": "2",
    "voice": 2,
    "story": "There’s a parcel for the driver. Let’s follow the notes and find it.",
    "ru": "Для машиниста оставили посылку. Пойдём по запискам и найдём её.",
    "rule": "Follow the trail. Name the room, object or shop.",
    "tip": "Определи по описанию комнату, предмет или магазин. Впиши только название.",
    "win": "There it is! A box of golden lights for the train.",
    "items": [
      [
        "Start in the room with a cooker and a fridge. You can make hot chocolate here.",
        "Go to the ___.",
        "kitchen",
        "Нужна комната, где готовят еду.",
        "A cooker and a fridge belong in the kitchen."
      ],
      [
        "Stay in this room. Find the place where you wash the cups. There’s a tap above it.",
        "Look in the ___.",
        "sink|kitchen sink",
        "Это часть кухни под краном. Впиши существительное.",
        "You wash cups in the kitchen sink."
      ],
      [
        "Go to the room with a sofa and armchairs. The family watches TV there together.",
        "Enter the ___.",
        "living room|sitting room|lounge",
        "Вспомни английское название гостиной.",
        "The family sits together in the living room."
      ],
      [
        "Look at the sofa. A small, soft square is behind your back when you sit down. It starts with C.",
        "Move the ___.",
        "cushion",
        "Нужна небольшая декоративная подушка на диване.",
        "A cushion supports your back on a sofa."
      ],
      [
        "The next note is over the fire. Find the part of the room where wood burns to keep you warm.",
        "Look above the ___.",
        "fireplace",
        "Сложи в одно слово «огонь» и «место».",
        "Fire + place → fireplace."
      ],
      [
        "Now find the shop where the baker makes and sells fresh bread and rolls.",
        "Walk to the ___.",
        "baker's|bakery|baker's shop",
        "Подойдёт название магазина или форма с апострофом от профессии.",
        "You can buy fresh bread at the baker’s."
      ],
      [
        "We need medicine. The next shop sells it. Write the British shop name that starts with CH and ends in ’S.",
        "Stop at the ___.",
        "chemist's",
        "Вспомни британское название аптеки. Нужен апостроф перед s.",
        "In Britain, a shop that sells medicine is a chemist’s."
      ],
      [
        "The final note shows a stamp. Go to the place where people send letters and collect parcels.",
        "Find the ___.",
        "post office",
        "Нужно название учреждения из двух слов. Здесь отправляют посылки.",
        "You can collect a parcel at the post office."
      ]
    ]
  },
  {
    "title": "The snowy crossing",
    "module": "3",
    "voice": 1,
    "story": "The platform is across town. Can you read the street signs?",
    "ru": "Платформа на другом конце города. Поможешь разобраться с дорожными знаками?",
    "rule": "Complete each travel clue. Type only the missing words.",
    "tip": "Восстанови слово или сочетание по ситуации. Вводи только пропущенную часть.",
    "win": "The lights are green. We can reach the platform now!",
    "items": [
      [
        "The bus is full. We decide to walk all the way to the station.",
        "We go to the station ___.",
        "on foot",
        "Замени walk выражением из двух слов с предлогом.",
        "We walk = we go on foot."
      ],
      [
        "A passenger travels underground on the London Tube. Use the word underground.",
        "She travels ___.",
        "by underground|on the underground",
        "Назови способ передвижения. Вспомни предлог перед видом транспорта без артикля.",
        "The Tube is the London Underground."
      ],
      [
        "Look for white stripes across the road. The British name for this place includes an animal.",
        "Cross at the ___.",
        "zebra crossing",
        "Первое слово — полосатое животное. Второе обозначает переход.",
        "A zebra crossing has stripes across the road."
      ],
      [
        "Walk along the part of the street for people on foot. Use the British word starting with P.",
        "Stay on the ___.",
        "pavement",
        "В Британии это слово обозначает тротуар. В нём восемь букв.",
        "Pedestrians walk on the pavement."
      ],
      [
        "The red, amber and green signals are next to the crossing. Use two words in the plural.",
        "Wait by the ___.",
        "traffic lights",
        "Второе слово значит «огни». Вспомни название светофора целиком.",
        "Traffic lights tell us when to stop or go."
      ],
      [
        "Before we drive away, I pull a strap across my chest and fasten it. What is it?",
        "I fasten my ___.",
        "seat belt|seatbelt|safety belt",
        "Название ремня безопасности включает слово «ремень».",
        "You fasten your seat belt in a car."
      ],
      [
        "A cyclist wears this hard hat to protect their head.",
        "Put on your ___ before you ride.",
        "helmet|bike helmet|bicycle helmet|cycling helmet|crash helmet",
        "Одно слово для защитного головного убора велосипедиста.",
        "A helmet protects your head."
      ],
      [
        "A driver has a card that shows they can drive a car legally. Give the British name for the card.",
        "Show your ___.",
        "driving licence|driving license|driver's licence|driver's license",
        "Назови документ из двух слов. В британском варианте первое оканчивается на -ing.",
        "In British English, the document is a driving licence."
      ]
    ]
  },
  {
    "title": "Lost and found",
    "module": "1",
    "voice": 2,
    "story": "There are no names on these bags. We need to find their owners.",
    "ru": "На сумках нет имён. Давай выясним, чьи они.",
    "rule": "Use the clue to complete the line. Type the missing phrase.",
    "tip": "Определи владельца. Впиши только пропущенную часть с нужной формой слова.",
    "win": "All the bags are back with their owners. Time to board!",
    "items": [
      [
        "This red suitcase belongs to Sofia. Use her name.",
        "It’s ___ suitcase.",
        "Sofia's",
        "Имя владельца стоит перед предметом. Добавь знак и букву.",
        "One owner → Sofia’s suitcase."
      ],
      [
        "Both boys share one map. Use the word boys.",
        "It’s the ___ map.",
        "boys'",
        "Слово boys уже заканчивается на s. Где нужен апостроф?",
        "For a regular plural, place the apostrophe after the final s."
      ],
      [
        "These skates belong to the children. Use children.",
        "They are the ___ skates.",
        "children's",
        "Дети — множественное число без окончания -s. Как показать принадлежность?",
        "Children is already plural. Add ’s for possession."
      ],
      [
        "Sofia has a silver bell. Replace her name with a possessive adjective and repeat the object.",
        "Sofia’s bell → ___",
        "her bell|her silver bell",
        "Перед bell нужна форма «её». Напиши сочетание целиком.",
        "Her comes before the noun. The bell is hers."
      ],
      [
        "Misha and I own these bags. Use a possessive pronoun and the verb be.",
        "These bags ___.",
        "are ours",
        "Выбери форму be для bags. «Наши» стоит без существительного.",
        "These bags are ours. Ours replaces our bags."
      ],
      [
        "Kira and Sofia own this camera. Use a possessive pronoun and the verb be.",
        "This camera ___.",
        "is theirs",
        "Согласуй be с camera. Владельцев двое, существительное после местоимения не нужно.",
        "This camera is theirs. Theirs replaces their camera."
      ],
      [
        "Ask who owns the gloves. Use whose, these, gloves and are.",
        "“___?” — “These gloves are mine.”",
        "Whose gloves are these|Whose are these gloves",
        "Поставь вопросительное слово в начало. В вопросе нужна форма are.",
        "Both “Whose gloves are these?” and “Whose are these gloves?” ask about the owner."
      ],
      [
        "Ask Kira about Sofia’s ticket. Use she and have got.",
        "“___ a ticket?” — “Yes, she has.”",
        "Has she got",
        "Короткий ответ подсказывает первый глагол. Поставь she между ним и got.",
        "With she, put has before the subject in a question."
      ]
    ]
  },
  {
    "title": "The torn invitation",
    "module": "2",
    "voice": 0,
    "story": "Snow has ruined the party invitation. Let’s put the details back.",
    "ru": "Снег испортил приглашение на праздник. Восстановим детали?",
    "rule": "Rebuild the missing phrase. Follow the note on each card.",
    "tip": "Впиши пропущенное сочетание целиком. Обрати внимание на указание к каждому пункту.",
    "win": "The invitation is dry and ready to read. Meet us in the dining car!",
    "items": [
      [
        "Date • 31 December. Use the full spoken date with the and of. Include a time preposition.",
        "Our party is ___.",
        "on the thirty-first of December|on the thirty first of December",
        "Напиши порядковое числительное для 31. Измени только вторую часть числа.",
        "In a spoken date we say “on the thirty-first of December”."
      ],
      [
        "Time • 8:15 pm. Use quarter and past. Include the preposition of time.",
        "Dinner starts ___ in the evening.",
        "at a quarter past eight|at quarter past eight",
        "Сначала предлог для точного времени, затем четверть часа после восьми.",
        "8:15 is a quarter past eight. We use at for a time."
      ],
      [
        "The clock shows 11:45 at night. Use quarter and to. Include the preposition of time.",
        "Come back ___ for the countdown.",
        "at a quarter to twelve|at quarter to twelve|at a quarter to midnight|at quarter to midnight",
        "Сколько минут осталось до следующего часа? Назови следующий час.",
        "11:45 pm is a quarter to twelve at night."
      ],
      [
        "Write one time phrase. Include both the day and the part of the day. Friday + evening.",
        "We decorate the train ___.",
        "on Friday evening",
        "Для части конкретного дня недели действует правило дня недели.",
        "Use on with a specific day or evening."
      ],
      [
        "Our carriage has one empty seat. Use a or an and include empty.",
        "There is ___ by the window.",
        "an empty seat",
        "Артикль зависит от первого звука прилагательного. Впиши три слова.",
        "Empty begins with a vowel sound."
      ],
      [
        "We have candles for the cake. We don’t say how many. Use some or any and the noun.",
        "There are ___ on the table.",
        "some candles",
        "Это утверждение о неопределённом количестве. Сохрани множественное число.",
        "An affirmative statement about an unspecified number takes some."
      ],
      [
        "The box is empty. Use some or any and the word matches.",
        "There aren’t ___ in the box.",
        "any matches",
        "В предложении уже есть отрицание. Впиши определитель и предметы.",
        "We normally use any after aren’t."
      ],
      [
        "The bell is on one side of the clock. The star is on the other. Use between and name the bell first.",
        "The clock is ___.",
        "between the bell and the star|between the bell and star",
        "Вспомни связку для положения между двумя предметами. Оба уже известны.",
        "Use between … and … to give the two sides."
      ]
    ]
  },
  {
    "title": "The missing bell",
    "module": "3–4",
    "voice": 1,
    "story": "Our golden bell is missing! Can you find it?",
    "ru": "С ёлки исчез золотой колокольчик! Поможешь найти его?",
    "rule": "Use the evidence and the cues. Write one complete sentence.",
    "tip": "Сопоставь улики. По опорным словам напиши одно полное предложение.",
    "win": "The golden bell is safe! The guard packed it for the journey. There’s a note from Rose under it.",
    "cases": [
      {
        "who": 1,
        "story": "The golden bell is missing from our tree! Which of us can help?",
        "ru": "С нашей ёлки пропал золотой колокольчик! Кто из нас может помочь?",
        "cards": [
          [
            "Ticket",
            "Seat numbers",
            "Sofia 15  ·  Kira 14  ·  Misha 13"
          ],
          [
            "Eye",
            "View of the tree",
            "Seats 12, 14 and 16"
          ]
        ],
        "fix": "После can поставь глагол без to и без окончания -s."
      },
      {
        "who": 0,
        "story": "I saw someone with a tea tray near the tree. Let’s check the café list.",
        "ru": "Я видел у ёлки человека с подносом. Проверим график кафе.",
        "cards": [
          [
            "Clock3",
            "Monday",
            "Leo & Ada"
          ],
          [
            "Clock3",
            "Tuesday",
            "Ada & Max"
          ],
          [
            "Clock3",
            "Wednesday",
            "Ada & Leo"
          ]
        ],
        "fix": "Поставь always перед смысловым глаголом и проверь его окончание."
      },
      {
        "who": 2,
        "story": "Ada heard a bell near the café. Maybe it was just the clock?",
        "ru": "Ада слышала звон у кафе. Может, это просто часы?",
        "cards": [
          [
            "Clock3",
            "Café clock",
            "It rings every 15 minutes from 19:00."
          ],
          [
            "BellRing",
            "Ada’s note",
            "I serve tea at 19:10. I hear a bell ten minutes later."
          ]
        ],
        "fix": "В отрицании с the clock используй doesn’t и начальную форму глагола. Назови время после at."
      },
      {
        "who": 1,
        "story": "Ada saw a red scarf and a long box. The guard knows more.",
        "ru": "Ада заметила красный шарф и длинную коробку. Расспросим проводника.",
        "cards": [
          [
            "UsersRound",
            "Staff scarves",
            "Max wears blue. Ada wears green. Leo wears red."
          ],
          [
            "FileText",
            "Witness",
            "The person in red takes the box away."
          ]
        ],
        "fix": "Начни с Where. Перед именем нужен вспомогательный глагол, после имени — начальная форма take."
      },
      {
        "who": 0,
        "story": "The guard drew the route on my ticket. Which carriage do we need?",
        "ru": "Проводник нарисовал маршрут на моём билете. Какой вагон нам нужен?",
        "cards": [
          [
            "TrainFront",
            "Train plan",
            ""
          ],
          [
            "Route",
            "Guard’s route",
            "Start in 5. Go three carriages towards the engine, then one back."
          ]
        ],
        "fix": "Сформулируй команду. Начни с Go, добавь предлог направления и номер вагона."
      },
      {
        "who": 2,
        "story": "The box is in a locked cupboard. We need a member of staff.",
        "ru": "Коробка в запертом шкафу. Нужен кто-то из сотрудников.",
        "cards": [
          [
            "Medal",
            "Blue badges",
            "Ada & Max"
          ],
          [
            "KeyRound",
            "Cupboard keys",
            "Max & Leo"
          ]
        ],
        "fix": "После имени поставь can и начальную форму глагола. Не забудь the перед cupboard."
      },
      {
        "who": 1,
        "story": "Three boxes! One is full of glass stars. Let’s keep that one closed.",
        "ru": "Три коробки! В одной стеклянные звёзды. Её открывать нельзя.",
        "cards": [
          [
            "Star",
            "Blue",
            "Stars · 2 kg"
          ],
          [
            "Star",
            "Green",
            "Stars · 1 kg"
          ],
          [
            "Menu",
            "Red",
            "Stripes · 2 kg"
          ]
        ],
        "fix": "Нужен запрет с Don’t или Do not. Назови цвет перед словом box."
      },
      {
        "who": 2,
        "story": "The red box is empty. There’s a lock on the green one. Let’s hear that bell!",
        "ru": "Красная коробка пуста. На зелёной замок. Осталось услышать звон!",
        "cards": [
          [
            "LockKeyhole",
            "Lock",
            ""
          ],
          [
            "FileText",
            "Two rules",
            "The star comes right after the tree. The moon is not last."
          ]
        ],
        "fix": "Начни с Press. Перечисли три значка по порядку. Перед каждым названием нужен the."
      }
    ],
    "items": [
      [
        "Which friend has a view of the tree?",
        "name  ·  see  ·  the tree  ·  can",
        "Kira can see the tree|Only Kira can see the tree",
        "Сравни номера билетов с местами, откуда видна ёлка. Используй имя и can.",
        "Only seat 14 is on both lists. Kira can see the tree."
      ],
      [
        "These lists show all the tea deliveries. Who delivers tea every day?",
        "the tea  ·  always  ·  name  ·  bring",
        "Ada always brings the tea|Ada always brings tea",
        "Найди имя, которое есть во всех трёх сменах. Покажи регулярность действия с помощью always.",
        "Ada is on all three lists. Always goes before brings."
      ],
      [
        "Does the clock ring when Ada hears the bell? Write a statement with the time.",
        "the clock  ·  ring  ·  at + time (HH:MM)",
        "The clock doesn't ring at 19:20|The clock does not ring at 19:20|The café clock doesn't ring at 19:20|The café clock does not ring at 19:20",
        "Прибавь 10 минут к подаче чая. Сравни результат с двумя ближайшими ударами часов и реши, нужно ли отрицание.",
        "The clock rings at 19:15 and 19:30. Ada hears a different bell at 19:20."
      ],
      [
        "Ask the guard where the person takes the box. Use the person’s name.",
        "take  ·  where  ·  the box  ·  name",
        "Where does Leo take the box",
        "По цвету шарфа установи имя. Спроси, куда этот человек относит коробку. Используй Present Simple.",
        "Leo wears red. In a question, does comes before Leo and take stays in the base form."
      ],
      [
        "Tell the team where to go. Name only the final carriage.",
        "carriage + number  ·  go",
        "Go to carriage three|Go to carriage 3|Go to carriage number three|Go to carriage number 3|Go to the third carriage|Go to the 3rd carriage",
        "Начальный вагон не считается шагом. Сначала двигайся к локомотиву, потом на один вагон обратно.",
        "From 5, go past 4 and 3 to 2. One step back takes you to 3."
      ],
      [
        "You need both a blue badge and a key. Who has permission to open the cupboard?",
        "open  ·  name  ·  can  ·  the cupboard",
        "Max can open the cupboard|Only Max can open the cupboard",
        "Для доступа нужны сразу две вещи. Ищи сотрудника, который есть в обоих списках.",
        "Max is the only person with both a blue badge and a key."
      ],
      [
        "The box with glass weighs 2 kg and has stars on it. Warn Max. Give a negative command.",
        "open  ·  the … box  ·  colour",
        "Don't open the blue box|Do not open the blue box|Max don't open the blue box|Max do not open the blue box",
        "Проверь одновременно вес и рисунок на упаковке. Затем запрети Максу открывать эту коробку.",
        "Two boxes weigh 2 kg, but only the blue one also has stars. Keep it closed!"
      ],
      [
        "Use each symbol once. Write one command to open the box.",
        "Press the …, then the …, then the …",
        "Press the moon then the tree then the star|Press the moon then the tree and then the star|Press the moon the tree and the star|Press the moon then the tree and the star|Press the moon the tree then the star|Press the moon the tree and then the star|Press the moon then press the tree then press the star|Press the moon then press the tree and then press the star|Press the moon and then the tree and then the star|Press the moon then the tree then press the star|Press the moon then the tree and then press the star",
        "Ёлка и звезда идут подряд именно в таком порядке. Проверь, где останется луна, если начать с ёлки.",
        "The tree and star stay together. The moon can’t be last, so it comes first. The lock clicks open!"
      ]
    ]
  },
  {
    "title": "A message from Rose",
    "module": "1–2",
    "voice": 0,
    "story": "Someone has our lantern. Read this message and find the right person.",
    "ru": "У кого-то наш фонарь. Прочитай сообщение и найди этого человека.",
    "rule": "Read Rose’s message. Give short answers.",
    "tip": "Прочитай сообщение Роуз. Дай короткий ответ по тексту.",
    "win": "Rose hands us a silver lantern. There’s a timetable inside!",
    "text": [
      "Hi Kira! My name is Rose Hill. My brother Ben and I are twelve. We’re twins. Our cousin Lucy is eleven. Our mum’s sister, Anna, is Lucy’s mum.",
      "Ben and I are from London. Lucy lives in Madrid and her nationality is Spanish. All three of us have brown hair. Mine is curly, but Ben and Lucy have straight hair.",
      "Look for us in carriage six. Lucy has a green bag. Ben has a red one. My bag is the colour of Ben’s, but it has a silver star on it. The lantern is in my bag. See you soon!"
    ],
    "doc": "Rose’s message",
    "items": [
      [
        "Who wrote the message? Give the full name.",
        "First name + surname",
        "Rose Hill",
        "Нужны имя автора и фамилия в начале сообщения.",
        "The greeting names Kira, but Rose Hill writes the message."
      ],
      [
        "How old is the writer’s brother?",
        "Age in years",
        "12|twelve|twelve years old|12 years old",
        "Найди брата рассказчицы. Какой возраст указали для них обоих?",
        "Ben and Rose are twins. Both are twelve."
      ],
      [
        "What is Anna’s relationship to Rose?",
        "One family word",
        "aunt|her aunt|Rose's aunt|an aunt|auntie",
        "Проследи родство от мамы Роуз к маме Люси.",
        "Anna is Rose’s mother’s sister, so she is Rose’s aunt."
      ],
      [
        "Which city is the youngest child’s home?",
        "City",
        "Madrid",
        "Сравни возрасты троих и найди город младшего ребёнка.",
        "Lucy is eleven, the youngest of the three. She lives in Madrid."
      ],
      [
        "Which two children have straight hair?",
        "Two first names",
        "Ben and Lucy|Lucy and Ben|Ben Lucy|Lucy Ben|Ben & Lucy|Lucy & Ben",
        "К кому относится mine? Нужны двое других ребят.",
        "Rose has curly hair. Ben and Lucy have straight hair."
      ],
      [
        "Where must Kira look for the three children?",
        "Carriage + number",
        "carriage six|carriage 6|carriage number six|carriage number 6|in carriage six|in carriage 6",
        "Укажи тип места в поезде и его номер.",
        "Rose asks Kira to look in carriage six."
      ],
      [
        "What colour is the bag with the lantern?",
        "One colour",
        "red",
        "Фонарь у Роуз. Её сумка того же цвета, что и сумка брата.",
        "Ben’s bag is red. Rose’s bag is the same colour."
      ],
      [
        "Two bags are the same colour. What special mark is on the right one?",
        "Colour + shape",
        "silver star|a silver star|the silver star",
        "Найди отличие сумки с фонарём. Назови цвет и форму знака.",
        "The silver star tells you which red bag is Rose’s."
      ]
    ]
  },
  {
    "title": "The last connection",
    "module": "2–3",
    "voice": 2,
    "story": "We need a key for the lantern. The train only stops for half an hour!",
    "ru": "Нам нужен ключ от фонаря. Поезд стоит всего полчаса!",
    "rule": "Use the timetable and the note. Write times as HH:MM.",
    "tip": "Сверь расписание с запиской. Время пиши цифрами в 24-часовом формате.",
    "doc": "Snowbridge station",
    "win": "We have the key! One last note is hidden under the lantern.",
    "text": [
      "The Midnight Express arrives at 21:10 and leaves at 21:40. Be back on the platform five minutes before it leaves.",
      "The key is at the post office, opposite the bakery. Go straight on from the station. Take the second left, just after the bank. The walk takes ten minutes each way.",
      "Bus 4 leaves the station at 21:12. Bus 7 leaves at 21:18. Both take five minutes to get to the post office. There is no bus back. Collecting the key takes five minutes. The post office closes at 21:25."
    ],
    "items": [
      [
        "How long does the train stay at Snowbridge?",
        "Number of minutes",
        "30|thirty|30 minutes|thirty minutes|half an hour",
        "Вычти время прибытия из времени отправления.",
        "From 21:10 to 21:40 is 30 minutes."
      ],
      [
        "What is the latest time to be back on the platform?",
        "HH:MM",
        "21:35",
        "Вернись за пять минут до отправления. Вычти их из времени поезда.",
        "21:40 minus five minutes gives 21:35."
      ],
      [
        "What shop is across the street from the place with the key?",
        "Shop name",
        "bakery|the bakery|baker's|the baker's",
        "Найди место с ключом. Across the street from здесь означает opposite.",
        "The post office is opposite the bakery."
      ],
      [
        "Which turn do the friends take on the way to the post office?",
        "Ordinal number + direction",
        "second left|the second left|2nd left|the 2nd left",
        "Напиши, какой по счёту поворот и в какую сторону.",
        "From the station they take the second left, just past the bank."
      ],
      [
        "If they leave on foot at 21:10, when do they reach the post office?",
        "HH:MM",
        "21:20",
        "Для пути пешком возьми время только в одну сторону.",
        "21:10 plus the ten-minute walk is 21:20."
      ],
      [
        "Which bus lets them finish collecting the key before the post office closes?",
        "Bus number",
        "4|four|bus 4|bus four|number 4|number four",
        "К отправлению каждого автобуса прибавь поездку и получение ключа. Сравни с закрытием почты.",
        "With Bus 4, they have the key at 21:22. With Bus 7, they need until 21:28."
      ],
      [
        "They take the earlier bus and collect the key at once. When can they start walking back?",
        "HH:MM",
        "21:22",
        "Сложи время отправления раннего автобуса, поездки и получения ключа.",
        "The bus arrives at 21:17. Five more minutes take them to 21:22."
      ],
      [
        "They take the earlier bus, collect the key and walk straight back. How many minutes early are they for the platform deadline?",
        "Number of minutes",
        "3|three|3 minutes|three minutes",
        "Время возвращения сравни с крайним сроком на платформе. Учти обратную дорогу пешком.",
        "They get back at 21:32. That is three minutes before 21:35."
      ]
    ]
  },
  {
    "title": "The midnight signal",
    "module": "1–4",
    "voice": 1,
    "story": "The lantern needs a signal. Let’s work out who does what before midnight.",
    "ru": "Фонарю нужен сигнал. Выясним, кто за что отвечает перед полуночью.",
    "rule": "Read the final note. Use the clues to complete the plan.",
    "tip": "Сопоставь роли, программы и время в последней записке. Дай короткие ответы.",
    "doc": "31 December • On board",
    "win": "The lantern shines. The train rolls into town just in time for New Year!",
    "text": [
      "Every New Year’s Eve our train shows three TV programmes. The cartoon starts at 22:45 and lasts 30 minutes. The quiz show is next. It ends at 23:45. Then the news is on for ten minutes. There are no breaks.",
      "Kira always watches the cartoon. Sofia loves questions and watches only the quiz show. Misha never watches TV. He checks the lantern when Sofia’s programme starts.",
      "Tonight the cartoon fan has the key. The quiz fan takes it to Misha as soon as the quiz ends. He turns the key when the news ends. Five minutes later the train lights up!"
    ],
    "items": [
      [
        "Which programme is on at eleven o’clock at night?",
        "Programme type",
        "cartoon|the cartoon|a cartoon",
        "Проверь, какая передача уже началась и ещё не закончилась в 23:00.",
        "The cartoon runs from 22:45 to 23:15."
      ],
      [
        "Who has the key at the start of the evening?",
        "First name",
        "Kira",
        "Выясни, кто любит первую программу, и сверь с последним абзацем.",
        "The cartoon fan has the key. Kira always watches the cartoon."
      ],
      [
        "Which programme does the person who delivers the key watch?",
        "Programme type",
        "quiz show|the quiz show|a quiz show|quiz|the quiz",
        "Кто относит ключ? Найди программу этого человека.",
        "Sofia takes the key to Misha. She watches the quiz show."
      ],
      [
        "When does Misha check the lantern?",
        "HH:MM",
        "23:15",
        "Фонарь проверяют в начале второй программы. Прибавь к началу первой её длительность.",
        "The cartoon ends at 23:15. The quiz starts immediately."
      ],
      [
        "How long is Sofia’s programme?",
        "Number of minutes",
        "30|thirty|30 minutes|thirty minutes|half an hour",
        "Вычти начало викторины из времени её окончания.",
        "The quiz runs from 23:15 to 23:45. That is 30 minutes."
      ],
      [
        "Who receives the key at 23:45?",
        "First name",
        "Misha",
        "Тебе нужен получатель ключа. Найди действие сразу после викторины.",
        "Sofia takes the key to Misha when the quiz ends."
      ],
      [
        "When does the person who never watches TV turn the key?",
        "HH:MM",
        "23:55",
        "Прибавь к окончанию викторины длительность выпуска новостей.",
        "The news begins at 23:45 and ends ten minutes later."
      ],
      [
        "What time is it when the whole train lights up?",
        "HH:MM or one word",
        "00:00|24:00|midnight|0:00",
        "Отсчитай пять минут от поворота ключа и учти смену суток.",
        "Five minutes after 23:55, it’s midnight. Happy New Year!"
      ]
    ]
  }
];
