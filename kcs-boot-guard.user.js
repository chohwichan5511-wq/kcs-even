// ==UserScript==
// @name         감정평가실무 부팅 가드 (깜빡임 방지)
// @namespace    kcs-even
// @version      1.0.0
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
  const isArt = /\/articles\/\d+/.test(location.pathname) || /[?&#]articleid=\d+/i.test(location.search + location.hash);
  const isList = /\/menus\/16(?:\/|$)/.test(location.pathname) || /[?&#](?:search\.)?menuid=16(?:&|$)/i.test(location.search + location.hash);
  if (!isArt && !isList) return;
  if (document.getElementById('kcs-boot-style')) return;
  const root = document.documentElement;
  const bg = isArt ? '#eff2f7' : '#f1f4f8';
  root.setAttribute('data-kcs-boot', '1');
  const s = document.createElement('style');
  s.id = 'kcs-boot-style';
  s.textContent =
    'html,body{background:' + bg + '!important;overflow:hidden!important}' +
    'body > :not(#kcs-app):not(#kcs-art-app):not(script):not(style){opacity:0!important;visibility:hidden!important;pointer-events:none!important}' +
    'html::before{content:"";position:fixed;inset:0;z-index:2147483646;background:' + bg + ';pointer-events:none;opacity:1;transition:opacity .2s ease}' +
    'html[data-kcs-boot="1"]::after{content:"";position:fixed;top:50%;left:50%;z-index:2147483647;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2.5px solid rgba(49,130,246,.16);border-top-color:#3182f6;box-sizing:border-box;pointer-events:none;animation:kcs-boot-spin .65s linear infinite;opacity:1;transition:opacity .18s ease}' +
    'html[data-kcs-boot="out"]::before,html[data-kcs-boot="out"]::after{opacity:0!important}' +
    '@keyframes kcs-boot-spin{to{transform:rotate(360deg)}}';
  (root || document.head).appendChild(s);
  setTimeout(function () {
    if (!root.hasAttribute('data-kcs-app')) {
      root.removeAttribute('data-kcs-boot');
      var el = document.getElementById('kcs-boot-style');
      if (el) el.remove();
    }
  }, 5000);
})();
