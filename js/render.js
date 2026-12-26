window.ariaComment = function (c, esc) {
  return `<div class="qa-item-top">
    <div class="qa-avatar" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" stroke-width="1.6" />
            <path d="M4.5 20C5.72925 16.9704 8.63324 15 12 15C15.3668 15 18.2708 16.9704 19.5 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
    </div>
    <div class="qa-user-meta">
        <span class="qa-username">${esc(c.name)}</span>

        

        <span class="qa-time">${esc(c.date)}</span>
    </div>

    
    <button data-auth="in" hidden class="qa-delete-btn" type="button" data-comment-id="${c.id}" data-news-id="${c.newsId}" aria-label="حذف دیدگاه" title="حذف">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
                <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
            </svg>
            <span>حذف</span>
        </button>
</div>

<p class="qa-question">${esc(c.text)}</p>

<div class="qa-actions-row">

    ${c.answer ? "" : `<button data-auth="in" hidden class="qa-reply-btn" type="button" data-question-id="${c.id}">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 14L4 9L9 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M4 9H15C17.7614 9 20 11.2386 20 14C20 16.7614 17.7614 19 15 19H11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            پاسخ
        </button>`}

    <button class="qa-like-btn" type="button" data-comment-id="${c.id}" disabled title="به زودی">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 10V21H4C3.44772 21 3 20.5523 3 20V11C3 10.4477 3.44772 10 4 10H7ZM7 10L11.6923 3.3945C12.0735 2.85567 12.7963 2.68664 13.376 3.00227C14.5164 3.62194 15.1622 4.87275 14.9829 6.15626L14.5 9.6H18.9925C20.0684 9.6 20.9 10.5305 20.8055 11.6023L20.0949 19.6023C20.0104 20.5606 19.2077 21.3 18.2456 21.3H10C8.34315 21.3 7 19.9569 7 18.3V10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
        </svg>
        
        <span class="qa-like-count" data-count="${c.likes}">${c.likes}</span>
    </button>
</div>


` + (c.answer ? `<div class="qa-answer">
    <div class="qa-answer-top">
        <div class="qa-avatar qa-avatar-support" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 13V11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11V13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                <rect x="3" y="13" width="4" height="6" rx="1.5" stroke="currentColor" stroke-width="1.7" />
                <rect x="17" y="13" width="4" height="6" rx="1.5" stroke="currentColor" stroke-width="1.7" />
                <path d="M20 19C20 20.6569 18.6569 22 17 22H14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            </svg>
        </div>
        <div class="qa-user-meta">
            <span class="qa-answer-name">پشتیبانی کافینت آریا</span>

            
            <span class="qa-time">${esc(c.answer.date)}</span>
        </div>

    </div>
    <p class="qa-answer-text">${esc(c.answer.text)}</p>
    <button class="qa-like-btn" disabled type="button">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 10V21H4C3.44772 21 3 20.5523 3 20V11C3 10.4477 3.44772 10 4 10H7ZM7 10L11.6923 3.3945C12.0735 2.85567 12.7963 2.68664 13.376 3.00227C14.5164 3.62194 15.1622 4.87275 14.9829 6.15626L14.5 9.6H18.9925C20.0684 9.6 20.9 10.5305 20.8055 11.6023L20.0949 19.6023C20.0104 20.5606 19.2077 21.3 18.2456 21.3H10C8.34315 21.3 7 19.9569 7 18.3V10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
        </svg>
        
        <span class="qa-like-count" data-count="0">0</span>
    </button>
</div>` : "");
};
// جایگزین partial های Razor: کارت خبرها، صفحه خبر و دیدگاه‌ها
(function () {
  var news = (window.ARIA_NEWS || []).slice().sort(function (a, b) { return b.id - a.id; });
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function $(id) { return document.getElementById(id); }

  var art = { "اطلاعیه": "speaker", "ثبت نام": "write", "خدمات دانشجویی": "student", "پرداخت قبوض": "wallet" };
  function img(n) { return '<img class="news-art" alt="" src="' + esc(n.image || "images/" + (art[n.category] || "browsing") + ".webp") + '">'; }

  function card(n) {
    return '<article class="news-card"><div class="news-card-media">' +
      '<span class="badge badge-date">' + esc(n.date) + '</span>' +
      (n.isNew ? '<span class="badge badge-new">جدید</span>' : '') +
      '<span class="ph-mono-wrap">' + img(n) + '</span></div>' +
      '<div class="news-card-body"><h3 class="news-card-title">' + esc(n.title) + '</h3>' +
      '<p class="news-card-excerpt">' + esc(n.summary) + '</p>' +
      '<a href="news.html?id=' + n.id + '" class="read-more"><span>بیشتر بخوانید</span>' +
      '<svg class="icon-sm"><use href="#i-chevron-left"></use></svg></a></div></article>';
  }
  if ($("homeNews")) $("homeNews").innerHTML = news.slice(0, 3).map(card).join("");
  if ($("allNews")) $("allNews").innerHTML = news.map(card).join("");

  if (!$("relatedList")) return;
  var id = Number(new URLSearchParams(location.search).get("id"));
  var item = news.filter(function (n) { return n.id === id; })[0] || news[0];
  if (!item) return;
  document.title = item.title + " | کافینت آریا";
  item.author = item.author || "کافینت آریا";
  document.querySelectorAll("[data-news]").forEach(function (el) { el.textContent = item[el.dataset.news]; });
  function list(el, arr) {
    el.innerHTML = arr.map(function (x) { return '<li><span class="dot"><svg><use href="#i-check"></use></svg></span>' + esc(x) + '</li>'; }).join("");
  }
  list($("docList"), item.documents);
  list($("condList"), item.conditions);
  $("countdownGrid").dataset.deadline = item.deadlineISO + "T23:59:59";

  var others = news.filter(function (n) { return n.id !== item.id; });
  $("relatedList").innerHTML = others.map(function (n, i) {
    return '<a href="news.html?id=' + n.id + '" class="related-item"' + (i >= 4 ? " hidden" : "") + '>' +
      '<span class="related-icon">' + img(n) + '</span><span class="related-body">' +
      '<span class="related-badge">' + esc(n.category) + '</span><h5>' + esc(n.title) + '</h5>' +
      '<span class="related-date"><svg><use href="#i-calendar"></use></svg>' + esc(n.date) + '</span></span></a>';
  }).join("");
  $("relatedMore").hidden = others.length <= 4;

  var tpl = window.ariaComment;
  var comments = (window.ARIA_COMMENTS || []).filter(function (c) { return c.newsId === item.id; })
    .sort(function (a, b) { return b.id - a.id; });
  $("qaList").innerHTML = comments.map(function (c, i) {
    return '<article class="qa-item' + (i >= 3 ? " qa-item-hidden" : "") + '">' + tpl(c, esc) + '</article>';
  }).join("");
  $("qaViewAllBtn").hidden = comments.length <= 3;
})();
