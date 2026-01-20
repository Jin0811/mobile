/**
 * 移动端适配
 * 以设计稿750px为例，将布局视口分成10份，则1rem=75px
 * 例如在375px宽的设备上，html的font-size就是 375px / 10 = 37.5px
 */

(function (doc, win) {
  const docEl = doc.documentElement;
  const resizeEvt = "orientationchange" in window ? "orientationchange" : "resize";
  const recalc = function () {
    var clientWidth = docEl.clientWidth;
    if (!clientWidth) return;
    docEl.style.fontSize = clientWidth / 10 + "px";
  };
  if (!doc.addEventListener) return;
  win.addEventListener(resizeEvt, recalc, false);
  doc.addEventListener("DOMContentLoaded", recalc, false);
})(document, window);
