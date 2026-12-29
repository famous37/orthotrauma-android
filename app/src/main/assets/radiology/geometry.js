'use strict';

// All inputs and construction segments are in original, square image pixels.
// Do not use a viewport transform, display DPI or the scale of another view.
globalThis.OrthoGeometry = (() => {
  const counts = new Map([
    ['angle', 3], ['distance', 2], ['cobb', 4], ['baumann', 4],
    ['bohler', 4], ['gissane', 3], ['neck', 4], ['inclination', 4],
    ['ulnar', 4], ['hka', 3], ['mhka', 4], ['mad', 3], ['tad', 2]
  ]);
  const lengths = new Set(['distance', 'ulnar', 'mad', 'tad']);
  const EPS = 1e-9;
  const DEG = 180 / Math.PI;
  const validNumber = n => Number.isFinite(n) && Math.abs(n) <= Number.MAX_SAFE_INTEGER;
  const validPoint = p => !!p && validNumber(p.x) && validNumber(p.y);
  const positive = n => Number.isFinite(n) && n > 0;
  const vector = (a, b) => ({x:b.x-a.x, y:b.y-a.y});
  const at = (p, v, k) => ({x:p.x+v.x*k, y:p.y+v.y*k});
  const dot = (u, v) => u.x*v.x+u.y*v.y;
  const cross = (u, v) => u.x*v.y-u.y*v.x;
  const norm = u => Math.hypot(u.x, u.y);
  const zero = value => Math.abs(value) < EPS ? 0 : value;
  const angle = (u, v) => Math.atan2(Math.abs(cross(u,v)), dot(u,v))*DEG;
  function direction(a, b) {
    const v = vector(a,b), size = norm(v);
    if (size < EPS) return null;
    return {x:v.x/size, y:v.y/size};
  }

  function scale(points, mm) {
    if (!Array.isArray(points) || points.length !== 2 || !positive(mm)) return null;
    const [a,b] = points;
    if (!validPoint(a) || !validPoint(b)) return null;
    const pixels = norm(vector(a,b));
    if (pixels < EPS) return null;
    const ratio = mm/pixels;
    return positive(ratio) ? ratio : null;
  }

  // Extend axes to their intersection only if it is near the selected points.
  // A nearly parallel pair of lines should never create a gigantic overlay.
  function intersectionGuides(a,b,c,d,u,v,guides) {
    const det = cross(u,v);
    if (Math.abs(det) < EPS) return;
    const s = cross(vector(a,c),v)/det;
    const t = cross(vector(a,c),u)/det;
    const ab = norm(vector(a,b)), cd = norm(vector(c,d));
    const limit = 2*Math.max(ab,cd,norm(vector(a,c)));
    if (Math.abs(s) > limit || Math.abs(t) > limit) return;
    const meet = at(a,u,s);
    if (s < -EPS || s > ab+EPS) guides.push([s < 0 ? a : b, meet]);
    if (t < -EPS || t > cd+EPS) guides.push([t < 0 ? c : d, meet]);
  }

  function compute(id, points, mmPerPixel = null, supplement = false) {
    const invalid = {error:'invalid'}, degenerate = {error:'degenerate'};
    if (!counts.has(id) || !Array.isArray(points) || points.length > counts.get(id)) return invalid;
    for (const p of points) if (!validPoint(p)) return invalid;
    if (points.length < counts.get(id)) return {error:'missing'};
    if (id === 'cobb' && typeof supplement !== 'boolean') return invalid;
    const [a,b,c,d] = points.map(({x,y}) => ({x,y}));
    const ab = direction(a,b);
    if (!ab) return degenerate;
    const guides = [], lines = [[a,b]];
    let raw;
    switch (id) {
      case 'distance':
      case 'tad':
        // For one TAD projection, AB is the tip-to-apex distance.
        raw = norm(vector(a,b));
        break;
      case 'angle':
      case 'gissane':
      case 'hka':
      case 'mhka':
      case 'mad':
      case 'bohler': {
        const bc = direction(b,c);
        if (!bc) return degenerate;
        lines.push([b,c]);
        raw = angle(vector(b,a),bc);
        if (id === 'angle' || id === 'gissane') break;
        const ac = direction(a,c);
        if (!ac) return degenerate;
        if (id === 'hka') break;
        const height = zero(cross(ac,vector(a,b)));
        const along = dot(ac,vector(a,b));
        const span = norm(vector(a,c));
        if (id === 'mad') {
          // MAD is the absolute knee offset from the hip-to-ankle axis.
          const foot = at(a,ac,along);
          lines.splice(0,2,[a,c]);
          if (height) lines.push([b,foot]);
          guides.push([a,b],[b,c]);
          raw = Math.abs(height);
          break;
        }
        // Point D identifies the plantar (Böhler) or medial (mHKA) side
        // of AC, independent of image orientation and reflection.
        const side = zero(cross(ac,vector(a,d)));
        if (!side || !direction(b,d) || (!height && (along <= 0 || along >= span))) return degenerate;
        guides.push([a,c]);
        const sameSide = Math.sign(height) === Math.sign(side);
        if (id === 'mhka') {
          // A knee on the medial side of AC gives a reflex medial angle.
          raw = !height ? 180 : sameSide ? 360-raw : raw;
        } else {
          raw = !height ? 0 : angle(ab,bc)*(sameSide ? -1 : 1);
          guides.push([b,at(b,ab,norm(vector(b,c))*.5)]);
        }
        break;
      }
      case 'cobb':
      case 'baumann':
      case 'neck': {
        const cd = direction(c,d);
        if (!cd) return degenerate;
        lines.push([c,d]);
        raw = angle(ab,cd);
        if (id !== 'neck') raw = Math.min(raw,180-raw);
        if (id === 'cobb') {
          if (supplement) raw = 180-raw;
          // Perpendiculars to the two endplates preserve the angle.
          const top = at(a,vector(a,b),.5), bottom = at(c,vector(c,d),.5);
          const gap = vector(top,bottom);
          for (const [mid,axis,sign] of [[top,ab,1],[bottom,cd,-1]]) {
            const n = {x:-axis.y, y:axis.x};
            const length = sign*dot(gap,n)*.65;
            if (Math.abs(length) > EPS) guides.push([mid,at(mid,n,length)]);
          }
        } else {
          // Neck AB points towards the head and shaft CD points distally.
          intersectionGuides(a,b,c,d,ab,cd,guides);
        }
        break;
      }
      case 'inclination':
      case 'ulnar': {
        if (!direction(c,d)) return degenerate;
        // AB always runs from proximal to distal on the radial shaft.
        // CD is styloid to radial ulnar corner, or radial corner to ulnar head.
        const delta = vector(c,d);
        const offset = zero(dot(ab,delta));
        if (id === 'inclination') {
          raw = Math.atan2(-offset,Math.abs(cross(ab,delta)))*DEG;
          lines.push([c,d]);
          if (offset) guides.push([d,at(c,ab,offset)]);
        } else {
          raw = offset;
          const foot = at(d,ab,-offset);
          if (offset) lines.push([foot,d]);
          guides.push([c,foot]);
          if (offset) guides.push([at(c,ab,offset),d]);
        }
        break;
      }
      default: return invalid;
    }
    const mm = lengths.has(id);
    if (mm && !positive(mmPerPixel)) return {error:'scale'};
    const value = mm ? raw*mmPerPixel : zero(raw);
    if (mm && raw && !value) return invalid; // Reject arithmetic underflow.
    if (!Number.isFinite(value) || ![...lines,...guides].every(pair => pair.every(validPoint))) return invalid;
    return {id, value, unit:mm ? 'mm' : '°', lines, guides};
  }

  // Only sum two complete, independently calibrated projections. The UI
  // identifies AP and lateral views and resets results when an image changes.
  function tad(ap, lat) {
    const valid = r => r && !r.error && r.id === 'tad' && r.unit === 'mm' && positive(r.value);
    if (ap === lat || !valid(ap) || !valid(lat)) return null;
    const total = ap.value+lat.value;
    return positive(total) ? total : null;
  }
  return Object.freeze({compute, scale, tad});
})();
