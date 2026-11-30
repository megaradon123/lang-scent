// HÀM CUỘN MƯỢT CÓ TRỪ HAO THANH MENU (KHÔNG BỊ NHẢY GIẬT CỤC)
function smoothScrollTo(targetEl) {
    if (!targetEl) return;
    const headerOffset = 88;
    const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;
  
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
  
  // Áp dụng cuộn mượt cho tất cả liên kết menu & nút Hero
  document.querySelectorAll('.smooth-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        smoothScrollTo(targetEl);
      }
    });
  });
  
  // 1. MÀN HÌNH MỞ RÈM (PRELOADER)
  window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const percent = document.getElementById('preloaderPercent');
    let count = 0;
  
    const timer = setInterval(() => {
      count += Math.floor(Math.random() * 14) + 9;
      if (count >= 100) {
        count = 100;
        clearInterval(timer);
        fill.style.width = '100%';
        percent.textContent = '100%';
        setTimeout(() => preloader.classList.add('hide'), 240);
      } else {
        fill.style.width = `${count}%`;
        percent.textContent = count < 10 ? `0${count}%` : `${count}%`;
      }
    }, 40);
  });
  
  // 2. CHẾ ĐỘ THẮP NẾN (PHÒNG TỐI ẤM ÁP)
  const candleToggle = document.getElementById('candleToggle');
  const toggleText = document.getElementById('toggleText');
  
  candleToggle.addEventListener('click', () => {
    document.body.classList.toggle('candlelit');
    toggleText.textContent = document.body.classList.contains('candlelit') ? 'TẮT NẾN' : 'THẮP NẾN';
  });
  
  // 3. BỘ LỌC MÙI HƯƠNG THEO TÂM TRẠNG (LỌC ÊM KHÔNG GIẬT)
  const moodButtons = document.querySelectorAll('.mood-btn');
  const lookbookItems = document.querySelectorAll('.lookbook-item');
  
  moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      moodButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
  
      const selectedMood = btn.getAttribute('data-filter');
      let firstMatch = null;
  
      lookbookItems.forEach((item) => {
        if (selectedMood === 'all' || item.getAttribute('data-mood') === selectedMood) {
          item.classList.remove('dimmed');
          if (!firstMatch && selectedMood !== 'all') firstMatch = item;
        } else {
          item.classList.add('dimmed');
        }
      });
  
      if (firstMatch) {
        setTimeout(() => smoothScrollTo(firstMatch), 120);
      }
    });
  });
  
  // 4. HIỆU ỨNG XUẤT HIỆN KHI CUỘN TRANG
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  revealElements.forEach((el) => revealObserver.observe(el));
  
  // 5. THANH TIẾN ĐỘ CUỘN & PARALLAX ẢNH HERO
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxImg = document.querySelector('.parallax-img');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }
    navbar.classList.toggle('scrolled', scrollTop > 40);
  
    if (parallaxImg && scrollTop < 850) {
      parallaxImg.style.transform = `translateY(${scrollTop * 0.06}px) scale(1.03)`;
    }
  }, { passive: true });
  
  // 6. QUẦNG SÁNG ẤM ĐI THEO CHUỘT
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.matchMedia('(pointer: fine)').matches && cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }
  
  // 7. ĐỔI GIÁ THEO DUNG TÍCH (175G / 100G) & CHỌN NHANH VÀO FORM
  lookbookItems.forEach((item) => {
    const sizeButtons = item.querySelectorAll('.size-btn');
    const priceTag = item.querySelector('.price');
  
    sizeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) return;
        sizeButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
  
        const selectedSize = btn.getAttribute('data-size');
        const newPrice = selectedSize === '175g'
          ? priceTag.getAttribute('data-price-175')
          : priceTag.getAttribute('data-price-100');
  
        priceTag.classList.add('updating');
        setTimeout(() => {
          priceTag.textContent = newPrice;
          priceTag.classList.remove('updating');
        }, 150);
      });
    });
  
    const orderBtn = item.querySelector('.select-order-btn');
    orderBtn.addEventListener('click', () => {
      document.getElementById('scentSelect').value = orderBtn.getAttribute('data-scent');
      document.getElementById('sizeSelect').value = item.querySelector('.size-btn.active').getAttribute('data-size');
      smoothScrollTo(document.getElementById('order'));
    });
  });
  
  // 8. ĐÓNG / MỞ MỤC HỎI ĐÁP (FAQ ACCORDION)
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
  
 // 9. XỬ LÝ FORM ĐẶT HÀNG NHANH (TỐI ƯU MỞ ĐÚNG TRANG LẶNG TRÊN ĐIỆN THOẠI & PC)
const orderForm = document.getElementById('orderForm');
const feedbackMsg = document.getElementById('orderFeedback');

// [SỬA TẠI ĐÂY - USERNAME INSTAGRAM]: Chỉ điền đúng tên nick IG (không có chữ @)
const IG_USERNAME = 'lang.scent';

function copyTextFallback(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
  } catch (err) {}
  document.body.removeChild(textarea);
}

orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const scent = document.getElementById('scentSelect').value;
  const size = document.getElementById('sizeSelect').value;
  const qty = document.getElementById('qtyInput').value;
  const name = document.getElementById('customerName').value.trim();
  const note = document.getElementById('customerNote').value.trim() || 'Không có';

  const orderSummary =
`[ĐƠN ĐẶT NẾN LẶNG]
- Khách hàng: ${name}
- Mùi hương: ${scent} (${size})
- Số lượng: ${qty} hũ
- Ghi chú: ${note}`;

  // Copy đơn hàng (hỗ trợ cả trình duyệt thường lẫn trình duyệt mở từ TikTok/Zalo)
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(orderSummary);
    } catch {
      copyTextFallback(orderSummary);
    }
  } else {
    copyTextFallback(orderSummary);
  }

  feedbackMsg.textContent = '✓ Đã sao chép đơn hàng! Đang mở trang Instagram của LẶNG để bạn bấm Nhắn tin và dán đơn...';

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    // Trên điện thoại: ưu tiên gọi thẳng app Instagram vào đúng trang của LẶNG
    window.location.href = `instagram://user?username=${IG_USERNAME}`;
    // Nếu máy chưa cài app Instagram thì tự chuyển sang bản web sau 1.2 giây
    setTimeout(() => {
      window.location.href = `https://www.instagram.com/${IG_USERNAME}/`;
    }, 1200);
  } else {
    // Trên máy tính: mở thẳng khung chat web
    window.open(`https://ig.me/m/${IG_USERNAME}`, '_blank');
  }
});