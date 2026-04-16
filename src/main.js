import "./style.css";
import {
  safeHtml,
  formatCountdown,
  throttle,
  getStoredItem,
  setStoredItem,
  copyToClipboard,
  generateCalendarFile,
  apiCall,
} from "./utils.js";

// Replace demo text, dates, image URLs and bank info from this object.
const weddingData = {
  siteTitle: "Thiệp Cưới",
  saveTheDate: "12 tháng 12 2026",
  weddingDateTime: "2026-12-12T10:30:00+07:00",
  couple: {
    groom: {
      name: "Huỳnh Huy",
      role: "Chú rể",
      tagline:
        "Điềm tĩnh, ấm áp và luôn biết cách làm người mình yêu mỉm cười.",
      story:
        "Yêu gia đình, mê những chuyến đi xa và luôn tin rằng điều đẹp nhất là cùng nhau đi qua những ngày bình thường.",
      avatar: "https://picsum.photos/seed/groom-portrait/900/1200",
    },
    bride: {
      name: "Quỳnh Anh",
      role: "Cô dâu",
      tagline:
        "Nhẹ nhàng, tinh tế và mang đến cảm giác bình yên trong mọi khoảnh khắc.",
      story:
        "Thích hoa, thích ảnh đẹp và luôn trân trọng những điều nhỏ xinh được tạo nên bằng sự chân thành.",
      avatar: "https://picsum.photos/seed/bride-portrait/900/1200",
    },
  },
  heroImages: [
    "https://picsum.photos/seed/hero-one/1100/1500",
    "https://picsum.photos/seed/hero-two/760/980",
    "https://picsum.photos/seed/hero-three/760/980",
  ],
  intro:
    "Thật vui vì trong dịp đặc biệt này, chúng mình có thể gửi đến bạn tấm thiệp nhỏ mang theo tất cả sự trân trọng, biết ơn và niềm hạnh phúc.",
  family: [
    "Ông: Nguyễn Văn A",
    "Bà: Trần Thị B",
    "Ông: Lê Văn C",
    "Bà: Phạm Thị D",
  ],
  timeline: [
    {
      date: "22/02/2022",
      title: "Lần đầu gặp nhau",
      text: "Giữa rất nhiều người, chúng mình tình cờ gặp nhau và bắt đầu một câu chuyện vừa chậm rãi vừa rất đẹp.",
      image: "https://picsum.photos/seed/timeline-one/1200/900",
    },
    {
      date: "10/08/2023",
      title: "Chuyến đi đầu tiên",
      text: "Một chuyến đi đủ để hiểu rằng hạnh phúc không nằm ở nơi đến, mà nằm ở việc được đi cùng nhau.",
      image: "https://picsum.photos/seed/timeline-two/1200/900",
    },
    {
      date: "12/12/2026",
      title: "Hẹn ước trọn đời",
      text: "Sau những tháng ngày yêu thương, chúng mình quyết định nắm tay nhau bước vào một hành trình mới mang tên gia đình.",
      image: "https://picsum.photos/seed/timeline-three/1200/900",
    },
  ],
  gallery: [
    "https://picsum.photos/seed/gallery-01/1000/1400",
    "https://picsum.photos/seed/gallery-02/1000/1400",
    "https://picsum.photos/seed/gallery-03/1000/1400",
    "https://picsum.photos/seed/gallery-04/1000/1400",
    "https://picsum.photos/seed/gallery-05/1000/1400",
    "https://picsum.photos/seed/gallery-06/1000/1400",
    "https://picsum.photos/seed/gallery-07/1000/1400",
    "https://picsum.photos/seed/gallery-08/1000/1400",
    "https://picsum.photos/seed/gallery-09/1000/1400",
    "https://picsum.photos/seed/gallery-10/1000/1400",
    "https://picsum.photos/seed/gallery-11/1000/1400",
    "https://picsum.photos/seed/gallery-12/1000/1400",
  ],
  events: [
    {
      title: "Lễ Thành Hôn",
      dateLabel: "10:30 | 12/12/2026",
      place: "Trung tâm Hội nghị Ánh Dương",
      address: "123 Đường Hoa, Quận 1, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=10.7769,106.7009",
    },
    {
      title: "Tiệc Chung Vui",
      dateLabel: "18:00 | 12/12/2026",
      place: "Garden Wedding Hall",
      address: "25 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=10.7734,106.7046",
    },
  ],
  bankAccounts: [
    {
      label: "Mừng cưới đến chú rể",
      bank: "VPBank",
      number: "0358628472",
      owner: "Lê Quang Nhật Anh",
      qrImage: "https://picsum.photos/seed/qr-groom/720/720",
    },
    {
      label: "Mừng cưới đến cô dâu",
      bank: "BIDV",
      number: "5650202779",
      owner: "Đỗ Mai Anh",
      qrImage: "https://picsum.photos/seed/qr-bride/720/720",
    },
  ],
  sampleWishes: [
    {
      name: "Lan Anh",
      message:
        "Chúc hai bạn trăm năm hạnh phúc và luôn giữ được sự dịu dàng dành cho nhau như hôm nay.",
    },
    {
      name: "Minh Quân",
      message:
        "Một hành trình mới thật đẹp đang bắt đầu. Chúc hai bạn yêu thương, đồng hành và cười thật nhiều.",
    },
    {
      name: "Gia đình",
      message:
        "Chúc con luôn bình an, đủ đầy và giữ được căn nhà nhỏ của mình thật ấm áp.",
    },
  ],
};

const app = document.querySelector("#app");

const renderStoryCards = (stories) =>
  stories
    .map(
      (item, index) => `
        <article class="story-card reveal" style="--delay:${index * 120}ms">
          <div class="story-card__media">
            <img src="${item.image}" alt="${safeHtml(item.title)}" loading="lazy" />
          </div>
          <div class="story-card__body">
            <p class="eyebrow">${safeHtml(item.date)}</p>
            <h3>${safeHtml(item.title)}</h3>
            <p>${safeHtml(item.text)}</p>
          </div>
        </article>
      `,
    )
    .join("");

const renderGalleryItems = (images) =>
  images
    .map(
      (image, index) => `
        <button class="gallery-item reveal" type="button" data-lightbox-index="${index}" style="--delay:${(index % 6) * 80}ms">
          <img src="${image}" alt="Ảnh cưới demo ${index + 1}" loading="lazy" />
          <span>Xem ảnh</span>
        </button>
      `,
    )
    .join("");

const renderEvents = (events) =>
  events
    .map(
      (event, index) => `
        <article class="event-card reveal" style="--delay:${index * 160}ms">
          <p class="eyebrow">Sự kiện ${index + 1}</p>
          <h3>${safeHtml(event.title)}</h3>
          <p class="event-card__time">${safeHtml(event.dateLabel)}</p>
          <p>${safeHtml(event.place)}</p>
          <p>${safeHtml(event.address)}</p>
          <div class="event-card__actions">
            <a href="${event.mapUrl}" target="_blank" rel="noreferrer">Xem bản đồ</a>
            <button type="button" data-confirm-event="${index}">Xác nhận tham gia</button>
          </div>
        </article>
      `,
    )
    .join("");

const renderBankCards = (accounts) =>
  accounts
    .map(
      (account, index) => `
        <article class="bank-card reveal" style="--delay:${index * 140}ms">
          <img src="${account.qrImage}" alt="${safeHtml(account.label)}" loading="lazy" />
          <div>
            <p class="eyebrow">${safeHtml(account.label)}</p>
            <h3>${safeHtml(account.bank)}</h3>
            <p>${safeHtml(account.number)}</p>
            <p>${safeHtml(account.owner)}</p>
            <button type="button" class="ghost-button" data-copy="${safeHtml(account.number)}">Sao chép STK</button>
          </div>
        </article>
      `,
    )
    .join("");

const renderWishItems = (items) =>
  items
    .map(
      (item) => `
        <article class="wish-item">
          <h4>${safeHtml(item.name)}</h4>
          <p>${safeHtml(item.message)}</p>
        </article>
      `,
    )
    .join("");

app.innerHTML = `
  <div class="page-shell">
    <header class="floating-nav">
      <a class="brand-mark" href="#home">${safeHtml(weddingData.siteTitle)}</a>
      <nav>
        <a href="#story">Chuyện mình</a>
        <a href="#gallery">Album</a>
        <a href="#events">Sự kiện</a>
        <a href="#wishes">Lời chúc</a>
      </nav>
    </header>

    <main>
      <section id="home" class="hero-section">
        <div class="hero-backdrop"></div>
        <div class="hero-content reveal">
          <p class="eyebrow">Save the date</p>
          <h1>${safeHtml(weddingData.couple.bride.name)} <span>&</span> ${safeHtml(weddingData.couple.groom.name)}</h1>
          <p class="hero-date">${safeHtml(weddingData.saveTheDate)}</p>
          <p class="hero-intro">${safeHtml(weddingData.intro)}</p>
          <div class="hero-actions">
            <a href="#events" class="solid-button">Xem lịch cưới</a>
            <button type="button" class="ghost-button" data-open-modal="wish-modal">Gửi lời chúc</button>
          </div>
        </div>
        <div class="hero-collage" aria-hidden="true">
          <figure class="hero-photo hero-photo--main reveal">
            <img src="${weddingData.heroImages[0]}" alt="Ảnh cưới demo 1" />
          </figure>
          <figure class="hero-photo hero-photo--side reveal">
            <img src="${weddingData.heroImages[1]}" alt="Ảnh cưới demo 2" />
          </figure>
          <figure class="hero-photo hero-photo--bottom reveal">
            <img src="${weddingData.heroImages[2]}" alt="Ảnh cưới demo 3" />
          </figure>
        </div>
      </section>

      <section class="section about-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Cô dâu & Chú rể</p>
          <h2>Một câu chuyện nhẹ nhàng, một ngày thật đẹp</h2>
        </div>
        <div class="couple-grid">
          <article class="person-card reveal">
            <img src="${weddingData.couple.groom.avatar}" alt="${safeHtml(weddingData.couple.groom.name)}" loading="lazy" />
            <div>
              <p class="eyebrow">${safeHtml(weddingData.couple.groom.role)}</p>
              <h3>${safeHtml(weddingData.couple.groom.name)}</h3>
              <p class="lead">${safeHtml(weddingData.couple.groom.tagline)}</p>
              <p>${safeHtml(weddingData.couple.groom.story)}</p>
            </div>
          </article>
          <article class="person-card reveal">
            <img src="${weddingData.couple.bride.avatar}" alt="${safeHtml(weddingData.couple.bride.name)}" loading="lazy" />
            <div>
              <p class="eyebrow">${safeHtml(weddingData.couple.bride.role)}</p>
              <h3>${safeHtml(weddingData.couple.bride.name)}</h3>
              <p class="lead">${safeHtml(weddingData.couple.bride.tagline)}</p>
              <p>${safeHtml(weddingData.couple.bride.story)}</p>
            </div>
          </article>
        </div>
        <div class="family-note reveal">
          <p class="eyebrow">Gia đình</p>
          <div class="family-list">
            ${weddingData.family.map((item) => `<span>${safeHtml(item)}</span>`).join("")}
          </div>
        </div>
      </section>

      <section id="story" class="section story-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Chuyện chúng mình</p>
          <h2>Những cột mốc nhỏ dẫn đến ngày trọng đại</h2>
        </div>
        <div class="story-grid">
          ${renderStoryCards(weddingData.timeline)}
        </div>
      </section>

      <section class="section countdown-section">
        <div class="countdown-panel reveal">
          <p class="eyebrow">The Big Day</p>
          <h2>${safeHtml(weddingData.couple.bride.name)} & ${safeHtml(weddingData.couple.groom.name)}</h2>
          <p>Một lời chúc của bạn chắc chắn sẽ làm ngày vui của chúng mình thêm trọn vẹn.</p>
          <div class="countdown-grid" id="countdown">
            <div><strong data-unit="days">00</strong><span>Ngày</span></div>
            <div><strong data-unit="hours">00</strong><span>Giờ</span></div>
            <div><strong data-unit="minutes">00</strong><span>Phút</span></div>
            <div><strong data-unit="seconds">00</strong><span>Giây</span></div>
          </div>
          <div class="hero-actions">
            <button type="button" class="solid-button" data-open-modal="rsvp-modal">Xác nhận tham dự</button>
            <button type="button" class="ghost-button" data-open-modal="gift-modal">Mừng cưới</button>
          </div>
        </div>
      </section>

      <section id="gallery" class="section gallery-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Album hình cưới</p>
          <h2>Ảnh demo để bạn thay thế bất cứ lúc nào</h2>
        </div>
        <div class="gallery-grid">
          ${renderGalleryItems(weddingData.gallery)}
        </div>
      </section>

      <section id="events" class="section events-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Sự kiện cưới</p>
          <h2>Lưu lại lịch để chung vui cùng chúng mình</h2>
        </div>
        <div class="events-grid">
          ${renderEvents(weddingData.events)}
        </div>
      </section>

      <section id="wishes" class="section wishes-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Sổ lưu bút</p>
          <h2>Lời chúc từ những người thương quý</h2>
        </div>
        <div class="wishes-layout">
          <form class="wish-form reveal" id="wish-form">
            <label>
              Tên của bạn
              <input name="name" type="text" placeholder="Ví dụ: Quang Vinh" required />
            </label>
            <label>
              Lời chúc
              <textarea name="message" rows="5" placeholder="Gửi đôi lời thật đẹp đến cô dâu chú rể..." required></textarea>
            </label>
            <button type="submit" class="solid-button">Gửi lời chúc</button>
            <p class="form-note" id="wish-feedback"></p>
          </form>
          <div class="wish-list reveal" id="wish-list">
            ${renderWishItems(weddingData.sampleWishes)}
          </div>
        </div>
      </section>

      <section class="section gift-section">
        <div class="section-heading reveal">
          <p class="eyebrow">Hộp mừng cưới</p>
          <h2>Mã QR demo để bạn thay bằng ảnh thật</h2>
        </div>
        <div class="bank-grid">
          ${renderBankCards(weddingData.bankAccounts)}
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <p>${safeHtml(weddingData.couple.bride.name)} & ${safeHtml(weddingData.couple.groom.name)}</p>
      <p>Sự hiện diện của bạn là niềm vui lớn nhất của chúng mình.</p>
    </footer>
  </div>

  <div class="modal-shell" id="wish-modal" aria-hidden="true">
    <div class="modal-card">
      <button type="button" class="modal-close" data-close-modal>&times;</button>
      <p class="eyebrow">Gửi lời chúc</p>
      <h3>Để lại đôi dòng cho ngày vui</h3>
      <p>Bạn có thể dùng form ở phần sổ lưu bút hoặc nhập nhanh ngay tại đây.</p>
      <button type="button" class="solid-button" data-scroll-target="#wishes">Mở sổ lưu bút</button>
    </div>
  </div>

  <div class="modal-shell" id="rsvp-modal" aria-hidden="true">
    <div class="modal-card">
      <button type="button" class="modal-close" data-close-modal>&times;</button>
      <p class="eyebrow">Xác nhận tham dự</p>
      <h3>Phản hồi nhanh</h3>
      <form id="rsvp-form" class="stack-form">
        <label>
          Họ và tên
          <input name="guest" type="text" required placeholder="Tên khách mời" />
        </label>
        <label>
          Số người tham dự
          <input name="attendees" type="number" min="1" max="10" value="1" required />
        </label>
        <label>
          Ghi chú
          <textarea name="note" rows="3" placeholder="Ví dụ: ăn chay, đến buổi tối..."></textarea>
        </label>
        <button type="submit" class="solid-button">Gửi xác nhận</button>
        <p class="form-note" id="rsvp-feedback"></p>
      </form>
    </div>
  </div>

  <div class="modal-shell" id="gift-modal" aria-hidden="true">
    <div class="modal-card modal-card--wide">
      <button type="button" class="modal-close" data-close-modal>&times;</button>
      <p class="eyebrow">Mừng cưới</p>
      <h3>Thông tin chuyển khoản demo</h3>
      <div class="bank-grid bank-grid--modal">
        ${renderBankCards(weddingData.bankAccounts)}
      </div>
    </div>
  </div>

  <div class="lightbox-shell" id="lightbox" aria-hidden="true">
    <button type="button" class="lightbox-close" data-close-lightbox>&times;</button>
    <button type="button" class="lightbox-nav lightbox-nav--prev" data-lightbox-nav="-1">&#8249;</button>
    <img src="" alt="Ảnh cưới phóng to" id="lightbox-image" />
    <button type="button" class="lightbox-nav lightbox-nav--next" data-lightbox-nav="1">&#8250;</button>
  </div>
`;

const countdownTarget = new Date(weddingData.weddingDateTime);
const countdownElement = document.querySelector("#countdown");
const wishListElement = document.querySelector("#wish-list");
const wishFeedback = document.querySelector("#wish-feedback");
const rsvpFeedback = document.querySelector("#rsvp-feedback");

const getStoredWishes = () => getStoredItem("wedding-wishes", []);
const setStoredWishes = (items) => setStoredItem("wedding-wishes", items);

const getStoredRsvp = () => getStoredItem("wedding-rsvp", []);
const setStoredRsvp = (items) => setStoredItem("wedding-rsvp", items);

const updateWishList = (items) => {
  wishListElement.innerHTML = renderWishItems(items);
};

// Countdown with auto-stop when expired
let countdownInterval = null;
const syncCountdown = () => {
  const values = formatCountdown(countdownTarget);
  Object.entries(values).forEach(([unit, value]) => {
    if (unit !== "isExpired") {
      const node = countdownElement.querySelector(`[data-unit="${unit}"]`);
      if (node) {
        node.textContent = value;
      }
    }
  });

  if (values.isExpired && countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }
};

syncCountdown();
countdownInterval = setInterval(syncCountdown, 1000);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  },
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const openModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (!modal) {
    return;
  }
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
};

const closeModal = (modal) => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (
    !document.querySelector(".modal-shell.is-open") &&
    !document.querySelector(".lightbox-shell.is-open")
  ) {
    document.body.classList.remove("no-scroll");
  }
};

document.addEventListener("click", async (event) => {
  const openButton = event.target.closest("[data-open-modal]");
  const closeButton = event.target.closest("[data-close-modal]");
  const scrollButton = event.target.closest("[data-scroll-target]");
  const copyButton = event.target.closest("[data-copy]");
  const confirmEventButton = event.target.closest("[data-confirm-event]");
  const galleryButton = event.target.closest("[data-lightbox-index]");

  if (openButton) {
    openModal(openButton.dataset.openModal);
  }

  if (closeButton) {
    closeModal(closeButton.closest(".modal-shell"));
  }

  if (scrollButton) {
    const target = document.querySelector(scrollButton.dataset.scrollTarget);
    document
      .querySelectorAll(".modal-shell.is-open")
      .forEach((modal) => closeModal(modal));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (copyButton) {
    const success = await copyToClipboard(copyButton.dataset.copy || "");
    if (success) {
      copyButton.textContent = "Đã sao chép";
      window.setTimeout(() => {
        copyButton.textContent = "Sao chép STK";
      }, 1600);
    }
  }

  if (confirmEventButton) {
    const eventIndex = Number(confirmEventButton.dataset.confirmEvent);
    const selectedEvent = weddingData.events[eventIndex];
    if (selectedEvent) {
      window.currentSelectedEvent = {
        index: eventIndex,
        title: selectedEvent.title,
        date: selectedEvent.dateLabel,
      };
    }
    openModal("rsvp-modal");
  }

  if (galleryButton) {
    openLightbox(Number(galleryButton.dataset.lightboxIndex));
  }
});

document.querySelectorAll(".modal-shell").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

document
  .querySelector("#wish-form")
  ?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    try {
      const form = new FormData(formElement);
      const payload = {
        name: String(form.get("name") || "").trim(),
        message: String(form.get("message") || "").trim(),
      };

      if (!payload.name || !payload.message) {
        wishFeedback.textContent = "Vui lòng nhập đầy đủ tên và lời chúc.";
        return;
      }

      wishFeedback.textContent = "Đang gửi lời chúc...";

      const result = await apiCall("/api/journals", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (result.ok) {
        const nextItems = [result.data, ...getStoredWishes()];
        setStoredWishes(nextItems);
        updateWishList([...nextItems, ...weddingData.sampleWishes]);
        wishFeedback.textContent = "Lời chúc đã được gửi thành công.";
      } else {
        const localItems = [payload, ...getStoredWishes()];
        setStoredWishes(localItems);
        updateWishList([...localItems, ...weddingData.sampleWishes]);
        wishFeedback.textContent =
          "Đã lưu lời chúc trên trình duyệt (backend lỗi 502).";
      }

      formElement.reset();
    } catch (error) {
      console.error("❌ Wish form error:", error);
      wishFeedback.textContent =
        "Lỗi: " + (error.message || "Không thể gửi lời chúc");
    }
  });

document
  .querySelector("#rsvp-form")
  ?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;

    try {
      const form = new FormData(formElement);
      const payload = {
        guest: String(form.get("guest") || "").trim(),
        attendees: Number(form.get("attendees") || 1),
        note: String(form.get("note") || "").trim(),
        eventName: window.currentSelectedEvent?.title || "Tất cả sự kiện",
        eventDate: window.currentSelectedEvent?.date || "",
      };

      if (!payload.guest) {
        rsvpFeedback.textContent = "Vui lòng nhập tên.";
        return;
      }

      rsvpFeedback.textContent = "Đang gửi xác nhận...";

      const result = await apiCall("/api/rsvp", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (result.ok) {
        const localItems = [result.data, ...getStoredRsvp()];
        setStoredRsvp(localItems);
        rsvpFeedback.textContent = "Xác nhận tham dự đã được gửi thành công.";
      } else {
        const localItems = [payload, ...getStoredRsvp()];
        setStoredRsvp(localItems);
        rsvpFeedback.textContent = "Đã lưu xác nhận tham dự (backend lỗi 502).";
      }

      formElement.reset();
    } catch (error) {
      console.error("❌ RSVP form error:", error);
      rsvpFeedback.textContent =
        "Lỗi: " + (error.message || "Không thể gửi xác nhận");
    }
  });

const hydrateWishList = async () => {
  const localItems = getStoredWishes();

  const result = await apiCall("/api/journals?limit=100");
  if (result.ok && result.data.data) {
    const normalized = result.data.data.map((item) => ({
      name: item.name,
      message: item.message,
    }));
    updateWishList([...normalized, ...localItems, ...weddingData.sampleWishes]);
  } else {
    updateWishList([...localItems, ...weddingData.sampleWishes]);
  }
};

hydrateWishList();

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
let currentLightboxIndex = 0;

const openLightbox = (index) => {
  currentLightboxIndex = index;
  lightboxImage.src = weddingData.gallery[currentLightboxIndex];
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-shell.is-open")) {
    document.body.classList.remove("no-scroll");
  }
};

const moveLightbox = (step) => {
  currentLightboxIndex =
    (currentLightboxIndex + step + weddingData.gallery.length) %
    weddingData.gallery.length;
  lightboxImage.src = weddingData.gallery[currentLightboxIndex];
};

lightbox?.addEventListener("click", (event) => {
  if (
    event.target === lightbox ||
    event.target.closest("[data-close-lightbox]")
  ) {
    closeLightbox();
  }
  const navButton = event.target.closest("[data-lightbox-nav]");
  if (navButton) {
    moveLightbox(Number(navButton.dataset.lightboxNav));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document
      .querySelectorAll(".modal-shell.is-open")
      .forEach((modal) => closeModal(modal));
    if (lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  }

  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  if (event.key === "ArrowRight") {
    moveLightbox(1);
  }

  if (event.key === "ArrowLeft") {
    moveLightbox(-1);
  }
});

const heroSection = document.querySelector(".hero-section");

// Throttle scroll event - only recalculate every 16ms (~60fps)
const handleScroll = throttle(() => {
  const offset = window.scrollY * 0.12;
  heroSection?.style.setProperty("--hero-shift", `${Math.min(offset, 48)}px`);
}, 16);

window.addEventListener("scroll", handleScroll);
