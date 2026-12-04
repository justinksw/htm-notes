/**
 * Official figure / study-aid popup for HTM 00 (v5; same v4 interaction).
 * Vanilla JS, no build step, no framework.
 * Jump nav and retrieval remain no-JS.
 *
 * In-page figures are complete and scaled to the column (CSS).
 * Tapping the figure or “Open full figure” opens a <dialog> with the
 * same redrawn figure.
 *
 * On a phone, pinch and one-finger pan are the primary zoom / pan
 * methods (touchstart / touchmove / touchend, {passive: false}).
 * Zoom in / Zoom out / Reset stay in the markup as a pointer / desktop
 * fallback and are hidden in CSS on small / coarse-pointer screens.
 * Do not add instructional copy.
 *
 * Esc, Close, and a backdrop click close the dialog. Backdrop close
 * works when the click hits the dialog itself (the inset padding from
 * 880px up). On 320–430 the overlay is edge-to-edge, so Close and
 * Escape are the close methods. Focus returns to the opener.
 */
(function () {
  "use strict";

  var MIN_SCALE_FACTOR = 1; // relative to the fit-to-viewport scale
  var MAX_SCALE_FACTOR = 6;
  var STEP = 1.25;

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function initBlock(block) {
    var openers = block.querySelectorAll("[data-figure-open]");
    var dialogId = block.getAttribute("data-dialog");
    var dialog = dialogId ? document.getElementById(dialogId) : null;
    if (!dialog || !openers.length) return;

    var viewport = dialog.querySelector(".figure-zoom-viewport");
    var canvas = dialog.querySelector(".figure-zoom-canvas");
    var closeBtn = dialog.querySelector(".figure-dialog-close");
    var zoomInBtn = dialog.querySelector("[data-zoom-in]");
    var zoomOutBtn = dialog.querySelector("[data-zoom-out]");
    var resetBtn = dialog.querySelector("[data-zoom-reset]");
    if (!viewport || !canvas) return;

    var fitScale = 1;
    var scale = 1;
    var tx = 0;
    var ty = 0;
    var lastOpener = null;
    var pointers = new Map();
    var lastPinch = null;
    var panning = null;
    var touchPts = new Map();
    var lastTouchPinch = null;
    var touchPanning = null;
    var docGuardsBound = false;

    function naturalSize() {
      return {
        w: Number(canvas.getAttribute("data-natural-width")) || canvas.scrollWidth || 1020,
        h: Number(canvas.getAttribute("data-natural-height")) || canvas.scrollHeight || 430,
      };
    }

    function originTranslate() {
      var nat = naturalSize();
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      return {
        x: (vw - nat.w * scale) / 2 + tx,
        y: (vh - nat.h * scale) / 2 + ty,
      };
    }

    function apply() {
      var o = originTranslate();
      canvas.style.transform =
        "translate(" + o.x + "px, " + o.y + "px) scale(" + scale + ")";
    }

    function setScale(next, cx, cy) {
      var prev = scale;
      var nextScale = clamp(next, fitScale * MIN_SCALE_FACTOR, fitScale * MAX_SCALE_FACTOR);
      if (typeof cx === "number" && typeof cy === "number" && prev !== 0) {
        var rect = viewport.getBoundingClientRect();
        var px = cx - rect.left;
        var py = cy - rect.top;
        var before = originTranslate();
        var fx = (px - before.x) / prev;
        var fy = (py - before.y) / prev;
        scale = nextScale;
        var nat = naturalSize();
        var vw = viewport.clientWidth;
        var vh = viewport.clientHeight;
        tx = px - fx * scale - (vw - nat.w * scale) / 2;
        ty = py - fy * scale - (vh - nat.h * scale) / 2;
      } else {
        scale = nextScale;
      }
      apply();
      if (zoomInBtn) {
        zoomInBtn.disabled = scale >= fitScale * MAX_SCALE_FACTOR - 0.001;
      }
      if (zoomOutBtn) {
        zoomOutBtn.disabled = scale <= fitScale * MIN_SCALE_FACTOR + 0.001;
      }
    }

    function computeFit() {
      var natW = Number(canvas.getAttribute("data-natural-width")) || canvas.scrollWidth || 1020;
      var natH = Number(canvas.getAttribute("data-natural-height")) || canvas.scrollHeight || 430;
      var vw = viewport.clientWidth;
      var vh = viewport.clientHeight;
      var pad = 16;
      var sx = (vw - pad) / natW;
      var sy = (vh - pad) / natH;
      fitScale = Math.min(sx, sy, 1.15);
      if (!isFinite(fitScale) || fitScale <= 0) fitScale = 1;
    }

    function resetView() {
      computeFit();
      tx = 0;
      ty = 0;
      setScale(fitScale);
    }

    function isOpen() {
      return dialog.open || dialog.classList.contains("is-open-fallback");
    }

    function guardTouchMove(e) {
      if (!isOpen()) return;
      e.preventDefault();
    }

    function guardGesture(e) {
      if (!isOpen()) return;
      e.preventDefault();
    }

    function bindDocGuards() {
      if (docGuardsBound) return;
      document.addEventListener("touchmove", guardTouchMove, { passive: false, capture: true });
      document.addEventListener("gesturestart", guardGesture, { passive: false, capture: true });
      document.addEventListener("gesturechange", guardGesture, { passive: false, capture: true });
      docGuardsBound = true;
    }

    function unbindDocGuards() {
      if (!docGuardsBound) return;
      document.removeEventListener("touchmove", guardTouchMove, { capture: true });
      document.removeEventListener("gesturestart", guardGesture, { capture: true });
      document.removeEventListener("gesturechange", guardGesture, { capture: true });
      docGuardsBound = false;
    }

    function open(from) {
      lastOpener = from || document.activeElement;
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
        dialog.classList.add("is-open-fallback");
      }
      document.documentElement.classList.add("figure-dialog-open");
      document.body.classList.add("figure-dialog-open");
      bindDocGuards();
      resetView();
      requestAnimationFrame(function () {
        resetView();
        if (closeBtn) closeBtn.focus();
      });
    }

    function close() {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        dialog.classList.remove("is-open-fallback");
        restore();
      }
    }

    function restore() {
      document.documentElement.classList.remove("figure-dialog-open");
      document.body.classList.remove("figure-dialog-open");
      unbindDocGuards();
      pointers.clear();
      lastPinch = null;
      panning = null;
      touchPts.clear();
      lastTouchPinch = null;
      touchPanning = null;
      if (lastOpener && typeof lastOpener.focus === "function") {
        lastOpener.focus();
      }
    }

    openers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        open(btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);

    dialog.addEventListener("cancel", function (e) {
      e.preventDefault();
      close();
    });
    dialog.addEventListener("close", restore);

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) close();
    });

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function () {
        var rect = viewport.getBoundingClientRect();
        setScale(scale * STEP, rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function () {
        var rect = viewport.getBoundingClientRect();
        setScale(scale / STEP, rect.left + rect.width / 2, rect.top + rect.height / 2);
      });
    }
    if (resetBtn) resetBtn.addEventListener("click", resetView);

    viewport.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        var factor = e.deltaY < 0 ? STEP : 1 / STEP;
        if (Math.abs(e.deltaY) < 40) {
          factor = e.deltaY < 0 ? 1.08 : 1 / 1.08;
        }
        setScale(scale * factor, e.clientX, e.clientY);
      },
      { passive: false }
    );

    /* ---- Touch path (primary on mobile / iPhone) ---- */

    function syncTouches(e) {
      touchPts.clear();
      for (var i = 0; i < e.touches.length; i++) {
        var t = e.touches[i];
        touchPts.set(t.identifier, { x: t.clientX, y: t.clientY });
      }
    }

    function touchPinchState() {
      if (touchPts.size < 2) return null;
      var pts = Array.from(touchPts.values());
      var dx = pts[1].x - pts[0].x;
      var dy = pts[1].y - pts[0].y;
      return {
        dist: Math.hypot(dx, dy),
        cx: (pts[0].x + pts[1].x) / 2,
        cy: (pts[0].y + pts[1].y) / 2,
      };
    }

    function beginTouchGesture() {
      if (touchPts.size >= 2) {
        touchPanning = null;
        lastTouchPinch = touchPinchState();
      } else if (touchPts.size === 1) {
        lastTouchPinch = null;
        var p = touchPts.values().next().value;
        touchPanning = { x: p.x, y: p.y, tx: tx, ty: ty };
      } else {
        lastTouchPinch = null;
        touchPanning = null;
      }
    }

    viewport.addEventListener(
      "touchstart",
      function (e) {
        e.preventDefault();
        syncTouches(e);
        beginTouchGesture();
      },
      { passive: false }
    );

    viewport.addEventListener(
      "touchmove",
      function (e) {
        e.preventDefault();
        syncTouches(e);
        if (touchPts.size >= 2) {
          if (!lastTouchPinch) lastTouchPinch = touchPinchState();
          var now = touchPinchState();
          if (!now || !lastTouchPinch || lastTouchPinch.dist < 1) return;
          var next = scale * (now.dist / lastTouchPinch.dist);
          setScale(next, now.cx, now.cy);
          lastTouchPinch = now;
        } else if (touchPts.size === 1 && touchPanning) {
          var p = touchPts.values().next().value;
          tx = touchPanning.tx + (p.x - touchPanning.x);
          ty = touchPanning.ty + (p.y - touchPanning.y);
          apply();
        }
      },
      { passive: false }
    );

    function endTouch(e) {
      syncTouches(e);
      beginTouchGesture();
    }

    viewport.addEventListener("touchend", endTouch, { passive: false });
    viewport.addEventListener("touchcancel", endTouch, { passive: false });

    /* ---- Pointer path (mouse / stylus; ignore touch to avoid double-handling) ---- */

    viewport.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      viewport.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        panning = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
        lastPinch = null;
      } else if (pointers.size === 2) {
        panning = null;
        lastPinch = pinchState();
      }
    });

    viewport.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2 && lastPinch) {
        var now = pinchState();
        if (!now || lastPinch.dist < 1) return;
        var next = scale * (now.dist / lastPinch.dist);
        setScale(next, now.cx, now.cy);
        lastPinch = now;
      } else if (pointers.size === 1 && panning) {
        tx = panning.tx + (e.clientX - panning.x);
        ty = panning.ty + (e.clientY - panning.y);
        apply();
      }
    });

    function endPointer(e) {
      if (e.pointerType === "touch") return;
      if (pointers.has(e.pointerId)) pointers.delete(e.pointerId);
      if (pointers.size < 2) lastPinch = null;
      if (pointers.size === 1) {
        var remain = pointers.values().next().value;
        panning = { x: remain.x, y: remain.y, tx: tx, ty: ty };
      } else {
        panning = null;
      }
    }

    viewport.addEventListener("pointerup", endPointer);
    viewport.addEventListener("pointercancel", endPointer);
    viewport.addEventListener("lostpointercapture", endPointer);

    function pinchState() {
      if (pointers.size < 2) return null;
      var pts = Array.from(pointers.values());
      var dx = pts[1].x - pts[0].x;
      var dy = pts[1].y - pts[0].y;
      return {
        dist: Math.hypot(dx, dy),
        cx: (pts[0].x + pts[1].x) / 2,
        cy: (pts[0].y + pts[1].y) / 2,
      };
    }

    function onViewportChange() {
      if (!isOpen()) return;
      var rel = scale / fitScale;
      computeFit();
      if (Math.abs(rel - 1) < 0.08) {
        resetView();
      } else {
        setScale(fitScale * rel);
      }
    }

    window.addEventListener("resize", onViewportChange);
    window.addEventListener("orientationchange", function () {
      setTimeout(onViewportChange, 50);
      setTimeout(onViewportChange, 250);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onViewportChange);
    }
  }

  function init() {
    document.querySelectorAll("[data-figure-block]").forEach(initBlock);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
