//  the nooria branch was created const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const subtext = document.getElementById('subtext');
const emoji = document.getElementById('emoji');

const funnyTexts = [
    "اشتباه زدی استاد!",
    "مطمئن هستید؟ 🤔",
    "دکمه سبز قشنگ‌تر است!",
    "این دکمه کار نمی‌کند 😂",
    "دوباره فکر کنید!",
    "نمره کامل بدهید خلاص!",
    "نمی‌توانید مرا بگیرید 🏃‍♂️"
];

let attemptCount = 0;

// تابع فرار کردن دکمه نخیر
function moveButton() {
    attemptCount++;
    
    // تغییر متن دکمه نخیر به صورت تصادفی
    const randomIndex = Math.floor(Math.random() * funnyTexts.length);
    noBtn.innerText = funnyTexts[randomIndex];

    // بزرگ‌تر شدن دکمه بله با هر بار تلاش
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 2) + 'px';

    // محاسبه موقعیت تصادفی جدید در صفحه
    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;
    
    const randomX = Math.max(20, Math.floor(Math.random() * maxX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    if (attemptCount > 3) {
        emoji.innerText = "😂";
    }
}

// رویدادهای موس و لمس برای دکمه نخیر
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton);

// رویداد کلیک برای دکمه بله
yesBtn.addEventListener('click', () => {
    emoji.innerText = "🥳🎉";
    emoji.style.transform = "scale(1.3)";
    question.innerText = "تشکر استاد! بهترین استاد دنیا هستید!";
    subtext.innerText = "نمره کامل با موفقیت در سیستم ثبت شد ✅";
    noBtn.style.display = 'none';
    yesBtn.innerText = "نمره ثبت شد ❤️";
    yesBtn.style.fontSize = "18px";
    document.body.style.background = "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)";
});
