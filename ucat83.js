// UCAT only. Based on the supplied Ignite Practice A views, calculator and colour schemes.
// No sample key, practice database, links, grading or storage from the handoff.
const IgnitePlacement=(()=>{
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const logo=(cls='')=>'<img class="brand '+cls+'" alt="ignite" draggable="false" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"42.82 0 37.32 18.1\" role=\"img\" aria-label=\"ignite\"><g transform=\"translate(0 59.25) scale(1 -1)\"><path transform=\"translate(48.3029 49.9726)\" fill=\"#29272f\" d=\"M0 0C0 -1.276 0.861 -2.033 1.914 -2.033C2.953 -2.033 3.814 -1.261 3.814 0C3.814 1.261 2.953 2.063 1.914 2.063C0.861 2.063 0 1.276 0 0M4.973 3.72L4.973 3.72C5.347 3.437 5.416 2.903 5.126 2.534L4.838 2.167C5.402 1.528 5.61 0.801 5.61 0C5.61 -0.905 5.268 -2.182 4.066 -2.731C5.283 -3.339 5.58 -4.215 5.58 -5.149C5.58 -7.168 4.037 -8.414 1.914 -8.414C0.274 -8.414 -1.047 -7.643 -1.562 -6.381C-1.837 -5.709 -1.446 -5.149 -0.72 -5.149C-0.388 -5.149 -0.018 -5.403 0.112 -5.708C0.38 -6.336 1.097 -6.722 1.914 -6.722C2.953 -6.722 3.769 -6.159 3.769 -5.149C3.769 -4.136 2.812 -3.677 1.903 -3.68C0.125 -3.688 -1.469 -2.528 -1.736 -0.77C-2.15 1.961 -0.355 3.71 1.914 3.71C2.493 3.71 3.087 3.636 3.591 3.295L3.81 3.571C4.093 3.929 4.609 3.995 4.973 3.72\"/><path transform=\"translate(61.3905 46.1291)\" fill=\"#29272f\" d=\"M0 0C-0.496 0 -0.898 0.408 -0.898 0.91L-0.898 3.882C-0.898 4.995 -1.489 5.844 -2.615 5.868C-3.669 5.89 -4.534 4.978 -4.534 3.91L-4.534 0.91C-4.534 0.408 -4.936 0 -5.431 0C-5.927 0 -6.329 0.408 -6.329 0.91L-6.329 6.564C-6.329 7.044 -5.946 7.433 -5.472 7.433C-5.038 7.433 -4.673 7.104 -4.621 6.667L-4.593 6.425C-3.851 7.162 -3.109 7.539 -2.189 7.539C-0.467 7.539 0.913 6.23 0.913 3.897L0.913 0.91C0.913 0.408 0.511 0 0.015 0Z\"/><path transform=\"translate(69.97 54.4151)\" fill=\"#29272f\" d=\"M0 0L0 -0.987L1.241 -0.987C1.672 -0.987 2.022 -1.337 2.022 -1.768L2.022 -1.768C2.022 -2.199 1.672 -2.548 1.241 -2.548L-0.015 -2.548L-0.015 -5.715C-0.015 -6.413 0.372 -6.755 0.937 -6.755C1.019 -6.755 1.105 -6.748 1.192 -6.734C1.562 -6.674 1.924 -6.871 2.041 -7.227L2.085 -7.363C2.222 -7.781 1.966 -8.232 1.535 -8.316C1.308 -8.36 1.076 -8.384 0.818 -8.391C-0.773 -8.45 -1.814 -7.543 -1.814 -5.715L-1.814 -2.548L-2.401 -2.548C-2.832 -2.548 -3.181 -2.199 -3.181 -1.768L-3.181 -1.768C-3.181 -1.337 -2.832 -0.987 -2.401 -0.987L-1.814 -0.987L-1.814 0.171C-1.814 0.586 -1.501 0.934 -1.088 0.978C-0.507 1.04 0 0.585 0 0\"/><path transform=\"translate(74.2926 49.8532)\" fill=\"#29272f\" d=\"M0 0L3.674 1.235C3.365 1.95 2.434 2.456 1.436 2.173C0.256 1.838 -0.067 0.709 0 0M1.113 3.625C2.991 3.997 4.663 2.912 5.135 1.164C5.303 0.542 4.761 0.229 4.052 0C3.495 -0.18 0.336 -1.138 0.336 -1.138C0.646 -1.989 1.575 -2.499 2.73 -2.143C3.092 -2.031 3.409 -1.882 3.786 -1.542C3.874 -1.462 3.982 -1.407 4.112 -1.378C4.5 -1.292 4.904 -1.549 4.991 -1.937C5.052 -2.211 4.93 -2.479 4.744 -2.657C4.238 -3.066 3.657 -3.461 2.852 -3.64C0.738 -4.111 -1.175 -3.043 -1.672 -0.814C-2.12 1.2 -1.012 3.205 1.113 3.625\"/><path fill=\"#29272f\" d=\"M43.639 52.596L43.639 47.029C43.639 46.532 44.042 46.129 44.539 46.129L44.539 46.129C45.036 46.129 45.439 46.532 45.439 47.029L45.439 47.029L45.439 52.596C45.439 53.093 45.036 53.496 44.539 53.496L44.539 53.496C44.042 53.496 43.639 53.093 43.639 52.596\"/><path fill=\"#29272f\" d=\"M43.781 46.546C43.941 46.295 44.22 46.129 44.539 46.129L44.539 46.129C45.036 46.129 45.439 46.532 45.439 47.029L45.439 47.029L45.439 52.596C45.439 52.733 45.408 52.861 45.354 52.977L45.354 52.977Z\"/><path fill=\"#29272f\" d=\"M43.481 55.385C43.481 53.984 45.606 53.984 45.606 55.385L45.606 55.385C45.606 56.086 45.074 56.437 44.543 56.437L44.543 56.437C44.012 56.437 43.481 56.086 43.481 55.385\"/><path fill=\"#29272f\" d=\"M44.303 54.36C44.9 54.237 45.606 54.578 45.606 55.385L45.606 55.385C45.606 55.974 45.23 56.315 44.796 56.408L44.796 56.408Z\"/><path fill=\"#29272f\" d=\"M63.827 52.596L63.827 47.029C63.827 46.532 64.23 46.129 64.727 46.129L64.727 46.129C65.224 46.129 65.627 46.532 65.627 47.029L65.627 47.029L65.627 52.596C65.627 53.093 65.224 53.496 64.727 53.496L64.727 53.496C64.23 53.496 63.827 53.093 63.827 52.596\"/><path fill=\"#29272f\" d=\"M63.968 46.546C64.129 46.295 64.408 46.129 64.727 46.129L64.727 46.129C65.224 46.129 65.627 46.532 65.627 47.029L65.627 47.029L65.627 52.596C65.627 52.733 65.596 52.861 65.542 52.977L65.542 52.977Z\"/><path transform=\"translate(64.7637 57.5128)\" fill=\"#5d080e\" d=\"M0 0C0 0.196 0.043 0.382 0.118 0.55C0.068 0.554 0.018 0.557 -0.033 0.557C-1.069 0.557 -1.908 -0.282 -1.908 -1.318C-1.908 -2.354 -1.069 -3.194 -0.033 -3.194C1.003 -3.194 1.843 -2.354 1.843 -1.318C1.843 -1.298 1.84 -1.278 1.84 -1.259C1.688 -1.317 1.524 -1.351 1.351 -1.351C0.605 -1.351 0 -0.746 0 0\"/><path transform=\"translate(67.4657 57.5128)\" fill=\"#17649a\" d=\"M0 0C0 0.746 -0.605 1.351 -1.351 1.351C-1.901 1.351 -2.374 1.022 -2.584 0.55C-1.639 0.474 -0.892 -0.301 -0.862 -1.259C-0.358 -1.063 0 -0.574 0 0\"/><path transform=\"translate(64.8814 58.0627)\" fill=\"#463376\" d=\"M0 0C-0.075 -0.168 -0.118 -0.354 -0.118 -0.55C-0.118 -1.296 0.487 -1.901 1.233 -1.901C1.406 -1.901 1.57 -1.867 1.722 -1.808C1.692 -0.851 0.945 -0.075 0 0\"/></g></svg>")+'">';
  const skin=".ucBody{\n  color-scheme:light;\n  --primary:#006daa;--secondary:#4678be;--teal:#006e8e;\n  --paper:#fff;--ink:#000;--shade:#f2f3f4;--rule:#d9dde0;--focus:#005a96;\n  --tools-font:Tahoma,Arial,sans-serif;\n}\n.ucBody[data-scheme=\"1\"]{--paper:#ffff80;--shade:#ffff80}\n.ucBody[data-scheme=\"3\"],.ucBody[data-scheme=\"5\"]{--shade:white}\n.ucBody[data-scheme=\"2\"]{--paper:#fdd3c5;--shade:#fdd3c5}\n.ucBody[data-scheme=\"4\"]{--paper:#ff0;--shade:#ff0}\n.ucBody[data-scheme=\"5\"]{--ink:#0000ff}\n.ucBody[data-scheme=\"6\"]{--ink:#0000ff;--paper:#ff0;--shade:#ff0}\n*{box-sizing:border-box}\n.ucBody{width:100%;height:100%;margin:0;overflow:hidden}\n.ucBody{font:11pt/normal Arial,Helvetica,sans-serif;background:var(--paper);color:var(--ink);-webkit-text-size-adjust:100%;text-size-adjust:100%}\n[hidden],.print-only{display:none!important}\nbutton,input,select{font:inherit;color:inherit}\nbutton{display:inline-flex;justify-content:center;align-items:center;gap:4px;cursor:pointer;border:0;background:none;padding:0;margin:0}\nbutton:disabled,input:disabled{cursor:default}\nbutton:focus-visible,select:focus-visible,summary:focus-visible,[tabindex=\"0\"]:focus-visible{outline:2px dotted var(--focus);outline-offset:-3px}\nbutton:disabled:not(.slot){opacity:.55}\n:focus:not(:focus-visible),main:focus{outline:0}\n.sr-only{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap}\nbutton span{pointer-events:none}\n.ico{width:20px;height:20px;display:inline-block;flex:none;vertical-align:middle;pointer-events:none}\n.brand{display:block;width:222px;height:auto;max-width:100%;user-select:none}\n#screen{height:100%;height:100dvh;display:grid;grid-template-rows:47px 32px minmax(0,1fr) 33px;min-width:0}\n#titlebar,#tools,#footer{min-width:0;display:flex;justify-content:space-between;align-items:stretch;background:var(--primary);color:white;font-family:var(--tools-font);user-select:none}\n#titlebar button:focus-visible,#tools button:focus-visible,#footer button:focus-visible,.popup button:focus-visible,.pop-title button:focus-visible{outline-color:#fff}\n#titlebar button:hover,#tools button:hover,#footer button:hover,#footer button:focus-visible,#tools button:focus-visible,.pop-close:hover{color:#ffff70}\n#titlebar button:active,#tools button:active,#footer button:active{background:#004f82}\n#name{display:flex;align-items:center;gap:14px;margin-left:10px;padding-top:3px;font-size:16pt;white-space:nowrap}\n.brand-mini{display:flex;align-items:center;height:24px;border-left:1px solid #b4d2e8;padding:0 0 2px 14px}\n.brand-mini .brand{width:49px;filter:brightness(0) invert()}\n#indicators{display:flex;flex-direction:column;align-items:flex-end;justify-content:flex-start;font-size:12pt;padding:2px 4px 0 0;gap:1px}\n#indicators button{line-height:21px;height:21px;gap:3px;font-variant-numeric:tabular-nums}\n#indicators .ico{width:19px;height:19px}\n#indicators #timer.urgent{color:#ffff20}\n#tools{height:32px;background:var(--secondary);border-bottom:2px solid #d6d6d6;font-size:12pt}\n.tool-left,.tool-right,.foot-left,.foot-right{display:flex;align-items:stretch;min-width:0}\n#tools button{padding:0 5px;white-space:nowrap}\n#tools button:first-child{padding-left:8px}\n#tools .ico-flag{transform:rotate(11deg)}\n#tools [aria-pressed=true] .ico-flag{fill:#ffd947;stroke:#fff}\n[data-act=reviewInfo]{font-size:14pt}\n.scheme{position:relative;display:flex}\n.scheme:after{content:\"\";position:absolute;right:3px;top:50%;transform:translateY(-38%);border:5px solid transparent;border-top:10px solid #000;border-bottom:0;pointer-events:none}\n#scheme{appearance:none;-webkit-appearance:none;width:196px;max-width:100%;height:30px;padding:0 19px 0 7px;cursor:pointer;background:var(--secondary);border:1px solid #050505;border-radius:0;color:white}\n#scheme option{background:white;color:#111}\n#scheme:focus-visible{outline-color:white}\n#footer{font-size:14pt;line-height:1}\n#footer button{padding:0 7px;gap:4px;white-space:nowrap}\n#footer .foot-left button{border-right:2px solid #fff}\n#footer .foot-left button:first-child{padding-left:4px}\n#footer .foot-right button{border-left:2px solid #fff}\n#footer .foot-right button:last-child{padding-right:12px}\n#footer .ico-previous,#footer .ico-next{width:17px;height:18px}\n#main{position:relative;min-width:0;min-height:0;overflow:hidden;border:1px solid #bbb;border-bottom:2px solid #ececec}\n.pane{position:relative;width:100%;height:100%;overflow:auto;padding:18px;overscroll-behavior:contain;scrollbar-color:#acb1b8 #eee;scrollbar-width:auto}\n.pane:focus-visible{outline:1px dotted #606060;outline-offset:-2px}\n.pane::-webkit-scrollbar,.nav-grid::-webkit-scrollbar{width:15px;height:15px;background:#eee}\n.pane::-webkit-scrollbar-thumb,.nav-grid::-webkit-scrollbar-thumb{border:2px solid #eee;background:#afb1b5}\np{margin:0 0 17px}\nli{margin:0 0 7px}\nul,ol{margin:0 0 17px;padding-left:38px}\nli:last-child{margin-bottom:0}\na{color:#005f93}\n.logo-box{height:125px;display:flex;justify-content:flex-end;align-items:flex-start;margin:0 0 1px;padding-right:7px}\n.instructions .warning{color:#81261a}\ntable{border-collapse:collapse}\n.timings,.stim-table,.key-list,.anchors{margin:12px 0 18px}\n.timings{width:728px;max-width:100%;table-layout:fixed;text-align:center}\n.timings td,.timings th,.stim-table td,.stim-table th,.key-list td,.key-list th,.anchors td,.anchors th{border:1px solid currentColor;padding:6px 10px}\n.timings thead tr:first-child th:first-child{width:30%}\n.timings thead tr:first-child th:nth-child(2){width:22%}\n.timings tbody th,.all-timings thead th:first-child{text-align:left}\n.timings tbody th{font-weight:400}\n.all-timings tbody tr:last-child>*{font-weight:bold}\n.key-list{width:100%;text-align:left}\n.key-list th{width:36%}\n.split{display:flex;height:100%;width:100%;min-width:0}\n.split .passage{flex:0 0 calc(var(--split,60%) - 3px);min-width:0;width:auto}\n.split .question{flex:1;min-width:0;width:auto}\n#divider{flex:0 0 6px;cursor:col-resize;touch-action:none;background:var(--primary);border-inline:1px solid #5085b2}\n#divider:focus-visible{outline:1px dashed #fff}\n.single p{max-width:1200px}\n.figure{margin:6px 0 20px;max-width:100%;overflow-x:auto}\n.figure svg{display:block;max-width:100%;height:auto}\n.figure .bridge{stroke:var(--paper)}\n.figure .label-bg{fill:var(--paper)}\n.diagram-pan{display:flex;align-items:center;justify-content:space-between;border-block:1px solid var(--rule);font:13px/1.2 var(--tools-font);padding-block:3px;color:var(--focus);margin-bottom:9px}\n.diagram-pan button{min-height:32px;min-width:66px;font-weight:bold}\n.diagram-pan [data-act=fit]{font-weight:normal;text-decoration:underline;padding:0 6px}\n.diagram-pan button:enabled:hover{text-decoration:underline}\n.stim-table{margin:0;text-align:center;max-width:100%;font-variant-numeric:tabular-nums}\n.stim-table th,.stim-table td{padding:6px 19px}\n.stim-table:not(.inn) tr>:first-child{text-align:left}\n.stim-table tbody th{font-weight:normal}\n.stim-table.birds tr:last-child>*{font-weight:bold}\n.stim-table.accidents :is(th,td){padding:4px 16px}\n.stim-table.inn td{width:124px;height:35px}\n.question-text p{margin:0 0 19px}\n.choices{padding-left:26px;max-width:1100px}\n.choice{display:grid;grid-template-columns:21px 60px 1fr;align-items:start;padding:2px 0 3px;margin-bottom:15px;cursor:pointer;min-height:29px;line-height:17px}\n.choice:last-child{margin-bottom:0}\n.choice input{margin:2px 0 0 1px;width:13px;height:13px;cursor:pointer;accent-color:#006daa}\n.letter,.answer-text{min-width:0;overflow-wrap:break-word}\n.choice .figure{margin:0}\n.choice.graphic{align-items:start;margin-bottom:12px}\n.choice.graphic .letter{padding-top:3px}\n.choice.graphic input{margin-top:5px}\n.choice:has(input:disabled){cursor:default}\n.choice.good,.choice.bad{padding:6px;margin-left:-6px;border-left:3px solid #368556;background:#e6f6eb}\n.choice.bad{background:#fdeceb;border-color:#bc4333}\n.choice-note{display:block;font-size:13px;margin-top:6px;color:#1b603e;font-weight:bold}\n.bad .choice-note{color:#9a2c20}\n.item-result{font-weight:bold;margin-bottom:15px;color:#00598d}\n\n\n/* Drag and drop questions */\n.matching{display:flex;align-items:center;gap:24px;margin:35px 0 12px;width:784px;max-width:100%}\n.slots{display:flex;flex-direction:column;gap:14px;min-width:0;flex:1}\n.drop-row{display:flex;gap:12px}\n.statement,.slot,.token{border:1px solid var(--ink);display:flex;align-items:center;justify-content:center;text-align:center;min-height:56px;padding:8px 12px;line-height:1.17;background:var(--paper)}\n.statement{flex:1;min-width:0}\n.slot{flex:none;width:100px;background:#b6b0b0;position:relative;flex-direction:column}\n.bank{display:flex;flex-direction:column;flex:none;gap:16px;padding:18px 10px;background:#dedede}\n.token{width:100px;border-radius:0}\n.token,.slot.filled{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n.slot.filled{background:var(--paper)}\n.token[aria-pressed=true],.slot.over{outline:3px solid var(--primary);outline-offset:-3px;background:#d5eefd}\n.drag-ghost{position:fixed;pointer-events:none;z-index:100;opacity:.92;box-shadow:0 3px 8px #0003;display:flex;align-items:center;justify-content:center;padding:4px 9px;text-align:center;background:var(--paper);border:1px solid #111}\n.drag-source{opacity:.48}\n.is-dragging{user-select:none;-webkit-user-select:none}\n.rank{width:758px;flex-direction:column;align-items:stretch;margin-top:22px}\n.rank .statement{flex:0 0 144px;min-height:60px}\n.rank .bank{gap:10px;padding:12px 14px;width:calc(100% - 128px);margin-left:auto}\n.rank .slot,.rank .token{width:auto;min-height:60px}\n.rank .slot{flex:1}\n.rank .token.used{visibility:hidden}\n.graded .slot{cursor:default;opacity:1}\n.graded .slot.bad{background:#fce7e7}\n.graded .slot.good{background:#e4f6e9}\n.slot small{display:block;color:#165b32;margin-top:3px;font-size:13px;font-weight:600}\n/* Dialogs */\n.backdrop{position:fixed;inset:0;z-index:40;display:flex;justify-content:center;align-items:center}\n.popup,#calculator{display:flex;flex-direction:column;border:1px solid #fff;background:var(--primary);color:#fff;outline:none;box-shadow:0 0 0 1px #8884;font-family:var(--tools-font);max-width:calc(100vw - 8px);max-height:calc(100dvh - 8px)}\n.popup{width:475px;padding:0 5px 6px}\n.pop-title{display:flex;flex:none;align-items:center;justify-content:space-between;gap:10px;min-height:41px;padding:7px 5px 7px 6px;font-size:14pt;border-bottom:1px solid #fff;cursor:move;touch-action:none;user-select:none}\n.pop-title>span{display:flex;align-items:center;gap:5px}\n.pop-close{width:25px;height:25px;flex:none;align-self:flex-start}\n.message-content{display:flex;align-items:flex-start;gap:12px;font:12pt/1.32 var(--tools-font);padding:23px 14px 15px;overflow:auto}\n.message-content p{margin:0 0 12px}\n.message-content p:last-child{margin:0}\n.message-icon{width:33px;height:33px}\n.message-icon.ico-warn{color:#fff278}\n.dialog-actions{display:flex;gap:10px;padding:12px 9px 6px;justify-content:flex-end;flex:none}\n.dialog-btn{font-size:12pt;min-width:72px;min-height:29px;border:1px solid #fff;padding:3px 13px}\n.dialog-btn:hover{background:#fff;color:var(--primary)}\n.dialog-btn:focus-visible{outline-offset:-5px}\n.popup.article,.popup.navigator{width:52vw;height:54vh;min-width:min(500px,96vw);min-height:min(305px,84dvh);resize:both;overflow:hidden}\n.popup.article{height:61vh}\n.popup.rationale{width:51vw;height:49vh;min-height:min(255px,84dvh)}\n.popup .reading{flex:1;min-height:0;padding:18px;background:var(--paper);color:var(--ink);overflow:auto;font:11pt/normal Arial,sans-serif}\n.popup .reading hr{border:0;border-top:1px solid #aaa;margin:20px 0}\n.popup .reading .score-line{font-weight:bold}\n.popup .reading p:last-child{margin-bottom:0}\n.nav-grid{flex:1;min-height:0;overflow:auto;background:var(--paper);color:var(--ink)}\n.nav-table{width:100%;table-layout:fixed;font-size:12pt;border-spacing:0}\n.nav-table th{position:sticky;top:0;background:var(--primary);color:white;z-index:1;font-weight:normal}\n.nav-table th button{width:100%;padding:7px 2px}\n.nav-table th:first-child{width:26%}\n.nav-table th:nth-child(2){width:32%}\n.nav-table tr{height:27px;text-align:center}\n.nav-table td{border-right:1px solid #b1b6ba;padding:0}\n.nav-table td:last-child{border:0}\n.nav-table tbody tr{cursor:pointer}\n.nav-table td button{width:100%;height:100%;min-height:28px;color:#00588a;text-decoration:underline}\n.nav-table .status{color:#ae1308}\n.nav-table .ico-flag,.flag-cell .ico{color:#006daa;fill:#006daa;width:17px}\n.nav-table tbody tr:nth-child(even){background:#e9f1f7}\n.nav-table tbody tr:hover,.nav-table tbody tr:focus-within{background:#d4e8fe}\n.nav-table tbody tr.current{background:#ffed73}\n.nav-foot{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:7px 5px 0;font-size:12pt}\n/* Calculator */\n#calculator{position:fixed;z-index:25;right:6px;top:80px;width:244px;padding:0 5px 6px;user-select:none}\n#calculator .pop-title{min-height:36px;font-size:12pt;padding:4px}\n#calculator .device{background:#164f86;padding:7px 11px 10px;min-height:0;overflow-y:auto}\n#calculator:not(.active) .pop-title{color:#deedff}\n#calculator.active{box-shadow:0 0 0 1px #174579,0 3px 7px #0002}\n.calc-label{display:flex;justify-content:space-between;align-items:center;gap:5px;padding:0 3px 5px}\n.calc-label .brand{width:56px;filter:brightness(0) invert()}\n.calc-label span{font-size:11px;letter-spacing:1.3px;font-weight:bold;opacity:.9}\n.lcd{display:flex;flex-direction:column;justify-content:center;background:#d9ddc7;color:#15251f;border:4px solid #263844;border-radius:5px;height:73px;padding:1px 6px 3px;box-shadow:inset 1px 2px 5px #0003}\n#lcd-top{font:bold 13px Arial;height:17px;white-space:pre;font-variant-numeric:tabular-nums}\n#lcd{display:block;line-height:1;font:32px/1.1 \"Courier New\",monospace;text-align:right;letter-spacing:-.9px;overflow:hidden}\n.calc-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,39px);gap:7px 9px;margin-top:12px}\n.calc-keys button{background:#f3f5f8;border-radius:5px;color:#192834;box-shadow:inset 0 -3px 1px #0003,0 2px 0 #0f294e;font:bold 21px Arial}\n.calc-keys button:nth-child(5),.calc-keys button:nth-child(6),.calc-keys button:nth-child(7),.calc-keys button[data-key=\"clear\"]{font-size:15px}\n.calc-keys .red{background:#c52b39;color:#fff}\n.calc-keys button:hover{filter:brightness(.93)}\n.calc-keys button:active,.calc-keys button.lit{box-shadow:none;transform:translateY(2px);filter:brightness(.82)}\n.calc-keys button:focus-visible{outline:2px dotted #222;outline-offset:-5px}\n.calc-keys .equals{grid-area:5/4/span 2/5}\n/* Pre- and post-test review */\n.review-page{background:var(--shade);padding:32px;font:16px/1.3 Arial,sans-serif}\n#main:has(.review-page),#main:has(.report-page){border-color:transparent}\n.review-header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;flex-wrap:wrap;min-height:139px;margin:0 0 29px}\n.review-header h1{font-size:28px;line-height:1.25;margin:0;padding-top:1px}\n.review-controls{display:flex;gap:24px;align-items:center;flex-wrap:wrap}\n.review-controls select{padding:7px;margin-left:8px;border:1px solid #80878c;background:var(--paper)}\n.teal{background:var(--teal);color:#fff;border-radius:5px;font:18px/1.2 Arial;padding:11px 16px;gap:8px}\n.teal:hover{background:#00536d}\n.teal:focus-visible{outline-color:white}\n.filters{display:flex;box-shadow:inset 0 -2px 0 #91b4c2;margin-bottom:39px}\n.filters button{flex:1;position:relative;padding:6px 4px 4px;font-weight:bold;color:#2a3035;line-height:1.15}\n.filters button[aria-pressed=true]{box-shadow:inset 0 -3px 0 var(--teal);color:var(--teal)}\n.filters button:hover,.filters button:focus-visible{background:#dcecf1}\n.filters .ico{width:18px;height:18px}\n.review-grid{width:100%;overflow:auto;border-radius:7px}\n.review-table{width:100%;font-size:16px;background:var(--paper);border-radius:7px;text-align:left}\n.review-table tr{height:56px;border-bottom:1px solid #dfe0e1}\n.review-table th,.review-table td{padding:13px 15px}\n.review-table thead th{font-size:12px;font-weight:700;color:#595f63;text-transform:uppercase;letter-spacing:1.2px}\n.review-table td:first-child{width:12%}\n.review-table td:nth-child(2){width:23%}\n.review-table td:nth-child(3){width:25%}\n.review-table td:last-child{width:14%}\n.review-table tbody tr:hover{background:#f6fafb}\n.review-table .flag-cell{font-weight:400;color:inherit;gap:6px}\n.badge{font-weight:bold;display:inline-block;padding:2px 12px 3px;border-radius:15px;font-size:15px;line-height:1.18;background:#e7ebef;color:#414951}\n.badge.Complete,.badge.Correct{background:#e2f4e9;color:#0b633b}\n.badge.Incomplete,.badge.Partial{background:#fff1d5;color:#805600}\n.badge.Incorrect,.badge.Unseen{background:#fdeceb;color:#a51d0e}\n.open-row,.empty button,.report-sheet button:not(.teal){font-weight:bold;color:var(--teal);padding:4px 0}\n.open-row:hover,.empty button:hover,.report-sheet button:not(.teal):hover,.review-table .flag-cell:hover{text-decoration:underline}\n.review-table .empty{text-align:center;padding:26px}\n\n\n/* Score report */\n.report-page{padding:24px;background:var(--shade);color:var(--ink);font:15px/1.4 Arial,sans-serif}\n.report-sheet{max-width:1090px;margin:auto;background:var(--paper);padding:28px 36px 35px;box-shadow:0 1px 3px #0001}\n.report-sheet p{margin:0 0 10px}\n.report-sheet .result-caption{display:none}\n.report-head{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:3px solid var(--primary);padding-bottom:16px}\n.report-head h1{font-size:29px;margin:0 0 4px;line-height:1.15}\n.report-head .brand{width:115px}\n.report-head p{margin:0;font-size:14px;color:#425466}\n.metrics{display:grid;grid-template-columns:1.15fr 1.2fr 1fr 1fr;padding:23px 0 19px;font-variant-numeric:tabular-nums}\n.metrics>div{border-left:1px solid #d5e0e8;padding:0 24px}\n.metrics>div:first-child{border:none;padding-left:0}\n.metrics>div:last-child{padding-right:0}\n.metrics span{display:block;color:#354757;font-size:15px;font-weight:600}\n.metrics strong{display:block;font-size:31px;color:#005d8e;line-height:1.1;margin-top:6px}\n.metrics small{font-weight:normal;font-size:16px;color:#425466}\n.report-sheet .estimate{background:#eaf5fc;padding:10px 14px;margin:0 0 24px;color:#163850;font-size:14px;border-left:3px solid var(--primary)}\n.report-sheet .estimate button:not(.teal){padding:0;font-weight:normal;text-decoration:underline}\n.report-sheet h2{font-size:21px;line-height:1.2;margin:27px 0 11px}\n.report-sheet h3{font-size:16px;margin:17px 0 5px}\n.report-grid,.topic-detail{overflow-x:auto}\n.results-table,.topic-table{width:100%;text-align:center;font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}\n.results-table th,.results-table td,.topic-table td,.topic-table th{padding:10px 9px;border-bottom:1px solid #d1dce3}\n.results-table th:first-child,.topic-table th:first-child{text-align:left}\n.results-table thead,.topic-table thead{background:#e6eff4;color:#213e54}\n.results-table tbody strong{color:#005781;font-size:17px}\n.mark-track{width:68px;margin:3px auto 0;height:4px;background:#e1eaf1}\n.mark-track>div{height:100%;background:#0077af}\n.report-sheet .footnote,.report-sheet .report-note{font-size:13px;color:#465461;margin:9px 0 14px}\n.insights{display:grid;gap:0}\n.insights>div{display:grid;grid-template-columns:50px 1fr;gap:10px;padding:9px 0;border-top:1px solid #d1dce3}\n.insights strong{color:#005d8e}\n.insights p{margin:0}\n.report-sheet .report-note{padding:15px 0 2px;border-top:1px solid #d1dce3}\n.report-sheet details{border-top:1px solid #d1dce3}\n.report-sheet summary{cursor:pointer;user-select:none;font-weight:bold;color:#005d8e;padding:13px 2px}\n.report-sheet summary span{float:right;font-weight:400;font-size:14px;color:#364755}\n.topic-detail p{color:#445768;font-size:14px}\n.topic-table{margin-bottom:17px}\n.method-toggle{border-bottom:1px solid #d1dce3}\n.method{font-size:14px}\n.method h2{margin-top:10px}\n.anchors{width:min(600px,100%);text-align:center}\n.anchors th{text-align:left}\n.report-actions{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:24px}\n.report-actions button{font-size:15px}\n.ucBody:not([data-scheme=\"0\"]):not([data-scheme=\"3\"]) :is(.estimate,.results-table thead,.topic-table thead){color:var(--ink);background:var(--shade)}\n@media(max-width:1180px){\n  .review-header{flex-direction:column;min-height:197px;gap:20px}\n  .review-controls{margin-left:-8px}\n}\n@media(max-width:940px){\n  .report-sheet{padding:22px}\n  .metrics>div{padding:0 12px}\n  .metrics strong{font-size:26px}\n  .metrics span{font-size:14px}\n  .stim-table th,.stim-table td{padding:6px 10px}\n  .review-page{padding:24px}\n  .review-header{min-height:auto;margin-bottom:24px}\n  .filters{margin-bottom:24px}\n  .filters button{font-size:14px}\n  .review-header h1{font-size:24px}\n  .review-table th,.review-table td{padding:12px}\n  .review-table td:nth-child(2){width:auto}\n  .choice{grid-template-columns:21px 40px 1fr}\n  .choices{padding-left:14px}\n  .popup.article,.popup.navigator{width:78vw}\n}\n@media(max-width:730px){\n  #name{font-size:13pt;margin-left:7px;gap:8px}\n  .brand-mini{border:0;padding-left:0}\n  .brand-mini .brand{width:40px}\n  #indicators,#tools,#footer,[data-act=reviewInfo]{font-size:14px}\n  #scheme{width:154px;padding-left:4px}\n  #footer button,#footer .foot-right button:last-child{gap:3px;padding:0 5px}\n  #tools button,#tools button:first-child{gap:3px;padding:0 4px}\n  .ico{height:17px;width:17px}\n  .pane{padding:14px}\n  .logo-box{height:103px}\n  .logo-box .brand{width:174px}\n  .split{flex-direction:column}\n  .split .passage{flex-basis:calc(var(--split) - 3px);min-height:0}\n  .split .question{min-height:0}\n  #divider{flex-basis:8px;border:0;cursor:row-resize}\n  .statement,.slot,.token{padding:6px}\n  .matching{gap:12px}\n  .matching.matrix{flex-direction:column;align-items:stretch}\n  .matrix .bank{position:sticky;bottom:-14px;flex-direction:row;justify-content:center;padding:8px;margin:0 -14px}\n  .matrix .token{min-height:40px}\n  .matrix .slot{width:72px}\n  .matching .slots{gap:8px}\n  .matching .drop-row{gap:8px}\n  .rank .bank{width:100%;padding:7px}\n  .rank .statement{flex-basis:106px}\n  .rank .token{min-height:46px}\n  .review-header h1{font-size:21px}\n  .review-controls{gap:12px;margin-left:0}\n  .review-controls .teal{padding:8px 12px;font-size:16px}\n  .review-controls label{font-size:14px}\n  .filters .ico{display:none}\n  .review-page{padding:16px 10px}\n  .review-table{font-size:14px}\n  .review-table td,.review-table th{padding:10px 6px}\n  .review-table thead th{letter-spacing:.35px;font-size:11px}\n  .review-table .badge{font-size:13px;padding:3px 7px}\n  .review-table tr{height:45px}\n  .nav-table{font-size:14px}\n  .popup.article,.popup.navigator{width:94vw;height:70vh}\n  .metrics{grid-template-columns:1fr 1fr;row-gap:18px}\n  .metrics>div:nth-child(odd){padding-left:0;border:none}\n  .report-page{padding:7px}\n  .report-sheet{padding:16px}\n  .report-head h1{font-size:24px}\n  .report-head .brand{width:80px}\n  .report-head p{font-size:13px}\n  .report-sheet h2{font-size:19px}\n  .timings td,.timings th,.stim-table td,.stim-table th,.stim-table.accidents :is(th,td),.anchors td,.anchors th{font-size:13px;padding:6px}\n  .figure svg{min-width:min(300px,100%)}\n  .figure.fig-routes svg,.figure.fig-bakeries svg{min-width:680px}\n  .figure.fig-schools svg{min-width:600px}\n  .figure.fig-languages svg,.figure.fig-instruments svg,.figure.fig-weekend svg,.figure.fig-study svg,.figure.fig-revenue svg{min-width:480px}\n  .figure.fig-macarons svg,.figure.fig-swimmers svg,.figure.fig-imports svg{min-width:430px}\n  .figure.fig-spinners svg,.figure.fig-sport svg{min-width:385px}\n  .figure.fit-graphic svg{min-width:0;width:100%}\n  .choice .figure svg{min-width:0}\n}\n@media(max-width:540px){\n  .brand-mini{display:none}\n  #name{font-size:16px}\n  #indicators{font-size:13px}\n  #indicators .ico{width:16px;height:16px}\n  #tools{font-size:13px}\n  #scheme{width:126px;font-size:12px}\n  #footer button{font-size:13px;min-width:31px}\n  #footer .ico,#footer .ico-next,#footer .ico-previous{width:14px;height:14px}\n  #footer [data-act=previous] .ico,#footer [data-act=review] .ico,#footer [data-act=navigator] .ico,#footer [data-act=breakdown] .ico,#footer [data-act=reset] .ico{display:none}\n  #tools [data-act=explain] .ico{display:none}\n  #tools:has([data-act=explain]) button[data-act=calculator]>span,#tools:has([data-act=explain]) button[data-act=flag]>span{display:none}\n  .choice{grid-template-columns:22px 32px 1fr}\n  .choices{padding-left:0}\n  .review-header{gap:14px;margin-bottom:16px}\n  .filters{margin-bottom:13px;flex-wrap:wrap;box-shadow:none;gap:5px}\n  .filters button{min-width:30%;font-size:13px;padding:7px 1px;box-shadow:inset 0 -1px 0 #91b4c2}\n  .review-table{font-size:13px}\n  .review-table tr{height:42px}\n  .review-table td,.review-table th{padding:8px 3px}\n  .review-table td:first-child,.review-table td:nth-child(4){width:9%;text-align:center}\n  .review-table thead th{font-size:10px;letter-spacing:0}\n  .review-table thead th:first-child{font-size:0}\n  .review-table thead th:first-child::after{content:\"#\";font-size:13px}\n  .review-table .badge{font-size:12px;padding:3px 5px}\n  .review-table .flag-cell{gap:0}\n  .review-table .flag-cell .ico{display:none}\n  .review-table td:nth-child(2){width:32%}\n  .nav-foot,.message-content{font-size:14px}\n  .pop-title{font-size:16px}\n  .report-sheet summary span{float:none;display:block;margin-left:14px;font-size:13px}\n  .metrics span{font-size:13px}\n  .metrics strong{font-size:23px}\n  .metrics small{font-size:13px}\n  .timings th,.timings td{overflow-wrap:anywhere;font-size:12px;padding:5px}\n}\n@media(max-width:390px){\n  #indicators .time-label{display:none}\n  #tools button[data-act=flag]>span{display:none}\n  #footer button,#footer .foot-right button:last-child{font-size:12px;padding:0 4px}\n  .report-head .brand{width:63px}\n  .report-sheet{padding:12px}\n  .nav-foot{font-size:13px}\n}\n@media(max-height:540px){\n  #calculator{top:3px!important;max-height:calc(100dvh - 6px)}\n  .calc-keys{grid-template-rows:repeat(6,30px);gap:5px}\n  .calc-label{display:none}\n  .lcd{height:52px}\n  #lcd{font-size:25px}\n  #calculator .device{padding-bottom:7px}\n}\n@media print{\n  @page{size:A4 portrait;margin:14mm}\n  .ucBody,.ucBody{--paper:#fff!important;--ink:#000!important;--shade:#fff!important}\n  .ucBody,#screen,#main,.pane,.report-sheet,.report-grid{height:auto!important;width:100%!important;min-height:auto;display:block;overflow:visible!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important}\n  .ucBody{print-color-adjust:exact;-webkit-print-color-adjust:exact}\n  #tools,#titlebar,#footer,#dialogs,#floating,.screen-only,.report-sheet button{display:none!important}\n  .print-only{display:block!important;break-before:page}\n  .report-sheet{font-size:10pt}\n  .report-head{padding-bottom:10px}\n  .report-head .brand{width:83px}\n  .report-head h1{font-size:22pt}\n  .report-head p{font-size:10pt}\n  .metrics{grid-template-columns:1.15fr 1.3fr 1fr 1fr;padding:15px 0}\n  .metrics strong{font-size:18pt}\n  .metrics>div{padding:0 10px}\n  .metrics span,.metrics small{font-size:10pt}\n  .report-sheet .estimate{font-size:10pt;margin-bottom:14px}\n  .results-table{font-size:9pt}\n  .results-table th,.results-table td{padding:8px 4px;white-space:normal}\n  .results-table tbody strong{font-size:11pt}\n  .report-sheet h2{font-size:14pt;margin:15px 0 8px}\n  .report-sheet h3{font-size:11pt}\n  .report-sheet .footnote,.report-sheet .report-note{font-size:9pt}\n  .insights>div{padding:8px 0;grid-template-columns:35px 1fr}\n  .insights p,.method{font-size:10pt;line-height:1.4}\n  .report-sheet .report-note{padding-top:10px}\n  .anchors td,.anchors th{font-size:10pt}\n  .print-only .method h2{margin-top:24px}\n  .report-front,.results-table,.insights>div{break-inside:avoid}\n}\n\n\n/* Alternate schemes replace the full testing surface, including the navigation bars. */\n@media screen{\n  .ucBody:not([data-scheme=\"0\"]){--focus:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) :is(#titlebar,#tools,#footer,#scheme,#scheme option,.popup,.nav-table th,.nav-table tbody tr,.review-table tbody tr,.teal,#calculator .pop-title,.review-table .badge){\n    color:var(--ink);background:var(--paper);border-color:var(--ink)\n  }\n  .ucBody:not([data-scheme=\"0\"]) #titlebar{border-bottom:2px solid}\n  .ucBody:not([data-scheme=\"0\"]) #tools{border-bottom:2px solid}\n  .ucBody:not([data-scheme=\"0\"]) #footer{border-top:2px solid}\n  .ucBody:not([data-scheme=\"0\"]) #footer button{border-color:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) #main{border-color:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) #divider{background:var(--ink);border:0}\n  .ucBody:not([data-scheme=\"0\"]) .brand-mini{border-color:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) .brand-mini .brand{filter:brightness(0)}\n  .ucBody[data-scheme=\"5\"] .brand-mini .brand,.ucBody[data-scheme=\"6\"] .brand-mini .brand{filter:brightness(0) saturate(100%) invert(8%) sepia(100%) saturate(7000%) hue-rotate(245deg) brightness(110%)}\n  .ucBody:not([data-scheme=\"0\"]) :is(#titlebar,#tools,#footer,.popup,.pop-title) button:is(:hover,:focus-visible),\n  .ucBody:not([data-scheme=\"0\"]) .teal:hover{outline-color:var(--ink);color:var(--ink);text-decoration:underline;background:var(--paper)}\n  .ucBody:not([data-scheme=\"0\"]) :is(.dialog-btn,.pop-title,.nav-table th,.nav-table td,.review-table tr){border-color:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) .teal{border:1px solid var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) .nav-table td button,.ucBody:not([data-scheme=\"0\"]) .nav-table .status,.ucBody:not([data-scheme=\"0\"]) .filters button,.ucBody:not([data-scheme=\"0\"]) .review-table th,.ucBody:not([data-scheme=\"0\"]) .open-row{color:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) .nav-table tr.current td{outline:1px solid var(--ink);outline-offset:-2px;font-weight:bold}\n  .ucBody:not([data-scheme=\"0\"]) #indicators #timer.urgent{color:var(--ink);font-weight:bold;text-decoration:underline}\n  .ucBody:not([data-scheme=\"0\"]) #tools [aria-pressed=true] .ico-flag{fill:var(--ink);stroke:var(--ink)}\n  .ucBody:not([data-scheme=\"0\"]) .message-icon.ico-warn{color:var(--ink)}\n}\n@media screen and (max-width:855px){\n  .report-grid{overflow:visible}\n  .results-table,.results-table tbody{display:block;white-space:normal}\n  .results-table thead{position:absolute;height:1px;width:1px;clip-path:inset(50%);overflow:hidden}\n  .results-table tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:14px;border:1px solid #cbd7df}\n  .results-table tr>th{grid-column:1 / -1;text-align:left;padding:10px 12px;background:var(--shade);font-size:15px}\n  .results-table tr>td{padding:8px 2px;border:0;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;font-weight:bold}\n  .results-table td:before{content:attr(data-label);font-weight:400;color:#405567;font-size:12px;line-height:1.3;margin:0 0 4px}\n  .results-table td:last-child:before{display:none}\n  .results-table td:nth-child(n+6){border-top:1px solid #dbe4e8}\n  .results-table td:last-child button{font-size:13px}\n  .mark-track{display:none}\n  .topic-table{white-space:normal;font-size:13px}\n  .topic-table th,.topic-table td{padding:8px 5px}\n}\n@media screen and (max-width:520px){\n  .topic-table,.topic-table tbody{display:block}\n  .topic-table thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n  .topic-table tbody tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}\n  .topic-table th{grid-column:1/-1;text-align:left;border-bottom:0;background:var(--shade)}\n  .topic-table td{padding:5px 2px;align-items:center;display:flex;flex-direction:column;justify-content:center}\n  .topic-table td:before{font-size:11px;color:#455765;margin-bottom:2px}\n  .topic-table td:nth-child(2):before{content:\"Attempted\"}\n  .topic-table td:nth-child(3):before{content:\"Marks\"}\n  .topic-table td:nth-child(4):before{content:\"Time\"}\n  .anchors td,.anchors th{font-size:11px;padding:4px 2px}\n  .report-page .method{overflow-wrap:anywhere}\n  .report-actions{justify-content:flex-start;gap:7px}\n  .report-actions .teal{font-size:14px;padding:8px 10px}\n  .nav-table th button{font-size:12px}\n  #tools [data-act=print] .ico{display:none}\n}\n@media screen and (max-width:370px){\n  #tools [data-act=print]{display:none}\n  .report-sheet{padding:9px}\n}\n\n\n/* Candidate and attempt details stay visible on the report, including print. */\n.test-candidate{color:inherit;overflow-wrap:anywhere}\n.test-candidate strong{margin-right:8px}\n.test-candidate span{margin:0 6px}\n.report-ids{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:9px 22px;padding:14px 0 12px;border-bottom:1px solid #d4e2ec;font-size:14px;color:#456078}\n.report-ids>div{min-width:0;overflow-wrap:anywhere}\n.report-ids strong{color:#102f49;margin-left:6px;font-size:15px}\n.select-id{user-select:all;letter-spacing:.35px;font-variant-numeric:tabular-nums}\n.report-status{display:flex;align-items:baseline;gap:6px 12px;flex-wrap:wrap;padding:10px 0 0;font-size:13px;color:#415b70}\n.report-status button{color:#005b91;text-decoration:underline;text-underline-offset:2px;font-weight:600}\n.report-status+.metrics{padding-top:15px}\n@media(max-width:730px){\n  .report-ids{justify-content:flex-start;font-size:13px;gap:4px 16px}\n  .report-ids strong{font-size:14px;margin-left:3px}\n  .report-status{font-size:12px}\n}\n@media(max-width:490px){\n  .report-ids{display:grid;gap:6px}\n  .report-ids>div{display:grid;grid-template-columns:82px minmax(0,1fr)}\n  .report-ids strong{letter-spacing:0;font-size:13px}\n}\n@media print{\n  .report-ids{padding:7px 0;font-size:9pt;gap:6px}\n  .report-ids strong{font-size:9.5pt}\n  .report-page .report-status{display:none!important}\n  .report-front .metrics{padding:11px 0}\n}\n:host{display:block;position:fixed;inset:0;z-index:100;background:#fff;overflow:hidden}\n.ucBody{font-size:16px;line-height:1.33}\n.choices .answer-text{min-width:0;overflow-wrap:anywhere}\n.choice{grid-template-columns:21px 60px minmax(0,1fr);line-height:1.35}\n.letter,.choice input{align-self:start}\n.choice input{margin-top:4px}\n.choices .choice:focus-within{outline:1px dotted var(--focus);outline-offset:2px}\n#main .passage p{line-height:1.44}\n.pane .datas{margin:12px 0 20px;max-width:100%;overflow:auto}\n.datas th,.datas td{border:1px solid currentColor;padding:7px 10px}\n.datas caption{margin-bottom:.4em;font-weight:bold}\n#calculator{max-height:calc(100dvh - 88px)}\n#floating .pop-title,#dialogs .pop-title{touch-action:none}\n#dialogs .nav-foot{flex-wrap:wrap}\n#dialogs .nav-foot span:first-child{flex:1}\n#dialogs .popup{max-width:97vw;max-height:96dvh}\n#screen .review-table td:nth-child(2){overflow-wrap:anywhere}\n#screen .review-page{font-family:Arial,Tahoma,sans-serif}\n#main .question-text p{line-height:1.42}\n#tools .tool-left,#tools .tool-right{align-items:stretch}\n#screen .ucNotice{font-size:13px;color:#ffeab9;align-self:center;padding:4px}\n@media(max-width:650px){.time-label{display:none}.choice{grid-template-columns:22px 32px minmax(0,1fr)}.nav-foot>span{min-width:100%;text-align:center}#footer .foot-left:has([data-act=review]) [data-act=help] span{display:none}}\n@media(max-width:440px){#tools [data-act=calculator] span{display:none}#tools [data-act=calculator]{min-width:36px}#screen .ucNotice{display:none}.brand-mini{display:none}#tools [data-act=flag]{font-size:12px}#name{font-size:15px}#scheme{width:114px}#footer button{padding-inline:4px}}\n@media(max-height:510px){#calculator{top:10px;max-height:95dvh}.nav-foot{padding:3px}.popup.navigator{min-height:84dvh}}\n";
  const E={title:'UCAT Placement Test',parts:[{name:'UCAT',code:'UCAT'}],
    list(s){return attempt.answers.map((ans,i)=>({p:0,i,flag:!!attempt.flags[i],skill:paper.items[i].skill,
       status:ans?'Complete':attempt.ucSeen[i]?'Incomplete':'Unseen'}))},
    filtered(rows,tab){return rows.filter(row=>tab==='All'||(tab==='Flagged'?row.flag:row.status===tab))}
  };
  const shape={
    clock:'<circle cx="12" cy="13" r="9"/><path d="M12 7v6l4 3M9 2h6"/>',
    count:'<path d="M6 4h12v3H6zM2 10h20v4H2zM6 17h12v3H6z"/>',
    flag:'<path d="M5 22 7 3m0 1c5-6 8 4 14-1l-2 12c-6 5-9-5-14 1"/>',
    calc:'<rect x="4.6" y="2" width="14.8" height="20" rx="4"/><path d="M6.5 7h11M9 11h.3m2.5 0h.3m2.6 0h.3M9 14.5h.3m2.5 0h.3m2.6 0h.3M9 18h.3m2.5 0h.3m2.6 0h.3"/>',
    help:'<circle cx="12" cy="12" r="10"/><path d="M9 8.5a3 3 0 1 1 4 2.8c-1 .4-1 1.1-1 2.7M12 17h.2" stroke-width="2.2"/>',
    previous:'<path d="m11 4-8 8 8 8M4 12h17" stroke-width="4"/>',
    next:'<path d="m13 4 8 8-8 8M20 12H3" stroke-width="4"/>',
    nav:'<circle cx="12" cy="12" r="9"/><path d="m17 6-3 8-7 4 3-8zM10 10l4 4M12 1v2M1 12h2m18 0h2M12 21v2"/>',
    review:'<path d="M3 12h13M9 5l7 7-7 7M21 3v18" stroke-width="3"/>',
    end:'<path d="M4 4h16v16H4zM8 8h8v8H8z" stroke-width="2"/>',
    close:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m7.5 7.5 9 9m0-9-9 9" stroke-width="2.4"/>',
    info:'<circle cx="12" cy="12" r="10"/><path d="M11 10h1v7m-2 0h4M12 6.5h.2" stroke-width="2"/>',
    explain:'<path d="M8 16c0-4-3-4-3-8a7 7 0 0 1 14 0c0 4-3 4-3 8zM9 19h6m-5 3h4M1 5l2 1M1 11l2-1M23 5l-2 1m2 5-2-1M12 16V9m-2-1 2 2 2-2"/>',
    book:'<path d="M13 20H2V2h17v6M5 6h9M5 10h4m-4 4h2m1-3 3-3 11 11-3 3zM8 11l-1-4 4 1"/>',
    download:'<path d="M12 2v13M6 9l6 6 6-6M3 16v5h18v-5"/>',
    print:'<path d="M6 8V2h12v6M6 17H2V8h20v9h-4M6 14h12v8H6zm12-3h1"/>',
    tick:'<path d="M4 12l5 5L20 6" stroke-width="3"/>',
    warn:'<path d="M12 2 1 22h22zM12 9v5m0 4v.2" stroke-width="2"/>',
    undo:'<path d="M4 11a8 8 0 1 1 1 6M4 4v7h7" stroke-width="2"/>'
  };
  const icon=(name,cls='')=>`<svg aria-hidden="true" class="ico ico-${name} ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shape[name]||''}</svg>`;
  const shortcut=(label,key)=>{
    const i=key?label.toLowerCase().indexOf(key.toLowerCase()):-1;
    return i<0?esc(label):esc(label.slice(0,i))+'<u>'+label[i]+'</u>'+esc(label.slice(i+1));
  };
  function btn(action,label,img='',key='',tail=false,style='',attrs=''){
    const svg=img?icon(img):'';
    return `<button type="button" data-act="${action}" class="${style}" aria-label="${esc(label)}" ${key?'aria-keyshortcuts="Alt+'+key.toUpperCase()+'"':''} ${attrs}>${tail?'':svg}<span>${shortcut(label,key)}</span>${tail?svg:''}</button>`;
  }
  const schemes=['Colour Scheme','Black on Light Yellow','Black on Salmon','Black on White','Black on Yellow','Blue on White','Blue on Yellow'];
  function title(r) {
    const s=r.s;
    return `<div id="name">${esc(E.title)}${['welcome','gate','report'].includes(s.page)?'':'<span class="brand-mini">'+logo()+'</span>'}</div>
      <div id="indicators">
        ${r.running?`<button data-act="timer" id="timer" title="${s.clockHidden?'Show':'Hide'} time remaining" aria-label="${s.clockHidden?'Show':'Hide'} time remaining">${icon('clock')}<span class="time-label" ${s.clockHidden?'hidden':''}>Time Remaining</span> <span id="remaining" role="timer" ${s.clockHidden?'hidden':''}></span></button>`:''}
        ${r.test?`<button data-act="counter" title="${s.counterHidden?'Show':'Hide'} question count" aria-label="${s.counterHidden?'Show':'Hide'} question count">${icon('count')}<span ${s.counterHidden?'hidden':''}>${s.q+1} of ${r.part.num}</span></button>`:''}
      </div>`;
  }
  function tools(r) {
    const s=r.s, review=['review','breakdown'].includes(s.page);
    const selection=`<label class="scheme"><span class="sr-only">Colour Scheme</span><select id="scheme" aria-label="Colour Scheme">${schemes.map((n,i)=>`<option value="${i}" ${i===s.scheme?'selected':''}>${n}</option>`).join('')}</select></label>`;
    return `<div class="tool-left">
      ${review?btn('reviewInfo','Instructions','book','I'):''}
      ${s.page==='report'?btn('pdf','Download PDF','download','D')+btn('print','Print','print','P'):''}
      ${s.page==='solution'?btn('explain','Explain Answer','explain','x'):''}
      ${r.test?btn('calculator','Calculator','calc','C',false,'','title="Calculator (Alt+C)" aria-expanded="'+!!by('calculator')+'"'):''}
      </div><div class="tool-right">${r.test?btn('flag','Flag for Review','flag','F',false,'',`aria-pressed="${r.item.flag}"`):''}${selection}</div>`;
  }
  function footer(r) {
    const s=r.s;
    let left='',right='';
    if(!['welcome','gate','rules','review','report','breakdown'].includes(s.page))left+=btn('help','Help','help','H');
    if(s.page==='welcome')left+=btn('room','Exam Room','undo','R');
    if(s.page==='gate')left+=btn('quit','End Exam','end','E');
    if(s.queue&&r.test)left+=btn('review','Review Screen','review','S');
    if(s.page==='review')left+=btn('finish','End Review','end','E');
    if(s.page==='breakdown')left+=btn('report','End Review','end','E');
    if(s.page==='report') {
      left+=btn('room','Exam Room','undo','A');
      right+=btn('breakdown','Review Answers','review','R')+btn('next','Next','next','N',true);
    }else if(r.test){
      if((s.queue?s.cursor:s.q)>0)right+=btn('previous','Previous','previous','P');
      if(!s.queue)right+=btn('navigator','Navigator','nav','v');
      right+=btn('next','Next','next','N',true);
    }else if(!['review','breakdown'].includes(s.page))right+=btn('next','Next','next','N',true);
    return `<div class="foot-left">${left}</div><div class="foot-right">${right}</div>`;
  }
  function reviewData(r){
    const s=r.s,rows=E.list(s,r.post?s.filterPart:s.part,r.post);
    const tabs=r.post?['All','Incorrect','Partial','Blank','Unseen','Flagged']:['All','Incomplete','Unseen','Flagged'];
    return {rows,tabs,selected:E.filtered(rows,s.filter)};
  }
  function review(r) {
    const s=r.s,after=r.post;
    const {rows,tabs,selected}=reviewData(r);
    const def={All:'Every question',Incomplete:'Opened with one or more answers missing',Unseen:'Never opened',Blank:'No answer given, including unseen questions',Flagged:'Marked for review',Incorrect:'Attempted and earned no credit',Partial:'Earned part of the available marks'};
    return `<div class="review-page pane">
      <div class="review-header">
       <h1>${after?'Postscore review — check your answers and read the explanations':'UCAT review — check your work before submitting'}</h1>
       <div class="review-controls">${btn('reviewGroup',s.filter==='All'?'Review All':'Review '+s.filter,'','A',false,'teal',selected.length?'':'disabled')}
       ${after?`<label>Subtest <select id="part-filter"><option value="-1">All subtests</option>${E.parts.map((p,i)=>`<option value="${i}" ${s.filterPart===i?'selected':''}>${p.name}</option>`).join('')}</select></label>`:''}</div>
      </div>
      <div class="filters" aria-label="Review filters">${tabs.map(tab=>`<button data-act="filter" data-filter="${tab}" title="${def[tab]}" aria-pressed="${tab===s.filter}">${tab} (${E.filtered(rows,tab).length})${tab==='All'?'':icon('info')}</button>`).join('')}</div>
      <div class="review-grid"><table class="review-table"><thead><tr><th>Question</th><th>Title</th><th>Status</th><th>Flagged</th><th><span class="sr-only">Open</span></th></tr></thead>
        <tbody>${selected.map((row,i)=>`<tr><td>${row.i+1}</td><td>${esc(row.skill)}</td><td><span class="badge ${row.status}">${row.status}</span></td>
          <td><button data-act="rowFlag" data-p="${row.p}" data-i="${row.i}" class="flag-cell" aria-label="Flag ${E.parts[row.p].code} ${row.i+1} for review" aria-pressed="${row.flag}">${row.flag?icon('flag')+'Yes':'No'}</button></td>
          <td><button class="open-row" data-act="reviewItem" data-idx="${i}" aria-label="Review ${E.parts[row.p].name} question ${row.i+1}">Review</button></td></tr>`).join('')}
        ${selected.length?'':`<tr><td class="empty" colspan="5">No questions match this filter. <button data-act="filter" data-filter="All">Show all</button></td></tr>`}</tbody>
      </table></div>
    </div>`;
  }
  function navigator(r,sort){
    const rows=E.list(r.s,r.s.part);
    const count=status=>rows.filter(q=>q.status===status).length;
    const rank={Unseen:0,Incomplete:1,Complete:2};
    const value=x=>sort.by==='flag'?-Number(x.flag):sort.by==='status'?rank[x.status]:x.i;
    rows.sort((a,b)=>(value(a)-value(b))*sort.dir||a.i-b.i);
    const head=(id,name)=>`<th aria-sort="${sort.by!==id?'none':sort.dir===1?'ascending':'descending'}"><button data-act="sort" data-by="${id}">${name} ${sort.by!==id?'':sort.dir===1?'▲':'▼'}</button></th>`;
    return `<div class="nav-grid"><table class="nav-table"><thead><tr>${head('number','Question #')}${head('status','Status')}${head('flag','Flagged for Review')}</tr></thead><tbody>
      ${rows.map(x=>`<tr class="${r.s.q===x.i?'current':''}" data-act="jump" data-idx="${x.i}"><td>
        <button data-act="jump" data-idx="${x.i}" aria-label="Go to question ${x.i+1}, ${x.status}${x.flag?', flagged':''}" ${r.s.q===x.i?'aria-current="step"':''}>${x.i+1}</button></td>
        <td class="status">${x.status==='Complete'?'':x.status}</td><td>${x.flag?icon('flag'):''}</td></tr>`).join('')}
      </tbody></table></div><div class="nav-foot"><span>Unseen &nbsp; ${count('Unseen')} &nbsp;&nbsp; Incomplete &nbsp; ${count('Incomplete')}</span>${btn('review','Review Screen','review','S',false,'dialog-btn')}${btn('dismiss','Close','','C',false,'dialog-btn')}</div>`;
  }
  function dialog(title,body,style='message',img='info',close=true){
    return `<div class="backdrop"><div role="dialog" aria-modal="true" aria-labelledby="dialog-title" class="popup ${style}" tabindex="-1">
      <div class="pop-title" data-drag="popup"><span id="dialog-title">${icon(img)}${esc(title)}</span>
        ${close?`<button data-act="dismiss" aria-label="Close" class="pop-close">${icon('close')}</button>`:''}</div>${body}</div></div>`;
  }
  function message(title,text,yesNo=false,warn=false,forced=false){
    const actions=yesNo?btn('yes','Yes','','Y',false,'dialog-btn')+btn('no','No','','N',false,'dialog-btn'):btn('ok','OK','','O',false,'dialog-btn');
    return dialog(title,`<div class="message-content">${icon(warn?'warn':'info','message-icon')}<div>${text}</div></div><div class="dialog-actions">${actions}</div>`,'message',warn?'warn':'info',!forced);
  }

  const View={logo,icon};
'use strict';
const TestCalculator=(()=>{
  const symbols={'*':'×','/':'÷','-':'−','+':'+','=':'=',s:'√','%':'%',neg:'+/−',mc:'MRC',mm:'M−',mp:'M+',clear:'ON/C'};
  const keys=['neg','s','%','/','mc','mm','mp','*','7','8','9','-','4','5','6','+','1','2','3','=','clear','0','.'];
  const clean=n=>Number(n.toPrecision(14));
  const action=(op,a,b)=>clean(op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?a/b:b);
  class Calculator {
    constructor(){this.mem=0;this.reset()}
    reset(){this.shown=0;this.entry='';this.acc=null;this.op='';this.next=false;this.repeat=null;this.last='';this.error=false}
    value(n){
      if(!Number.isFinite(n)||Math.abs(n)>=1e8){this.error=true;return}
      this.shown=clean(n);this.entry='';this.next=false;
    }
    read(){
      if(this.error)return 'Error';
      if(this.entry)return this.entry;
      if(this.shown===0)return '0.';
      const n=this.shown,whole=Math.max(1,Math.floor(Math.log10(Math.abs(n)))+1);
      const s=String(Number(n.toFixed(Math.max(0,8-whole))));
      if(+s===0)return n.toExponential(4);
      return s.includes('.')||s.includes('e')?s:s+'.';
    }
    press(k){
      if(!keys.includes(k))return;
      if(k==='clear'){this.reset();return}
      if(this.error)return;
      if(/^[0-9.]$/.test(k)){
        if(this.next){this.entry='';this.next=false}
        if(k==='.'&&this.entry.includes('.'))return;
        if(k!=='.'&&this.entry.replace(/[^0-9]/g,'').length>=8)return;
        let a=this.entry;
        if(k==='.'&&(!a||a==='-'))a+='0';
        if(k!=='.'&&/^[-]?0$/.test(a))a=a.slice(0,-1);
        this.entry=a+k;this.shown=Number(this.entry);this.repeat=null;
      }else if(k==='neg'){
        if(this.entry)this.entry=this.entry.startsWith('-')?this.entry.slice(1):'-'+this.entry;
        this.shown=-this.shown;this.next=false;
      }else if(k==='s'){
        this.value(Math.sqrt(this.shown));this.repeat=null;
      }else if(k==='%'){
        this.value(this.shown/100*((this.op==='+'||this.op==='-')?this.acc:1));
      }else if(k==='mp'||k==='mm'){
        if(this.op&&!this.next)this.press('=');
        if(!this.error)this.mem=clean(this.mem+(k==='mp'?1:-1)*this.shown);
        this.entry='';this.next=true;this.repeat=null;
      }else if(k==='mc'){
        if(this.last==='mc')this.mem=0;
        else this.value(this.mem);
      }else if(k==='='){
        if(this.op){
          const operand=this.next?this.acc:this.shown;
          this.repeat=[this.op,operand];
          this.value(action(this.op,this.acc,operand));
          this.op='';this.acc=null;
        }else if(this.repeat)this.value(action(this.repeat[0],this.shown,this.repeat[1]));
        this.entry='';this.next=true;
      }else{
        if(this.op&&!this.next)this.value(action(this.op,this.acc,this.shown));
        this.acc=this.shown;this.op=k;this.next=true;this.entry='';this.repeat=null;
      }
      this.last=k;
    }
  }
  const keyFromEvent=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return null;
    const map={Enter:'=',Backspace:'clear',Delete:'clear','x':'*','×':'*','÷':'/','−':'-',',':'.','r':'s',F9:'neg'};
    const k=map[e.key]||e.key;
    return keys.includes(k)?k:null;
  };
  function frame(){
    return `<aside id="calculator" role="dialog" aria-label="Calculator" tabindex="-1">
      <div class="pop-title" data-drag="calculator"><span>${View.icon('calc')}Calculator</span>
      <button type="button" data-act="calcClose" class="pop-close" aria-label="Close calculator">${View.icon('close')}</button></div>
      <div class="device">
        <div class="calc-label">${View.logo()}<span>STANDARD</span></div>
        <div class="lcd"><div id="lcd-top"></div><output id="lcd" aria-label="Display" aria-live="polite"></output></div>
        <div class="calc-keys">${keys.map(k=>`<button type="button" class="${['clear','/','*','-','+','='].includes(k)?'red':''} ${k==='='?'equals':''}" data-act="calcKey" data-key="${k}" aria-label="${symbols[k]||k}">${symbols[k]||k}</button>`).join('')}</div>
      </div></aside>`;
  }
  return {Calculator,frame,keyFromEvent,symbols};
})();

  function launchPrompt(set,label,email,note){
    return '<div class="ucBefore"><div class="ucBlue">UCAT Placement Test</div><section lang="en">'+logo()+
      '<h2 id="modalTitle">Welcome to the Ignite UCAT Placement Test.</h2>'+
      (label?'<p>'+esc(label)+'</p>':'')+
      '<table><thead><tr><th>Test</th><th>Questions</th><th>Time</th></tr></thead>'+
      '<tbody><tr><td>UCAT</td><td>'+set.items.length+'</td><td>'+set.minutes+' min</td></tr></tbody></table>'+
      '<p>Choose one answer for each question. Use <b>Flag for Review</b> to mark a question, or <b>Navigator</b> to move between questions. Select <b>Next</b> on the final question to review your answers.</p>'+
      '<p lang="th">เวลาเริ่มนับเมื่อกดเริ่มสอบ ระบบจะส่งคำตอบเมื่อหมดเวลา<br>อีเมลรับผลสอบ '+esc(email)+'</p>'+
      (note?'<p lang="th">'+esc(note)+'</p>':'')+'</section>'+
      '<div class="ucBlue"><button type="button" data-a="close">กลับ</button><button type="button" data-a="start" data-id="ucat">เริ่มสอบ '+icon('next')+'</button></div></div>';
  }
  let root,host,attempt,paper,ops,screen,calc,currentDialog,prevFocus,queue,drag;
  let step=0,filter='All',isReview=false,sort={by:'number',dir:1};
  const by=id=>root.getElementById(id);
  function status(){
    const s={page:isReview?'review':'question',clockHidden:attempt.hidden,counterHidden:attempt.ucCount,
      part:0,q:attempt.at,scheme:attempt.ucScheme,queue,cursor:step,filter};
    return {s,running:true,test:!isReview,part:{num:attempt.answers.length,name:'UCAT'},item:{flag:attempt.flags[attempt.at]}};
  }
  function questionBody(){
    const index=attempt.at,q=paper.items[index],fmt=ExamText.render;
    const intro=(q.passage?'<p>'+fmt(q.passage)+'</p>':'')+(q.notes?'<ul>'+q.notes.map(v=>'<li>'+fmt(v)+'</li>').join('')+'</ul>':'')+ops.table(q.table);
    const options=q.options.map((v,i)=>{
      const key='ABCD'[i];
      return '<label class="choice"><input type="radio" name="response" value="'+key+'" '+(attempt.answers[index]===key?'checked':'')+'><span class="letter">'+key+'.</span><span class="answer-text">'+fmt(v)+'</span></label>';
    }).join('');
    const answer='<div class="question-text"><p>'+fmt(q.stem)+'</p></div><div id="response"><div role="radiogroup" aria-label="Answer choices" class="choices">'+options+'</div></div>';
    if(!intro)return '<section tabindex="0" class="pane single" aria-label="Question '+(index+1)+'">'+answer+'</section>';
    const size=attempt.ucSplit||(narrow()?42:57);
    return '<div class="split" style="--split:'+size+'%"><section class="pane passage" aria-label="Passage" tabindex="0">'+intro+'</section>'+
      '<div id="divider" role="separator" tabindex="0" aria-label="Resize panels" aria-orientation="'+(narrow()?'horizontal':'vertical')+'" aria-valuemin="25" aria-valuemax="75" aria-valuenow="'+size+'" title="Drag to resize"></div>'+
      '<section tabindex="0" class="pane question" aria-label="Question '+(index+1)+'">'+answer+'</section></div>';
  }
  const narrow=()=>window.matchMedia('(max-width:730px)').matches;
  function banner(){
    const r=status();
    by('titlebar').innerHTML=title(r);
    by('tools').innerHTML=tools(r);
    by('footer').innerHTML=footer(r);
    by('uBody').dataset.scheme=String(attempt.ucScheme);
    tick();
  }
  function tick(){
    if(!root)return;
    const time=by('remaining'),clock=by('timer');if(!clock)return;
    const secs=Math.max(0,Math.ceil((attempt.deadline-Date.now())/1000));
    time.textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
    clock.classList.toggle('urgent',secs<=60);
  }
  function draw(){
    dismiss(false);
    if(isReview)closeCalc();
    else attempt.ucSeen[attempt.at]=true;
    ops.save();banner();
    by('main').innerHTML=isReview?review(status()):questionBody();
    by('main').focus({preventScroll:true});
    by('live').textContent=isReview?'Review screen':'Question '+(attempt.at+1)+' of '+attempt.answers.length;
  }
  function move(i){
    if(!Number.isInteger(i)||i<0||i>=attempt.answers.length)return;
    isReview=false;attempt.at=i;draw();
  }
  function showReview(){isReview=true;queue=null;step=0;draw()}
  function answer(k){
    if(isReview||!['A','B','C','D'].includes(k)||!ops.valid())return;
    attempt.answers[attempt.at]=k;ops.save();
    const chosen=root.querySelector('input[name="response"][value="'+k+'"]');
    if(chosen)chosen.checked=true;
  }
  function popup(type,source){
    if(!currentDialog)prevFocus=root.activeElement;
    currentDialog=type;screen.inert=true;by('floating').inert=true;by('dialogs').innerHTML=source;
    const box=root.querySelector('.popup');box.focus();
  }
  function dismiss(focus=true){
    currentDialog='';screen.inert=false;by('floating').inert=false;by('dialogs').replaceChildren();
    if(focus&&prevFocus?.isConnected)prevFocus.focus();prevFocus=null;
  }
  function openNav(){popup('nav',dialog('Navigator',navigator(status(),sort),'navigator','nav'))}
  function help(){
    popup('help',dialog('Help','<div class="reading"><p><b>UCAT Placement Test</b></p><p>Select one answer. You can change it until you submit. Your timer keeps running during review and while using the calculator.</p><p>Drag the blue divider to resize the reading panes. Click the time or question count to hide or show it.</p>'+
      '<table class="key-list"><tbody><tr><th>A – D</th><td>Select an option</td></tr><tr><th>Alt + P / N</th><td>Previous / Next</td></tr><tr><th>Alt + C</th><td>Calculator</td></tr><tr><th>Alt + F</th><td>Flag for Review</td></tr><tr><th>Alt + V</th><td>Navigator</td></tr><tr><th>Alt + S</th><td>Review Screen</td></tr><tr><th>Esc</th><td>Close this window</td></tr></tbody></table>'+
      '<p lang="th">กด Next ในข้อสุดท้ายเพื่อตรวจคำตอบ กด End Review และยืนยันเพื่อส่งคะแนน หากหมดเวลาระบบจะส่งคำตอบให้ทันที</p></div><div class="dialog-actions">'+btn('dismiss','Close','','C',false,'dialog-btn')+'</div>','article','help'));
  }
  function showLCD(){by('lcd').textContent=calc.read();by('lcd-top').textContent=(calc.mem?'M  ':'')+(TestCalculator.symbols[calc.op]||'')}
  function closeCalc(){by('floating').replaceChildren();root.querySelector('[data-act=calculator]')?.setAttribute('aria-expanded','false')}
  function doAction(action,b){
    if(!ops.valid())return;
    const d=b?.dataset||{},i=attempt.at;
    if(action==='dismiss'||action==='no'||action==='ok')return dismiss();
    if(action==='yes'&&currentDialog==='finish')return ops.submit();
    if(action==='jump'){queue=null;return move(Number(d.idx))}
    if(action==='sort'){sort={by:d.by,dir:sort.by===d.by?-sort.dir:1};return openNav()}
    if(action==='review')return showReview();
    if(currentDialog)return;
    switch(action){
      case 'timer':attempt.hidden=!attempt.hidden;ops.save();banner();by('timer').focus();break;
      case 'counter':attempt.ucCount=!attempt.ucCount;ops.save();banner();root.querySelector('[data-act=counter]').focus();break;
      case 'flag':case 'rowFlag':{
        const idx=action==='flag'?i:Number(d.i);
        attempt.flags[idx]=!attempt.flags[idx];ops.save();
        if(isReview){const y=root.querySelector('.review-page').scrollTop;draw();root.querySelector('.review-page').scrollTop=y}
        else root.querySelector('[data-act=flag]').setAttribute('aria-pressed',String(attempt.flags[i]));
        break;
      }
      case 'previous': if(queue){if(step>0)move(queue[--step])}else move(i-1);break;
      case 'next':
        if(queue){if(step+1>=queue.length)showReview();else move(queue[++step])}
        else if(i+1>=attempt.answers.length)showReview();else move(i+1);
        break;
      case 'navigator':openNav();break;
      case 'filter':filter=d.filter;draw();break;
      case 'reviewGroup':case 'reviewItem':{
        const selected=reviewData(status()).selected.map(q=>q.i);
        if(!selected.length)return;
        queue=selected;step=action==='reviewGroup'?0:Number(d.idx);move(queue[step]);break;
      }
      case 'finish':{
        const answered=attempt.answers.filter(Boolean).length,n=attempt.answers.length;
        popup('finish',message('End Review','<p>You answered <b>'+answered+' of '+n+'</b> questions. '+(answered===n?'':(n-answered)+' unanswered. ')+'Submit your UCAT placement test now?</p><p lang="th">ยืนยันส่งคำตอบและบันทึกคะแนน หลังส่งจะกลับมาแก้ไขไม่ได้</p>',true,true));break;
      }
      case 'help':case 'reviewInfo':help();break;
      case 'calculator':
        if(by('calculator'))closeCalc();
        else{by('floating').innerHTML=TestCalculator.frame();by('calculator').classList.add('active');by('calculator').focus();root.querySelector('[data-act=calculator]')?.setAttribute('aria-expanded','true');showLCD()}
        break;
      case 'calcClose':closeCalc();break;
      case 'calcKey':calc.press(d.key);showLCD();break;
    }
  }
  function keys(e){
    if(!root||e.ctrlKey||e.metaKey||e.isComposing)return;
    const key=e.key.toLowerCase(),active=root.activeElement;
    const run=action=>{e.preventDefault();doAction(action)};
    if(currentDialog){
      if(key==='escape'||e.altKey&&(key==='n'||key==='c'))return run('dismiss');
      if(e.altKey&&key==='y'&&currentDialog==='finish')return run('yes');
      if(e.altKey&&key==='s'&&currentDialog==='nav')return run('review');
      if(key==='tab'){
        const all=[...by('dialogs').querySelectorAll('button:not([disabled])')];
        if(e.shiftKey&&(active===all[0]||!all.includes(active))){e.preventDefault();all.at(-1)?.focus()}
        else if(!e.shiftKey&&active===all.at(-1)){e.preventDefault();all[0].focus()}
      }
      return;
    }
    if(active?.id==='divider'&&key.startsWith('arrow')){
      e.preventDefault();resize(Number(active.getAttribute('aria-valuenow'))+(['arrowup','arrowleft'].includes(key)?-2:2));ops.save();return;
    }
    if(active?.id==='scheme'&&!e.altKey)return;
    if(e.altKey){
      const action=(isReview?{e:'finish',i:'reviewInfo',a:'reviewGroup'}:{h:'help',v:'navigator',n:'next',p:'previous',f:'flag',c:'calculator',s:'review'})[key];
      if(action&&!e.repeat)run(action);
      return;
    }
    if(by('calculator')){
      if(key==='escape')return run('calcClose');
      if(by('calculator').contains(active)){
        const k=TestCalculator.keyFromEvent(e);
        if(k){e.preventDefault();calc.press(k);showLCD()}
        return;
      }
    }
    if(!isReview&&/^[abcd]$/.test(key)){e.preventDefault();answer(key.toUpperCase())}
  }
  function resize(n){
    attempt.ucSplit=Math.round(Math.min(75,Math.max(25,n)));
    root.querySelector('.split')?.style.setProperty('--split',attempt.ucSplit+'%');
    by('divider')?.setAttribute('aria-valuenow',String(attempt.ucSplit));
  }
  function dragStart(e){
    const grip=e.target.closest('#divider,[data-drag]');if(!grip||e.target.closest('button')||e.button!==0)return;
    const target=grip.id==='divider'?grip.parentElement:grip.closest('.popup,#calculator');
    const rect=target.getBoundingClientRect();grip.setPointerCapture(e.pointerId);
    drag={target,grip,rect,x:e.clientX-rect.left,y:e.clientY-rect.top};
    e.preventDefault();
  }
  function dragMove(e){
    if(!drag)return;
    const {target,grip,rect,x,y}=drag;
    if(grip.id==='divider')return resize(100*(narrow()?(e.clientY-rect.top)/rect.height:(e.clientX-rect.left)/rect.width));
    Object.assign(target.style,{position:'fixed',right:'auto',left:Math.max(0,Math.min(innerWidth-rect.width,e.clientX-x))+'px',top:Math.max(0,Math.min(innerHeight-rect.height,e.clientY-y))+'px'});
  }
  function endDrag(){if(drag){drag=null;ops.save()}}
  function mount(el,session,set,actions){
    if(root&&session===attempt){tick();return}
    destroy();attempt=session;paper=set;ops=actions;host=document.createElement('div');host.id='ucPlacement';
    el.replaceChildren(host);root=host.attachShadow({mode:'open'});document.body.classList.add('ucTesting');
    const style=document.createElement('style');
    style.textContent=(document.getElementById('mathStyle7')?.textContent||'')+'\n'+skin+`
#tools [data-act=calculator]{background:#ffffff1c;font-weight:bold;gap:5px;padding-inline:10px}
#tools [data-act=calculator][aria-expanded=true]{background:#fff;color:#005788}
@media(max-width:440px){#tools [data-act=calculator]>span{display:inline}#tools [data-act=calculator]{padding-inline:4px}#tools button[data-act=flag]>span{display:none}#scheme{max-width:115px}}
`;
    root.innerHTML='<div id="uBody" class="ucBody" lang="en-GB"><div id="screen" aria-label="UCAT Placement Test"><header id="titlebar"></header><div id="tools" role="toolbar" aria-label="Test tools"></div><main id="main" tabindex="-1"></main><footer id="footer"></footer></div><div id="floating"></div><div id="dialogs"></div><div id="live" class="sr-only" aria-live="polite"></div></div>';
    const css=document.createElement('link');css.rel='stylesheet';css.href='equations.css';root.prepend(css,style);screen=by('screen');
    queue=null;step=0;filter='All';isReview=false;calc=new TestCalculator.Calculator();currentDialog='';
    if(!Array.isArray(attempt.ucSeen))attempt.ucSeen=attempt.answers.map(Boolean);
    if(!Number.isInteger(attempt.ucScheme)||!schemes[attempt.ucScheme])attempt.ucScheme=0;
    if(!Number.isFinite(attempt.ucSplit))attempt.ucSplit=null;
    root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)doAction(b.dataset.act,b)});
    root.addEventListener('change',e=>{
      if(e.target.name==='response')answer(e.target.value);
      if(e.target.id==='scheme'){attempt.ucScheme=Number(e.target.value);by('uBody').dataset.scheme=String(attempt.ucScheme);ops.save()}
    });
    root.addEventListener('pointerdown',dragStart);
    root.addEventListener('pointermove',dragMove);
    for(const name of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(name,endDrag);
    window.addEventListener('keydown',keys);
    draw();
  }
  function destroy(){
    if(!root)return;
    window.removeEventListener('keydown',keys);
    document.body.classList.remove('ucTesting');host.remove();
    root=host=paper=attempt=ops=screen=calc=prevFocus=queue=drag=null;
  }
  return {mount,destroy,tick,launchPrompt};
})();
