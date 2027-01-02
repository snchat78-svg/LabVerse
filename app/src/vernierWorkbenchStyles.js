const vernierWorkbenchCss = String.raw`/* Original interactive WebGL Vernier-caliper workbench. */
.bench-featured-launch{display:grid;gap:7px;margin:13px auto 0;max-width:360px;padding:13px;border:1px solid #d8e9e5;border-radius:10px;background:#f5fbf8;text-align:left}
.bench-featured-launch strong{font-size:11px;color:#24465b}
.bench-featured-launch span{font-size:10px;color:#668094}
.bench-featured-launch button{justify-self:start;font-size:10px}
.vernier-3d-practical{margin-top:16px;padding:15px;border:1px solid #263849;border-radius:13px;background:#101b29;color:#eaf1f6;min-width:0}
.vernier-3d-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px}
.vernier-3d-heading .eyebrow{color:#70c4b2}
.vernier-3d-heading h3{margin:5px 0;color:#f0f5f8;font-size:17px;line-height:1.3}
.vernier-3d-heading p{margin:0;color:#aabac7;font-size:11px;line-height:1.55}
.vernier-3d-status{flex:0 0 auto;border:1px solid #286f69;border-radius:20px;padding:5px 9px;color:#86e0cc;font-size:8px;font-weight:900;letter-spacing:1px}
.vernier-3d-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(235px,.75fr);gap:12px;align-items:stretch}
.vernier-3d-viewport{min-width:0;overflow:hidden;border:1px solid #263d50;border-radius:10px;background:#0b1420}
.vernier-3d-canvas-wrap{position:relative;min-height:260px;touch-action:none;user-select:none}
.vernier-3d-canvas{display:block;width:100%;height:300px;outline:none;touch-action:none;pointer-events:none;cursor:grab}
.vernier-3d-canvas:active{cursor:grabbing}
.vernier-3d-renderer-message{position:absolute;inset:auto 10px 10px;padding:9px 11px;border:1px solid #466073;border-radius:8px;background:#142536;color:#e4edf3;font-size:10px;line-height:1.5}
.vernier-3d-viewport-footer{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 10px;border-top:1px solid #233748;color:#8fa4b4;font-size:9px}
.vernier-3d-viewport-footer button{border:1px solid #3a5367;border-radius:6px;background:#1b3043;color:#e7eef4;padding:6px 8px;font-size:9px;cursor:pointer}
.vernier-3d-mode-controls{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px 0}
.vernier-3d-mode-controls button{border:1px solid #3a5367;border-radius:7px;background:#1b3043;color:#dbe6ee;padding:7px 10px;font-size:9px;cursor:pointer}
.vernier-3d-mode-controls button[aria-pressed="true"]{border-color:#4caa9b;background:#1d4a4a;color:#a9f0df}
.vernier-3d-object-reset{font-size:9px;padding:7px 10px}
.vernier-3d-legend{display:flex;gap:12px;flex-wrap:wrap;padding:0 10px 10px;color:#9fb0be;font-size:9px}
.vernier-3d-legend span{display:flex;align-items:center;gap:5px}
.vernier-3d-legend i{display:inline-block;width:8px;height:8px;border-radius:50%}
.vernier-3d-legend .legend-steel{background:#a9bac8}
.vernier-3d-legend .legend-gold{background:#f5b947}
.vernier-3d-legend .legend-sample{background:#22b9a8}
.vernier-3d-controls{display:grid;align-content:start;gap:10px;min-width:0}
.vernier-3d-live-reading{display:grid;gap:4px;padding:13px;border:1px solid #25584f;border-radius:9px;background:#142c30}
.vernier-3d-live-reading>span{color:#83cbbb;font-size:8px;font-weight:900;letter-spacing:1.2px}
.vernier-3d-reading{color:#81e0c9;font-size:29px;font-weight:900;line-height:1.15;font-variant-numeric:tabular-nums}
.vernier-3d-live-reading small{color:#a7bbb9;font-size:9px}
.vernier-3d-jaw-control{display:grid;gap:8px;padding:12px;border:1px solid #304457;border-radius:9px;background:#152536;color:#d9e4eb;font-size:10px}
.vernier-3d-jaw-control>span{line-height:1.4}
.vernier-3d-jaw-control>strong{color:#f5c56c;font-size:16px;font-variant-numeric:tabular-nums}
.vernier-3d-jaw-control input{width:100%;accent-color:#22b9a8}
.vernier-3d-jaw-control small{color:#9dafbd;font-size:9px;line-height:1.5}
.vernier-3d-scale-readings{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.vernier-3d-scale-readings>div{display:grid;gap:4px;padding:9px;border:1px solid #2a3e50;border-radius:8px;background:#142333}
.vernier-3d-scale-readings>div:last-child{grid-column:1/-1}
.vernier-3d-scale-readings span{color:#a6b6c2;font-size:9px}
.vernier-3d-scale-readings strong{color:#edf3f7;font-size:12px;font-variant-numeric:tabular-nums}
.vernier-3d-instructions{padding:10px;border-left:3px solid #4b988c;border-radius:5px;background:#172b39}
.vernier-3d-instructions strong{color:#d9eee9;font-size:10px}
.vernier-3d-instructions p{margin:5px 0 0;color:#aabac5;font-size:9px;line-height:1.5}
.vernier-3d-record{width:100%;padding:10px;font-size:10px}
.vernier-3d-record:disabled{opacity:.45;cursor:not-allowed}
.vernier-3d-trial{color:#9fb1bf;font-size:9px}
.vernier-3d-disclosure{margin:11px 0 0;padding-top:9px;border-top:1px solid #2b4051;color:#9eafbc;font-size:9px;line-height:1.55}
@media(max-width:760px){
  .vernier-3d-practical{padding:11px}
  .vernier-3d-layout{grid-template-columns:minmax(0,1fr)}
  .vernier-3d-canvas{height:260px}
  .vernier-3d-heading h3{font-size:15px}
  .vernier-3d-controls{grid-template-columns:minmax(0,1fr)}
  .vernier-3d-reading{font-size:27px}
}
.vernier-3d-instance-list{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px}
.vernier-3d-instance-list button{border:1px solid #3a5367;border-radius:7px;background:#142536;color:#c7d8e4;padding:7px 10px;font-size:9px;cursor:pointer}
.vernier-3d-instance-list button[aria-pressed="true"]{border-color:#4caa9b;background:#1d4a4a;color:#a9f0df}
.vernier-3d-drop-message{position:absolute;inset:12px 12px auto;padding:10px;border:1px dashed #70d3bd;border-radius:8px;background:#163d3de8;color:#baf6e8;text-align:center;font-size:11px;font-weight:800;pointer-events:none}
.vernier-3d-canvas-wrap.drag-over{outline:2px dashed #70d3bd;outline-offset:-7px;background:#122b36}
.vernier-3d-empty-state{padding:16px;border:1px dashed #3b6372;border-radius:9px;background:#142536;color:#e0edf3}
.vernier-3d-empty-state strong{font-size:11px}
.vernier-3d-empty-state p{font-size:10px;line-height:1.6;color:#a7bac7}`;
export default vernierWorkbenchCss;
