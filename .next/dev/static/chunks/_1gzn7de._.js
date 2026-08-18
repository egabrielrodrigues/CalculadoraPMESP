(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$calculadora$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/calculadora.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const hoje = "2026-08-18";
const formatar = (iso)=>new Intl.DateTimeFormat("pt-BR", {
        timeZone: "UTC"
    }).format(new Date(`${iso}T00:00:00Z`));
const tempo = (value)=>`${value.years} anos, ${value.months} meses e ${value.remainingDays} dias`;
function Home() {
    _s();
    const [ingresso, setIngresso] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [nascimento, setNascimento] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [anterior, setAnterior] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [inicioAnterior, setInicioAnterior] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [fimAnterior, setFimAnterior] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [tipoAnterior, setTipoAnterior] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("RGPS");
    const [resultado, setResultado] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [erro, setErro] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const calcular = ()=>{
        if (!ingresso || !nascimento) return setErro("Informe a data de nascimento e a data de ingresso.");
        if (nascimento > ingresso || ingresso > hoje) return setErro("Verifique as datas de nascimento e ingresso.");
        if (anterior && (!inicioAnterior || !fimAnterior || fimAnterior < inicioAnterior)) return setErro("Verifique o período anterior averbado.");
        const periodos = [
            {
                id: "pmesp",
                tipo: "PMESP",
                inicio: ingresso,
                contaTempoTotal: "INCLUIR",
                contaAtividadeMilitar: "INCLUIR",
                origem: "INGRESSO"
            }
        ];
        if (anterior) periodos.push({
            id: "anterior",
            tipo: tipoAnterior,
            inicio: inicioAnterior,
            fim: fimAnterior,
            contaTempoTotal: "INCLUIR",
            contaAtividadeMilitar: tipoAnterior === "OUTRA_INSTITUICAO_MILITAR" ? "PENDENTE_VALIDACAO" : "EXCLUIR",
            origem: "AVERBACAO"
        });
        setErro("");
        setResultado((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$calculadora$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcularSituacao"])({
            dataNascimento: nascimento,
            dataIngressoPmesp: ingresso,
            dataInicioExercicio: ingresso,
            periodosServico: periodos,
            eventos: []
        }, hoje));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-[var(--navy)] px-6 py-16 text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-5xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold tracking-[.2em] text-[var(--gold)]",
                            children: "POLÍCIA MILITAR DO ESTADO DE SÃO PAULO"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 23,
                            columnNumber: 136
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mt-4 text-4xl font-bold",
                            children: "Calculadora de Inatividade PMESP"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 23,
                            columnNumber: 250
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 max-w-2xl text-slate-300",
                            children: "Estime sua data de transferência para a reserva e acompanhe seus principais marcos funcionais."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 23,
                            columnNumber: 327
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 23,
                    columnNumber: 101
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 23,
                columnNumber: 41
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "mx-auto grid max-w-5xl gap-6 px-6 py-10 lg:grid-cols-[.9fr_1.1fr]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "rounded-xl bg-white p-6 shadow-sm",
                        onSubmit: (e)=>{
                            e.preventDefault();
                            calcular();
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xl font-bold",
                                children: "Seus dados funcionais"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 23,
                                columnNumber: 677
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-slate-600",
                                children: "Informe apenas períodos oficialmente reconhecidos ou averbados."
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 23,
                                columnNumber: 737
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5 grid gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Data de nascimento",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                required: true,
                                                type: "date",
                                                value: nascimento,
                                                onChange: (e)=>setNascimento(e.target.value),
                                                className: "mt-1 w-full rounded border p-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 905
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 880
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            "Data de ingresso na PMESP",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                required: true,
                                                type: "date",
                                                value: ingresso,
                                                onChange: (e)=>setIngresso(e.target.value),
                                                className: "mt-1 w-full rounded border p-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 1083
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 1051
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                checked: anterior,
                                                onChange: (e)=>setAnterior(e.target.checked)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 1268
                                            }, this),
                                            "Possui tempo anterior averbado?"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 1225
                                    }, this),
                                    anterior && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "Início do período anterior",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        value: inicioAnterior,
                                                        onChange: (e)=>setInicioAnterior(e.target.value),
                                                        className: "mt-1 w-full rounded border p-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/page.tsx",
                                                        lineNumber: 23,
                                                        columnNumber: 1445
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 1412
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "Fim do período anterior",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "date",
                                                        value: fimAnterior,
                                                        onChange: (e)=>setFimAnterior(e.target.value),
                                                        className: "mt-1 w-full rounded border p-2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/page.tsx",
                                                        lineNumber: 23,
                                                        columnNumber: 1620
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 1590
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                children: [
                                                    "Tipo",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: tipoAnterior,
                                                        onChange: (e)=>setTipoAnterior(e.target.value),
                                                        className: "mt-1 w-full rounded border p-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "RGPS",
                                                                children: "RGPS"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/page.tsx",
                                                                lineNumber: 23,
                                                                columnNumber: 1910
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "SERVICO_PUBLICO",
                                                                children: "Serviço público"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/page.tsx",
                                                                lineNumber: 23,
                                                                columnNumber: 1944
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "OUTRA_INSTITUICAO_MILITAR",
                                                                children: "Outra instituição militar"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/page.tsx",
                                                                lineNumber: 23,
                                                                columnNumber: 2000
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "OUTRO",
                                                                children: "Outro"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/page.tsx",
                                                                lineNumber: 23,
                                                                columnNumber: 2076
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/page.tsx",
                                                        lineNumber: 23,
                                                        columnNumber: 1770
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/page.tsx",
                                                lineNumber: 23,
                                                columnNumber: 1759
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 23,
                                        columnNumber: 1410
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 23,
                                columnNumber: 847
                            }, this),
                            erro && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 text-sm text-red-700",
                                children: erro
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 23,
                                columnNumber: 2148
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "mt-6 rounded bg-[var(--navy)] px-5 py-3 font-semibold text-white",
                                children: "Calcular minha data"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 23,
                                columnNumber: 2200
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 23,
                        columnNumber: 573
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: resultado ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Dashboard, {
                            resultado: resultado
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 23,
                            columnNumber: 2338
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-dashed border-slate-300 p-8 text-slate-600",
                            children: "O resultado mostrará requisitos separados, marcos funcionais e a explicação da regra aplicada."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 23,
                            columnNumber: 2376
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 23,
                        columnNumber: 2320
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 23,
                columnNumber: 486
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mx-auto max-w-5xl px-6 pb-10 text-xs text-slate-500",
                children: "Resultado estimativo. A ferramenta não substitui a contagem oficial da Administração Pública."
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 23,
                columnNumber: 2578
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 23,
        columnNumber: 10
    }, this);
}
_s(Home, "ZS6/zbz72XaIeNdS3MmYZDc2wd4=");
_c = Home;
function Dashboard({ resultado }) {
    const r = resultado.inatividade;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-xl bg-[var(--navy)] p-6 text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-slate-300",
                        children: "SUA INATIVIDADE"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 220
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-3xl font-bold",
                        children: r.dataEstimada ? formatar(r.dataEstimada) : "Validação necessária"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 277
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-[var(--gold)]",
                        children: r.regraNome
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 388
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 26,
                columnNumber: 156
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-xl bg-white p-6 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-bold",
                        children: "Tempo de serviço"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 509
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid grid-cols-2 gap-3 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Total",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 617
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: tempo(resultado.tempo.total)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 623
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 26,
                                columnNumber: 609
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Atividade militar",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 694
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: tempo(resultado.tempo.militar)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 700
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 26,
                                columnNumber: 674
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 556
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 26,
                columnNumber: 454
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-xl bg-white p-6 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-bold",
                        children: "Requisitos"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 824
                    }, this),
                    r.requisitos.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: item.descricao
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 933
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 966
                                }, this),
                                "Estimativa de alcance: ",
                                formatar(item.dataAtingimento),
                                " ",
                                item.id === r.requisitoLimitante && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-2 rounded bg-amber-100 px-2 py-1 text-xs",
                                    children: "limitante"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1065
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 26,
                            columnNumber: 891
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 26,
                columnNumber: 769
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-xl bg-white p-6 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-bold",
                        children: "Como chegamos a essa data?"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 1215
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-3 list-disc space-y-2 pl-5 text-sm",
                        children: r.explicacao.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: item
                            }, item, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 26,
                                columnNumber: 1352
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 26,
                        columnNumber: 1272
                    }, this),
                    r.avisos.map((aviso)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-3 rounded bg-amber-50 p-3 text-sm text-amber-900",
                            children: aviso
                        }, aviso, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 26,
                            columnNumber: 1408
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 26,
                columnNumber: 1160
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 26,
        columnNumber: 129
    }, this);
}
_c1 = Dashboard;
var _c, _c1;
__turbopack_context__.k.register(_c, "Home");
__turbopack_context__.k.register(_c1, "Dashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/domain/calculations/calculadora.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calcularSituacao",
    ()=>calcularSituacao
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$marcos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/marcos.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/service-time.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$rules$2f$regras$2d$inatividade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/rules/regras-inatividade.ts [app-client] (ecmascript)");
;
;
;
const calcularSituacao = (policial, referencia)=>({
        inatividade: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$rules$2f$regras$2d$inatividade$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selecionarRegra"])(policial).calcular(policial, referencia),
        tempo: {
            total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["duracaoComDias"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoTotalDias"])(policial, referencia)),
            militar: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["duracaoComDias"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoMilitarDias"])(policial, referencia))
        },
        quinquenios: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$marcos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcularQuinquenios"])(policial.dataInicioExercicio, referencia),
        licencasPremio: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$marcos$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calcularLicencasPremio"])(policial.dataInicioExercicio, referencia, policial.eventos)
    });
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/domain/calculations/civil-date.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addDays",
    ()=>addDays,
    "addMonths",
    ()=>addMonths,
    "addYears",
    ()=>addYears,
    "compareDates",
    ()=>compareDates,
    "daysBetween",
    ()=>daysBetween,
    "durationBetween",
    ()=>durationBetween,
    "maxDate",
    ()=>maxDate
]);
const DAY = 86_400_000;
const parse = (date)=>{
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Data civil inválida: ${date}`);
    const result = new Date(`${date}T00:00:00.000Z`);
    if (Number.isNaN(result.getTime()) || format(result) !== date) throw new Error(`Data civil inválida: ${date}`);
    return result;
};
const format = (date)=>date.toISOString().slice(0, 10);
const compareDates = (a, b)=>parse(a).getTime() - parse(b).getTime();
const addDays = (date, days)=>format(new Date(parse(date).getTime() + days * DAY));
const addYears = (date, years)=>{
    const value = parse(date);
    const day = value.getUTCDate();
    value.setUTCFullYear(value.getUTCFullYear() + years, value.getUTCMonth(), 1);
    const last = new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth() + 1, 0)).getUTCDate();
    value.setUTCDate(Math.min(day, last));
    return format(value);
};
const addMonths = (date, months)=>{
    const value = parse(date);
    const day = value.getUTCDate();
    value.setUTCDate(1);
    value.setUTCMonth(value.getUTCMonth() + months);
    const last = new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth() + 1, 0)).getUTCDate();
    value.setUTCDate(Math.min(day, last));
    return format(value);
};
const daysBetween = (inicio, fim)=>Math.round((parse(fim).getTime() - parse(inicio).getTime()) / DAY);
const durationBetween = (inicio, fim)=>{
    const days = daysBetween(inicio, fim);
    if (days < 0) throw new Error("Período invertido");
    let cursor = inicio;
    let years = 0;
    while(compareDates(addYears(cursor, 1), fim) <= 0){
        cursor = addYears(cursor, 1);
        years++;
    }
    let months = 0;
    while(true){
        const next = addMonths(cursor, 1);
        if (compareDates(next, fim) > 0) break;
        cursor = next;
        months++;
    }
    return {
        days,
        years,
        months,
        remainingDays: daysBetween(cursor, fim)
    };
};
const maxDate = (...dates)=>dates.reduce((max, date)=>compareDates(date, max) > 0 ? date : max);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/domain/calculations/marcos.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calcularLicencasPremio",
    ()=>calcularLicencasPremio,
    "calcularQuinquenios",
    ()=>calcularQuinquenios
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/civil-date.ts [app-client] (ecmascript)");
;
const calcularQuinquenios = (inicio, referencia)=>{
    const result = [];
    for(let numero = 1;; numero++){
        const dataAquisicao = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addYears"])(inicio, numero * 5);
        result.push({
            numero,
            dataAquisicao,
            status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compareDates"])(dataAquisicao, referencia) <= 0 ? "ADQUIRIDO" : "PROXIMO"
        });
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compareDates"])(dataAquisicao, referencia) > 0) return result;
    }
};
const calcularLicencasPremio = (inicio, referencia, eventos)=>{
    if (eventos.length) return [];
    const blocks = [];
    for(let numero = 1;; numero++){
        const periodoInicio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addYears"])(inicio, (numero - 1) * 5);
        const periodoFim = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addYears"])(inicio, numero * 5);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compareDates"])(periodoInicio, referencia) > 0) return blocks;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compareDates"])(periodoFim, referencia) > 0) {
            blocks.push({
                numeroBloco: numero,
                periodoInicio,
                periodoFim,
                diasAdquiridos: 90,
                diasConvertidos: 0,
                diasUsufruidos: 0,
                saldo: 0,
                status: "EM_ANDAMENTO"
            });
            return blocks;
        }
        blocks.push({
            numeroBloco: numero,
            periodoInicio,
            periodoFim,
            diasAdquiridos: 90,
            diasConvertidos: 0,
            diasUsufruidos: 0,
            saldo: 90,
            status: "ADQUIRIDA"
        });
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/domain/calculations/service-time.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dataParaAtingirDias",
    ()=>dataParaAtingirDias,
    "duracaoComDias",
    ()=>duracaoComDias,
    "tempoMilitarDias",
    ()=>tempoMilitarDias,
    "tempoTotalDias",
    ()=>tempoTotalDias
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/civil-date.ts [app-client] (ecmascript)");
;
const periodEnd = (period, reference)=>period.fim && period.fim < reference ? period.fim : reference;
const count = (periods, reference, key)=>periods.filter((p)=>p[key] === "INCLUIR").reduce((sum, p)=>sum + Math.max(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["daysBetween"])(p.inicio, periodEnd(p, reference))), 0);
const tempoTotalDias = (policial, reference)=>count(policial.periodosServico, reference, "contaTempoTotal");
const tempoMilitarDias = (policial, reference)=>count(policial.periodosServico, reference, "contaAtividadeMilitar");
const dataParaAtingirDias = (atualDias, necessarioDias, reference)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(reference, Math.max(0, necessarioDias - atualDias));
const duracaoComDias = (dias)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["durationBetween"])("2000-01-01", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])("2000-01-01", dias));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/domain/rules/regras-inatividade.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "regraDireitoAdquiridoPendente",
    ()=>regraDireitoAdquiridoPendente,
    "regraGeralAtual",
    ()=>regraGeralAtual,
    "regraTransicaoPendente",
    ()=>regraTransicaoPendente,
    "selecionarRegra",
    ()=>selecionarRegra
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/civil-date.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/domain/calculations/service-time.ts [app-client] (ecmascript)");
;
;
const FONTES = [
    {
        norma: "LC estadual 1.438/2026",
        artigo: "art. 1º (art. 17 do DL 260/1970)",
        url: "https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2026/lei.complementar-1438-06.01.2026.html",
        consultadaEm: "2026-08-18"
    }
];
const diasDeAnosNaReferencia = (reference, years)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["daysBetween"])(reference, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addYears"])(reference, years));
const resultado = (args)=>{
    const totalAtual = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoTotalDias"])(args.policial, args.referencia);
    const militarAtual = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoMilitarDias"])(args.policial, args.referencia);
    const totalData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dataParaAtingirDias"])(totalAtual, args.totalNecessario, args.referencia);
    const militarData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dataParaAtingirDias"])(militarAtual, args.militarNecessario, args.referencia);
    const dataEstimada = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$civil$2d$date$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maxDate"])(totalData, militarData);
    const limitante = totalData >= militarData ? "tempo-total" : "atividade-militar";
    return {
        status: "ESTIMATIVA",
        regraId: args.regraId,
        regraNome: args.regraNome,
        dataEstimada,
        requisitoLimitante: limitante,
        requisitos: [
            {
                id: "tempo-total",
                descricao: "Tempo total de serviço",
                necessarioDias: args.totalNecessario,
                atualDias: totalAtual,
                dataAtingimento: totalData
            },
            {
                id: "atividade-militar",
                descricao: "Exercício de atividade de natureza militar",
                necessarioDias: args.militarNecessario,
                atualDias: militarAtual,
                dataAtingimento: militarData
            }
        ],
        explicacao: [
            "Foram somados apenas períodos com reconhecimento explícito para cada modalidade de tempo.",
            `O requisito limitante é ${limitante === "tempo-total" ? "o tempo total" : "a atividade militar"}.`
        ],
        avisos: args.avisos ?? []
    };
};
const regraGeralAtual = {
    id: "pmesp-geral-lc-1438-2026",
    nome: "Regra geral — LC 1.438/2026",
    vigenciaInicio: "2026-01-06",
    fontes: FONTES,
    podeSerAplicada: ()=>true,
    calcular: (policial, referencia)=>resultado({
            regraId: "pmesp-geral-lc-1438-2026",
            regraNome: "Regra geral — LC 1.438/2026",
            policial,
            referencia,
            totalNecessario: diasDeAnosNaReferencia(referencia, 35),
            militarNecessario: diasDeAnosNaReferencia(referencia, 30),
            avisos: [
                "Estimativa em dias civis. A Administração deve confirmar averbações, acréscimos legais e a contagem oficial."
            ]
        })
};
const regraTransicaoPendente = {
    id: "pmesp-transicao-lc-1438-2026-pendente-anexo",
    nome: "Transição — validação do anexo pendente",
    vigenciaInicio: "2026-01-06",
    fontes: FONTES,
    podeSerAplicada: (policial)=>policial.dataIngressoPmesp <= "2019-12-17" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoTotalDias"])(policial, "2020-12-31") < diasDeAnosNaReferencia("2020-12-31", 30),
    calcular: (policial, referencia)=>{
        const base = resultado({
            regraId: "pmesp-transicao-lc-1438-2026-pendente-anexo",
            regraNome: "Transição — validação do anexo pendente",
            policial,
            referencia,
            totalNecessario: diasDeAnosNaReferencia("2021-01-01", 30),
            militarNecessario: diasDeAnosNaReferencia(referencia, 25),
            avisos: [
                "TODO: VALIDAR REGRA JURÍDICA — a tabela do Anexo da LC 1.438/2026 ainda não foi transcrita e validada.",
                "Este resultado não pode ser usado como estimativa de transição; a data exibida usa apenas o piso de 25 anos militares e não aplica o acréscimo do Anexo."
            ]
        });
        const totalEm2021 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoTotalDias"])(policial, "2021-01-01");
        const faltante = Math.max(0, base.requisitos[0].necessarioDias - totalEm2021);
        const pedagio = Math.ceil(faltante * 0.17);
        return {
            ...base,
            status: "VALIDACAO_NECESSARIA",
            dataEstimada: undefined,
            requisitoLimitante: undefined,
            explicacao: [
                ...base.explicacao,
                `Em 01/01/2021 foram apurados ${faltante} dias faltantes; o acréscimo de 17% corresponde a ${pedagio} dias. Não aplicado à data final enquanto o Anexo não for validado.`
            ]
        };
    }
};
const regraDireitoAdquiridoPendente = {
    id: "pmesp-direito-adquirido-pendente-validacao",
    nome: "Direito adquirido — validação necessária",
    vigenciaInicio: "2026-01-06",
    fontes: FONTES,
    podeSerAplicada: (policial)=>policial.dataIngressoPmesp <= "2019-12-17" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$domain$2f$calculations$2f$service$2d$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tempoTotalDias"])(policial, "2020-12-31") >= diasDeAnosNaReferencia("2020-12-31", 30),
    calcular: (policial, referencia)=>{
        const base = regraGeralAtual.calcular(policial, referencia);
        return {
            ...base,
            status: "VALIDACAO_NECESSARIA",
            dataEstimada: undefined,
            requisitoLimitante: undefined,
            regraId: "pmesp-direito-adquirido-pendente-validacao",
            regraNome: "Direito adquirido — validação necessária",
            avisos: [
                "TODO: VALIDAR REGRA JURÍDICA — há possível direito adquirido se os requisitos vigentes até 31/12/2019 foram preenchidos. A V1 não substitui esses critérios pela regra geral de 35/30."
            ]
        };
    }
};
const selecionarRegra = (policial)=>{
    if (regraDireitoAdquiridoPendente.podeSerAplicada(policial)) return regraDireitoAdquiridoPendente;
    if (regraTransicaoPendente.podeSerAplicada(policial)) return regraTransicaoPendente;
    return regraGeralAtual;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1gzn7de._.js.map