import {
  CURIOS,
  session,
  loadNextInPlaylist,
  computeStageRect,
  tapCrackAt,
  stepWorkshop,
  drawFullBackground,
  drawCurioStage,
  drawTopHud,
  drawRoundRect,
  pointInRect
} from '../workshop.js';

const TAP_SLOP_PX = 24;
const TAP_MAX_MS = 750;

export function createScene() {
  let app = null;
  let downState = null;
  let enteringDetail = false;
  let mainBtnRect = null;
  let nextChipRect = null;

  function getHudTop() {
    return Math.max(18, app.regions.safe.top + 6);
  }

  function getStage() {
    const hudTop = getHudTop();
    const hudBottom = hudTop + 122;
    const bottomTop = session.completed && nextChipRect
      ? nextChipRect.y - 34
      : (mainBtnRect ? mainBtnRect.y - 52 : app.regions.safe.bottom - 160);
    return computeStageRect(app.regions, false, hudBottom, bottomTop);
  }

  function computeLayout() {
    if (!app || !app.regions) return;
    const regions = app.regions;
    mainBtnRect = regions.placeCenteredHitbox({
      width: 444,
      height: 94,
      hardMinWidth: 260,
      preferredY: regions.safe.bottom - 114,
      bottomGap: 18,
      avoidGap: 14
    });
    nextChipRect = regions.placeCenteredHitbox({
      width: 284,
      height: 88,
      hardMinWidth: 220,
      preferredY: mainBtnRect.y - 96,
      bottomGap: 18,
      avoidGap: 14
    });
  }

  function requestEnterDetail() {
    if (enteringDetail) return;
    if (typeof dy !== 'undefined' && typeof dy.enterDetail === 'function') {
      enteringDetail = true;
      try {
        dy.enterDetail({
          complete: function () { enteringDetail = false; },
          fail: function () { enteringDetail = false; }
        });
      } catch (err) {
        enteringDetail = false;
      }
      setTimeout(function () { enteringDetail = false; }, 600);
    }
  }

  return {
    mount(hostApp) {
      app = hostApp;
      downState = null;
      enteringDetail = false;
      computeLayout();
      app.audio.ensureBgm();
    },

    unmount() {
      downState = null;
      enteringDetail = false;
      app = null;
    },

    onLayout() {
      downState = null;
      computeLayout();
    },

    update(dt) {
      return stepWorkshop(dt);
    },

    onPointer(type, p, e) {
      if (!app || !app.regions) return;
      if (type === 'pointerdown') {
        if (!p) return;
        downState = {
          id: e.pointerId,
          cx: e.clientX,
          cy: e.clientY,
          time: e.timeStamp,
          hitMain: pointInRect(p, mainBtnRect),
          hitNext: session.completed && pointInRect(p, nextChipRect)
        };
        app.invalidate();
        return;
      }

      if (type !== 'pointerup' && type !== 'pointercancel') return;
      if (!downState || e.pointerId !== downState.id) return;

      const state = downState;
      downState = null;
      if (type === 'pointercancel') {
        app.invalidate();
        return;
      }

      const moved = Math.hypot(e.clientX - state.cx, e.clientY - state.cy) > TAP_SLOP_PX;
      if (moved || e.timeStamp - state.time > TAP_MAX_MS || !p) {
        app.invalidate();
        return;
      }

      if (state.hitMain && pointInRect(p, mainBtnRect)) {
        app.vibrate();
        requestEnterDetail();
        app.invalidate();
        return;
      }

      if (session.completed && state.hitNext && pointInRect(p, nextChipRect)) {
        loadNextInPlaylist();
        app.audio.playTap();
        app.vibrate();
        app.invalidate();
        return;
      }

      if (app.regions.isPointInteractive(p, 0)) {
        const stageRect = getStage();
        if (session.completed) {
          if (Math.hypot(p.x - stageRect.cx, p.y - stageRect.cy) <= stageRect.size * 0.52) {
            loadNextInPlaylist();
            app.audio.playTap();
            app.vibrate();
          }
        } else {
          tapCrackAt(p, stageRect, app.audio, app.store, app.vibrate);
        }
        app.invalidate();
      }
    },

    render(ctx) {
      if (!app || !app.regions) return;
      drawFullBackground(ctx, app.canvas);
      app.applyDesignTransform(ctx);

      const regions = app.regions;
      drawTopHud(ctx, app.font, getHudTop(), regions.centeredBand, app.store, false);

      const stageRect = getStage();
      drawCurioStage(ctx, app.font, stageRect);

      const curio = CURIOS[session.curioIndex];
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (session.completed && nextChipRect) {
        const hintBand = regions.centeredBand(stageRect.y + stageRect.size + 2, nextChipRect.y - 2, 12);
        ctx.fillStyle = '#ffe599';
        ctx.font = 'bold 24px ' + app.font;
        ctx.fillText(curio.easterText, hintBand.cx, nextChipRect.y - 20);

        const pressedNext = Boolean(downState && downState.hitNext);
        ctx.fillStyle = pressedNext ? 'rgba(255, 255, 255, 0.22)' : 'rgba(24, 16, 12, 0.84)';
        drawRoundRect(ctx, nextChipRect.x, nextChipRect.y, nextChipRect.w, nextChipRect.h, nextChipRect.h * 0.5);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 229, 153, 0.55)';
        ctx.lineWidth = 2;
        drawRoundRect(ctx, nextChipRect.x, nextChipRect.y, nextChipRect.w, nextChipRect.h, nextChipRect.h * 0.5);
        ctx.stroke();

        ctx.fillStyle = '#fff3d1';
        ctx.font = 'bold 28px ' + app.font;
        ctx.fillText('下一关：换种解压手感', nextChipRect.x + nextChipRect.w * 0.5, nextChipRect.y + nextChipRect.h * 0.5);
      } else if (mainBtnRect) {
        const promptY = mainBtnRect.y - 30;
        const pBand = regions.centeredBand(promptY - 20, promptY + 20, 12);
        ctx.fillStyle = 'rgba(255, 244, 214, 0.95)';
        ctx.font = 'bold 25px ' + app.font;
        let msg = '卡准绿圈单点暴击破壳 · 泥下藏有宝石';
        if (curio.mechanic === 'pop') msg = '点一下连环捏爆包浆泡 · 进工坊一划全爆';
        else if (curio.mechanic === 'peel') msg = '点一下揭开翘角金膜 · 进工坊一撕到底';
        else if (curio.mechanic === 'shatter') msg = '点一下重击崩飞脆壳 · 一刀揭晓盲盒';
        ctx.fillText(msg, pBand.cx, promptY);
      }

      if (mainBtnRect) {
        const pressed = Boolean(downState && downState.hitMain);
        const pad = pressed ? 4 : 0;
        const bx = mainBtnRect.x + pad;
        const by = mainBtnRect.y + pad;
        const bw = mainBtnRect.w - pad * 2;
        const bh = mainBtnRect.h - pad * 2;

        const btnG = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
        btnG.addColorStop(0, '#ffd972');
        btnG.addColorStop(0.5, '#f4b942');
        btnG.addColorStop(1, '#e09119');
        ctx.fillStyle = btnG;
        drawRoundRect(ctx, bx, by, bw, bh, bh * 0.5);
        ctx.fill();

        ctx.strokeStyle = '#fff6d6';
        ctx.lineWidth = 3;
        drawRoundRect(ctx, bx, by, bw, bh, bh * 0.5);
        ctx.stroke();

        ctx.fillStyle = '#261708';
        ctx.font = 'bold 36px ' + app.font;
        ctx.fillText('进工坊爽玩撕膜爆珠', bx + bw * 0.5, by + bh * 0.5);
      }
    }
  };
}
