// Settings: put only PUBLIC contacts here (never phone or home address).
const CONTACT_EMAIL = "";   // e.g. "name@gmail.com"
const LINKEDIN_URL  = "https://www.linkedin.com/search/results/all/?keywords=nursapa%20zhanel&origin=GLOBAL_SEARCH_HEADER";

const T = {
ru:{title:"Zhanel Nursapa — личный сайт",desc:"Личный сайт Жанель Нурсапа, студентки КБТУ (Информационные системы)",skip:"К содержимому",
n_home:"Главная",n_about:"Обо мне",n_edu:"Образование",n_skills:"Навыки",n_port:"Портфолио",n_hob:"Хобби",n_ach:"Достижения",n_plans:"Планы",n_contact:"Контакты",
hero_role:"Студентка КБТУ · Информационные системы",hero:"Создаю полезные цифровые проекты, играю на фортепиано и люблю дарить подарки.",cta:"Познакомиться",
photo_alt:"Жанель с букетом розовых роз, лицо закрыто телефоном",
about:"Привет! Я Жанель, студентка 3 курса КБТУ, специальность «Информационные системы». Мне нравится делать полезные цифровые продукты и учиться на практике.",
about2:"Вне учёбы я живу музыкой, косметикой, японской культурой и радостью дарить подарки близким. Люблю порядок в коде и красоту в деталях.",
about3:"Учёба в КБТУ научила меня смотреть на проект целиком: от требований и архитектуры до тестирования и запуска. Я работала над сайтом о загрязнении воздуха, приложением для семейного бюджета, сайтом для поиска фильмов и информационной системой университета. Мне нравится видеть, как идея превращается в работающий продукт.",about4:"Музыка всегда рядом со мной: семь лет я училась играть на фортепиано, а сейчас слушаю дэнс-поп и казахскую музыку. Я смотрю аниме, люблю Японию и цветение сакуры, играю в волейбол и настольные игры с друзьями. Больше всего мне нравится дарить подарки и видеть, как радуются люди. В будущем я хочу учиться за границей, работать по специальности и увидеть мир.",e_y1:"2024",e_y2:"2024 – сейчас",e_y3:"7 лет",e_school_t:"Гимназия №123 имени Кожа Ахмета Яссауи",e_school_d:"Окончила в 2024 году на отлично. Участвовала в олимпиадах по математике и английскому языку.",e_kbtu_t:"КБТУ — Казахстанско-Британский технический университет",e_kbtu_d:"Специальность «Информационные системы», 3 курс. Поступила в 2024 году.",e_music_t:"Музыкальная школа",e_music_d:"Семь лет игры на фортепиано. Любимое произведение — «К Элизе».",e_courses:"Предметы, которые я люблю",sj1:"Как системы компании складываются в единую картину.",sj2:"Путь проекта от требований до запуска.",sj3:"Классы, объекты и аккуратная структура кода.",
s_label:"Инструменты, языки и курсы",s_title:"Навыки и обучение",s_text:"Я развиваю основу в веб-программировании и кибербезопасности, интересуюсь искусственным интеллектом и люблю учиться на практических задачах.",
p1:"Стартап-проект: сайт о загрязнении воздуха.",p2:"Приложение для учёта семейного бюджета.",p3:"Сайт для поиска фильмов.",p4:"Информационная система университета.",
p5t:"Этот личный сайт",p5:"Создан на курсе Software Engineering: от требований и дизайна до тестирования и публикации, на трёх языках.",p_more:"И другие учебные проекты.",
h_anime:"Аниме",h_japan:"Япония и сакура",h_japan_t:"Мне нравится японская культура и особенно весеннее цветение сакуры.",
h_cosm:"Косметика",h_cosm_t:"Люблю краситься люксовыми брендами и ценю красивые детали образа.",
h_piano:"Фортепиано",h_piano_t:"7 лет музыкальной школы. Любимое произведение — «К Элизе» Бетховена.",
h_vol:"Волейбол",h_vol_t:"Играю в свободное время с друзьями.",h_gifts:"Дарить подарки",h_gifts_t:"Для меня это лучший способ показать, что человек важен.",
m_title:"Мой музыкальный год",m_art:"Топ исполнителей",m_trk:"Топ треков",m_min:"12 791 прослушанная минута",m_genre:"любимый жанр: дэнс-поп (по данным Spotify Wrapped)",
g_title:"Моменты",g1:"Букет цветов",g1a:"Жанель с большим букетом розовых и сиреневых цветов",g2:"День рождения",g2a:"Три девушки на фоне розовых воздушных шаров",g3:"Настольные игры и Kahoot",g3a:"Коллаж: дженга, настольная игра, карточки и экран с Kahoot",
m_s1:"Spotify Wrapped",m_s1a:"Скриншот Spotify Wrapped: топ исполнителей, треков, минуты и любимый жанр",m_s2:"Топ треков",m_s2a:"Скриншот Spotify: пять самых прослушиваемых треков",a1:"Окончила школу на отлично.",a2:"Участвовала в олимпиадах по математике и английскому языку.",a3:"Окончила музыкальную школу (7 лет, фортепиано).",a4:"Студентка 3 курса КБТУ по специальности «Информационные системы».",
pl3:"Путешествовать по миру.",pl1:"Поступить в магистратуру за границей.",pl2:"Работать по своей профессии и стать успешным специалистом.",
c_text:"Буду рада общению. Напишите мне в соцсетях или через форму ниже.",f_name:"Ваше имя",f_msg:"Сообщение",f_send:"Отправить",
e_name:"Введите ваше имя.",e_msg:"Введите сообщение.",e_mail:"Почта для связи пока не указана владельцем сайта.",
privacy:"Конфиденциальность: на сайте нет номера телефона, адреса и документов. Форма ничего не сохраняет на сервере."},
kk:{title:"Zhanel Nursapa — жеке сайт",desc:"КБТУ студенті Жанель Нұрсапаның жеке сайты (Ақпараттық жүйелер)",skip:"Мазмұнға өту",
n_home:"Басты бет",n_about:"Мен туралы",n_edu:"Білімім",n_skills:"Дағдылар",n_port:"Портфолио",n_hob:"Хобби",n_ach:"Жетістіктер",n_plans:"Жоспарлар",n_contact:"Байланыс",
hero_role:"КБТУ студенті · Ақпараттық жүйелер",hero:"Пайдалы цифрлық жобалар жасаймын, фортепианода ойнаймын және сыйлық жасағанды жақсы көремін.",cta:"Танысу",
photo_alt:"Жанель қызғылт раушан гүлдерінің шоғымен, беті телефонмен жабылған",
about:"Сәлем! Мен Жанельмін, КБТУ-дың 3 курс студентімін, мамандығым — «Ақпараттық жүйелер». Пайдалы цифрлық өнімдер жасауды және тәжірибе арқылы үйренуді ұнатамын.",
about2:"Оқудан тыс уақытта музыкамен, косметикамен, жапон мәдениетімен өмір сүремін және жақындарыма сыйлық жасаудан қуаныш табамын. Кодтағы тәртіпті және детальдардағы сұлулықты жақсы көремін.",
about3:"КБТУ-да оқу маған жобаға тұтас қарауды үйретті: талаптардан және архитектурадан бастап тестілеу мен іске қосуға дейін. Мен ауаның ластануы туралы сайт, отбасылық бюджет қосымшасы, фильм іздеу сайты және университеттің ақпараттық жүйесі бойынша жұмыс істедім. Идеяның жұмыс істейтін өнімге айналғанын көру маған ұнайды.",about4:"Музыка әрдайым қасымда: жеті жыл фортепианода ойнауды үйрендім, қазір дэнс-поп пен қазақ музыкасын тыңдаймын. Аниме көремін, Жапония мен сакураның гүлдеуін жақсы көремін, достарыммен волейбол мен үстел ойындарын ойнаймын. Ең бастысы — сыйлық жасап, адамдардың қуанғанын көру. Болашақта шетелде оқып, мамандығым бойынша жұмыс істеп, әлемді аралағым келеді.",e_y1:"2024",e_y2:"2024 – қазір",e_y3:"7 жыл",e_school_t:"Қожа Ахмет Ясауи атындағы №123 гимназия",e_school_d:"2024 жылы үздік бағамен бітірдім. Математика және ағылшын тілі олимпиадаларына қатыстым.",e_kbtu_t:"КБТУ — Қазақстан-Британ техникалық университеті",e_kbtu_d:"«Ақпараттық жүйелер» мамандығы, 3 курс. 2024 жылы түстім.",e_music_t:"Музыка мектебі",e_music_d:"Жеті жыл фортепианода ойнадым. Сүйікті шығармам — «Элизаға».",e_courses:"Мен жақсы көретін пәндер",sj1:"Компания жүйелерінің біртұтас бейнеге қалай қосылатыны.",sj2:"Жобаның талаптардан іске қосуға дейінгі жолы.",sj3:"Кластар, объектілер және кодтың ұқыпты құрылымы.",
s_label:"Құралдар, тілдер және курстар",s_title:"Дағдылар мен оқу",s_text:"Мен веб-бағдарламалау мен киберқауіпсіздік бойынша негізімді дамытып жатырмын, жасанды интеллектке қызығамын және практикалық тапсырмалар арқылы үйренгенді ұнатамын.",
p1:"Стартап жоба: ауаның ластануы туралы сайт.",p2:"Отбасылық бюджетті есепке алу қосымшасы.",p3:"Фильмдерді іздеуге арналған сайт.",p4:"Университеттің ақпараттық жүйесі.",
p5t:"Осы жеке сайт",p5:"Software Engineering курсында жасалды: талаптардан және дизайннан бастап тестілеу мен жариялауға дейін, үш тілде.",p_more:"Және басқа оқу жобалары.",
h_anime:"Аниме",h_japan:"Жапония және сакура",h_japan_t:"Маған жапон мәдениеті, әсіресе көктемдегі сакураның гүлдеуі ұнайды.",
h_cosm:"Косметика",h_cosm_t:"Люкс брендтермен бояну маған ұнайды, образдың әдемі детальдарын бағалаймын.",
h_piano:"Фортепиано",h_piano_t:"Музыка мектебінде 7 жыл оқыдым. Сүйікті шығармам — Бетховеннің «Элизаға».",
h_vol:"Волейбол",h_vol_t:"Бос уақытта достарыммен ойнаймын.",h_gifts:"Сыйлық жасау",h_gifts_t:"Бұл — адамның маған маңызды екенін көрсетудің ең жақсы жолы.",
m_title:"Менің музыкалық жылым",m_art:"Үздік орындаушылар",m_trk:"Үздік тректер",m_min:"12 791 тыңдалған минут",m_genre:"сүйікті жанр: дэнс-поп (Spotify Wrapped деректері бойынша)",
g_title:"Сәттер",g1:"Гүл шоғы",g1a:"Жанель қызғылт және сирень түсті гүлдердің үлкен шоғымен",g2:"Туған күн",g2a:"Қызғылт әуе шарларының алдындағы үш қыз",g3:"Үстел ойындары және Kahoot",g3a:"Коллаж: дженга, үстел ойыны, карталар және Kahoot экраны",
m_s1:"Spotify Wrapped",m_s1a:"Spotify Wrapped скриншоты: үздік орындаушылар, тректер, минуттар және сүйікті жанр",m_s2:"Үздік тректер",m_s2a:"Spotify скриншоты: ең көп тыңдалған бес трек",a1:"Мектепті үздік бағамен бітірдім.",a2:"Математика және ағылшын тілі олимпиадаларына қатыстым.",a3:"Музыка мектебін бітірдім (7 жыл, фортепиано).",a4:"КБТУ-дың «Ақпараттық жүйелер» мамандығы бойынша 3 курс студентімін.",
pl3:"Әлемді аралау.",pl1:"Шетелде магистратураға түсу.",pl2:"Өз мамандығым бойынша жұмыс істеп, табысты маман болу.",
c_text:"Байланысқа шыққаныма қуаныштымын. Әлеуметтік желіде немесе төмендегі форма арқылы жазыңыз.",f_name:"Атыңыз",f_msg:"Хабарлама",f_send:"Жіберу",
e_name:"Атыңызды енгізіңіз.",e_msg:"Хабарламаны енгізіңіз.",e_mail:"Байланыс поштасын сайт иесі әлі көрсетпеген.",
privacy:"Құпиялылық: сайтта телефон нөмірі, мекенжай және құжаттар жоқ. Форма серверде ештеңе сақтамайды."},
en:{title:"Zhanel Nursapa — personal website",desc:"Personal website of Zhanel Nursapa, KBTU Information Systems student",skip:"Skip to content",
n_home:"Home",n_about:"About me",n_edu:"Education",n_skills:"Skills",n_port:"Portfolio",n_hob:"Hobbies",n_ach:"Achievements",n_plans:"Future plans",n_contact:"Contact",
hero_role:"KBTU student · Information Systems",hero:"I build useful digital projects, play the piano and love giving gifts.",cta:"Get to know me",
photo_alt:"Zhanel holding pink roses, face hidden behind a phone",
about:"Hi! I'm Zhanel, a third-year student at KBTU majoring in Information Systems. I enjoy building useful digital products and learning by doing.",
about2:"Outside of study I live for music, cosmetics, Japanese culture and the joy of giving gifts to people close to me. I like order in code and beauty in details.",
about3:"Studying at KBTU taught me to see a project as a whole: from requirements and architecture to testing and launch. I have worked on an air pollution website, a family budget app, a movie search site and a university information system. I enjoy watching an idea become a working product.",about4:"Music is always with me: I learned the piano for seven years, and now I listen to dance-pop and Kazakh music. I watch anime, love Japan and cherry blossoms, and play volleyball and board games with friends. Most of all I love giving gifts and seeing people happy. In the future I want to study abroad, work in my field and see the world.",e_y1:"2024",e_y2:"2024 – now",e_y3:"7 years",e_school_t:"Gymnasium No. 123 named after Khoja Akhmet Yassawi",e_school_d:"Graduated in 2024 with excellent marks. Took part in mathematics and English olympiads.",e_kbtu_t:"KBTU — Kazakh-British Technical University",e_kbtu_d:"Information Systems, 3rd year. Entered in 2024.",e_music_t:"Music school",e_music_d:"Seven years of piano. My favourite piece is “Für Elise”.",e_courses:"Subjects I love",sj1:"How a company’s systems fit into one picture.",sj2:"A project’s path from requirements to launch.",sj3:"Classes, objects and a tidy code structure.",
s_label:"Tools, languages & courses",s_title:"Skills & learning",s_text:"I am developing my foundation in web programming and cybersecurity. I also explore artificial intelligence and enjoy learning through practical tasks.",
p1:"Startup project: a website about air pollution.",p2:"An app for tracking a family budget.",p3:"A website for searching movies.",p4:"An information system for a university.",
p5t:"This personal website",p5:"Built for the Software Engineering course: from requirements and design to testing and launch, in three languages.",p_more:"And other study projects.",
h_anime:"Anime",h_japan:"Japan & sakura",h_japan_t:"I love Japanese culture, especially the spring cherry blossoms.",
h_cosm:"Cosmetics",h_cosm_t:"I like wearing luxury-brand makeup and appreciate beautiful details in a look.",
h_piano:"Piano",h_piano_t:"7 years of music school. My favourite piece is Beethoven's “Für Elise”.",
h_vol:"Volleyball",h_vol_t:"I play in my free time with friends.",h_gifts:"Giving gifts",h_gifts_t:"For me it is the best way to show someone they matter.",
m_title:"My music year",m_art:"Top artists",m_trk:"Top tracks",m_min:"12,791 minutes listened",m_genre:"favourite genre: dance-pop (from Spotify Wrapped)",
g_title:"Moments",g1:"A bouquet",g1a:"Zhanel with a large bouquet of pink and lilac flowers",g2:"Birthday",g2a:"Three girls in front of pink balloons",g3:"Board games & Kahoot",g3a:"Collage: Jenga, a board game, cards and a Kahoot screen",
m_s1:"Spotify Wrapped",m_s1a:"Spotify Wrapped screenshot: top artists, tracks, minutes and favourite genre",m_s2:"Top tracks",m_s2a:"Spotify screenshot: five most played tracks",a1:"Graduated from school with excellent marks.",a2:"Took part in mathematics and English olympiads.",a3:"Completed music school (7 years, piano).",a4:"Third-year KBTU student in Information Systems.",
pl3:"Travel around the world.",pl1:"Study for a master's degree abroad.",pl2:"Work in my profession and become a successful specialist.",
c_text:"I'd be happy to connect. Write to me on social media or use the form below.",f_name:"Your name",f_msg:"Message",f_send:"Send",
e_name:"Please enter your name.",e_msg:"Please enter a message.",e_mail:"The site owner has not set a contact email yet.",
privacy:"Privacy: this site shows no phone number, address or documents. The form stores nothing on a server."}
};
let lang = "ru";
try { const s = localStorage.getItem("lang"), b = (navigator.language||"").slice(0,2); lang = T[s] ? s : (T[b] ? b : "ru"); } catch(e){}
function setLang(l){
  lang = T[l] ? l : "ru";
  try { localStorage.setItem("lang", lang); } catch(e){}
  document.documentElement.lang = lang;
  document.title = T[lang].title;
  document.querySelector("meta[name=description]").content = T[lang].desc;
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = T[lang][e.dataset.i18n]);
  document.querySelectorAll("[data-i18n-alt]").forEach(e => e.alt = T[lang][e.dataset.i18nAlt]);
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.getElementById("err").textContent = "";
}
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
document.getElementById("li").href = LINKEDIN_URL;
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const n = nm.value.trim().slice(0,80), m = ms.value.trim().slice(0,1000), t = T[lang], err = document.getElementById("err");
  if (!n) return err.textContent = t.e_name;
  if (!m) return err.textContent = t.e_msg;
  if (!CONTACT_EMAIL) return err.textContent = t.e_mail;
  err.textContent = "";
  location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(n) + "&body=" + encodeURIComponent(m);
});
const links = [...document.querySelectorAll("nav a")];
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + x.target.id)); }), {rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section").forEach(s => io.observe(s));
const pet = document.getElementById("petals");
for (let i = 0; i < 14; i++) { const p = document.createElement("span"); p.className = "pt";
  p.style.cssText = `left:${Math.random()*100}%;animation-duration:${9+Math.random()*9}s;animation-delay:${-Math.random()*14}s;transform:scale(${.6+Math.random()*.8})`; pet.appendChild(p); }
setLang(lang);
