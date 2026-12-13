/* ==========================================================================
   Apple Pencil Pressure-Sensitive Calligraphy Brush Canvas
   Supports PointerEvent pressure (iPad + Apple Pencil) & velocity tapering
   ========================================================================== */

export class CalligraphyBrushCanvas {
  constructor(canvas, { color = '#1C1917', baseSize = 16 } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.color = color;
    this.baseSize = baseSize;
    this.strokes = []; // array of point arrays for crisp undo
    this.currentStroke = null;
    this.isDrawing = false;

    this.resize();
    this._bindEvents();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.redraw();
  }

  setColor(color) {
    this.color = color;
  }

  setSize(size) {
    this.baseSize = size;
  }

  clear() {
    this.strokes = [];
    this.currentStroke = null;
    this.redraw();
  }

  undo() {
    this.strokes.pop();
    this.redraw();
  }

  exportPng(charLabel = 'hanzi') {
    const out = document.createElement('canvas');
    out.width = this.canvas.width;
    out.height = this.canvas.height;
    const octx = out.getContext('2d');
    octx.fillStyle = '#FFFDF9';
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(this.canvas, 0, 0);

    const link = document.createElement('a');
    link.download = `hanzi-studio-${charLabel}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  }

  _pointFromEvent(e) {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Apple Pencil sends real pressure in (0..1]; touch/mouse often sends 0 or 0.5
    const hasRealPressure = e.pointerType === 'pen' && e.pressure > 0;
    return {
      x,
      y,
      t: performance.now(),
      pressure: hasRealPressure ? e.pressure : null
    };
  }

  _bindEvents() {
    const onDown = (e) => {
      e.preventDefault();
      this.canvas.setPointerCapture(e.pointerId);
      this.isDrawing = true;
      const pt = this._pointFromEvent(e);
      pt.w = this._calcWidth(pt, null);
      this.currentStroke = { color: this.color, points: [pt] };
      this.strokes.push(this.currentStroke);
      this._drawDot(pt, this.color);
    };

    const onMove = (e) => {
      if (!this.isDrawing || !this.currentStroke) return;
      e.preventDefault();
      const events = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
      for (const ev of events) {
        const pt = this._pointFromEvent(ev);
        const prev = this.currentStroke.points[this.currentStroke.points.length - 1];
        const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
        if (dist < 1.2) continue;
        pt.w = this._calcWidth(pt, prev);
        this.currentStroke.points.push(pt);
        this._drawSegment(prev, pt, this.currentStroke.color);
      }
    };

    const onUp = () => {
      this.isDrawing = false;
      this.currentStroke = null;
    };

    this.canvas.addEventListener('pointerdown', onDown, { passive: false });
    this.canvas.addEventListener('pointermove', onMove, { passive: false });
    this.canvas.addEventListener('pointerup', onUp);
    this.canvas.addEventListener('pointercancel', onUp);

    this._cleanup = () => {
      this.canvas.removeEventListener('pointerdown', onDown);
      this.canvas.removeEventListener('pointermove', onMove);
      this.canvas.removeEventListener('pointerup', onUp);
      this.canvas.removeEventListener('pointercancel', onUp);
    };
  }

  _calcWidth(pt, prev) {
    if (pt.pressure !== null) {
      // Natural brush curve for Apple Pencil
      const target = this.baseSize * (0.28 + Math.pow(pt.pressure, 0.85) * 1.15);
      return prev ? prev.w * 0.45 + target * 0.55 : target;
    }
    if (!prev) return this.baseSize * 0.85;
    const dt = Math.max(1, pt.t - prev.t);
    const vel = Math.hypot(pt.x - prev.x, pt.y - prev.y) / dt;
    // Faster movement -> thinner calligraphic taper; slower -> richer ink pool
    const target = this.baseSize * Math.max(0.32, Math.min(1.15, 1.18 - vel * 0.48));
    return prev.w * 0.65 + target * 0.35;
  }

  _drawDot(pt, color) {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(pt.x, pt.y, pt.w / 2, 0, Math.PI * 2);
    this.ctx.fill();
  }

  _drawSegment(p1, p2, color) {
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const steps = Math.max(1, Math.ceil(dist / 2));
    this.ctx.fillStyle = color;
    for (let i = 1; i <= steps; i++) {
      const f = i / steps;
      const x = p1.x + (p2.x - p1.x) * f;
      const y = p1.y + (p2.y - p1.y) * f;
      const w = p1.w + (p2.w - p1.w) * f;
      this.ctx.beginPath();
      this.ctx.arc(x, y, w / 2, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  redraw() {
    const rect = this.canvas.getBoundingClientRect();
    this.ctx.clearRect(0, 0, rect.width, rect.height);
    for (const stroke of this.strokes) {
      const pts = stroke.points;
      if (!pts.length) continue;
      this._drawDot(pts[0], stroke.color);
      for (let i = 1; i < pts.length; i++) {
        this._drawSegment(pts[i - 1], pts[i], stroke.color);
      }
    }
  }

  destroy() {
    if (this._cleanup) this._cleanup();
  }
}
