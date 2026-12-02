/* 监理效能测算系统 — 全局「文字修改」模块
 * 在每一页右下角提供「修改文字」按钮：进入编辑模式后点击任意文字即可修改，
 * 修改内容保存到 localStorage，并在 React 重新渲染后自动回写。
 * 以独立脚本方式注入（不动 app.js 压缩包），降低风险。
 */
(function () {
  "use strict";

  var KEY = "sems.text.overrides";
  var overrides = loadOverrides();   // { path: {html: "...", orig: "..."} }
  var editMode = false;
  var activeEl = null;
  var applying = false;

  function loadOverrides() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveOverrides() {
    try { localStorage.setItem(KEY, JSON.stringify(overrides)); } catch (e) {}
  }

  /* ---------- 稳定路径（从 #root 向下的 nth-child 序列） ---------- */
  function sigOf(el) {
    var parts = [];
    var cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.id) { parts.unshift("#" + cur.id); break; }
      var i = 1, sib = cur.previousElementSibling;
      while (sib) { i++; sib = sib.previousElementSibling; }
      parts.unshift(cur.tagName.toLowerCase() + ":nth-child(" + i + ")");
      cur = cur.parentElement;
    }
    return parts.join(" > ");
  }
  function findBySig(sig) {
    if (!sig) return null;
    var root = document.getElementById("root") || document.body;
    var parts = sig.split(" > ");
    var cur = root;
    for (var p = 0; p < parts.length; p++) {
      var part = parts[p];
      if (part.charAt(0) === "#") {
        cur = document.getElementById(part.slice(1));
        if (!cur) return null;
        continue;
      }
      var m = part.match(/^(.+?):nth-child\((\d+)\)$/);
      if (!m) return null;
      var tag = m[1], idx = parseInt(m[2], 10);
      // 绝对子节点序号（与 sigOf 的 nth-child 语义一致，而非 nth-of-type）
      var kid = cur.children[idx - 1];
      if (!kid || kid.tagName.toLowerCase() !== tag) return null;
      cur = kid;
    }
    return cur;
  }

  /* ---------- 可编辑性判定 ---------- */
  function canEdit(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") return false;
    if (el.getAttribute("contenteditable") === "true") return false;
    if (el.closest && el.closest("#textedit-ui")) return false;
    if (el.textContent.trim().length === 0) return false;
    if (el.querySelector && el.querySelector("button, a, input, textarea, select")) return false;
    return true;
  }
  function findEditable(node) {
    var n = node;
    while (n && n !== document.body) {
      if (canEdit(n)) return n;
      n = n.parentElement;
    }
    return null;
  }

  /* ---------- 回写已保存文字 ---------- */
  function applyOverrides() {
    if (applying) return;
    applying = true;
    try {
      for (var sig in overrides) {
        if (!overrides.hasOwnProperty(sig)) continue;
        var o = overrides[sig];
        var el = findBySig(sig);
        if (!el) continue;
        if (el === activeEl) continue;            // 正在编辑的不回写
        if (el.innerHTML === o.html) continue;    // 已生效
        if (el.innerHTML !== o.orig) continue;    // 结构变化/动态数据 -> 不覆盖，避免破坏
        if (el.children.length === 0) el.textContent = o.html;
        else el.innerHTML = o.html;
      }
    } catch (e) {}
    applying = false;
  }

  /* 监听 React 重渲染，退出编辑态后自动回写 */
  var scheduled = false;
  function scheduleApply() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; applyOverrides(); });
  }
  var mo = new MutationObserver(function () {
    if (editMode || applying) return;
    if (Object.keys(overrides).length === 0) return;
    scheduleApply();
  });
  mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true });

  /* ---------- 编辑交互 ---------- */
  function beginEdit(el) {
    if (activeEl && activeEl !== el) commitEdit(activeEl);
    activeEl = el;
    el.__orig = el.innerHTML;
    el.setAttribute("contenteditable", "true");
    el.classList.add("te-editing");
    el.focus();
    try {
      var r = document.createRange();
      r.selectNodeContents(el);
      r.collapse(false);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
    } catch (e) {}
    el.addEventListener("blur", onBlur);
  }
  function onBlur() { commitEdit(activeEl); }
  function commitEdit(el) {
    if (!el) return;
    el.removeEventListener("blur", onBlur);
    el.removeAttribute("contenteditable");
    el.classList.remove("te-editing");
    var html = el.innerHTML;
    var sig = sigOf(el);
    if (html && html !== (el.__orig || "")) {
      overrides[sig] = { orig: el.__orig || el.innerHTML, html: html };
      saveOverrides();
    }
    if (activeEl === el) activeEl = null;
    applyOverrides();
  }

  /* ---------- 浮动 UI ---------- */
  function buildUI() {
    var ui = document.createElement("div");
    ui.id = "textedit-ui";
    ui.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-end;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;";

    var hint = document.createElement("div");
    hint.id = "te-hint";
    hint.style.cssText = "display:none;max-width:248px;margin-bottom:10px;padding:11px 14px;background:#16345d;color:#fff;font-size:12px;line-height:1.75;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);";
    hint.innerHTML = "文字修改模式已开启：<br>点击页面上任意文字即可编辑，点击别处自动保存。<br><span id='te-reset' style='color:#9ec5ff;cursor:pointer;text-decoration:underline;'>恢复全部默认文字</span>";

    var btn = document.createElement("button");
    btn.id = "te-btn";
    btn.textContent = "✎ 修改文字";
    btn.style.cssText = "padding:11px 18px;background:#22528f;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 8px 24px rgba(34,82,143,.35);";

    ui.appendChild(hint);
    ui.appendChild(btn);
    document.body.appendChild(ui);

    btn.addEventListener("click", function () {
      editMode = !editMode;
      if (editMode) {
        btn.textContent = "✓ 完成修改";
        btn.style.background = "#1b7a44";
        hint.style.display = "block";
        document.body.style.cursor = "text";
      } else {
        if (activeEl) commitEdit(activeEl);
        btn.textContent = "✎ 修改文字";
        btn.style.background = "#22528f";
        hint.style.display = "none";
        document.body.style.cursor = "";
      }
    });
    hint.querySelector("#te-reset").addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      overrides = {};
      saveOverrides();
      location.reload();
    });
  }

  /* 捕获阶段拦截点击：编辑模式下阻止底层（React）导航，仅做文字编辑 */
  document.addEventListener("click", function (e) {
    if (!editMode) return;
    if (activeEl && activeEl.contains(e.target)) return;   // 在编辑区内 reposition 光标
    if (e.target.closest && e.target.closest("#textedit-ui")) return;
    var target = findEditable(e.target);
    if (!target) {
      if (activeEl) commitEdit(activeEl);
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    if (activeEl !== target) beginEdit(target);
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && editMode) {
      if (activeEl) commitEdit(activeEl);
      document.getElementById("te-btn").click();
    }
  });

  /* ---------- 初始化 ---------- */
  function init() {
    buildUI();
    var tries = 0;
    (function wait() {
      var root = document.getElementById("root");
      if (root && root.children.length) applyOverrides();
      else if (tries++ < 50) setTimeout(wait, 250);
    })();
    setTimeout(applyOverrides, 800);
    setTimeout(applyOverrides, 2000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
