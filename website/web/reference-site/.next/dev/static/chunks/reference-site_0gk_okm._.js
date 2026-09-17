(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/reference-site/components/sections/nav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Mark",
    ()=>Mark,
    "Nav",
    ()=>Nav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/reference-site/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/reference-site/node_modules/lucide-react/dist/esm/icons/menu.mjs [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/reference-site/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/lib/content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Mark({ className = "h-6 w-6", dark = false }) {
    const line = dark ? "#201F1D" : "#F3F1EC";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 60 60",
        className: className,
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "1.5",
                y: "1.5",
                width: "57",
                height: "57",
                fill: "none",
                stroke: line,
                strokeWidth: "3"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/sections/nav.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M30 3V57M3 30H57",
                stroke: line,
                strokeWidth: "2"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/sections/nav.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "34",
                width: "21",
                height: "21",
                fill: dark ? "#B68235" : "#E1AD66"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/sections/nav.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/sections/nav.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = Mark;
// The hero holds scroll until it expands, so expand it before jumping to an anchor.
function go(e, href) {
    if (!href.startsWith("#") || href.length < 2) return;
    e.preventDefault();
    window.dispatchEvent(new Event("scrollexpand:expand"));
    requestAnimationFrame(()=>document.querySelector(href)?.scrollIntoView({
            behavior: "smooth"
        }));
}
function Nav() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night/60 backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#top",
                        className: "group flex items-center gap-3",
                        "aria-label": "Vartha home",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mark, {
                                className: "h-6 w-6 transition-transform duration-500 group-hover:rotate-90"
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/sections/nav.tsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-semibold tracking-[0.3em]",
                                children: "VARTHA"
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/sections/nav.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/reference-site/components/sections/nav.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden gap-8 text-sm text-ash md:flex",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAV"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: l.href,
                                onClick: (e)=>go(e, l.href),
                                className: "link-draw",
                                children: l.label
                            }, l.href, false, {
                                fileName: "[project]/reference-site/components/sections/nav.tsx",
                                lineNumber: 37,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/sections/nav.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BOOKING_URL"],
                                className: "btn btn-primary h-10 text-sm",
                                children: [
                                    "Book a call ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/reference-site/components/sections/nav.tsx",
                                        lineNumber: 44,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/reference-site/components/sections/nav.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "p-2 md:hidden",
                                onClick: ()=>setOpen(!open),
                                "aria-label": "Menu",
                                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/reference-site/components/sections/nav.tsx",
                                    lineNumber: 47,
                                    columnNumber: 21
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/reference-site/components/sections/nav.tsx",
                                    lineNumber: 47,
                                    columnNumber: 39
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/sections/nav.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/reference-site/components/sections/nav.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/reference-site/components/sections/nav.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "flex flex-col border-t border-white/5 px-6 py-4 md:hidden",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAV"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: l.href,
                        onClick: (e)=>{
                            setOpen(false);
                            go(e, l.href);
                        },
                        className: "py-3 text-ash",
                        children: l.label
                    }, l.href, false, {
                        fileName: "[project]/reference-site/components/sections/nav.tsx",
                        lineNumber: 54,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/reference-site/components/sections/nav.tsx",
                lineNumber: 52,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/sections/nav.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(Nav, "xG1TONbKtDWtdOTrXaTAsNhPg/Q=");
_c1 = Nav;
var _c, _c1;
__turbopack_context__.k.register(_c, "Mark");
__turbopack_context__.k.register(_c1, "Nav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/cursor-follow-hero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CursorFollowHero",
    ()=>CursorFollowHero,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// Cursor-follow statement section, adapted from the "Visual Designer" reference.
// Letters lean toward (or away from) the cursor and a small card trails it, swapping images as you move.
// Lean rewrite: no Tailwind CDN, one rAF loop, cached letter positions, off on touch and reduced motion.
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CursorFollowHero({ eyebrow, text, images, children, cardWidth = 180, cardHeight = 240, swapEvery = 70, pull = true, id }) {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lettersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CursorFollowHero.useEffect": ()=>{
            const section = sectionRef.current;
            const card = cardRef.current;
            if (!section || !card) return;
            if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
            const dir = pull ? 1 : -1;
            const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const imgs = Array.from(card.querySelectorAll("img"));
            let centers = [];
            let raf = 0;
            let x = 0;
            let y = 0;
            let lastX = 0;
            let lastY = 0;
            let index = 0;
            let overButton = false;
            const measure = {
                "CursorFollowHero.useEffect.measure": ()=>{
                    centers = lettersRef.current.map({
                        "CursorFollowHero.useEffect.measure": (l)=>{
                            const r = l.getBoundingClientRect();
                            return {
                                x: r.left + r.width / 2,
                                y: r.top + r.height / 2
                            };
                        }
                    }["CursorFollowHero.useEffect.measure"]);
                }
            }["CursorFollowHero.useEffect.measure"];
            const paint = {
                "CursorFollowHero.useEffect.paint": ()=>{
                    raf = 0;
                    card.style.transform = `translate3d(${x - cardWidth / 2}px, ${y - cardHeight / 2}px, 0)`;
                    card.style.opacity = overButton ? "0" : "1";
                    if (!calm) {
                        lettersRef.current.forEach({
                            "CursorFollowHero.useEffect.paint": (l, i)=>{
                                const c = centers[i];
                                if (!c) return;
                                const dx = x - c.x;
                                const dy = y - c.y;
                                const d = Math.hypot(dx, dy);
                                if (d < 160) {
                                    const push = (160 - d) / 9;
                                    const a = Math.atan2(dy, dx);
                                    l.style.transform = `translate(${dir * Math.cos(a) * push}px, ${dir * Math.sin(a) * push}px)`;
                                } else if (l.style.transform) {
                                    l.style.transform = "";
                                }
                            }
                        }["CursorFollowHero.useEffect.paint"]);
                    }
                    if (Math.hypot(x - lastX, y - lastY) > swapEvery && imgs.length) {
                        imgs[index].dataset.on = "false";
                        index = (index + 1) % imgs.length;
                        imgs[index].dataset.on = "true";
                        lastX = x;
                        lastY = y;
                    }
                }
            }["CursorFollowHero.useEffect.paint"];
            const move = {
                "CursorFollowHero.useEffect.move": (e)=>{
                    x = e.clientX;
                    y = e.clientY;
                    overButton = !!e.target.closest("a, button");
                    if (!raf) raf = requestAnimationFrame(paint);
                }
            }["CursorFollowHero.useEffect.move"];
            const enter = {
                "CursorFollowHero.useEffect.enter": (e)=>{
                    measure();
                    lastX = e.clientX;
                    lastY = e.clientY;
                }
            }["CursorFollowHero.useEffect.enter"];
            const leave = {
                "CursorFollowHero.useEffect.leave": ()=>{
                    card.style.opacity = "0";
                    lettersRef.current.forEach({
                        "CursorFollowHero.useEffect.leave": (l)=>l.style.transform = ""
                    }["CursorFollowHero.useEffect.leave"]);
                }
            }["CursorFollowHero.useEffect.leave"];
            section.addEventListener("pointerenter", enter);
            section.addEventListener("pointermove", move);
            section.addEventListener("pointerleave", leave);
            window.addEventListener("scroll", measure, {
                passive: true
            });
            window.addEventListener("resize", measure);
            return ({
                "CursorFollowHero.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    section.removeEventListener("pointerenter", enter);
                    section.removeEventListener("pointermove", move);
                    section.removeEventListener("pointerleave", leave);
                    window.removeEventListener("scroll", measure);
                    window.removeEventListener("resize", measure);
                }
            })["CursorFollowHero.useEffect"];
        }
    }["CursorFollowHero.useEffect"], [
        cardWidth,
        cardHeight,
        swapEvery,
        pull
    ]);
    // Split into phrases ("See it." / "Fix it.") that never break inside, and give
    // every letter a stable global index for the ref array.
    const phrases = (text.match(/[^.!?]+[.!?]?/g) ?? [
        text
    ]).map((p)=>p.trim()).filter(Boolean);
    const lines = phrases.map((p, i)=>({
            chars: [
                ...p
            ],
            start: phrases.slice(0, i).reduce((sum, q)=>sum + [
                    ...q
                ].length, 0)
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        id: id,
        className: "cf-hero relative flex min-h-[90svh] items-center justify-center overflow-hidden px-6 py-24",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none relative z-0 select-none text-center",
                children: [
                    eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-6 text-xs font-medium uppercase tracking-[0.3em] text-ash",
                        children: eyebrow
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        "aria-label": text,
                        className: "flex flex-wrap justify-center font-sans text-[16vw] font-semibold uppercase leading-[0.85] tracking-tighter text-cream md:text-[11vw]",
                        children: lines.map(({ chars, start }, w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "mx-[0.12em] inline-flex whitespace-pre",
                                children: chars.map((ch, c)=>{
                                    const i = start + c;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        ref: (el)=>{
                                            if (el) lettersRef.current[i] = el;
                                        },
                                        className: "cf-letter inline-block",
                                        children: ch
                                    }, i, false, {
                                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                                        lineNumber: 148,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, w, false, {
                                fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                                lineNumber: 144,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cf-strip pointer-events-auto -mx-6 mt-10 flex snap-x gap-3 overflow-x-auto px-6 pb-2",
                        children: images.map((src)=>// eslint-disable-next-line @next/next/no-img-element
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: src,
                                alt: "",
                                width: cardWidth,
                                height: cardHeight,
                                loading: "lazy",
                                className: "w-36 shrink-0 snap-start rounded-md"
                            }, src, false, {
                                fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                                lineNumber: 166,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                        lineNumber: 163,
                        columnNumber: 9
                    }, this),
                    children && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-auto mx-auto mt-10 max-w-3xl",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                        lineNumber: 169,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cardRef,
                "aria-hidden": true,
                className: "cf-card pointer-events-none fixed left-0 top-0 z-50 overflow-hidden rounded-md shadow-2xl",
                style: {
                    width: cardWidth,
                    height: cardHeight,
                    opacity: 0
                },
                children: images.map((src, i)=>// eslint-disable-next-line @next/next/no-img-element
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: src,
                        alt: "",
                        "data-on": i === 0,
                        width: cardWidth,
                        height: cardHeight,
                        className: "absolute inset-0 h-full w-full object-cover"
                    }, src, false, {
                        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
                lineNumber: 172,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/ui/cursor-follow-hero.tsx",
        lineNumber: 130,
        columnNumber: 5
    }, this);
}
_s(CursorFollowHero, "bwrP8AdOpBYorytF6+Lx+cgj70g=");
_c = CursorFollowHero;
const __TURBOPACK__default__export__ = CursorFollowHero;
var _c;
__turbopack_context__.k.register(_c, "CursorFollowHero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/demo-video.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoVideo",
    ()=>DemoVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/lib/use-in-view.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function DemoVideo({ stem, label, className = "" }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        threshold: 0.25
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DemoVideo.useEffect": ()=>{
            const video = ref.current;
            if (!video) return;
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (inView && !reduce) video.play().catch({
                "DemoVideo.useEffect": ()=>{}
            }["DemoVideo.useEffect"]);
            else video.pause();
        }
    }["DemoVideo.useEffect"], [
        inView
    ]);
    const small = "(max-width: 767px)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
        ref: ref,
        poster: `${stem}-poster.webp`,
        muted: true,
        loop: true,
        playsInline: true,
        preload: "metadata",
        "aria-label": label,
        className: `block h-full w-full object-cover ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                src: `${stem}-720p.webm`,
                type: "video/webm",
                media: small
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/demo-video.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                src: `${stem}-720p.mp4`,
                type: "video/mp4",
                media: small
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/demo-video.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                src: `${stem}.webm`,
                type: "video/webm"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/demo-video.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                src: `${stem}.mp4`,
                type: "video/mp4"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/demo-video.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/ui/demo-video.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(DemoVideo, "Ul4EFVgbBOGXD/mbQTz6+rhdH80=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c = DemoVideo;
var _c;
__turbopack_context__.k.register(_c, "DemoVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/generative-tree-utils/generative-tree-source.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Standalone HTML document for the GenerativeTree background.
//
// The original 21st.dev component imports this file but does not ship it, so this
// is a clean-room rewrite. generative-tree.tsx patches it with plain string
// replacements, so the following lines must stay byte-for-byte identical and appear
// exactly once each:
//
//   let GROWTH_SPEED_BASE = 0.006;
//   const HOLD_DURATION = 400;
//   const PARTICLE_COUNT = 50;
//   const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;
//   "function frame(time) {\n    // Decay shake"
//   b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);
//   holdTimer++;  fadeTimer++;  waitTimer++;
//   "  createTree();\n  requestAnimationFrame(frame);"
//
// Colours are Vartha brass and cream. The canvas is transparent; the host page
// sets the background colour.
__turbopack_context__.s([
    "generativeTreeSource",
    ()=>generativeTreeSource
]);
const generativeTreeSource = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Generative Tree</title>
<style>
html, body { margin: 0; height: 100%; background: #1a1917; overflow: hidden; }
canvas { display: block; width: 100%; height: 100%; cursor: pointer; }
.label { position: fixed; left: 16px; bottom: 12px; font: 11px/1 ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; color: rgba(243, 241, 236, .35); }
</style>
</head>
<body>
<canvas id="tree"></canvas>
<div class="label">generative tree / click to shake</div>
<script>
(function () {
  const canvas = document.getElementById('tree');
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let DPR = 1;

  let GROWTH_SPEED_BASE = 0.006;
  const HOLD_DURATION = 400;
  const PARTICLE_COUNT = 50;
  const FADE_DURATION = 90;
  const WAIT_DURATION = 30;
  const MAX_DEPTH = 9;
  const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;

  // Vartha palette: warm bone trunk, brass tips, cream motes.
  const TRUNK = [214, 200, 172];
  const TIP = [225, 173, 102];
  const MOTE = [243, 241, 236];
  const TIP_CSS = 'rgb(' + TIP.join(',') + ')';
  const MOTE_CSS = 'rgb(' + MOTE.join(',') + ')';

  let branches = [];
  let particles = [];
  let phase = 'grow';
  let holdTimer = 0;
  let fadeTimer = 0;
  let waitTimer = 0;
  let alpha = 1;
  let shake = 0;
  let seed = 7;
  let unit = 1;

  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function range(a, b) { return a + (b - a) * rand(); }
  function mix(a, b, t) {
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * t) + ',' + Math.round(a[1] + (b[1] - a[1]) * t) + ',' + Math.round(a[2] + (b[2] - a[2]) * t) + ')';
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(W * DPR));
    canvas.height = Math.max(1, Math.floor(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function addBranch(parent, relAngle, length, depth) {
    const b = {
      parent: parent,
      relAngle: relAngle,
      length: length,
      depth: depth,
      width: Math.max(0.6, (MAX_DEPTH - depth + 1) * 1.15 * unit),
      growthProgress: 0,
      growthSpeed: GROWTH_SPEED_BASE * range(0.8, 1.3) * (1 + depth * 0.08),
      sway: range(0, Math.PI * 2),
      x1: 0, y1: 0, x2: 0, y2: 0, angle: 0,
      leaf: false
    };
    branches.push(b);
    return b;
  }

  function createTree() {
    seed = Math.floor(Math.random() * 2147483646) + 1;
    branches = [];
    const scale = 1 / _pad;
    const trunk = Math.min(H * 0.19, W * 0.19) * scale;
    unit = Math.max(0.55, Math.min(1.4, trunk / 170));
    const root = addBranch(null, -Math.PI / 2 + range(-0.05, 0.05), trunk, 0);
    const queue = [root];
    while (queue.length) {
      const p = queue.shift();
      if (p.depth >= MAX_DEPTH) { p.leaf = true; continue; }
      const roll = rand();
      const count = p.depth < 2 ? 2 : roll < 0.12 ? 1 : roll < 0.88 ? 2 : 3;
      const spread = range(0.32, 0.55);
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0 : i / (count - 1) - 0.5;
        const rel = t * spread * 2 + range(-0.12, 0.12);
        const len = p.length * range(0.68, 0.8);
        queue.push(addBranch(p, rel, len, p.depth + 1));
      }
    }
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(makeParticle(true));
    phase = 'grow';
    holdTimer = 0;
    fadeTimer = 0;
    waitTimer = 0;
    alpha = 1;
  }

  function makeParticle(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: 0.6 + Math.random() * 1.6,
      vy: 0.15 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.15,
      tw: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.45
    };
  }

  function layout(time) {
    const baseX = W / 2;
    const baseY = H * 0.94;
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const wind = Math.sin(time * 0.0006 + b.sway) * 0.012 * b.depth;
      const jolt = shake * Math.sin(time * 0.02 + b.sway) * 0.06 * (b.depth + 1);
      if (b.parent) {
        b.x1 = b.parent.x2;
        b.y1 = b.parent.y2;
        b.angle = b.parent.angle + b.relAngle + wind + jolt;
      } else {
        b.x1 = baseX;
        b.y1 = baseY;
        b.angle = b.relAngle + wind * 0.3 + jolt * 0.3;
      }
      const len = b.length * b.growthProgress;
      b.x2 = b.x1 + Math.cos(b.angle) * len;
      b.y2 = b.y1 + Math.sin(b.angle) * len;
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      if (b.growthProgress <= 0) continue;
      const t = b.depth / MAX_DEPTH;
      ctx.globalAlpha = alpha * (0.95 - t * 0.35);
      ctx.strokeStyle = mix(TRUNK, TIP, t);
      ctx.lineWidth = b.width;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      if (b.leaf && b.growthProgress >= 1) {
        const pulse = 0.6 + 0.4 * Math.sin(time * 0.002 + b.sway);
        ctx.globalAlpha = alpha * 0.85 * pulse;
        ctx.fillStyle = mix(TIP, MOTE, 0.15);
        ctx.beginPath();
        ctx.arc(b.x2, b.y2, 1.4 + pulse * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.vy;
      p.x += p.vx + Math.sin(time * 0.001 + p.tw) * 0.1;
      if (p.y < -10) particles[i] = makeParticle(false);
      ctx.globalAlpha = alpha * (0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * 0.003 + p.tw)));
      ctx.fillStyle = p.warm ? TIP_CSS : MOTE_CSS;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(time) {
    // Decay shake
    shake *= 0.94;
    if (shake < 0.001) shake = 0;

    if (phase === 'grow') {
      let growing = false;
      for (let i = 0; i < branches.length; i++) {
        const b = branches[i];
        if (b.growthProgress >= 1) continue;
        if (b.parent && b.parent.growthProgress < 1) continue;
        b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);
        growing = true;
      }
      if (!growing) phase = 'hold';
    } else if (phase === 'hold') {
      holdTimer++;
      if (holdTimer >= HOLD_DURATION) phase = 'fade';
    } else if (phase === 'fade') {
      fadeTimer++;
      alpha = Math.max(0, 1 - fadeTimer / FADE_DURATION);
      if (fadeTimer >= FADE_DURATION) phase = 'wait';
    } else if (phase === 'wait') {
      waitTimer++;
      if (waitTimer >= WAIT_DURATION) {
        createTree();
      }
    }

    layout(time);
    draw(time);
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('pointerdown', function () { shake = 1; });
  window.addEventListener('resize', function () {
    resize();
    if (W > 0 && H > 0) createTree();
  });

  resize();
  createTree();
  requestAnimationFrame(frame);
})();
</script>
</body>
</html>`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/generative-tree.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GENERATIVE_TREE_DEFAULTS",
    ()=>GENERATIVE_TREE_DEFAULTS,
    "GenerativeTree",
    ()=>GenerativeTree,
    "default",
    ()=>GenerativeTree
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// GenerativeTree (from 21st.dev), fixed and tuned for Vartha.
// Changes from the original:
//   1. Added "use client" (hooks + iframe, required by the Next.js App Router).
//   2. Multi-line double-quoted strings were a syntax error; now use "\n".
//   3. The wrapper had no size or position, so the absolute iframe escaped it.
//      It now defaults to position: relative, width/height 100%.
//   4. New `background` prop (defaults to Vartha Night) instead of a hardcoded #0a0a0a.
//   5. Ships with its missing dependency: ./generative-tree-utils/generative-tree-source.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$components$2f$ui$2f$generative$2d$tree$2d$utils$2f$generative$2d$tree$2d$source$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/components/ui/generative-tree-utils/generative-tree-source.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const GENERATIVE_TREE_DEFAULTS = {
    speed: 1,
    size: 1,
    particleAmount: 1,
    opacity: 1,
    hue: 0,
    saturation: 1,
    brightness: 1,
    background: "#1A1917"
};
function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
}
function safeColor(value) {
    // Only allow simple colour tokens into the generated <style> block.
    return /^[#a-zA-Z0-9(),.%\s-]+$/.test(value) ? value : GENERATIVE_TREE_DEFAULTS.background;
}
function buildFocusedDocument(size, particleAmount, background) {
    const particleCount = Math.max(0, Math.round(50 * clamp(particleAmount, 0, 2)));
    const treePadding = 1 / clamp(size, 0.65, 1.5);
    const bg = safeColor(background);
    const focusStyles = `<style data-generative-tree-focus>
html, body, canvas { width: 100%; height: 100%; margin: 0; overflow: hidden; background: ${bg}; }
.label { display: none !important; }
</style>`;
    const controls = `<script data-generative-tree-controls>
(function () {
  var nativeFrame = window.requestAnimationFrame.bind(window);
  var clock = { last: null, time: null };
  window.__GENERATIVE_TREE_CONTROLS = { speed: 1, paused: false };
  window.requestAnimationFrame = function (callback) {
    return nativeFrame(function (realTime) {
      var state = window.__GENERATIVE_TREE_CONTROLS;
      if (clock.last === null) {
        clock.last = realTime;
        clock.time = realTime;
      } else {
        if (!state.paused) clock.time += (realTime - clock.last) * state.speed;
        clock.last = realTime;
      }
      callback(clock.time);
    });
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'generative-tree-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) {
      window.__GENERATIVE_TREE_CONTROLS.speed = Math.max(0, Math.min(3, next.speed));
    }
    window.__GENERATIVE_TREE_CONTROLS.paused = Boolean(next.paused);
  });
})();
</script>`;
    return __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$components$2f$ui$2f$generative$2d$tree$2d$utils$2f$generative$2d$tree$2d$source$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generativeTreeSource"].replace(/<script[^>]+cloudflareinsights\.com[^>]*><\/script>/gi, "").replace("</head>", `${focusStyles}${controls}</head>`)// Reach the full canopy quickly and hold it, so the tree reads as a tree.
    .replace("let GROWTH_SPEED_BASE = 0.006;", "let GROWTH_SPEED_BASE = 0.07;").replace("const HOLD_DURATION = 400;", "const HOLD_DURATION = 1500;").replace("const PARTICLE_COUNT = 50;", `const PARTICLE_COUNT = ${particleCount};`).replace("const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;", `const _pad = ${treePadding.toFixed(4)};`).replace("function frame(time) {\n    // Decay shake", "function frame(time) {\n    if (window.__GENERATIVE_TREE_CONTROLS.paused) { requestAnimationFrame(frame); return; }\n\n    // Decay shake").replace("b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);", "b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed * window.__GENERATIVE_TREE_CONTROLS.speed);").replace("holdTimer++;", "holdTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("fadeTimer++;", "fadeTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("waitTimer++;", "waitTimer += window.__GENERATIVE_TREE_CONTROLS.speed;")// A remounted srcDoc can run before the iframe has a layout size.
    // Wait until it does so the first tree is never built for a 0x0 viewport.
    .replace("  createTree();\n  requestAnimationFrame(frame);", `  function startTreeWhenSized() {
    resize();
    if (W <= 0 || H <= 0) {
      requestAnimationFrame(startTreeWhenSized);
      return;
    }
    createTree();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(startTreeWhenSized);`);
}
function GenerativeTree({ speed = GENERATIVE_TREE_DEFAULTS.speed, size = GENERATIVE_TREE_DEFAULTS.size, particleAmount = GENERATIVE_TREE_DEFAULTS.particleAmount, opacity = GENERATIVE_TREE_DEFAULTS.opacity, hue = GENERATIVE_TREE_DEFAULTS.hue, saturation = GENERATIVE_TREE_DEFAULTS.saturation, brightness = GENERATIVE_TREE_DEFAULTS.brightness, background = GENERATIVE_TREE_DEFAULTS.background, className = "", style }) {
    _s();
    const iframeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [hostVisible, setHostVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [documentVisible, setDocumentVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "GenerativeTree.useState": ()=>typeof document === "undefined" || !document.hidden
    }["GenerativeTree.useState"]);
    const safeSpeed = clamp(speed, 0, 3);
    const paused = !hostVisible || !documentVisible || safeSpeed === 0;
    const source = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "GenerativeTree.useMemo[source]": ()=>buildFocusedDocument(size, particleAmount, background)
    }["GenerativeTree.useMemo[source]"], [
        particleAmount,
        size,
        background
    ]);
    const postControls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "GenerativeTree.useCallback[postControls]": ()=>{
            iframeRef.current?.contentWindow?.postMessage({
                type: "generative-tree-controls",
                controls: {
                    speed: safeSpeed,
                    paused
                }
            }, "*");
        }
    }["GenerativeTree.useCallback[postControls]"], [
        paused,
        safeSpeed
    ]);
    // Pause when scrolled out of view.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GenerativeTree.useEffect": ()=>{
            const iframe = iframeRef.current;
            if (!iframe || typeof IntersectionObserver === "undefined") return undefined;
            const observer = new IntersectionObserver({
                "GenerativeTree.useEffect": ([entry])=>setHostVisible(entry?.isIntersecting ?? true)
            }["GenerativeTree.useEffect"]);
            observer.observe(iframe);
            return ({
                "GenerativeTree.useEffect": ()=>observer.disconnect()
            })["GenerativeTree.useEffect"];
        }
    }["GenerativeTree.useEffect"], []);
    // Pause when the tab is hidden.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GenerativeTree.useEffect": ()=>{
            if (typeof document === "undefined") return undefined;
            const update = {
                "GenerativeTree.useEffect.update": ()=>setDocumentVisible(!document.hidden)
            }["GenerativeTree.useEffect.update"];
            document.addEventListener("visibilitychange", update);
            return ({
                "GenerativeTree.useEffect": ()=>document.removeEventListener("visibilitychange", update)
            })["GenerativeTree.useEffect"];
        }
    }["GenerativeTree.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GenerativeTree.useEffect": ()=>{
            postControls();
        }
    }["GenerativeTree.useEffect"], [
        postControls,
        source
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `threeui-background generative-tree${className ? ` ${className}` : ""}`,
        style: {
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            background,
            pointerEvents: "auto",
            ...style
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
            ref: iframeRef,
            title: "Generative Tree background",
            srcDoc: source,
            sandbox: "allow-scripts",
            onLoad: postControls,
            "aria-hidden": "true",
            tabIndex: -1,
            style: {
                position: "absolute",
                inset: 0,
                display: "block",
                width: "100%",
                height: "100%",
                border: 0,
                background,
                opacity: clamp(opacity, 0.05, 1),
                filter: `hue-rotate(${clamp(hue, -180, 180)}deg) saturate(${clamp(saturation, 0, 2)}) brightness(${clamp(brightness, 0.35, 1.8)})`
            }
        }, void 0, false, {
            fileName: "[project]/reference-site/components/ui/generative-tree.tsx",
            lineNumber: 201,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/reference-site/components/ui/generative-tree.tsx",
        lineNumber: 189,
        columnNumber: 5
    }, this);
}
_s(GenerativeTree, "VO08adinNsbnTAxBuVVr8fBXUFY=");
_c = GenerativeTree;
;
var _c;
__turbopack_context__.k.register(_c, "GenerativeTree");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/grid-backdrop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GridBackdrop",
    ()=>GridBackdrop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function GridBackdrop({ cell = 72, radius = 240 }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GridBackdrop.useEffect": ()=>{
            const el = ref.current;
            if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
            let raf = 0;
            let x = 0;
            let y = 0;
            const paint = {
                "GridBackdrop.useEffect.paint": ()=>{
                    raf = 0;
                    el.style.setProperty("--mx", `${x}px`);
                    el.style.setProperty("--my", `${y}px`);
                    el.style.setProperty("--sx", `${Math.round(x / cell) * cell}px`);
                    el.style.setProperty("--sy", `${Math.round(y / cell) * cell}px`);
                    el.style.setProperty("--on", "1");
                }
            }["GridBackdrop.useEffect.paint"];
            const move = {
                "GridBackdrop.useEffect.move": (e)=>{
                    x = e.clientX;
                    y = e.clientY;
                    if (!raf) raf = requestAnimationFrame(paint);
                }
            }["GridBackdrop.useEffect.move"];
            const hide = {
                "GridBackdrop.useEffect.hide": ()=>el.style.setProperty("--on", "0")
            }["GridBackdrop.useEffect.hide"];
            window.addEventListener("pointermove", move, {
                passive: true
            });
            document.documentElement.addEventListener("pointerleave", hide);
            return ({
                "GridBackdrop.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener("pointermove", move);
                    document.documentElement.removeEventListener("pointerleave", hide);
                }
            })["GridBackdrop.useEffect"];
        }
    }["GridBackdrop.useEffect"], [
        cell
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        "aria-hidden": true,
        className: "grid-backdrop",
        style: {
            "--cell": `${cell}px`,
            "--r": `${radius}px`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "gb-h"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/grid-backdrop.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "gb-v"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/grid-backdrop.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/ui/grid-backdrop.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s(GridBackdrop, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = GridBackdrop;
var _c;
__turbopack_context__.k.register(_c, "GridBackdrop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/reveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/lib/use-in-view.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Reveal({ children, className = "", delay = 0 }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        once: true,
        threshold: 0.15
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        "data-reveal": true,
        "data-inview": inView,
        className: className,
        style: {
            transitionDelay: `${delay}ms`
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/reference-site/components/ui/reveal.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(Reveal, "O7qYEn3iCrBBWRAefWku+E/MdDM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/scroll-expansion-hero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollExpandMedia",
    ()=>ScrollExpandMedia,
    "default",
    ()=>ScrollExpandMedia
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// ScrollExpandMedia (21st.dev), lean Vartha version.
// v2 changes: no framer-motion (CSS transitions instead), video or custom `media` only
// (image and YouTube branches removed), stronger dim at the start so the title reads.
// Kept from v1: media slot, titleLead/titleTail, keyboard support, reduced motion,
// skip button, "scrollexpand:expand" and "resetSection" window events.
// Use it once, as the first section of the page. It holds page scroll until expanded.
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/image.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function ScrollExpandMedia({ media, mediaSrc, posterSrc, bgImageSrc, titleLead, titleTail, date, scrollToExpand, skipLabel, textClassName = "text-cream", children }) {
    _s();
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobile, setMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const expandedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const touchY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollExpandMedia.useEffect": ()=>{
            const set = {
                "ScrollExpandMedia.useEffect.set": (next)=>{
                    const p = Math.min(Math.max(next, 0), 1);
                    progressRef.current = p;
                    setProgress(p);
                    if (p >= 1) {
                        expandedRef.current = true;
                        setExpanded(true);
                    }
                }
            }["ScrollExpandMedia.useEffect.set"];
            const collapse = {
                "ScrollExpandMedia.useEffect.collapse": (to = progressRef.current)=>{
                    expandedRef.current = false;
                    setExpanded(false);
                    set(to);
                }
            }["ScrollExpandMedia.useEffect.collapse"];
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (reduce) set(1);
            const atTop = {
                "ScrollExpandMedia.useEffect.atTop": ()=>window.scrollY <= 5
            }["ScrollExpandMedia.useEffect.atTop"];
            const wheel = {
                "ScrollExpandMedia.useEffect.wheel": (e)=>{
                    if (expandedRef.current) {
                        if (e.deltaY < 0 && atTop()) {
                            e.preventDefault();
                            collapse();
                        }
                        return;
                    }
                    e.preventDefault();
                    set(progressRef.current + e.deltaY * 0.0009);
                }
            }["ScrollExpandMedia.useEffect.wheel"];
            const touchStart = {
                "ScrollExpandMedia.useEffect.touchStart": (e)=>{
                    touchY.current = e.touches[0].clientY;
                }
            }["ScrollExpandMedia.useEffect.touchStart"];
            const touchMove = {
                "ScrollExpandMedia.useEffect.touchMove": (e)=>{
                    if (!touchY.current) return;
                    const y = e.touches[0].clientY;
                    const dy = touchY.current - y;
                    if (expandedRef.current) {
                        if (dy < -20 && atTop()) {
                            e.preventDefault();
                            collapse();
                        }
                        return;
                    }
                    e.preventDefault();
                    set(progressRef.current + dy * (dy < 0 ? 0.008 : 0.005));
                    touchY.current = y;
                }
            }["ScrollExpandMedia.useEffect.touchMove"];
            const touchEnd = {
                "ScrollExpandMedia.useEffect.touchEnd": ()=>{
                    touchY.current = 0;
                }
            }["ScrollExpandMedia.useEffect.touchEnd"];
            const key = {
                "ScrollExpandMedia.useEffect.key": (e)=>{
                    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? "")) return;
                    const fwd = [
                        "ArrowDown",
                        "PageDown",
                        " "
                    ].includes(e.key);
                    const back = [
                        "ArrowUp",
                        "PageUp"
                    ].includes(e.key);
                    if (!expandedRef.current && (fwd || back)) {
                        e.preventDefault();
                        set(progressRef.current + (fwd ? 0.2 : -0.2));
                    } else if (expandedRef.current && back && atTop()) {
                        e.preventDefault();
                        collapse(0.8);
                    }
                }
            }["ScrollExpandMedia.useEffect.key"];
            const scroll = {
                "ScrollExpandMedia.useEffect.scroll": ()=>{
                    if (!expandedRef.current) window.scrollTo(0, 0);
                }
            }["ScrollExpandMedia.useEffect.scroll"];
            const expand = {
                "ScrollExpandMedia.useEffect.expand": ()=>set(1)
            }["ScrollExpandMedia.useEffect.expand"];
            const reset = {
                "ScrollExpandMedia.useEffect.reset": ()=>{
                    if (!reduce) collapse(0);
                }
            }["ScrollExpandMedia.useEffect.reset"];
            const resize = {
                "ScrollExpandMedia.useEffect.resize": ()=>setMobile(window.innerWidth < 768)
            }["ScrollExpandMedia.useEffect.resize"];
            resize();
            const opts = {
                passive: false
            };
            const pairs = [
                [
                    window,
                    "wheel",
                    wheel,
                    opts
                ],
                [
                    window,
                    "touchstart",
                    touchStart,
                    opts
                ],
                [
                    window,
                    "touchmove",
                    touchMove,
                    opts
                ],
                [
                    window,
                    "touchend",
                    touchEnd
                ],
                [
                    window,
                    "keydown",
                    key
                ],
                [
                    window,
                    "scroll",
                    scroll
                ],
                [
                    window,
                    "resize",
                    resize
                ],
                [
                    window,
                    "scrollexpand:expand",
                    expand
                ],
                [
                    window,
                    "resetSection",
                    reset
                ]
            ];
            pairs.forEach({
                "ScrollExpandMedia.useEffect": ([t, n, f, o])=>t.addEventListener(n, f, o)
            }["ScrollExpandMedia.useEffect"]);
            return ({
                "ScrollExpandMedia.useEffect": ()=>pairs.forEach({
                        "ScrollExpandMedia.useEffect": ([t, n, f])=>t.removeEventListener(n, f)
                    }["ScrollExpandMedia.useEffect"])
            })["ScrollExpandMedia.useEffect"];
        }
    }["ScrollExpandMedia.useEffect"], []);
    const w = 300 + progress * (mobile ? 650 : 1250);
    const h = 400 + progress * (mobile ? 200 : 400);
    const shift = progress * (mobile ? 180 : 150);
    const fade = "transition-opacity duration-700";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overflow-x-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "relative flex min-h-[100dvh] flex-col items-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 z-0",
                    style: {
                        opacity: 1 - progress
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: bgImageSrc,
                            alt: "",
                            fill: true,
                            priority: true,
                            sizes: "100vw",
                            className: "object-cover"
                        }, void 0, false, {
                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-black/30"
                        }, void 0, false, {
                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                    lineNumber: 144,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container relative z-10 mx-auto flex flex-col items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative flex h-[100dvh] w-full flex-col items-center justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-2xl",
                                    style: {
                                        width: w,
                                        height: h,
                                        maxWidth: "95vw",
                                        maxHeight: "85vh",
                                        boxShadow: "0 0 50px rgba(0,0,0,.35)"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative h-full w-full overflow-hidden rounded-2xl",
                                            children: [
                                                media ?? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                                    src: mediaSrc,
                                                    poster: posterSrc,
                                                    autoPlay: true,
                                                    muted: true,
                                                    loop: true,
                                                    playsInline: true,
                                                    className: "h-full w-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "pointer-events-none absolute inset-0 bg-black",
                                                    style: {
                                                        opacity: 0.6 * (1 - progress)
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                            lineNumber: 155,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `relative z-10 mt-4 flex flex-col items-center text-center ${textClassName}`,
                                            children: [
                                                date && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-2xl",
                                                    style: {
                                                        transform: `translateX(-${shift}vw)`
                                                    },
                                                    children: date
                                                }, void 0, false, {
                                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                                    lineNumber: 171,
                                                    columnNumber: 26
                                                }, this),
                                                scrollToExpand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium opacity-70",
                                                    style: {
                                                        transform: `translateX(${shift}vw)`
                                                    },
                                                    children: scrollToExpand
                                                }, void 0, false, {
                                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                                    lineNumber: 173,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                            lineNumber: 170,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: `relative z-10 flex flex-col items-center gap-4 text-center text-5xl leading-none tracking-tight md:text-7xl lg:text-8xl ${textClassName}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block",
                                            style: {
                                                transform: `translateX(-${shift}vw)`
                                            },
                                            children: titleLead
                                        }, void 0, false, {
                                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                            lineNumber: 179,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block",
                                            style: {
                                                transform: `translateX(${shift}vw)`
                                            },
                                            children: titleTail
                                        }, void 0, false, {
                                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                            lineNumber: 180,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, this),
                                skipLabel && !expanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>window.dispatchEvent(new Event("scrollexpand:expand")),
                                    className: `absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-sm backdrop-blur ${textClassName}`,
                                    children: skipLabel
                                }, void 0, false, {
                                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                                    lineNumber: 184,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `w-full px-6 py-10 md:px-16 lg:py-16 ${fade}`,
                            style: {
                                opacity: expanded ? 1 : 0
                            },
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                            lineNumber: 194,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
                    lineNumber: 149,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
            lineNumber: 143,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/reference-site/components/ui/scroll-expansion-hero.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
_s(ScrollExpandMedia, "+pxP0x5AAV3f52KIt1iOP7WOAgs=");
_c = ScrollExpandMedia;
;
var _c;
__turbopack_context__.k.register(_c, "ScrollExpandMedia");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/components/ui/split-grid-section.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SplitGridSection",
    ()=>SplitGridSection,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// Bordered split layout, adapted from the "FutureGuard" reference:
// text + tall media cell on top, one wide media row below, hairline dividers between.
// Dividers draw in when scrolled into view; media zooms slightly on hover.
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/lib/use-in-view.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function SplitGridSection({ id, eyebrow, heading, sub, actions, side, wide, wideCaption }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        once: true,
        threshold: 0.1
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: ref,
        id: id,
        "data-inview": inView,
        className: "split-grid relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "rule rule-x top-0"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col md:h-[480px] md:flex-row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "data-reveal": true,
                        "data-inview": inView,
                        className: "flex flex-col justify-center px-6 py-16 md:w-[62.7%] md:px-16 md:py-0",
                        children: [
                            eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-5 text-xs font-medium uppercase tracking-[0.3em] text-ash",
                                children: eyebrow
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                                lineNumber: 39,
                                columnNumber: 23
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "max-w-[16ch] font-display text-5xl leading-[1.02] tracking-tight text-cream md:text-7xl",
                                children: heading
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-6 max-w-[52ch] text-lg text-ash",
                                children: sub
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                                lineNumber: 41,
                                columnNumber: 19
                            }, this),
                            actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-8 flex flex-wrap gap-3",
                                children: actions
                            }, void 0, false, {
                                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                                lineNumber: 42,
                                columnNumber: 23
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rule rule-y hidden md:block"
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "media-cell relative h-[420px] overflow-hidden md:h-full md:w-[37.3%]",
                        children: side
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            wide && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "rule rule-x"
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "media-cell relative aspect-video w-full overflow-hidden",
                        children: wide
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this),
                    wideCaption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between px-6 py-4 text-sm text-ash md:px-16",
                        children: wideCaption
                    }, void 0, false, {
                        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                        lineNumber: 52,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                lineNumber: 48,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "rule rule-x"
            }, void 0, false, {
                fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/reference-site/components/ui/split-grid-section.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_s(SplitGridSection, "O7qYEn3iCrBBWRAefWku+E/MdDM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$lib$2f$use$2d$in$2d$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c = SplitGridSection;
const __TURBOPACK__default__export__ = SplitGridSection;
var _c;
__turbopack_context__.k.register(_c, "SplitGridSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/lib/content.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// All site copy in one place. Edit words here, not in components.
__turbopack_context__.s([
    "BOOKING_URL",
    ()=>BOOKING_URL,
    "FAQ",
    ()=>FAQ,
    "MEDIA",
    ()=>MEDIA,
    "NAV",
    ()=>NAV,
    "SERVICES",
    ()=>SERVICES,
    "STEPS",
    ()=>STEPS
]);
const BOOKING_URL = "#book"; // TODO: Cal.com or Calendly link
const NAV = [
    {
        href: "#see-it",
        label: "Demos"
    },
    {
        href: "#services",
        label: "Services"
    },
    {
        href: "#how",
        label: "How it works"
    },
    {
        href: "#faq",
        label: "FAQ"
    }
];
const MEDIA = {
    heroBg: "/media/hero-bg.webp",
    dashboard: "/media/vartha-demo-dashboard",
    automation: "/media/vartha-demo-automation",
    cards: [
        1,
        2,
        3,
        4,
        5,
        6
    ].map((n)=>`/media/card-${n}-${[
            "revenue",
            "leads",
            "alert",
            "automation",
            "reply",
            "home-screen"
        ][n - 1]}.webp`)
};
const SERVICES = [
    {
        icon: "phone",
        title: "Answer every call",
        body: "Voice AI picks up after hours and on weekends, then books the job.",
        when: "Calls missed after 6pm"
    },
    {
        icon: "zap",
        title: "Reply in seconds",
        body: "New leads from forms, WhatsApp and DMs get an answer while they're still looking.",
        when: "Leads waiting hours"
    },
    {
        icon: "refresh",
        title: "Wake up old leads",
        body: "Past quotes and lapsed customers get a friendly nudge that brings some back.",
        when: "A big list nobody calls"
    },
    {
        icon: "star",
        title: "Collect reviews",
        body: "Every finished job gets a review request at the right moment.",
        when: "Happy clients, few reviews"
    },
    {
        icon: "target",
        title: "Fill the pipeline",
        body: "Meta and Google ads, measured on the same dashboard.",
        when: "Not enough leads"
    }
];
const STEPS = [
    {
        n: "01",
        title: "We connect your tools",
        body: "Stripe, QuickBooks and HubSpot feed one private Google Sheet. You don't set anything up."
    },
    {
        n: "02",
        title: "We build your dashboard",
        body: "Revenue, leads, jobs and alerts on one screen, tuned to the numbers you check."
    },
    {
        n: "03",
        title: "It lives on your phone",
        body: "Saved to your home screen. Opens like an app, next to WhatsApp."
    },
    {
        n: "04",
        title: "We automate the leaks",
        body: "When the dashboard shows money slipping, we switch on the fix and keep it running."
    }
];
const FAQ = [
    {
        q: "Do I need to install anything?",
        a: "No. It's a web link you save to your home screen. Works on iPhone, Android and desktop."
    },
    {
        q: "What if I don't use Stripe or HubSpot?",
        a: "We work with what you have. If your numbers live in a spreadsheet, we start there."
    },
    {
        q: "Who can see my numbers?",
        a: "You and anyone you share the link with. The data sits in your own Google Sheet."
    },
    {
        q: "How long does setup take?",
        a: "Usually about a week from our first call."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/reference-site/lib/use-in-view.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useInView",
    ()=>useInView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/reference-site/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useInView(ref, { threshold = 0.2, once = false, rootMargin = "0px" } = {}) {
    _s();
    const [inView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$reference$2d$site$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            const el = ref.current;
            if (!el || typeof IntersectionObserver === "undefined") {
                setInView(true);
                return;
            }
            const io = new IntersectionObserver({
                "useInView.useEffect": ([entry])=>{
                    setInView(entry.isIntersecting);
                    if (entry.isIntersecting && once) io.disconnect();
                }
            }["useInView.useEffect"], {
                threshold,
                rootMargin
            });
            io.observe(el);
            return ({
                "useInView.useEffect": ()=>io.disconnect()
            })["useInView.useEffect"];
        }
    }["useInView.useEffect"], [
        ref,
        threshold,
        once,
        rootMargin
    ]);
    return inView;
}
_s(useInView, "rykVwRgl7aPMRtEuUWD6RY+y4KQ=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=reference-site_0gk_okm._.js.map