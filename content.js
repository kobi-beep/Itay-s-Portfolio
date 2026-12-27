// ===== הקובץ היחיד שצריך לערוך =====
// תמונות: לשים בתיקייה images ולכתוב למשל "images/01.jpg"
// סרטונים: youtube = הקוד שמופיע בלינק אחרי v=  (אפשר סרטון "לא רשום")

const SITE = {
  name: "איתי ששון",
  role: "עריכת וידאו, צילום סטילס ועיצוב גרפי",
  hero: "images/silhouette.jpg",
  heroPos: "85% 40%", // איזה חלק מהתמונה רואים: רוחב, גובה
  portrait: "images/camera.webp",
  portraitAlt: "מצלמה על שפת מצוק מול השמש",
  about: [
    "אני איתי. אני עורך וידאו, מצלם, מעצב ויוצר פסקולים. התחלתי בגיל\u00a08, עם הטלפון הראשון שלי ומצלמה ישנה של אמא.",
    "היא צלמת, וממנה למדתי הכי הרבה. מאז אין יום שאני לא מצלם ומנסה משהו חדש."
  ],
  facts: [
    ["ניסיון", "ניהול עמוד האינסטגרם של אורט חקלאי פרדס חנה־כרכור: ימי התנדבות, סדנאות, טיולים וטקסי זיכרון. ניהול סושיאל למחלקת הנוער במועצה."],
    ["הכשרה", "יוצר תוכן, אקדמיית נמ״ר. אחד מ־18 שנבחרו מתוך מאות מועמדים למחזור הראשון."],
    ["כלים", "מצלמת פנסוניק. After\u00a0Effects\u200f, Photoshop ו־Illustrator. בטלפון: CapCut ו־InShot."],
    ["לימודים", "מגמת תקשוב, קורסים במדעי המחשב באוניברסיטה הפתוחה וקורסים של גוגל."],
    ["פיתוח", "אפליקציות, ביניהן THE\u00a0BOSS, מערכת למעקב אחרי הוצאות, הכנסות ושכר. פיתחתי ובניתי אותה לבד."]
  ],
  phone: "054-292-2918",
  email: "sasonitay149@gmail.com",

  stills: [
    { src: "images/slope.jpg", title: "נגד השיפוע", cat: "אנשים", alt: "גבר בשחור יורד במדרון של פסל בטון, וצל ארוך לצידו" },
    { src: "images/girl.jpg", title: "הרוח בחרה תסרוקת", cat: "אנשים", alt: "צללית של ילדה ברוח מול השקיעה" },
    { src: "images/turtles.jpg", title: "כל אחד והכיוון שלו", cat: "בחוץ", alt: "שני צבים על בול עץ והשתקפותם במים" },
    { src: "images/guitar.jpg", title: "תפסו אותי באמצע השיר", cat: "אנשים", alt: "גבר מנגן בגיטרה ומביט למצלמה מעבר לצוואר הגיטרה, ושני אנשים משוחחים לצידו" },
    { src: "images/silhouette.jpg", title: "לפני המילה הראשונה", cat: "אנשים", alt: "צללית של פנים בפרופיל וכף יד" },
    { src: "images/spider.jpg", title: "מי מסתכל על מי", cat: "מקרוב", alt: "פניו של עכביש שעיר בתקריב" },
    { src: "images/letter.jpg", title: "תוכנית B", cat: "אנשים", alt: "ילדה יושבת בתוך פסל של אות ענקית ומחייכת" },
    { src: "images/london.jpg", title: "לילה בוורוד", cat: "בחוץ", alt: "בניין מואר בוורוד בלילה, לונדון" },
    { src: "images/hand.jpg", title: "רגע לפני שזה נעלם", cat: "מקרוב", alt: "כף יד על זכוכית מכוסה אדים" },
    { src: "images/ibex.jpg", title: "הצד הטוב שלי", cat: "בחוץ", alt: "יעל רובצת בין סלעים" },
    { src: "images/dogs.jpg", title: "המרוץ אחרי האור", cat: "בחוץ", alt: "להקת כלבים רצה בשדה בשקיעה" },
    { src: "images/glance.jpg", title: "משהו קורה בצד", cat: "אנשים", alt: "אישה בסריג צהוב מחזיקה כוס ומביטה הצידה, בתוך קהל" },
    { src: "images/rock.jpg", title: "בדיוק במידה שלי", cat: "אנשים", alt: "ילדה יושבת בתוך נקיק סלע ומחייכת" },
    { src: "images/sails.jpg", title: "שתיים בדרך הביתה", cat: "ים", alt: "שתי מפרשיות מול השמש" },
    { src: "images/vineyard.jpg", title: "האדמה הסתרקה", cat: "בחוץ", alt: "שורות גפנים בכרם על גבעה" },
    { src: "images/horse.jpg", title: "לרכוב על הקו", cat: "אנשים", alt: "רוכב על סוס דוהר על קו המים, בשחור־לבן" },
    { src: "images/drop.jpg", title: "זכוכית מגדלת", cat: "מקרוב", alt: "טיפת מים על עלה" },
    { src: "images/mom.jpg", title: "הצלמת מהצד השני", cat: "אנשים", alt: "אישה יושבת על החוף ומביטה הצידה" },
    { src: "images/cactus.jpg", title: "לב עם קוצים", cat: "מקרוב", alt: "עלה צבר ורוד בצורת לב" },
    { src: "images/doll.jpg", title: "הרביעית בשיחה", cat: "אנשים", alt: "שלושה אנשים משוחחים, ומעליהם בובה מתנפחת ענקית שמחזיקה ערמת פיתות" },
    { src: "images/shells.jpg", title: "שורה ראשונה לשקיעה", cat: "ים", alt: "צדפים על החוף בשקיעה" },
    { src: "images/river.jpg", title: "הגדר התעייפה", cat: "בחוץ", alt: "גדר עץ ישנה לאורך נהר, והרים מיוערים ברקע" },
    { src: "images/jeep.jpg", title: "עוד סיבוב אחד", cat: "בחוץ", alt: "ג׳יפ בשדה בשעת בין ערביים" },
    { src: "images/gaze.jpg", title: "מבט ישר", cat: "אנשים", alt: "גבר בגופייה לבנה מביט ישר למצלמה" },
    { src: "images/crowd.jpg", title: "מה שהדשא רואה", cat: "אנשים", alt: "קבוצת אנשים מהגב, צילום מגובה הדשא" },
    { src: "images/metal.jpg", title: "כביש מהיר", cat: "מקרוב", alt: "משטח מתכת בתקריב" },
    { src: "images/leaves.jpg", title: "אחרי הגשם", cat: "מקרוב", alt: "עלים ירוקים עם טיפות מים" },
    { src: "images/sand.jpg", title: "הר של סנטימטר", cat: "מקרוב", alt: "גרגרי חול בתקריב, ודמות מטושטשת ברקע" },
    { src: "images/smoke.jpg", title: "מחשבה שעלתה בעשן", cat: "אנשים", alt: "גבר מעשן ומביט הצידה, והעשן מתפזר באור" },
    { src: "images/bench.jpg", title: "שניים והשמש", cat: "אנשים", alt: "זוג על ספסל מול השקיעה" },
    { src: "images/tree.jpg", title: "הצבעים יצאו להפסקה", cat: "בחוץ", alt: "עץ ושולחן פיקניק מול קיר ירוק" },
    { src: "images/step.jpg", title: "צעד אחד מהעדשה", cat: "אנשים", alt: "צעד יחף על החול" },
    { src: "images/leaf.jpg", title: "ירוק פוגש סגול", cat: "מקרוב", alt: "עלה עם טיפות מים על עץ סגול" },
    { src: "images/string.jpg", title: "חוט של אור", cat: "ים", alt: "קו של טיפות מים מול השמש" },
    { src: "images/flipflop.jpg", title: "מישהו המשיך יחף", cat: "ים", alt: "כפכף בחול" }
  ],

  // עיצוב גרפי: src = "images/post1.jpg". בלי src מופיע ריבוע הסבר
  // thumb = תמונה מרובעת לרשימה (לא חובה)
  // more = תמונות נוספות של אותו פרויקט, מופיעות כשפותחים אותו
  designs: [
    { title: "Burgeria on Fire", did: "קונספט ועיצוב", tool: "בסיס ב־AI, טקסטים בעריכה ידנית",
      text: "שער לתפריט של מסעדת המבורגרים דמיונית. נעשה כמשימה במגמת תקשוב. למעלה שם המסעדה, במרכז ההמבורגר, ולמטה פרטי הקשר והרשתות החברתיות.",
      src: "images/menu.jpg", thumb: "images/menu-thumb.jpg" },
    { title: "כרטיס ביקור", did: "קונספט, צילום ועיצוב", tool: "בסיס ב־AI, טקסטים בעריכה ידנית",
      text: "כרטיס ביקור אישי, דו־צדדי. בחזית: צללית שצילמתי, שם, תחומי עיסוק ופרטי קשר. בגב: שלושת התחומים שלי, וידאו, סטילס ועיצוב גרפי. בשחור־לבן, כמו האתר.",
      src: "images/bizcard-front.jpg", more: ["images/bizcard-back.jpg"], thumb: "images/bizcard-thumb.jpg" },
    { title: "נר לזכרם", did: "קונספט ועיצוב", tool: "Illustrator",
      text: "כרזה לזכר הנרצחים והנופלים. נעשתה כמשימה במגמת תקשוב. חיילים מול הגדר, דגל ישראל ברקע ונר זיכרון בחזית.",
      src: "images/memorial.jpg", thumb: "images/memorial-thumb.jpg" },
    { title: "Cobra Kai", did: "קונספט ועיצוב", tool: "Illustrator",
      text: "כרזת מעריצים לסדרה Cobra Kai. נעשתה כמשימה במגמת תקשוב. קולאז׳ של הדמויות על רקע זהוב, סמל הקוברה בשקיפות מעליהן ושם הסדרה למעלה.",
      src: "images/cobra-kai.jpg", thumb: "images/cobra-kai-thumb.jpg" },
    { title: "חפיסה צהובה", did: "קונספט ועיצוב", tool: "נוצר בעזרת AI",
      text: "חפיסת קלפים לאוהדי מכבי תל אביב. נעשתה כמשימה במגמת תקשוב. כל שחקן מקבל קלף: דור פרץ הוא המלך, אבי נמני הוא הג׳וקר. המסגרת, הזהב והכחול־צהוב מחברים את הקלפים והקופסה לסט אחד. לא מוצר רשמי.",
      src: "images/cards-set.jpg", more: ["images/cards-king.jpg", "images/cards-joker.jpg"] },
    { title: "צהוב בשחור־לבן", did: "עיבוד תמונה ועיצוב", tool: "Illustrator",
      text: "ערן זהבי חוגג שער. נעשה כמשימה במגמת תקשוב. הרקע בשחור־לבן, השחקן נשאר בצבע, ומסביב מסגרת כמו של תמונה על הקיר.",
      src: "images/maccabi-player.jpg", thumb: "images/maccabi-player-thumb.jpg" }
  ],

  // סרטון מהתיקייה videos: file = "videos/01.mp4" וגם thumb. סרטון מיוטיוב: youtube = הקוד, ו־thumb לא חובה
  // text לא חובה: משפט או שניים על הסרטון
  videos: [
    { title: "פרדס חנה", did: "קונספט, צילום ועריכה", tool: "", text: "סרטון היכרות עם פרדס חנה: אורוות האמנים, המושבה, האוכל, הספורט והמקומות ששווה לעצור בהם בדרך.", file: "videos/pardes-hanna.mp4", thumb: "images/video-pardes-hanna.jpg" },
    { title: "שוטפים את האוטו", did: "צילום בטלפון ועריכה", tool: "", text: "סרטון הומור קצר על שטיפת רכב.", file: "videos/car-wash.mp4", thumb: "images/video-car-wash.jpg" },
    { title: "גיבורי־על", did: "עריכה", tool: "", text: "אדיט קצבי למוזיקה, מקטעים של סרטי מארוול: ספיידרמן, הענק הירוק, איירון מן ות׳ור.", file: "videos/superheroes.mp4", thumb: "images/video-superheroes.jpg" },
    { title: "THE BOSS", did: "פיתוח המערכת ועריכת הסרטון", tool: "", text: "סרטון הדגמה למערכת לניהול כסף, שפיתחתי ובניתי לבד: הכנסות והוצאות, נעילת כסף למטרה, מחשבון שכר, ממיר מטבעות ומחשבון.", file: "videos/the-boss.mp4", thumb: "images/video-the-boss.jpg" },
    { title: "איטליה", did: "עריכה", tool: "", text: "אדיט שמתחיל בגבר ששר ורוקד בפארק, ועובר לנבחרת איטליה בכדורגל, לקולוסיאום ולמגדל פיזה.", file: "videos/italy.mp4", thumb: "images/video-italy.jpg" }
  ]
};
