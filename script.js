// CALISTHENICS HUB v3.1 — Full languages + Rep logger + Energy rating + Better rest timer

const weeklyPlan = [
  {title:"Push + Core",type:"workout",description:"Build pushing strength and improve core control.",advice:"Focus on controlled push-ups. Quality matters more than speed.",tasks:[{id:"pushups",name:"Push-ups",detail:"3 sets × 8–12 reps"},{id:"pike",name:"Pike Push-ups",detail:"2 sets × 5–8 reps"},{id:"incline",name:"Incline Push-ups",detail:"2 sets × 8–10 reps"},{id:"plank",name:"Plank",detail:"2 sets × 20–30 seconds",timed:true},{id:"deadbugs",name:"Dead Bugs",detail:"2 sets × 8 each side"}]},
  {title:"Pull + Grip",type:"workout",description:"Work on pulling strength and grip control.",advice:"Use controlled movements. Don't swing or force your pull-ups.",tasks:[{id:"pullups",name:"Pull-ups",detail:"3 sets × 2–4 reps"},{id:"chinups",name:"Chin-ups",detail:"2 sets × 2–4 reps"},{id:"scapular",name:"Scapular Pull-ups",detail:"2 sets × 6–8 reps"},{id:"hang",name:"Dead Hang",detail:"2 sets × 10–20 seconds",timed:true}]},
  {title:"Recovery Day",type:"recovery",description:"Give your muscles time to recover.",advice:"Take it easy today. A comfortable walk and gentle mobility are enough. Rest is part of training.",tasks:[{id:"walk",name:"Optional easy walk",detail:"10–20 minutes, comfortable pace"},{id:"mobility",name:"Gentle mobility",detail:"5 minutes, no painful stretching"},{id:"water",name:"Drink water regularly",detail:"Stay comfortably hydrated"}]},
  {title:"Legs + Core",type:"workout",description:"Build lower-body strength and stability.",advice:"Keep your movements controlled and use a comfortable range of motion.",tasks:[{id:"squats",name:"Bodyweight Squats",detail:"3 sets × 12 reps"},{id:"lunges",name:"Reverse Lunges",detail:"2 sets × 8 each leg"},{id:"bridges",name:"Glute Bridges",detail:"3 sets × 12 reps"},{id:"calf",name:"Calf Raises",detail:"2 sets × 15 reps"},{id:"sideplank",name:"Side Plank",detail:"2 sets × 15–20 seconds each side",timed:true}]},
  {title:"Recovery Day",type:"recovery",description:"Recovery helps you return feeling ready.",advice:"No hard workout today. Relax, eat regular meals and get enough sleep.",tasks:[{id:"walk2",name:"Optional easy walk",detail:"10–20 minutes"},{id:"mobility2",name:"Gentle mobility",detail:"5 minutes"},{id:"rest2",name:"Recovery check",detail:"Notice how your body feels"}]},
  {title:"Skills + Full Body",type:"workout",description:"Practice beginner-friendly calisthenics skills.",advice:"Practice skills while fresh. Use a clear space and stable supports. Don't force difficult positions.",tasks:[{id:"handstand",name:"Wall-supported handstand practice",detail:"2 × 10–15 seconds, with suitable supervision",timed:true},{id:"lsit",name:"Tuck L-sit progression",detail:"3 × 5–10 seconds, on stable supports",timed:true},{id:"hollow",name:"Hollow Body Hold",detail:"2 × 15–20 seconds",timed:true},{id:"push2",name:"Push-ups",detail:"2 sets × 8 reps"},{id:"squats2",name:"Bodyweight Squats",detail:"2 sets × 12 reps"}]},
  {title:"Rest Day",type:"rest",description:"A full rest day. No workout is required.",advice:"Enjoy your day. Recovery, sleep and regular meals help support your progress.",tasks:[{id:"restday",name:"Take a proper rest",detail:"No planned workout today"},{id:"sleep",name:"Get enough sleep",detail:"Give yourself time to recharge"}]}
];

const STORAGE_KEY="calisthenicsHubData", SETTINGS_KEY="calisthenicsHubSettings";

const translations={
 en:{workspace:"WORKSPACE",navHome:"Overview",navWorkouts:"Workouts",navProgress:"Progress",navProfile:"My profile",preferences:"PREFERENCES",navSettings:"Settings",stayConsistent:"Stay consistent",smallSteps:"Small steps build strength.",personalSpace:"Personal space",systemOnline:"SYSTEM ONLINE",personalTraining:"YOUR PERSONAL TRAINING SPACE",welcome:"Welcome back,",welcomeSub:"Build strength through consistency. One session at a time.",today:"TODAY",yourDay:"YOUR DAY",workoutsDone:"WORKOUTS DONE",currentStreak:"CURRENT STREAK",journeyDay:"of your journey",completedSessions:"completed sessions",keepMomentum:"Keep your momentum",todaysProgram:"TODAY'S PROGRAM",dailyProgress:"Daily progress",todaysAdvice:"Today's advice",yourRoutine:"YOUR ROUTINE",thisWeek:"This week",weeklyConsistency:"Weekly consistency",voiceAssistant:"VOICE ASSISTANT",workoutCoach:"Workout coach",coachDescription:"Get spoken guidance through today's exercise list.",start:"Start",next:"Next",rest60:"60 sec rest",stop:"Stop",coachReady:"Your coach is ready.",yourJourney:"YOUR JOURNEY",recentActivity:"Recent activity",viewAll:"View all ↗",dailyReminder:"DAILY REMINDER",trainingLibrary:"TRAINING LIBRARY",workoutLibrary:"Workout library",librarySub:"Explore your weekly plan and learn the movements.",movementGuide:"MOVEMENT GUIDE",exerciseBasics:"Exercise basics",progressTitle:"Progress overview",progressSub:"A record of your consistency, not a competition.",completedWorkouts:"COMPLETED WORKOUTS",activeStreak:"ACTIVE STREAK",daysTracked:"DAYS TRACKED",history:"HISTORY",allActivity:"All activity",myProfile:"My profile",profileSub:"Your training space, your pace.",calisthenicsAthlete:"Calisthenics athlete",displayName:"Display name",experience:"Experience level",beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced",saveProfile:"Save profile",settingsTitle:"Settings",settingsSub:"Make the hub feel like yours.",appearance:"Appearance",appearanceSub:"Choose a comfortable theme.",darkMode:"Dark mode",lightMode:"Light mode",language:"Language",languageSub:"Choose your app language.",dataStorage:"Progress storage",storageSub:"Your progress is stored on this device.",localStorage:"Local storage",footerLine:"CONSISTENCY OVER PERFECTION.",complete:"COMPLETE TODAY'S PLAN",saved:"TODAY'S PLAN SAVED ✓",needTasks:"Check off all your tasks before completing the workout.",savedMessage:"Your progress has been saved successfully!",profileSaved:"Profile saved.",inProgress:"IN PROGRESS",workoutCompleted:"WORKOUT COMPLETED ✓",recoveryCompleted:"RECOVERY COMPLETED ✓",journeyStarts:"Your journey starts today!",workout:"WORKOUT",recovery:"RECOVERY",rest:"REST",defaultVoice:"Default device voice",noExercises:"There are no scheduled workout exercises today.",restDayMessage:"Today is a recovery or rest day. Let your body recover.",finishedMessage:"Great work. You have reached the end of today's exercise list.",restMessage:"Rest time. Take a comfortable break. Sixty seconds.",tenSeconds:"Ten seconds remaining.",restOver:"Rest is over. Continue when you are ready.",coachStopped:"Coach stopped. Take your time.",speechUnsupported:"Speech is not supported by this browser.",todayLabel:"Today",day:"Day",days:"days",training:"Training",recoveryLabel:"Recovery",restLabel:"Rest",noHistory:"Your journey starts today!",guidePush:"A controlled pushing movement. Keep your body in a steady line and use a comfortable range.",guidePull:"Use a secure bar and controlled motion. Avoid swinging or forcing repetitions.",guideSquat:"Keep feet stable and move through a comfortable range. Stop if anything hurts.",guidePlank:"Keep your trunk steady and breathe normally. Choose a manageable hold.",guideMobility:"Move gently and comfortably. Never force a stretch."},
 uz:{workspace:"ISH MAYDONI",navHome:"Bosh sahifa",navWorkouts:"Mashqlar",navProgress:"Natijalar",navProfile:"Profilim",preferences:"SOZLAMALAR",navSettings:"Sozlamalar",stayConsistent:"Muntazam bo‘l",smallSteps:"Kichik qadamlar kuch beradi.",personalSpace:"Shaxsiy sahifa",systemOnline:"TIZIM ISHLAYAPTI",personalTraining:"SHAXSIY MASHG‘ULOT MAYDONING",welcome:"Qaytganing bilan,",welcomeSub:"Muntazamlik orqali kuchni rivojlantir. Har safar bir mashg‘ulot.",today:"BUGUN",yourDay:"SENING KUNING",workoutsDone:"BAJARILGAN MASHQLAR",currentStreak:"KETMA-KETLIK",journeyDay:"umumiy yo‘ling",completedSessions:"yakunlangan mashg‘ulot",keepMomentum:"Davom et",todaysProgram:"BUGUNGI DASTUR",dailyProgress:"Kunlik natija",todaysAdvice:"Bugungi maslahat",yourRoutine:"SENING REJANG",thisWeek:"Bu hafta",weeklyConsistency:"Haftalik muntazamlik",voiceAssistant:"OVOZLI YORDAMCHI",workoutCoach:"Mashg‘ulot murabbiyi",coachDescription:"Bugungi mashqlarni ovozli ko‘rsatmalar bilan bajar.",start:"Boshlash",next:"Keyingisi",rest60:"60 soniya dam",stop:"To‘xtatish",coachReady:"Murabbiy tayyor.",yourJourney:"SENING YO‘LING",recentActivity:"So‘nggi faollik",viewAll:"Barchasi ↗",dailyReminder:"KUNLIK ESLATMA",trainingLibrary:"MASHQLAR KUTUBXONASI",workoutLibrary:"Mashqlar kutubxonasi",librarySub:"Haftalik rejangni ko‘r va mashqlar bilan tanish.",movementGuide:"MASHQ QO‘LLANMASI",exerciseBasics:"Asosiy mashqlar",progressTitle:"Natijalar",progressSub:"Bu musobaqa emas, muntazamliging tarixi.",completedWorkouts:"BAJARILGAN MASHQLAR",activeStreak:"KETMA-KET KUNLAR",daysTracked:"KUZATILGAN KUNLAR",history:"TARIX",allActivity:"Barcha faollik",myProfile:"Mening profilim",profileSub:"Sening mashg‘ulot maydoning, sening sur’ating.",calisthenicsAthlete:"Calisthenics sportchisi",displayName:"Ko‘rinadigan ism",experience:"Tajriba darajasi",beginner:"Boshlovchi",intermediate:"O‘rta",advanced:"Yuqori",saveProfile:"Profilni saqlash",settingsTitle:"Sozlamalar",settingsSub:"Ilovani o‘zingga mosla.",appearance:"Ko‘rinish",appearanceSub:"O‘zingga qulay mavzuni tanla.",darkMode:"Qorong‘i rejim",lightMode:"Yorug‘ rejim",language:"Til",languageSub:"Ilova tilini tanla.",dataStorage:"Ma’lumotlar saqlanishi",storageSub:"Natijalaring shu qurilmada saqlanadi.",localStorage:"Mahalliy xotira",footerLine:"MUKAMMALLIK EMAS, MUNTazamLIK.",complete:"BUGUNGI REJANI YAKUNLASH",saved:"BUGUNGI REJA SAQLANDI ✓",needTasks:"Mashg‘ulotni yakunlashdan oldin barcha vazifalarni belgila.",savedMessage:"Natijalaring muvaffaqiyatli saqlandi!",profileSaved:"Profil saqlandi.",inProgress:"JARAYONDA",workoutCompleted:"MASHG‘ULOT BAJARILDI ✓",recoveryCompleted:"TIKLANISH BAJARILDI ✓",journeyStarts:"Sening yo‘ling bugun boshlanadi!",workout:"MASHG‘ULOT",recovery:"TIKLANISH",rest:"DAM OLISH",defaultVoice:"Qurilmaning standart ovozi",noExercises:"Bugun rejalashtirilgan mashqlar yo‘q.",restDayMessage:"Bugun tiklanish yoki dam olish kuni. Tanangga dam ber.",finishedMessage:"Ajoyib! Bugungi mashqlar ro‘yxati tugadi.",restMessage:"Dam olish vaqti. 60 soniya qulay dam ol.",tenSeconds:"Yana 10 soniya qoldi.",restOver:"Dam tugadi. Tayyor bo‘lsang davom et.",coachStopped:"Murabbiy to‘xtatildi.",speechUnsupported:"Brauzer ovozli nutqni qo‘llamaydi.",todayLabel:"Bugun",day:"Kun",days:"kun",training:"Mashg‘ulot",recoveryLabel:"Tiklanish",restLabel:"Dam",noHistory:"Sening yo‘ling bugun boshlanadi!",guidePush:"Nazoratli itarish harakati. Gavdani bir chiziqda tut va o‘zingga qulay oraliqda bajar.",guidePull:"Mustahkam turnikdan foydalan. Tebranma va takrorlarni majburlab bajarishga urinma.",guideSquat:"Oyoqlarni barqaror tut va qulay oraliqda harakatlan. Og‘riq bo‘lsa to‘xta.",guidePlank:"Gavdani barqaror tut va odatdagidek nafas ol. O‘zingga mos vaqtni tanla.",guideMobility:"Yengil va qulay harakatlan. Cho‘zilishni majburlama."},
 ru:{workspace:"РАБОЧАЯ ЗОНА",navHome:"Обзор",navWorkouts:"Тренировки",navProgress:"Прогресс",navProfile:"Мой профиль",preferences:"НАСТРОЙКИ",navSettings:"Настройки",stayConsistent:"Будь последовательным",smallSteps:"Маленькие шаги укрепляют силу.",personalSpace:"Личное пространство",systemOnline:"СИСТЕМА АКТИВНА",personalTraining:"ТВОЁ ЛИЧНОЕ ПРОСТРАНСТВО ТРЕНИРОВОК",welcome:"С возвращением,",welcomeSub:"Развивай силу благодаря регулярности. Одна тренировка за раз.",today:"СЕГОДНЯ",yourDay:"ТВОЙ ДЕНЬ",workoutsDone:"ТРЕНИРОВКИ",currentStreak:"СЕРИЯ",journeyDay:"твоего пути",completedSessions:"завершённых тренировок",keepMomentum:"Продолжай в том же духе",todaysProgram:"ПРОГРАММА НА СЕГОДНЯ",dailyProgress:"Прогресс за день",todaysAdvice:"Совет дня",yourRoutine:"ТВОЙ ПЛАН",thisWeek:"Эта неделя",weeklyConsistency:"Регулярность за неделю",voiceAssistant:"ГОЛОСОВОЙ ПОМОЩНИК",workoutCoach:"Тренер",coachDescription:"Получай голосовые подсказки во время упражнений.",start:"Старт",next:"Далее",rest60:"Отдых 60 сек.",stop:"Стоп",coachReady:"Тренер готов.",yourJourney:"ТВОЙ ПУТЬ",recentActivity:"Последняя активность",viewAll:"Вся история ↗",dailyReminder:"ЕЖЕДНЕВНОЕ НАПОМИНАНИЕ",trainingLibrary:"БИБЛИОТЕКА ТРЕНИРОВОК",workoutLibrary:"Библиотека тренировок",librarySub:"Изучи недельный план и упражнения.",movementGuide:"СПРАВОЧНИК УПРАЖНЕНИЙ",exerciseBasics:"Основные упражнения",progressTitle:"Обзор прогресса",progressSub:"История твоей регулярности, а не соревнование.",completedWorkouts:"ЗАВЕРШЁННЫЕ ТРЕНИРОВКИ",activeStreak:"ТЕКУЩАЯ СЕРИЯ",daysTracked:"ДНЕЙ В ИСТОРИИ",history:"ИСТОРИЯ",allActivity:"Вся активность",myProfile:"Мой профиль",profileSub:"Твои тренировки и твой темп.",calisthenicsAthlete:"Атлет калистеники",displayName:"Отображаемое имя",experience:"Уровень опыта",beginner:"Начальный",intermediate:"Средний",advanced:"Продвинутый",saveProfile:"Сохранить профиль",settingsTitle:"Настройки",settingsSub:"Настрой приложение под себя.",appearance:"Внешний вид",appearanceSub:"Выбери удобную тему.",darkMode:"Тёмная тема",lightMode:"Светлая тема",language:"Язык",languageSub:"Выбери язык приложения.",dataStorage:"Хранение прогресса",storageSub:"Прогресс хранится на этом устройстве.",localStorage:"Локальное хранилище",footerLine:"РЕГУЛЯРНОСТЬ ВАЖНЕЕ СОВЕРШЕНСТВА.",complete:"ЗАВЕРШИТЬ ПЛАН НА СЕГОДНЯ",saved:"ПЛАН НА СЕГОДНЯ СОХРАНЁН ✓",needTasks:"Отметь все задачи перед завершением тренировки.",savedMessage:"Прогресс успешно сохранён!",profileSaved:"Профиль сохранён.",inProgress:"В ПРОЦЕССЕ",workoutCompleted:"ТРЕНИРОВКА ЗАВЕРШЕНА ✓",recoveryCompleted:"ВОССТАНОВЛЕНИЕ ЗАВЕРШЕНО ✓",journeyStarts:"Твой путь начинается сегодня!",workout:"ТРЕНИРОВКА",recovery:"ВОССТАНОВЛЕНИЕ",rest:"ОТДЫХ",defaultVoice:"Голос устройства по умолчанию",noExercises:"На сегодня нет запланированных упражнений.",restDayMessage:"Сегодня день отдыха или восстановления. Дай телу восстановиться.",finishedMessage:"Отличная работа! Список упражнений на сегодня завершён.",restMessage:"Время отдыха. Отдохни 60 секунд.",tenSeconds:"Осталось 10 секунд.",restOver:"Отдых окончен. Продолжай, когда будешь готов.",coachStopped:"Тренер остановлен.",speechUnsupported:"Браузер не поддерживает синтез речи.",todayLabel:"Сегодня",day:"День",days:"дн.",training:"Тренировка",recoveryLabel:"Восстановление",restLabel:"Отдых",noHistory:"Твой путь начинается сегодня!",guidePush:"Контролируемое толкающее движение. Держи тело ровно и используй комфортную амплитуду.",guidePull:"Используй надёжный турник и контролируй движение. Не раскачивайся и не форсируй повторения.",guideSquat:"Устойчиво поставь стопы и двигайся в комфортной амплитуде. Остановись при боли.",guidePlank:"Сохраняй устойчивое положение корпуса и спокойно дыши. Выбирай посильное время.",guideMobility:"Двигайся мягко и комфортно. Не растягивайся через силу."}
};

// Additional translations for every control and generated section.
const extraTranslations = {
  en: {feelingTitle:"How did it feel?",great:"Great",good:"Good",okay:"Okay",tired:"Tired",energyLevel:"Energy level (1–5)",optionalNote:"Optional note (e.g. energy, form, how your body felt)",reps:"reps",timer:"⏱ Timer",restButton:"60s Rest",autoRest:"Auto Rest",on:"On",off:"Off",achievements:"ACHIEVEMENTS",badgesEarned:"Badges earned",backupRestore:"Backup & Restore",backupDescription:"Export or import your progress data.",exportJson:"Export JSON",importJson:"Import JSON",openMenu:"Open menu",toggleTheme:"Toggle theme",exercise:"Exercise",reset:"Reset",pause:"Pause",done:"DONE",go:"GO!",ready:"READY",imported:"Imported! Reloading...",invalidFile:"Invalid file",defaultVoice:"Default device voice",phaseFoundation:"Foundation",phaseStrength:"Strength",phaseSkill:"Skill",focusFoundation:"Technique & Volume",focusStrength:"Building Strength",focusSkill:"Skills & Control",lightWeek:"Light week",phaseAdviceLight:"Light week — reduce volume about 30–40%. Focus on recovery and form.",phaseAdviceFoundation:"Foundation phase: prioritize clean form and consistent volume.",phaseAdviceStrength:"Strength phase: use controlled variations that feel manageable.",phaseAdviceSkill:"Skill phase: practice while fresh. Quality over quantity.",achievement5:"First 5 workouts",achievement10:"10 workouts",achievementStreak7:"7-day streak",achievementWeek:"Full week",week:"Week",phase0:"Foundation",phase1:"Strength",phase2:"Skill",dayNames:"Sun,Mon,Tue,Wed,Thu,Fri,Sat"},
  uz: {feelingTitle:"Mashg‘ulot qanday o‘tdi?",great:"Ajoyib",good:"Yaxshi",okay:"O‘rtacha",tired:"Charchadim",energyLevel:"Quvvat darajasi (1–5)",optionalNote:"Ixtiyoriy izoh (quvvat, texnika yoki o‘zingni qanday his qilganing)",reps:"takror",timer:"⏱ Taymer",restButton:"60 soniya dam",autoRest:"Avtomatik dam",on:"Yoqilgan",off:"O‘chirilgan",achievements:"YUTUQLAR",badgesEarned:"Qo‘lga kiritilgan nishonlar",backupRestore:"Zaxiralash va tiklash",backupDescription:"Natijalaringni eksport yoki import qil.",exportJson:"JSON eksport",importJson:"JSON import",openMenu:"Menyuni ochish",toggleTheme:"Mavzuni almashtirish",exercise:"Mashq",reset:"Qayta boshlash",pause:"Pauza",done:"TUGADI",go:"BOSHLASH",ready:"TAYYOR",imported:"Ma’lumot import qilindi! Qayta yuklanmoqda...",invalidFile:"Fayl noto‘g‘ri",defaultVoice:"Qurilmaning standart ovozi",phaseFoundation:"Poydevor",phaseStrength:"Kuch",phaseSkill:"Ko‘nikma",focusFoundation:"Texnika va hajm",focusStrength:"Kuchni rivojlantirish",focusSkill:"Ko‘nikma va nazorat",lightWeek:"Yengil hafta",phaseAdviceLight:"Yengil hafta — mashqlar hajmini taxminan 30–40% kamaytir. Tiklanish va texnikaga e’tibor ber.",phaseAdviceFoundation:"Poydevor bosqichi: to‘g‘ri texnika va muntazamlikka e’tibor ber.",phaseAdviceStrength:"Kuch bosqichi: o‘zingga mos, nazorat qilinadigan mashqlarni bajar.",phaseAdviceSkill:"Ko‘nikma bosqichi: tetik paytingda mashq qil. Sifat miqdordan muhim.",achievement5:"Birinchi 5 mashg‘ulot",achievement10:"10 ta mashg‘ulot",achievementStreak7:"7 kunlik ketma-ketlik",achievementWeek:"To‘liq hafta",week:"Hafta",phase0:"Poydevor bosqichi",phase1:"Kuch bosqichi",phase2:"Ko‘nikma bosqichi",dayNames:"Yak,Dush,Sesh,Chor,Pay,Juma,Shan"},
  ru: {feelingTitle:"Как прошла тренировка?",great:"Отлично",good:"Хорошо",okay:"Нормально",tired:"Устал(а)",energyLevel:"Уровень энергии (1–5)",optionalNote:"Необязательная заметка (энергия, техника, самочувствие)",reps:"повт.",timer:"⏱ Таймер",restButton:"Отдых 60 сек.",autoRest:"Автоотдых",on:"Вкл.",off:"Выкл.",achievements:"ДОСТИЖЕНИЯ",badgesEarned:"Полученные значки",backupRestore:"Резервная копия и восстановление",backupDescription:"Экспортируй или импортируй данные прогресса.",exportJson:"Экспорт JSON",importJson:"Импорт JSON",openMenu:"Открыть меню",toggleTheme:"Сменить тему",exercise:"Упражнение",reset:"Сбросить",pause:"Пауза",done:"ГОТОВО",go:"ВПЕРЁД",ready:"ГОТОВ",imported:"Данные импортированы! Перезагрузка...",invalidFile:"Неверный файл",defaultVoice:"Голос устройства по умолчанию",phaseFoundation:"Основа",phaseStrength:"Сила",phaseSkill:"Навыки",focusFoundation:"Техника и объём",focusStrength:"Развитие силы",focusSkill:"Навыки и контроль",lightWeek:"Лёгкая неделя",phaseAdviceLight:"Лёгкая неделя — уменьши объём примерно на 30–40%. Сосредоточься на восстановлении и технике.",phaseAdviceFoundation:"Этап основы: уделяй внимание правильной технике и регулярности.",phaseAdviceStrength:"Этап силы: используй контролируемые варианты упражнений по силам.",phaseAdviceSkill:"Этап навыков: тренируйся, пока полон сил. Качество важнее количества.",achievement5:"Первые 5 тренировок",achievement10:"10 тренировок",achievementStreak7:"Серия 7 дней",achievementWeek:"Полная неделя",week:"Неделя",phase0:"Этап основы",phase1:"Этап силы",phase2:"Этап навыков",dayNames:"Вс,Пн,Вт,Ср,Чт,Пт,Сб"}
};
Object.keys(extraTranslations).forEach(lang => Object.assign(translations[lang], extraTranslations[lang]));

const localizedPlans = {
  uz: [
    {title:"Itarish + qorin mushaklari",description:"Itarish kuchi va tana markazi nazoratini rivojlantir.",advice:"Push-up mashqlarini nazorat bilan bajar. Tezlikdan ko‘ra to‘g‘ri texnika muhim.",tasks:{pushups:["Otjimaniya","3 set × 8–12 takror"],pike:["Pike otjimaniya","2 set × 5–8 takror"],incline:["Tayanchli otjimaniya","2 set × 8–10 takror"],plank:["Planka","2 set × 20–30 soniya"],deadbugs:["Dead bug","2 set × har tomonga 8 marta"]}},
    {title:"Tortilish + ushlash kuchi",description:"Tortilish kuchi va ushlash nazoratini rivojlantir.",advice:"Harakatlarni nazorat bilan bajar. Tebranma va o‘zingni majburlama.",tasks:{pullups:["Turnikda tortilish","3 set × 2–4 takror"],chinups:["Teskari ushlashda tortilish","2 set × 2–4 takror"],scapular:["Kurak bilan tortilish","2 set × 6–8 takror"],hang:["Turnikda osilib turish","2 set × 10–20 soniya"]}},
    {title:"Tiklanish kuni",description:"Mushaklaring tiklanishi uchun vaqt ber.",advice:"Bugun yengilroq bo‘l. Bemalol yurish va yengil harakatlar yetarli. Dam olish ham mashg‘ulotning bir qismi.",tasks:{walk:["Ixtiyoriy yengil yurish","10–20 daqiqa, qulay sur’atda"],mobility:["Yengil harakatchanlik mashqlari","5 daqiqa, og‘riqsiz"],water:["Suv ichib tur","Organizmni yetarli suv bilan ta’minla"]}},
    {title:"Oyoqlar + qorin mushaklari",description:"Oyoq kuchi va tana barqarorligini rivojlantir.",advice:"Harakatlarni nazorat bilan, o‘zingga qulay amplitudada bajar.",tasks:{squats:["O‘z vaznida o‘tirib-turish","3 set × 12 takror"],lunges:["Orqaga qadamli o‘tirish","2 set × har oyoqqa 8 marta"],bridges:["Dumba ko‘tarish","3 set × 12 takror"],calf:["Oyoq uchiga ko‘tarilish","2 set × 15 takror"],sideplank:["Yon planka","2 set × har tomonga 15–20 soniya"]}},
    {title:"Tiklanish kuni",description:"Tiklanish keyingi mashg‘ulotga tayyor bo‘lishga yordam beradi.",advice:"Bugun og‘ir mashq qilma. Dam ol, muntazam ovqatlan va yetarlicha uxla.",tasks:{walk2:["Ixtiyoriy yengil yurish","10–20 daqiqa"],mobility2:["Yengil harakatchanlik mashqlari","5 daqiqa"],rest2:["Tiklanishni baholash","Tanangni qanday his qilayotganingni sez"]}},
    {title:"Ko‘nikmalar + butun tana",description:"Boshlovchilar uchun mos kalistenika ko‘nikmalarini mashq qil.",advice:"Ko‘nikmalarni charchamagan paytingda mashq qil. Xavfsiz joy va mustahkam tayanchdan foydalan. Qiyin holatlarni majburlama.",tasks:{handstand:["Devorga tayangan holda qo‘l turishi","2 × 10–15 soniya, zarur nazorat bilan"],lsit:["Bukilgan oyoqda L-sit bosqichi","3 × 5–10 soniya, mustahkam tayanchda"],hollow:["Hollow holatida ushlash","2 × 15–20 soniya"],push2:["Otjimaniya","2 set × 8 takror"],squats2:["O‘z vaznida o‘tirib-turish","2 set × 12 takror"]}},
    {title:"Dam olish kuni",description:"To‘liq dam olish kuni. Mashq bajarish shart emas.",advice:"Kuningdan zavqlan. Tiklanish, uyqu va muntazam ovqatlanish rivojlanishingni qo‘llab-quvvatlaydi.",tasks:{restday:["Yaxshilab dam ol","Bugun rejalashtirilgan mashq yo‘q"],sleep:["Yetarlicha uxla","Kuch yig‘ish uchun o‘zingga vaqt ber"]}}
  ],
  ru: [
    {title:"Жим + мышцы корпуса",description:"Развивай силу жимовых движений и контроль корпуса.",advice:"Выполняй отжимания подконтрольно. Качество важнее скорости.",tasks:{pushups:["Отжимания","3 подхода × 8–12 повторений"],pike:["Отжимания уголком","2 подхода × 5–8 повторений"],incline:["Отжимания от опоры","2 подхода × 8–10 повторений"],plank:["Планка","2 подхода × 20–30 секунд"],deadbugs:["Мёртвый жук","2 подхода × 8 на каждую сторону"]}},
    {title:"Тяга + сила хвата",description:"Развивай силу тяги и контроль хвата.",advice:"Двигайся подконтрольно. Не раскачивайся и не заставляй себя выполнять повторения.",tasks:{pullups:["Подтягивания","3 подхода × 2–4 повторения"],chinups:["Подтягивания обратным хватом","2 подхода × 2–4 повторения"],scapular:["Подтягивания лопатками","2 подхода × 6–8 повторений"],hang:["Вис на турнике","2 подхода × 10–20 секунд"]}},
    {title:"День восстановления",description:"Дай мышцам время восстановиться.",advice:"Сегодня отдыхай. Спокойной прогулки и мягкой разминки достаточно. Отдых — часть тренировок.",tasks:{walk:["Лёгкая прогулка по желанию","10–20 минут в комфортном темпе"],mobility:["Мягкая суставная разминка","5 минут, без болезненной растяжки"],water:["Регулярно пей воду","Поддерживай комфортный уровень гидратации"]}},
    {title:"Ноги + мышцы корпуса",description:"Развивай силу нижней части тела и устойчивость.",advice:"Выполняй движения подконтрольно и в комфортной амплитуде.",tasks:{squats:["Приседания с весом тела","3 подхода × 12 повторений"],lunges:["Обратные выпады","2 подхода × 8 на каждую ногу"],bridges:["Ягодичный мост","3 подхода × 12 повторений"],calf:["Подъёмы на носки","2 подхода × 15 повторений"],sideplank:["Боковая планка","2 подхода × 15–20 секунд на сторону"]}},
    {title:"День восстановления",description:"Восстановление поможет вернуться к занятиям готовым.",advice:"Сегодня без тяжёлой тренировки. Отдыхай, регулярно питайся и высыпайся.",tasks:{walk2:["Лёгкая прогулка по желанию","10–20 минут"],mobility2:["Мягкая суставная разминка","5 минут"],rest2:["Проверь самочувствие","Обрати внимание на ощущения в теле"]}},
    {title:"Навыки + всё тело",description:"Практикуй подходящие новичкам навыки калистеники.",advice:"Практикуй навыки, пока не устал. Выбирай свободное место и устойчивую опору. Не форсируй сложные положения.",tasks:{handstand:["Стойка на руках у стены","2 × 10–15 секунд, при подходящем наблюдении"],lsit:["Подготовка к L-sit с согнутыми ногами","3 × 5–10 секунд на устойчивой опоре"],hollow:["Удержание положения Hollow","2 × 15–20 секунд"],push2:["Отжимания","2 подхода × 8 повторений"],squats2:["Приседания с весом тела","2 подхода × 12 повторений"]}},
    {title:"День отдыха",description:"Полноценный день отдыха. Тренироваться не нужно.",advice:"Наслаждайся днём. Восстановление, сон и регулярное питание поддерживают прогресс.",tasks:{restday:["Полноценно отдохни","Сегодня тренировка не запланирована"],sleep:["Высыпайся","Дай себе время восстановить силы"]}}
  ]
};
function getLocalizedPlan(plan){
  const index=weeklyPlan.indexOf(plan);
  const localized=localizedPlans[settings.language]?.[index];
  if(!localized) return plan;
  return {...plan,...localized,tasks:plan.tasks.map(task=>({...task,...(localized.tasks[task.id]?{name:localized.tasks[task.id][0],detail:localized.tasks[task.id][1]}:{})}))};
}

// Ensure fallback for any missing keys
Object.keys(translations).forEach(lang => {
  if (lang !== "en") {
    Object.keys(translations.en).forEach(key => {
      if (!translations[lang][key]) translations[lang][key] = translations.en[key];
    });
  }
});

let data = { startDate: null, logs: {} };
let settings = { theme: "dark", language: "en", name: "Athlete", level: "beginner", autoRest: false };
let coachIndex = 0;
let restInterval = null;
let remainingRest = 0;
let timerInterval = null;
let timerSeconds = 0;
let timerRunning = false;
let audioCtx = null;

// Load data
try {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) data = JSON.parse(savedData);
  if (!data.startDate || !data.logs) {
    data = { startDate: getToday(), logs: {} };
    saveData();
  }
} catch (e) { data = { startDate: getToday(), logs: {} }; }

try {
  const savedSettings = localStorage.getItem(SETTINGS_KEY);
  if (savedSettings) settings = { ...settings, ...JSON.parse(savedSettings) };
} catch (e) {}

function t(key) {
  const lang = translations[settings.language] || translations.en;
  return lang[key] || translations.en[key] || key;
}

function getToday() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;
}
function formatDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function daysBetween(a, b) {
  const [y1,m1,d1]=a.split("-").map(Number), [y2,m2,d2]=b.split("-").map(Number);
  return Math.round((Date.UTC(y2,m2-1,d2)-Date.UTC(y1,m1-1,d1))/86400000);
}
function saveData(){ try{localStorage.setItem(STORAGE_KEY,JSON.stringify(data))}catch(e){console.error(e)} }
function saveSettings(){ localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings)) }
function getDayNumber(){ return Math.max(1, daysBetween(data.startDate, getToday())+1) }
function getPlanForDate(date){ const offset=daysBetween(data.startDate, formatDate(date)); return offset<0?null:weeklyPlan[offset%7] }
function getPlan(){ return getPlanForDate(new Date(getToday()+"T00:00:00")) }
function getTodayLog(){ return data.logs[getToday()] || {checked:[], completed:false, feeling:null, energy:null, note:"", reps:{}} }
function getTotalWorkouts(){ return Object.values(data.logs).filter(x=>x.completed && x.type==="workout").length }
function getStreak(){
  let count=0, d=new Date(getToday()+"T00:00:00");
  const todayPlan=getPlanForDate(d), todayLog=data.logs[getToday()];
  if(todayPlan?.type==="workout" && (!todayLog || !todayLog.completed)) d.setDate(d.getDate()-1);
  while(true){
    const key=formatDate(d);
    if(key < data.startDate) break;
    const plan=getPlanForDate(d);
    if(!plan) break;
    if(plan.type !== "workout"){ d.setDate(d.getDate()-1); continue }
    const log=data.logs[key];
    if(!log || !log.completed || log.type!=="workout") break;
    count++; d.setDate(d.getDate()-1);
  }
  return count;
}

// ===== PERIODIZATION (3-week blocks) =====
function getWeekNumber() {
  const days = daysBetween(data.startDate, getToday());
  return Math.floor(days / 7) + 1;
}

function getCurrentPhase() {
  const week = getWeekNumber();
  const block = Math.floor((week - 1) / 3); // 0,1,2,3...
  const phaseInBlock = (week - 1) % 3; // 0,1,2
  const phaseType = block % 3; // 0=Foundation, 1=Strength, 2=Skill
  const isLightWeek = phaseInBlock === 2; // 3rd week of every block is lighter/deload-style

  const phases = [
    { name: "Foundation", focus: "Technique & Volume", color: "#a3ff68" },
    { name: "Strength", focus: "Building Strength", color: "#ffcc66" },
    { name: "Skill", focus: "Skills & Control", color: "#66ccff" }
  ];

  return {
    week,
    phaseName: phases[phaseType].name,
    focus: phases[phaseType].focus,
    isLightWeek,
    phaseType,
    weekInBlock: phaseInBlock + 1
  };
}

function getPhaseAdvice(phase) {
  if (phase.isLightWeek) return t("phaseAdviceLight");
  if (phase.phaseType === 0) return t("phaseAdviceFoundation");
  if (phase.phaseType === 1) return t("phaseAdviceStrength");
  return t("phaseAdviceSkill");
}

function applyTranslations(){
  document.documentElement.lang = settings.language;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(t(key) !== key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  document.getElementById("themeSelect").value = settings.theme;
  document.getElementById("languageSelect").value = settings.language;
  document.body.classList.toggle("light", settings.theme==="light");
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content = settings.theme==="light" ? "#f3f6f2" : "#0c100e";
  const autoBtn = document.getElementById("autoRestToggle");
  if(autoBtn) autoBtn.textContent = t("autoRest") + ": " + t(settings.autoRest ? "on" : "off");
  const voice=document.querySelector('#voiceSelect option[value=""]'); if(voice) voice.textContent=t("defaultVoice");
  const note=document.getElementById("dayNote"); if(note) note.placeholder=t("optionalNote");
  const name=document.getElementById("nameInput"); if(name) name.placeholder=t("displayName");
  const timerStart=document.getElementById("timerStartPause"); if(timerStart) timerStart.textContent=timerRunning?t("pause"):t("start");
  const timerReset=document.getElementById("timerReset"); if(timerReset) timerReset.textContent=t("reset");
  const timerStatus=document.getElementById("timer"); if(timerStatus && timerStatus.textContent==="READY") timerStatus.textContent=t("ready");
  const timerName=document.getElementById("timerExerciseName"); if(timerName && timerName.textContent==="Exercise") timerName.textContent=t("exercise");
}

function showPage(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById("page-"+page).classList.add("active");
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active", b.dataset.page===page));
  const labels={home:"navHome",workouts:"navWorkouts",progress:"navProgress",profile:"navProfile",settings:"navSettings"};
  document.getElementById("pageLabel").textContent = "/ " + t(labels[page]||"navHome");
  document.getElementById("sidebar").classList.remove("open");
  if(page==="progress") renderProgressPage();
}

function updateName(){
  const name=settings.name||"Athlete";
  ["welcomeName","sideName","topName","profileDisplayName"].forEach(id=>{
    const el=document.getElementById(id); if(el) el.textContent=name;
  });
  const initial=name.charAt(0).toUpperCase();
  ["sideAvatar","topAvatar","profileAvatar"].forEach(id=>{
    const el=document.getElementById(id); if(el) el.textContent=initial;
  });
}

function renderStats(){
  document.getElementById("dayNumber").textContent = t("day")+" "+getDayNumber();
  document.getElementById("totalWorkouts").textContent = getTotalWorkouts();
  document.getElementById("streak").textContent = getStreak()+" "+t("days");
}

function renderPlan(){
  const rawPlan=getPlan(), plan=getLocalizedPlan(rawPlan), log=getTodayLog();
  const phase = getCurrentPhase();
  document.getElementById("planTitle").textContent = plan.title;
  document.getElementById("planDescription").textContent = plan.description;
  document.getElementById("planBadge").textContent = t(plan.type);
  document.getElementById("dailyAdvice").textContent = plan.advice + " " + getPhaseAdvice(phase);

  const phaseEl = document.getElementById("phaseInfo");
  if (phaseEl) {
    phaseEl.textContent = `${t("week")} ${phase.week} · ${t(["phaseFoundation","phaseStrength","phaseSkill"][phase.phaseType])} · ${t("week")} ${phase.weekInBlock}/3` + (phase.isLightWeek ? ` (${t("lightWeek")})` : "");
    phaseEl.style.color = phase.isLightWeek ? "#ffaa66" : "";
  }

  const list=document.getElementById("taskList");
  list.innerHTML="";
  plan.tasks.forEach(task=>{
    const label=document.createElement("label");
    label.className="task"+(log.checked.includes(task.id)?" done":"");
    const cb=document.createElement("input");
    cb.type="checkbox";
    cb.checked=log.checked.includes(task.id);
    cb.addEventListener("change",()=>updateTask(task.id, cb.checked));

    const detail=document.createElement("span");
    const name=document.createElement("strong");
    const sub=document.createElement("small");
    name.textContent=task.name;
    sub.textContent=task.detail;
    detail.append(name, sub);
    label.append(cb, detail);

    // Rep input for non-timed exercises
    if(!task.timed){
      const repInput=document.createElement("input");
      repInput.type="number";
      repInput.className="rep-input";
      repInput.placeholder=t("reps");
      repInput.min="0";
      repInput.value=log.reps?.[task.id] || "";
      repInput.addEventListener("change", ()=>{
        if(!log.reps) log.reps={};
        log.reps[task.id]=repInput.value;
        data.logs[getToday()]=log;
        saveData();
      });
      label.appendChild(repInput);
    }

    if(task.timed){
      const timerBtn=document.createElement("button");
      timerBtn.type="button";
      timerBtn.className="timer-btn";
      timerBtn.textContent=t("timer");
      timerBtn.addEventListener("click",(e)=>{ e.preventDefault(); e.stopPropagation(); openExerciseTimer(task.name); });
      label.appendChild(timerBtn);
    }
    list.appendChild(label);
  });

  renderProgressBar();
  const completeBtn=document.getElementById("completeButton");
  completeBtn.textContent = log.completed ? t("saved") : t("complete");

  const extras=document.getElementById("completeExtras");
  extras.style.display = log.completed ? "none" : "block";
  if(!log.completed){
    document.querySelectorAll(".feeling-btn").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".energy-btn").forEach(b=>b.classList.remove("active"));
    document.getElementById("dayNote").value = log.note || "";
  }
}

function updateTask(id, checked){
  const date=getToday(), log=getTodayLog();
  if(checked && !log.checked.includes(id)) log.checked.push(id);
  if(!checked) log.checked = log.checked.filter(x=>x!==id);
  log.completed=false;
  log.planTitle=getPlan().title;
  log.type=getPlan().type;
  log.dayNumber=getDayNumber();
  data.logs[date]=log;
  saveData();
  renderPlan(); renderStats(); renderHistory();
}

function renderProgressBar(){
  const plan=getPlan(), log=getTodayLog();
  const pct = plan.tasks.length ? Math.round(log.checked.length / plan.tasks.length * 100) : 0;
  document.getElementById("progressBar").style.width=pct+"%";
  document.getElementById("progressText").textContent=pct+"%";
}

// Feeling & Energy buttons
document.querySelectorAll(".feeling-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".feeling-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
  });
});
document.querySelectorAll(".energy-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".energy-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
  });
});

document.getElementById("completeButton").addEventListener("click",()=>{
  const plan=getPlan(), log=getTodayLog();
  if(plan.type==="workout" && log.checked.length !== plan.tasks.length){
    document.getElementById("saveMessage").textContent = t("needTasks");
    return;
  }
  const feelingBtn=document.querySelector(".feeling-btn.active");
  const energyBtn=document.querySelector(".energy-btn.active");
  log.completed=true;
  log.feeling = feelingBtn ? feelingBtn.dataset.feeling : null;
  log.energy = energyBtn ? energyBtn.dataset.energy : null;
  log.note = document.getElementById("dayNote").value.trim();
  log.planTitle=plan.title;
  log.type=plan.type;
  log.dayNumber=getDayNumber();
  data.logs[getToday()]=log;
  saveData();
  document.getElementById("saveMessage").textContent = t("savedMessage");
  document.getElementById("completeExtras").style.display="none";
  renderPlan(); renderStats(); renderHistory(); renderProgressPage();
});

function getLocalizedHistoryTitle(date, log){
  const dayPlan=getPlanForDate(new Date(date+"T00:00:00"));
  return dayPlan ? getLocalizedPlan(dayPlan).title : (log.planTitle || log.type || "");
}

function renderHistory(){
  const list=document.getElementById("historyList");
  if(!list) return;
  const entries=Object.entries(data.logs).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,5);
  list.innerHTML = entries.length ? entries.map(([date,log])=>{
    const feelingEmoji={great:"😊",good:"🙂",okay:"😐",tired:"😫"}[log.feeling]||"";
    const energy = log.energy ? ` ⚡${log.energy}` : "";
    return `<div class="history-item"><b>${date}</b> — ${getLocalizedHistoryTitle(date,log)} ${feelingEmoji}${energy}<small>${log.note||""}</small></div>`;
  }).join("") : `<p class="muted">${t("noHistory")}</p>`;
}

function renderWeek(){
  const strip=document.getElementById("weekStrip");
  if(!strip) return;
  strip.innerHTML="";
  const today=new Date(getToday()+"T00:00:00");
  for(let i=0;i<7;i++){
    const d=new Date(today); d.setDate(today.getDate()-today.getDay()+i);
    const key=formatDate(d);
    const log=data.logs[key];
    const dayEl=document.createElement("div");
    dayEl.className="week-day"+(key===getToday()?" today":"")+(log?.completed?" done":"");
    const locale=settings.language==="uz"?"uz-UZ":settings.language==="ru"?"ru-RU":"en-US";
    dayEl.innerHTML=`<small>${d.toLocaleDateString(locale,{weekday:"short"})}</small><b>${d.getDate()}</b>`;
    strip.appendChild(dayEl);
  }
  const weekLogs=Object.values(data.logs).filter(l=>l.completed);
  document.getElementById("weekPercent").textContent = Math.min(100, Math.round(weekLogs.length/7*100))+"%";
}

function renderProgressPage(){
  document.getElementById("progressTotal").textContent=getTotalWorkouts();
  document.getElementById("progressStreak").textContent=getStreak();
  document.getElementById("daysTracked").textContent=Object.keys(data.logs).length;
  const full=document.getElementById("fullHistory");
  if(full){
    const entries=Object.entries(data.logs).sort((a,b)=>b[0].localeCompare(a[0]));
    full.innerHTML=entries.length ? entries.map(([date,log])=>{
      const feelingEmoji={great:"😊",good:"🙂",okay:"😐",tired:"😫"}[log.feeling]||"";
      const energy=log.energy?` ⚡${log.energy}`:"";
      return `<div class="history-item"><b>${date}</b> — ${getLocalizedHistoryTitle(date,log)} ${feelingEmoji}${energy}<small>${log.note||""}</small></div>`;
    }).join("") : `<p class="muted">${t("noHistory")}</p>`;
  }
  renderAchievements();
}

function renderAchievements(){
  const container=document.getElementById("achievements");
  if(!container) return;
  const total=getTotalWorkouts(), streak=getStreak();
  const achievements=[
    {id:"first5",icon:"🏅",title:t("achievement5")||"First 5 workouts",unlocked:total>=5},
    {id:"ten",icon:"🔥",title:t("achievement10")||"10 workouts",unlocked:total>=10},
    {id:"streak7",icon:"⚡",title:t("achievementStreak7")||"7-day streak",unlocked:streak>=7},
    {id:"week",icon:"📅",title:t("achievementWeek")||"Full week",unlocked:Object.values(data.logs).filter(l=>l.completed).length>=7}
  ];
  container.innerHTML=achievements.map(a=>`<div class="achievement ${a.unlocked?"unlocked":""}"><div class="badge">${a.icon}</div><strong>${a.title}</strong></div>`).join("");
}

function renderLibrary(){
  const lib=document.getElementById("workoutLibrary");
  if(lib) lib.innerHTML=weeklyPlan.map(raw=>{const plan=getLocalizedPlan(raw);return `<div class="library-card"><h3>${plan.title}</h3><p class="muted">${plan.description}</p><span class="tag">${t(plan.type)}</span></div>`}).join("");
  const guides=document.getElementById("exerciseGuides");
  if(guides){
    guides.innerHTML=`
      <div class="guide-card"><h4>${settings.language==="uz"?"Otjimaniya":settings.language==="ru"?"Отжимания":"Push-ups"}</h4><p>${t("guidePush")}</p></div>
      <div class="guide-card"><h4>${settings.language==="uz"?"Turnikda tortilish":settings.language==="ru"?"Подтягивания":"Pull-ups"}</h4><p>${t("guidePull")}</p></div>
      <div class="guide-card"><h4>${settings.language==="uz"?"O‘tirib-turish":settings.language==="ru"?"Приседания":"Squats"}</h4><p>${t("guideSquat")}</p></div>
      <div class="guide-card"><h4>${settings.language==="uz"?"Planka":settings.language==="ru"?"Планка":"Plank"}</h4><p>${t("guidePlank")}</p></div>
      <div class="guide-card"><h4>${settings.language==="uz"?"Harakatchanlik":settings.language==="ru"?"Подвижность":"Mobility"}</h4><p>${t("guideMobility")}</p></div>`;
  }
}

// Voice coach
function loadVoices(){
  const select=document.getElementById("voiceSelect");
  if(!select || !("speechSynthesis" in window)) return;
  const voices=speechSynthesis.getVoices();
  select.innerHTML=`<option value="">${t("defaultVoice")}</option>`;
  voices.forEach((v,i)=>{
    const opt=document.createElement("option");
    opt.value=i; opt.textContent=`${v.name} (${v.lang})`;
    select.appendChild(opt);
  });
}
function speak(text){
  if(!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  const select=document.getElementById("voiceSelect");
  const voices=speechSynthesis.getVoices();
  if(select.value && voices[select.value]) u.voice=voices[select.value];
  u.lang = settings.language==="uz"?"uz-UZ":settings.language==="ru"?"ru-RU":"en-US";
  speechSynthesis.speak(u);
}
function startCoach(){
  const plan=getLocalizedPlan(getPlan());
  if(!plan.tasks.length){ document.getElementById("coachMessage").textContent=t("noExercises"); return }
  coachIndex=0; speakTask();
}
function speakTask(){
  const plan=getLocalizedPlan(getPlan());
  if(coachIndex >= plan.tasks.length){
    document.getElementById("coachMessage").textContent=t("finishedMessage");
    document.getElementById("timer").textContent=t("done");
    return;
  }
  const task=plan.tasks[coachIndex];
  document.getElementById("coachMessage").textContent=task.name+" — "+task.detail;
  document.getElementById("timer").textContent=t("go");
  speak(task.name+". "+task.detail);
  if(settings.autoRest) setTimeout(startRest, 800);
}
function nextExercise(){ coachIndex++; speakTask(); }
function playBeep(){
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    const osc=audioCtx.createOscillator();
    const gain=audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.frequency.value=800; gain.gain.value=0.1;
    osc.start(); osc.stop(audioCtx.currentTime+0.15);
  }catch(e){}
}
function startRest(){
  if(restInterval) clearInterval(restInterval);
  remainingRest=60;
  document.getElementById("timer").textContent=remainingRest;
  document.getElementById("coachMessage").textContent=t("restMessage");
  restInterval=setInterval(()=>{
    remainingRest--;
    document.getElementById("timer").textContent=remainingRest;
    if(remainingRest===10) speak(t("tenSeconds"));
    if(remainingRest<=0){
      clearInterval(restInterval); restInterval=null;
      document.getElementById("timer").textContent=t("go");
      speak(t("restOver"));
      playBeep();
    }
  },1000);
}
function stopCoach(){
  if(restInterval) clearInterval(restInterval);
  restInterval=null; remainingRest=0;
  if("speechSynthesis" in window) speechSynthesis.cancel();
  document.getElementById("timer").textContent=t("ready");
  document.getElementById("coachMessage").textContent=t("coachStopped");
}

// Exercise timer
function openExerciseTimer(name){
  document.getElementById("timerExerciseName").textContent=name;
  document.getElementById("exerciseTimer").classList.remove("hidden");
  resetTimer();
}
function updateTimerDisplay(){
  const m=String(Math.floor(timerSeconds/60)).padStart(2,"0");
  const s=String(timerSeconds%60).padStart(2,"0");
  document.getElementById("bigTimerDisplay").textContent=`${m}:${s}`;
}
function startPauseTimer(){
  const btn=document.getElementById("timerStartPause");
  if(timerRunning){ clearInterval(timerInterval); timerRunning=false; btn.textContent=t("start"); }
  else{
    timerRunning=true; btn.textContent=t("pause");
    timerInterval=setInterval(()=>{ timerSeconds++; updateTimerDisplay(); },1000);
  }
}
function resetTimer(){
  clearInterval(timerInterval); timerRunning=false; timerSeconds=0;
  updateTimerDisplay(); document.getElementById("timerStartPause").textContent=t("start");
}
document.getElementById("closeTimer").addEventListener("click",()=>{
  document.getElementById("exerciseTimer").classList.add("hidden"); resetTimer();
});
document.getElementById("timerStartPause").addEventListener("click", startPauseTimer);
document.getElementById("timerReset").addEventListener("click", resetTimer);

// Auto rest toggle
document.getElementById("autoRestToggle").addEventListener("click",()=>{
  settings.autoRest = !settings.autoRest;
  saveSettings();
  applyTranslations();
});

// Export / Import
document.getElementById("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({data,settings},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download=`calisthenics-hub-backup-${getToday()}.json`; a.click();
  URL.revokeObjectURL(url);
});
document.getElementById("importBtn").addEventListener("click",()=>document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change",e=>{
  const file=e.target.files[0]; if(!file) return;
  const reader=new FileReader();
  reader.onload=ev=>{
    try{
      const imported=JSON.parse(ev.target.result);
      if(imported.data) data=imported.data;
      if(imported.settings) settings={...settings,...imported.settings};
      saveData(); saveSettings();
      alert(t("imported")); location.reload();
    }catch(err){ alert(t("invalidFile")); }
  };
  reader.readAsText(file);
});

// Events
document.getElementById("startCoach").addEventListener("click", startCoach);
document.getElementById("nextExercise").addEventListener("click", nextExercise);
document.getElementById("restButton").addEventListener("click", startRest);
document.getElementById("stopCoach").addEventListener("click", stopCoach);
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("themeToggle").addEventListener("click",()=>{
  settings.theme=settings.theme==="dark"?"light":"dark"; saveSettings(); applyTranslations();
});
document.getElementById("themeSelect").addEventListener("change",e=>{ settings.theme=e.target.value; saveSettings(); applyTranslations(); });
document.getElementById("languageSelect").addEventListener("change",e=>{
  settings.language=e.target.value; saveSettings(); applyTranslations();
  const dateEl=document.getElementById("todayDate"); if(dateEl) dateEl.textContent=new Intl.DateTimeFormat(settings.language==="uz"?"uz-UZ":settings.language==="ru"?"ru-RU":"en-US",{weekday:"short",month:"short",day:"numeric"}).format(new Date());
  renderPlan(); renderStats(); renderHistory(); renderWeek(); renderLibrary(); renderProgressPage(); loadVoices();
});
document.getElementById("saveProfile").addEventListener("click",()=>{
  settings.name=document.getElementById("nameInput").value.trim()||"Athlete";
  settings.level=document.getElementById("levelInput").value;
  saveSettings(); updateName();
  document.getElementById("profileMessage").textContent=t("profileSaved");
});

function init(){
  document.getElementById("todayDate").textContent=new Intl.DateTimeFormat(
    settings.language==="uz"?"uz-UZ":settings.language==="ru"?"ru-RU":"en-US",
    {weekday:"short",month:"short",day:"numeric"}
  ).format(new Date());
  document.getElementById("nameInput").value=settings.name;
  document.getElementById("levelInput").value=settings.level;
  updateName(); applyTranslations();
  renderPlan(); renderStats(); renderHistory(); renderWeek(); renderLibrary(); renderProgressPage();
  if("speechSynthesis" in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
}
init();
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.warn));
