// وقتی کل محتوای صفحه (HTML) کامل بارگذاری شد، این تابع اجرا می‌شود
window.addEventListener("DOMContentLoaded", function() {
  
  // گرفتن دکمه منو از صفحه با استفاده از id آن
  const button = document.getElementById("menuBtn");
  
  // گرفتن بخش منو (section) با استفاده از id آن
  const section = document.getElementById("menu");
  
  // وقتی دکمه منو کلیک شد، این تابع اجرا می‌شود
  button.addEventListener("click", function() {
    
    // صفحه به بخش منو اسکرول می‌کند و حرکت اسکرول نرم (smooth) است
    section.scrollIntoView({ behavior: "smooth" });
  });
});
/**********************************************************************************/

document.addEventListener("DOMContentLoaded", () => {
  // تعریف IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");  // وقتی تو دید باشه
      } else {
        entry.target.classList.remove("show"); // وقتی از دید خارج بشه
      }
    });
  }, { threshold: 0.2 }); // وقتی 20٪ وارد دید بشه فعال میشه

  // انتخاب المان‌هایی که باید انیمیشن بگیرن
  const elements = document.querySelectorAll(
    "section, article, .Div_Header > h1, .Div_Header > h2, .Div_Header > p, .Div_Header > button, .contact_us > div"
  );

  // به همه المان‌ها کلاس پایه scroll-animate اضافه کن و مشاهده‌شون کن
  elements.forEach(el => {
    el.classList.add("scroll-animate");
    observer.observe(el);
  });
});
