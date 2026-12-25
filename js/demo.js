// جایگزین نمایشی بک‌اند (ورود/خروج/دیدگاه). هیچ اطلاعاتی به سرور ارسال نمی‌شود و رمز ذخیره نمی‌شود.
(function () {
  var KEY = "aria.demoUser", user = null;
  try { user = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
  function save(u) { try { u ? localStorage.setItem(KEY, JSON.stringify(u)) : localStorage.removeItem(KEY); } catch (e) { } }

  var page = location.pathname.split("/").pop();
  if (!user && (page === "profile.html" || page === "admin.html")) { location.replace("login.html"); return; }

  document.querySelectorAll("[data-auth]").forEach(function (el) { el.hidden = (el.dataset.auth === "in") !== !!user; });
  if (user) {
    var v = { first: user.first, last: user.last, full: (user.first + " " + user.last).trim(), phone: user.phone, initial: user.first.charAt(0) };
    document.querySelectorAll("[data-user]").forEach(function (el) { el.textContent = v[el.dataset.user]; });
    var map = { FirstName: v.first, LastName: v.last, Phone: v.phone };
    document.querySelectorAll("[data-user-value]").forEach(function (el) { el.value = map[el.dataset.userValue] || ""; });
    var nameEl = document.querySelector(".admin-user-meta strong");
    if (nameEl) { nameEl.textContent = v.first; document.querySelector(".admin-user-avatar").textContent = v.initial; }
  }

  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.hasAttribute("data-logout")) { e.preventDefault(); save(null); location.href = "index.html"; return; }
    var type = f.dataset.demo;
    function val(n) { return f.elements[n] ? f.elements[n].value.trim() : ""; }
    if (type === "login" || type === "register") {
      e.preventDefault();
      var box = f.querySelector(".auth-summary"), phone = val("PhoneNumber"), pass = val("Password"), err = "";
      if (!/^09\d{9}$/.test(phone)) err = "فرمت شماره موبایل اشتباه است.";
      else if (!pass) err = "رمز عبور الزامی است";
      else if (type === "register") {
        if (!val("FirstName") || !val("LastName")) err = "نام و نام خانوادگی الزامی است";
        else if (pass.length < 8) err = "رمز عبور باید حداقل 8 کاراکتر باشد";
        else if (pass !== val("ConfirmPassword")) err = "رمز عبور و تکرار آن یکسان نیست";
      }
      if (box) box.textContent = err;
      if (err) return;
      save({ first: val("FirstName") || "کاربر", last: val("LastName") || "نمایشی", phone: phone });
      location.href = "index.html";
    } else if (type === "forgotpassword") {
      e.preventDefault();
    } else if (type === "answer") {
      e.preventDefault();
      var text = val("Text"); if (!text) return;
      var p = document.createElement("p"); p.className = "qa-answer-text"; p.textContent = text;
      var wrap = document.createElement("div"); wrap.className = "qa-answer"; wrap.appendChild(p);
      f.closest(".qa-item").appendChild(wrap); f.remove();
    } else if (f.id === "qaForm") {
      e.preventDefault();
      var t = val("Text"); if (!t) return;
      var a = document.createElement("article"); a.className = "qa-item";
      a.innerHTML = '<div class="qa-item-top"><div class="qa-user-meta"><span class="qa-username"></span><span class="qa-time">همین حالا</span></div></div><p class="qa-question"></p>';
      a.querySelector(".qa-username").textContent = user ? user.first + " " + user.last : "کاربر";
      a.querySelector(".qa-question").textContent = t;
      document.getElementById("qaList").prepend(a); f.reset();
    } else if (f.classList.contains("profile-form")) {
      e.preventDefault();
    }
  });
})();
