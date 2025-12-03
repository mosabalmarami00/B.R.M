// ===========================================
// تفعيل قائمة التنقل المتجاوبة (Responsive Navigation)
// ===========================================

// نحدد زر القائمة (الـ Hamburger)
const menuToggle = document.querySelector('.menu-toggle');

// نحدد قائمة التنقل الرئيسية
const mainNav = document.getElementById('main-nav');

// دالة يتم تشغيلها عند الضغط على زر القائمة
function toggleMenu() {
    // إضافة أو إزالة كلاس 'active' من القائمة
    // هذا الكلاس هو المسؤول عن إظهار أو إخفاء القائمة في CSS
    mainNav.classList.toggle('active');
}

// ربط الدالة بحدث الضغط على زر القائمة
menuToggle.addEventListener('click', toggleMenu);


// ===========================================
// إخفاء القائمة بعد النقر على أي رابط (لتحسين تجربة الهاتف)
// ===========================================

// نحدد جميع الروابط داخل قائمة التنقل
const navLinks = document.querySelectorAll('#main-nav a');

// نمر على كل رابط ونضيف إليه مستمع
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // بعد النقر على الرابط، نزيل كلاس 'active' لإخفاء القائمة
        if (mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
        }
    });
});

console.log('ملف JavaScript يعمل بنجاح (وظيفة القائمة المتجاوبة مفعلة).');