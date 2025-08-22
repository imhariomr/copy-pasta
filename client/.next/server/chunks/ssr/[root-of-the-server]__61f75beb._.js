module.exports = [
"[project]/.next-internal/server/app/cook-pasta/page/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/cook-pasta/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

/*#__PURE__*/ const { jsxDEV: _jsxDEV } = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
_jsxDEV("div", {
    className: "flex flex-col h-screen",
    children: [
        /*#__PURE__*/ _jsxDEV("div", {
            ref: scrollRef,
            className: "flex-1 overflow-y-auto p-4 space-y-2",
            children: messages.map((msg, index)=>/*#__PURE__*/ _jsxDEV("div", {
                    className: `flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`,
                    children: /*#__PURE__*/ _jsxDEV("div", {
                        className: `px-4 py-2 rounded-lg max-w-xl break-words ${msg.sender === "user" ? "bg-primary text-white rounded-tr-none" : "bg-gray-800 text-white rounded-tl-none"}`,
                        children: msg.text
                    }, void 0, false, {
                        fileName: "[project]/app/cook-pasta/page.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, /*TURBOPACK member replacement*/ __turbopack_context__.e)
                }, index, false, {
                    fileName: "[project]/app/cook-pasta/page.tsx",
                    lineNumber: 8,
                    columnNumber: 7
                }, /*TURBOPACK member replacement*/ __turbopack_context__.e))
        }, void 0, false, {
            fileName: "[project]/app/cook-pasta/page.tsx",
            lineNumber: 3,
            columnNumber: 3
        }, /*TURBOPACK member replacement*/ __turbopack_context__.e),
        /*#__PURE__*/ _jsxDEV("div", {
            className: "flex gap-2 p-4 bg-gray-900 sticky bottom-0",
            children: [
                /*#__PURE__*/ _jsxDEV(Input, {
                    ref: inputRef,
                    placeholder: "Type your message...",
                    className: "flex-1",
                    onKeyDown: (e)=>e.key === "Enter" && handleSend()
                }, void 0, false, {
                    fileName: "[project]/app/cook-pasta/page.tsx",
                    lineNumber: 27,
                    columnNumber: 5
                }, /*TURBOPACK member replacement*/ __turbopack_context__.e),
                /*#__PURE__*/ _jsxDEV(Button, {
                    onClick: handleSend,
                    disabled: loading,
                    children: loading ? "Sending..." : "Send"
                }, void 0, false, {
                    fileName: "[project]/app/cook-pasta/page.tsx",
                    lineNumber: 33,
                    columnNumber: 5
                }, /*TURBOPACK member replacement*/ __turbopack_context__.e)
            ]
        }, void 0, true, {
            fileName: "[project]/app/cook-pasta/page.tsx",
            lineNumber: 26,
            columnNumber: 3
        }, /*TURBOPACK member replacement*/ __turbopack_context__.e)
    ]
}, void 0, true, {
    fileName: "[project]/app/cook-pasta/page.tsx",
    lineNumber: 1,
    columnNumber: 1
}, /*TURBOPACK member replacement*/ __turbopack_context__.e);
}),
"[project]/app/cook-pasta/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/cook-pasta/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__61f75beb._.js.map