// ==UserScript==
// @name         감정평가실무 부팅 가드 (깜빡임 방지)
// @namespace    kcs-even
// @version      1.1.0
// @description  본 스크립트(1.2MB) 파싱 전 원본 네이버 카페 화면이 번쩍이는 현상을 0ms에 차단하는 초경량 가드 스크립트입니다.
// @match        https://cafe.naver.com/f-e/cafes/26860714/*
// @match        https://cafe.naver.com/ca-fe/cafes/26860714/*
// @match        https://m.cafe.naver.com/ca-fe/web/cafes/26860714/*
// @updateURL    https://raw.githubusercontent.com/chohwichan5511-wq/kcs-even/main/kcs-boot-guard.user.js
// @downloadURL  https://raw.githubusercontent.com/chohwichan5511-wq/kcs-even/main/kcs-boot-guard.user.js
// @grant        none
// @run-at       document-start
// @noframes
// ==/UserScript==
(function () {
  'use strict';
  var isArt = /\/articles\/\d+/.test(location.pathname) || /[?&#]articleid=\d+/i.test(location.search + location.hash);
  var isList = /\/menus\/16(?:\/|$)/.test(location.pathname) || /[?&#](?:search\.)?menuid=16(?:&|$)/i.test(location.search + location.hash);
  if (!isArt && !isList) return;
  var root = document.documentElement;
  if (!root) return;
  var bg = isArt ? '#eff2f7' : '#f1f4f8';
  root.setAttribute('data-kcs-boot', '1');
  var s = document.getElementById('kcs-boot-style');
  if (!s) {
    s = document.createElement('style');
    s.id = 'kcs-boot-style';
    s.textContent =
      'html,body{background:' + bg + '!important;overflow:hidden!important}' +
      'body > :not(#kcs-app):not(#kcs-art-app):not(#kcs-boot-curtain):not(script):not(style){opacity:0!important;visibility:hidden!important;pointer-events:none!important}' +
      '#kcs-boot-curtain{position:fixed!important;inset:0!important;z-index:2147483646!important;background:' + bg + '!important;pointer-events:none!important;display:flex!important;align-items:center!important;justify-content:center!important;opacity:1!important;transition:opacity .18s ease!important}' +
      '#kcs-boot-curtain i{display:block;width:30px;height:30px;border-radius:50%;border:2.5px solid rgba(49,130,246,.16);border-top-color:#3182f6;box-sizing:border-box;animation:kcs-boot-spin .65s linear infinite}' +
      'html[data-kcs-boot="out"] #kcs-boot-curtain{opacity:0!important}' +
      '@keyframes kcs-boot-spin{to{transform:rotate(360deg)}}';
    (document.head || root).appendChild(s);
  }
  function addCurtain() {
    if (document.getElementById('kcs-boot-curtain')) return;
    if (!root.hasAttribute('data-kcs-boot') && root.hasAttribute('data-kcs-app')) return;
    var host = document.body || root;
    var c = document.createElement('div');
    c.id = 'kcs-boot-curtain';
    c.innerHTML = '<i></i>';
    host.appendChild(c);
  }
  addCurtain();
  var mo = new MutationObserver(function () {
    if (root.hasAttribute('data-kcs-app') && !root.hasAttribute('data-kcs-boot')) {
      mo.disconnect();
      var old = document.getElementById('kcs-boot-curtain');
      if (old) old.remove();
      return;
    }
    if (!document.getElementById('kcs-boot-style') && document.head) document.head.appendChild(s);
    if (!document.getElementById('kcs-boot-curtain')) addCurtain();
  });
  mo.observe(root, { childList: true, attributes: true, attributeFilter: ['data-kcs-boot', 'data-kcs-app'] });
  setTimeout(function () {
    mo.disconnect();
    root.removeAttribute('data-kcs-boot');
    var c = document.getElementById('kcs-boot-curtain');
    if (c) c.remove();
    var el = document.getElementById('kcs-boot-style');
    if (el) el.remove();
  }, 5000);
})();
