import {
  CURIOS,
  TOOLS,
  curioImgs,
  curioLoaded,
  session,
  loadCurio,
  loadNextInPlaylist,
  computeStageRect,
  scrubSegment,
  stepWorkshop,
  drawFullBackground,
  drawCurioStage,
  drawTopHud,
  drawRoundRect,
  pointInRect
} from '../workshop.js';

export function createScene() {
  let app = null;
  let dragId = null;
  let lastPoint = null;
  let brushVis = { x: 360, y: 760, active: false, squash: 0 };
  let shelfOpen = false;

  let hudHitRect = null;
  let toolBarRects = [];
  let nextBtnRect = null;
  let replayBtnRect = null;
  let shelfSlots = [];
  let shelfCloseRect = null;
  let lockNoticeText = '';
  let lockNoticeTimer = 0;

  function clearTouches() {
    dragId = null;
    lastPoint = null;
    brushVis.active = false;
    brushVis.squash = 0;
  }

  function getHudTop() {
    return Math.max(16, app.regions.safe.top + 4);
  }

  function getStage() {
    const hudTop = getHudTop();
    const hudBottom = hudTop + 122;
    const barY = toolBarRects.length > 0 ? toolBarRects[0].y : app.regions.safe.bottom - 104;
    const bottomTop = session.completed && replayBtnRect
      ? replayBtnRect.y - 84
      : barY - 46;
    return computeStageRect(app.regions, true, hudBottom, bottomTop);
  }

  function computeLayout() {
    if (!app || !app.regions) return;
    const regions = app.regions;

    const barHolder = regions.placeCenteredHitbox({
      width: 548,
      height: 88,
      hardMinWidth: 382,
      preferredY: regions.safe.bottom - 104,
      bottomGap: 16,
      avoidGap: 12
    });
    const gap = 10;
    const itemW = Math.floor((barHolder.w - gap * (TOOLS.length - 1)) / TOOLS.length);
    toolBarRects = TOOLS.map(function (_, i) {
      return {
        index: i,
        x: barHolder.x + i * (itemW + gap),
        y: barHolder.y,
        w: itemW,
        h: barHolder.h
      };
    });

    const actionHolder = regions.placeCenteredHitbox({
      width: 524,
      height: 88,
      hardMinWidth: 300,
      preferredY: barHolder.y - 98,
      bottomGap: 16,
      avoidGap: 12
    });
    const btnGap = 14;
    const replayW = Math.max(116, Math.floor((actionHolder.w - btnGap) * 0.36));
    const nextW = actionHolder.w - btnGap - replayW;
    replayBtnRect = { x: actionHolder.x, y: actionHolder.y, w: replayW, h: actionHolder.h };
    nextBtnRect = { x: actionHolder.x + replayW + btnGap, y: actionHolder.y, w: nextW, h: actionHolder.h };

    // Inline 4x4 16-Curio Display Shelf fitted cleanly for 720x1280 (9:16), each cell >= 124x96 (>= 88x88!)
    const topY = getHudTop();
    shelfCloseRect = regions.placeCenteredHitbox({
      width: 348,
      height: 88,
      hardMinWidth: 240,
      preferredY: regions.safe.bottom - 100,
      bottomGap: 14,
      avoidGap: 12
    });
    const shelfTop = topY + 106;
    const shelfBot = shelfCloseRect.y - 12;
    const shelfBand = regions.centeredBand(shelfTop, shelfBot, 10);
    const gridW = Math.min(544, shelfBand.width);
    const cols = 4;
    const rows = 4;
    const cGap = 10;
    const rGap = 10;
    const cellW = Math.floor((gridW - cGap * (cols - 1)) / cols);
    const cellH = Math.max(90, Math.min(162, Math.floor((shelfBot - shelfTop - rGap * (rows - 1)) / rows)));
    const totalGridH = cellH * rows + rGap * (rows - 1);
    const startY = shelfTop + Math.max(0, Math.floor((shelfBot - shelfTop - totalGridH) * 0.5));
    const startX = shelfBand.cx - (cellW * cols + cGap * (cols - 1)) * 0.5;

    shelfSlots = CURIOS.map(function (c, idx) {
      const col = idx % cols;
      const row = (idx / cols) | 0;
      return {
        id: c.id,
        x: startX + col * (cellW + cGap),
        y: startY + row * (cellH + rGap),
        w: cellW,
        h: cellH
      };
    });
  }

  function renderInlineShelf(ctx) {
    const regions = app.regions;
    const topY = getHudTop();
    const band = regions.centeredBand(topY, topY + 98, 12);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const hw = Math.min(544, band.width);
    ctx.fillStyle = 'rgba(20, 13, 9, 0.90)';
    drawRoundRect(ctx, band.cx - hw * 0.5, topY, hw, 96, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(246, 196, 83, 0.55)';
    ctx.lineWidth = 2.5;
    drawRoundRect(ctx, band.cx - hw * 0.5, topY, hw, 96, 22);
    ctx.stroke();

    ctx.fillStyle = '#fff5dc';
    ctx.font = 'bold 30px ' + app.font;
    ctx.fillText('奇物博古架 · 16关多玩法自选', band.cx, topY + 31);
    ctx.fillStyle = '#ffd166';
    ctx.font = '20px ' + app.font;
    ctx.fillText(
      '泡沫除锈 · 连环爆珠 · 一撕到底 · 一刀开窗｜声望 ' + app.store.state.fameScore,
      band.cx,
      topY + 69
    );

    for (let i = 0; i < shelfSlots.length; i++) {
      const slot = shelfSlots[i];
      const curio = CURIOS[i];
      const available = app.store.isCurioAvailable(i);
      const isCurrent = session.curioIndex === i;
      const isRare = app.store.state.rareCurios.indexOf(i) >= 0;

      ctx.fillStyle = isCurrent
        ? 'rgba(72, 52, 34, 0.92)'
        : (available ? 'rgba(28, 19, 14, 0.88)' : 'rgba(16, 11, 9, 0.72)');
      drawRoundRect(ctx, slot.x, slot.y, slot.w, slot.h, 16);
      ctx.fill();

      ctx.strokeStyle = isCurrent
        ? '#ffd166'
        : (isRare ? '#ff9ebb' : (i >= 12 ? '#38bdf8' : 'rgba(246, 196, 83, 0.35)'));
      ctx.lineWidth = isCurrent ? 3.5 : 2;
      drawRoundRect(ctx, slot.x, slot.y, slot.w, slot.h, 16);
      ctx.stroke();

      const iconSize = Math.max(46, Math.min(slot.w - 24, slot.h - 52));
      const ix = slot.x + (slot.w - iconSize) * 0.5;
      const iy = slot.y + 27 + Math.max(0, (slot.h - 50 - iconSize) * 0.5);

      if (available && curioLoaded[i] && curioImgs[i].naturalWidth > 0) {
        ctx.drawImage(curioImgs[i], ix, iy, iconSize, iconSize);
      } else {
        ctx.fillStyle = available ? curio.accent : 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath();
        ctx.arc(slot.x + slot.w * 0.5, iy + iconSize * 0.5, iconSize * 0.34, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = curio.mechanic === 'pop'
        ? '#d97706'
        : (curio.mechanic === 'peel' ? '#7c3aed' : (curio.mechanic === 'shatter' ? '#0284c7' : 'rgba(60, 42, 30, 0.88)'));
      drawRoundRect(ctx, slot.x + 6, slot.y + 5, slot.w - 12, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#fffbeb';
      ctx.font = 'bold 14px ' + app.font;
      ctx.fillText(isRare ? '★' + curio.modeBadge : curio.modeBadge, slot.x + slot.w * 0.5, slot.y + 15);

      ctx.fillStyle = available ? '#fff5dc' : 'rgba(255, 255, 255, 0.42)';
      ctx.font = 'bold 17px ' + app.font;
      ctx.fillText(available ? curio.shortName : '待解锁', slot.x + slot.w * 0.5, slot.y + slot.h - 14);
    }

    if (shelfCloseRect) {
      const cg = ctx.createLinearGradient(shelfCloseRect.x, shelfCloseRect.y, shelfCloseRect.x + shelfCloseRect.w, shelfCloseRect.y + shelfCloseRect.h);
      cg.addColorStop(0, '#ffd972');
      cg.addColorStop(1, '#e09119');
      ctx.fillStyle = cg;
      drawRoundRect(ctx, shelfCloseRect.x, shelfCloseRect.y, shelfCloseRect.w, shelfCloseRect.h, 44);
      ctx.fill();
      ctx.fillStyle = '#261708';
      ctx.font = 'bold 30px ' + app.font;
      ctx.fillText('返回打磨工坊', shelfCloseRect.x + shelfCloseRect.w * 0.5, shelfCloseRect.y + shelfCloseRect.h * 0.5);
    }
  }

  return {
    mount(hostApp) {
      app = hostApp;
      clearTouches();
      shelfOpen = false;
      lockNoticeText = '';
      lockNoticeTimer = 0;
      computeLayout();
      app.audio.ensureBgm();
    },

    unmount() {
      clearTouches();
      shelfOpen = false;
      app = null;
    },

    onLayout() {
      clearTouches();
      computeLayout();
    },

    update(dt) {
      if (lockNoticeTimer > 0) lockNoticeTimer = Math.max(0, lockNoticeTimer - dt);
      if (brushVis.squash > 0 && !brushVis.active) {
        brushVis.squash = Math.max(0, brushVis.squash - dt * 5);
      }
      return stepWorkshop(dt);
    },

    onPointer(type, p, e) {
      if (!app || !app.regions) return;
      const regions = app.regions;
      const nowMs = performance.now();

      if (type === 'pointerdown') {
        if (!p) return;

        if (shelfOpen) {
          if (pointInRect(p, shelfCloseRect)) {
            shelfOpen = false;
            app.audio.playTap();
            app.vibrate();
            app.invalidate();
            return;
          }
          for (let i = 0; i < shelfSlots.length; i++) {
            if (pointInRect(p, shelfSlots[i])) {
              if (app.store.isCurioAvailable(i)) {
                loadCurio(i);
                shelfOpen = false;
                app.audio.playChime(3, nowMs);
                app.vibrate();
              } else {
                app.audio.playTap();
              }
              app.invalidate();
              return;
            }
          }
          return;
        }

        if (hudHitRect && pointInRect(p, hudHitRect)) {
          shelfOpen = true;
          clearTouches();
          app.audio.playTap();
          app.vibrate();
          app.invalidate();
          return;
        }

        for (let i = 0; i < toolBarRects.length; i++) {
          if (pointInRect(p, toolBarRects[i])) {
            if (app.store.isToolUnlocked(i)) {
              app.store.state.selectedTool = i;
              lockNoticeText = '已装备：' + TOOLS[i].name;
              lockNoticeTimer = 1.6;
              app.audio.playChime(i + 2, nowMs);
              app.vibrate();
            } else {
              lockNoticeText = '累计修复 ' + TOOLS[i].unlockNeed + ' 件解锁' + TOOLS[i].name;
              lockNoticeTimer = 2.0;
              app.audio.playTap();
            }
            app.invalidate();
            return;
          }
        }

        if (session.completed) {
          if (pointInRect(p, nextBtnRect)) {
            loadNextInPlaylist();
            app.audio.playTap();
            app.vibrate();
            app.invalidate();
            return;
          }
          if (pointInRect(p, replayBtnRect)) {
            loadCurio(session.curioIndex);
            app.audio.playTap();
            app.vibrate();
            app.invalidate();
            return;
          }
        }

        if (!session.completed && regions.isPointInteractive(p, 6)) {
          dragId = e.pointerId;
          lastPoint = p;
          brushVis.x = p.x;
          brushVis.y = p.y;
          brushVis.active = true;
          brushVis.squash = 1;
          const stageRect = getStage();
          scrubSegment(p, p, stageRect, app.store.state.selectedTool, app.audio, app.store, app.vibrate, nowMs, true);
          app.invalidate();
        }
        return;
      }

      if (e.pointerId !== dragId || shelfOpen) return;

      if (type === 'pointermove') {
        if (!p || session.completed) return;
        brushVis.x += (p.x - brushVis.x) * 0.64;
        brushVis.y += (p.y - brushVis.y) * 0.64;
        brushVis.squash = 1;
        if (regions.isPointInteractive(p, 2)) {
          const stageRect = getStage();
          scrubSegment(lastPoint, p, stageRect, app.store.state.selectedTool, app.audio, app.store, app.vibrate, nowMs, false);
          lastPoint = p;
        } else {
          lastPoint = p;
        }
        app.invalidate();
        return;
      }

      clearTouches();
      app.invalidate();
    },

    render(ctx) {
      if (!app || !app.regions) return;
      drawFullBackground(ctx, app.canvas);
      app.applyDesignTransform(ctx);

      if (shelfOpen) {
        renderInlineShelf(ctx);
        return;
      }

      const regions = app.regions;
      hudHitRect = drawTopHud(ctx, app.font, getHudTop(), regions.centeredBand, app.store, true);

      const stageRect = getStage();
      drawCurioStage(ctx, app.font, stageRect);

      const curio = CURIOS[session.curioIndex];
      const currentTool = TOOLS[app.store.state.selectedTool] || TOOLS[0];

      if (brushVis.active && !session.completed) {
        ctx.save();
        ctx.translate(brushVis.x, brushVis.y);
        const rad = (session.feverTimer > 0 ? currentTool.radius * 1.75 : currentTool.radius) * 0.88;
        ctx.strokeStyle = session.feverTimer > 0 ? '#fde047' : currentTool.color;
        ctx.lineWidth = session.feverTimer > 0 ? 7 : 5;
        ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (session.completed && nextBtnRect && replayBtnRect) {
        const cardY = replayBtnRect.y - 80;
        const cardBand = regions.centeredBand(cardY, cardY + 74, 12);
        const cardW = Math.min(cardBand.width, 524);
        ctx.fillStyle = 'rgba(22, 36, 26, 0.88)';
        drawRoundRect(ctx, cardBand.cx - cardW * 0.5, cardY, cardW, 72, 20);
        ctx.fill();
        ctx.strokeStyle = session.isRareVariant ? 'rgba(244, 114, 182, 0.7)' : 'rgba(74, 222, 128, 0.55)';
        ctx.lineWidth = 2;
        drawRoundRect(ctx, cardBand.cx - cardW * 0.5, cardY, cardW, 72, 20);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 23px ' + app.font;
        ctx.fillText(curio.easterText, cardBand.cx, cardY + 24);

        ctx.fillStyle = 'rgba(236, 253, 245, 0.90)';
        ctx.font = '20px ' + app.font;
        ctx.fillText(
          '评级【' + (session.isRareVariant ? '★流光国宝' : session.gradeTitle) + '】· 挖宝 ' + app.store.state.gemsFound + ' 颗 · 总声望 ' + app.store.state.fameScore,
          cardBand.cx,
          cardY + 51
        );

        ctx.fillStyle = 'rgba(42, 30, 24, 0.90)';
        drawRoundRect(ctx, replayBtnRect.x, replayBtnRect.y, replayBtnRect.w, replayBtnRect.h, 24);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 229, 153, 0.45)';
        ctx.lineWidth = 2;
        drawRoundRect(ctx, replayBtnRect.x, replayBtnRect.y, replayBtnRect.w, replayBtnRect.h, 24);
        ctx.stroke();
        ctx.fillStyle = '#fff1d0';
        ctx.font = 'bold 27px ' + app.font;
        ctx.fillText('再来一遍', replayBtnRect.x + replayBtnRect.w * 0.5, replayBtnRect.y + replayBtnRect.h * 0.5);

        const ng = ctx.createLinearGradient(nextBtnRect.x, nextBtnRect.y, nextBtnRect.x + nextBtnRect.w, nextBtnRect.y + nextBtnRect.h);
        ng.addColorStop(0, '#ffd972');
        ng.addColorStop(1, '#e8981e');
        ctx.fillStyle = ng;
        drawRoundRect(ctx, nextBtnRect.x, nextBtnRect.y, nextBtnRect.w, nextBtnRect.h, 24);
        ctx.fill();
        ctx.fillStyle = '#261708';
        ctx.font = 'bold 32px ' + app.font;
        ctx.fillText('下一关：新解压手感 ★', nextBtnRect.x + nextBtnRect.w * 0.5, nextBtnRect.y + nextBtnRect.h * 0.5);
      } else if (toolBarRects.length > 0) {
        const guideY = toolBarRects[0].y - 34;
        const gBand = regions.centeredBand(guideY - 22, guideY + 22, 12);
        ctx.fillStyle = lockNoticeTimer > 0 ? '#ffd166' : 'rgba(255, 243, 214, 0.94)';
        ctx.font = 'bold 25px ' + app.font;
        let tip = '点绿圈暴击破壳 · 攒满橙条触发黄金高压暴走！';
        if (lockNoticeTimer > 0) tip = lockNoticeText;
        else if (curio.mechanic === 'pop') tip = '✦ 手指一划连环捏爆 18 颗流心泡！内藏稀有金豆';
        else if (curio.mechanic === 'peel') tip = '✦ 按住左上翘角金膜向右下拖动，整张一撕到底！';
        else if (curio.mechanic === 'shatter') tip = '✦ 点击重击原石/冰壳，连环崩飞脆片一刀开盲盒！';
        ctx.fillText(tip, gBand.cx, guideY);
      }

      for (let i = 0; i < toolBarRects.length; i++) {
        const r = toolBarRects[i];
        const tool = TOOLS[i];
        const unlocked = app.store.isToolUnlocked(i);
        const selected = app.store.state.selectedTool === i && unlocked;

        ctx.fillStyle = selected
          ? 'rgba(246, 196, 83, 0.30)'
          : (unlocked ? 'rgba(28, 20, 15, 0.85)' : 'rgba(18, 13, 10, 0.65)');
        drawRoundRect(ctx, r.x, r.y, r.w, r.h, 20);
        ctx.fill();

        ctx.strokeStyle = selected
          ? tool.color
          : (unlocked ? 'rgba(255, 255, 255, 0.22)' : 'rgba(255, 255, 255, 0.10)');
        ctx.lineWidth = selected ? 3.5 : 2;
        drawRoundRect(ctx, r.x, r.y, r.w, r.h, 20);
        ctx.stroke();

        ctx.fillStyle = unlocked ? '#fff7e6' : 'rgba(255, 255, 255, 0.45)';
        ctx.font = 'bold 25px ' + app.font;
        ctx.fillText(tool.name, r.x + r.w * 0.5, r.y + 33);

        ctx.fillStyle = selected
          ? tool.color
          : (unlocked ? 'rgba(255, 235, 190, 0.78)' : 'rgba(255, 210, 140, 0.55)');
        ctx.font = '19px ' + app.font;
        ctx.fillText(
          selected ? '装备中' : (unlocked ? '切换' : '修' + tool.unlockNeed + '件'),
          r.x + r.w * 0.5,
          r.y + 65
        );
      }
    }
  };
}
