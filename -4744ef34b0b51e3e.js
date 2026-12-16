"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[4139], {
  224161: function(e, n, r) {
    r.d(n, {
      Z: function() {
        return E
      }
    });
    var t = r(626042),
      o = r(999534),
      a = r(10253),
      u = r(180342),
      i = r(785893),
      l = r(667294),
      c = r(294184),
      s = r.n(c),
      d = r(541058),
      f = r(670825),
      h = r(307297),
      p = r(68777),
      m = r(280146),
      v = r(779558),
      g = r(496887);
    function b() {
      var e = (0, h.Z)(["\n  width: 100%;\n  height: 100%;\n  background-color: transparent;\n  color: ",
        ";\n  line-height: ", ";\n  border: none;\n  padding: 27px 16px 16px;\n  resize: none;\n  ",
        "\n  &:hover,\n  &:focus,\n  &:active {\n    outline: none;\n  }\n  /* The same soft placeholder as Input; without it the browser's darker default shows. */\n  &::placeholder {\n    color: ",
        ";\n  }\n"]);
      return b = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, h.Z)(["\n  position: absolute;\n  top: 12px;\n  left: 16px;\n  right: 16px;\n  background: ",
        ";\n  color: ",
        ";\n  font-size: 16px;\n  height: 27px;\n  line-height: 27px;\n  pointer-events: none;\n  transition: 0.25s;\n  display: flex;\n  justify-content: space-between;\n  .required,\n  .exceed {\n    color: ",
        ";\n  }\n"]);
      return x = function() {
        return e
      },
        e
    }
    function Z() {
      var e = (0, h.Z)(["\n  position: relative;\n  width: 100%;\n  height: 320px;\n  border-radius: 8px;\n  background: ",
        ";\n  border: 1px solid ",
        ";\n  transition: 0.25s;\n  &.disabled {\n    opacity: 0.75;\n    &:before {\n      content: '';\n      ",
        "\n      z-index: 1;\n      cursor: not-allowed;\n    }\n  }\n  &.filled ",
        ", &:not(.read-only) textarea:focus + ",
        " {\n    font-size: 12px;\n    top: 0;\n  }\n  &.error {\n    border: 1px solid ",
        ";\n  }\n  &:focus-within:not(.error):not(.read-only) {\n    border: 1px solid ",
        ";\n    box-shadow: 0 0 0 2px ",
        ";\n  }\n  &.mono {\n    textarea {\n      font-family: monospace;\n      page-break-inside: avoid;\n      font-size: 15px;\n      line-height: 1.6;\n      margin-bottom: 1.6em;\n      max-width: 100%;\n      overflow: auto;\n      word-wrap: break-word;\n      word-break: break-all;\n    }\n  }\n"]);
      return Z = function() {
        return e
      },
        e
    }
    function y() {
      var e = (0, h.Z)(["\n  position: absolute;\n  color: ", ";\n  font-size: 10px;\n  top: 100%;\n"]);
      return y = function() {
        return e
      },
        e
    }
    var w = p.default.textarea.withConfig({
      componentId: "sc-98f36acc-0"
    })(b(), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.default.lineHeight
    }), m.EZ, (function(e) {
      return (0, v.m4)(e.theme.colors.font3, .75)
    })),
      k = p.default.label.withConfig({
        componentId: "sc-98f36acc-1"
      })(x(), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.red
      })),
      C = p.default.div.withConfig({
        componentId: "sc-98f36acc-2"
      })(Z(), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return e.theme.colors.border
      }), (0, g.v8)(), k, k, (function(e) {
        return (0, v.m4)(e.theme.colors.red, .5)
      }), (function(e) {
        return (0, v.m4)(e.theme.colors.blue, .5)
      }), (function(e) {
        return (0, v.m4)(e.theme.colors.blue, .1)
      })),
      q = p.default.div.withConfig({
        componentId: "sc-98f36acc-3"
      })(y(), (function(e) {
        return e.theme.colors.red
      })),
      j = function(e, n) {
        var r = e.className,
          u = e.label,
          l = e.name,
          c = e.value,
          f = e.onChange,
          h = e.deferred,
          p = void 0 !== h && h,
          m = e.required,
          v = e.disabled,
          g = e.errorMessage,
          b = e.readOnly,
          x = e.code,
          Z = e.maxLength,
          y = (e.setValue, e.spellCheck),
          j = void 0 !== y && y,
          A = (0, o.Z)(e, ["className", "label", "name", "value", "onChange", "deferred", "required", "disabled",
            "errorMessage", "readOnly", "code", "maxLength", "setValue", "spellCheck"]),
          E = (0, a.Z)((0, d.Z)(c, f, p), 2),
          I = E[0],
          N = E[1],
          R = l;
        return (0, i.jsxs)(C, {
          className: s()("textarea", r, {
            disabled: v,
            filled: Boolean(I) || Boolean(A.placeholder),
            error: Boolean(g),
            "read-only": b,
            mono: x
          }),
          children: [(0, i.jsx)(w, (0, t.Z)({
            element: "textarea",
            id: R,
            name: l,
            value: I,
            onChange: N,
            readOnly: b,
            maxLength: Z,
            spellCheck: j,
            ref: n
          }, A)), (0, i.jsxs)(k, {
            htmlFor: R,
            className: "textarea-label",
            children: [(0, i.jsxs)("span", {
              children: [u, m && (0, i.jsx)("span", {
                className: "required",
                children: "*"
              })]
            }), Z && (0, i.jsx)("span", {
              className: s()({
                exceed: I.length >= Z
              }),
              children: "".concat(I.length, " / ").concat(Z)
            })]
          }), (0, i.jsx)(q, {
            children: g
          })]
        })
      },
      A = (0, l.forwardRef)(j),
      E = (0, l.memo)(A, (function() {
        for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++)
          n[r] = arguments[r];
        return f.wy.apply(void 0, (0, u.Z)(n).concat([["value", "disabled", "className", "label", "onChange",
          "errorMessage"]]))
      }))
  },
  541058: function(e, n, r) {
    var t = r(667294);
    n.Z = function(e, n) {
      var r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        o = (0, t.useState)(e),
        a = o[0],
        u = o[1],
        i = (0, t.useRef)(e),
        l = (0, t.useRef)(null),
        c = (0, t.useRef)(n);
      c.current = n,
        (0, t.useEffect)((function() {
          e !== i.current && (i.current = e, r && u(e))
        }), [e, r]),
        (0, t.useEffect)((function() {
          return function() {
            l.current && (cancelAnimationFrame(l.current.frame), clearTimeout(l.current.timer))
          }
        }), []);
      var s = (0, t.useCallback)((function(e) {
        if (u(e.target.value), l.current)
          l.current.event = e;
        else {
          var n = {
            event: e
          };
          l.current = n,
            n.frame = requestAnimationFrame((function() {
              n.timer = setTimeout((function() {
                l.current = null,
                  c.current && c.current(n.event)
              }), 0)
            }))
        }
      }), []);
      return r ? [a, s] : [e, n]
    }
  },
  313249: function(e, n, r) {
    r.d(n, {
      Z: function() {
        return x
      }
    });
    var t = r(414924),
      o = r(626042),
      a = r(269396),
      u = r(10253),
      i = r(180342),
      l = r(667294),
      c = r(483868),
      s = r.n(c),
      d = r(402492),
      f = r.n(d),
      h = r(670825),
      p = {
        default: "Value is invalid",
        required: "Required",
        email: "Please enter a valid email",
        name: "Please enter a valid name",
        url: "Please enter a valid link",
        mediaUrl: "Please enter a valid link",
        image: "Please enter a valid image url"
      },
      m = RegExp("^[a-zA-Z\xe0\xe1\xe2\xe4\xe3\xe5\u0105\u010d\u0107\u0119\xe8\xe9\xea\xeb\u0117\u011f\u0131\u012f\xec\xed\xee\xef\u0142\u0144\xf2\xf3\xf4\xf6\xf5\xf8\u015f\xf9\xfa\xfb\xfc\u0173\u016b\xff\xfd\u017c\u017a\xf1\xe7\u010d\u0161\u017e\xc0\xc1\xc2\xc4\xc3\xc5\u0104\u0106\u010c\u0116\u0118\xc8\xc9\xca\xcb\u011e\u0130\xcc\xcd\xce\xcf\u012e\u0141\u0143\xd2\xd3\xd4\xd6\xd5\xd8\u015e\xd9\xda\xdb\xdc\u0172\u016a\u0178\xdd\u017b\u0179\xd1\xdf\xc7\u0152\xc6\u010c\u0160\u017d\u2202\xf0 ,.'-]+$",
        "u"),
      v = function(e, n) {
        switch (e) {
          case "required":
            return Boolean(n);
          case "string":
            return "string" === typeof n;
          case "boolean":
            return "boolean" === typeof n;
          case "name":
            return m.test(n) && n.length < 100;
          case "email":
            return s()(n);
          case "url":
            return f()(n);
          case "mediaUrl":
            return f()(n, {
              require_tld: !h.WI
            });
          case "urlWithProtocol":
            return f()(n, {
              require_protocol: !0,
              protocols: ["http", "https"]
            });
          case "image":
            return f()(n) || n.startsWith("data:image/");
          default:
            return !0
        }
      },
      g = function(e, n) {
        return Object.keys(e).reduce((function(r, u) {
          var i = e[u],
            l = "",
            c = i.every((function(e) {
              var r = "string" === typeof e,
                t = "string" === typeof n[u] ? n[u].trim() : n[u],
                o = r ? function(e, n) {
                  return ["required", "string", "boolean"].includes(e) ? v(e, n) : !n || v(e, n)
                }(e, t) : e.validation(t);
              return o || (l = r ? p[e] || p.default : e.error),
                o
            }));
          return {
            isValidAll: r.isValidAll && c,
            errors: (0, a.Z)((0, o.Z)({}, r.errors), (0, t.Z)({}, u, l))
          }
        }), {
          isValidAll: !0,
          errors: {}
        })
      },
      b = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          n = (0, l.useState)(e),
          r = n[0],
          t = n[1],
          a = function(e) {
            return t((function(n) {
              return "function" === typeof e ? (0, o.Z)({}, n, e(n)) : (0, o.Z)({}, n, e)
            }))
          };
        return [r, a]
      },
      x = function(e) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          r = (0, u.Z)(b(e), 2),
          c = r[0],
          s = r[1],
          d = (0, l.useState)({}),
          f = d[0],
          h = d[1],
          p = (0, l.useState)(!1),
          m = p[0],
          v = p[1],
          x = function() {
            return s(e)
          },
          Z = function(e) {
            return h((function(n) {
              return (0, a.Z)((0, o.Z)({}, n), (0, t.Z)({}, e, ""))
            }))
          },
          y = function() {
            return h({})
          },
          w = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c,
              r = arguments.length > 1 ? arguments[1] : void 0;
            return g(r || n, e)
          },
          k = (0, l.useRef)(c);
        k.current = c;
        var C = (0, l.useRef)(n);
        C.current = n;
        var q = function(e) {
          var n = e.target,
            r = n.name,
            u = n.value,
            i = n.checked,
            l = n.type;
          s((0, t.Z)({}, r, "checkbox" === l ? i : u)),
            h((function(e) {
              return (0, a.Z)((0, o.Z)({}, e), (0, t.Z)({}, r, ""))
            })),
            v(!0)
        },
          j = function(e) {
            var n = e.target.name,
              r = C.current[n];
            if (r) {
              var u = g((0, t.Z)({}, n, r), (0, t.Z)({}, n, k.current[n])).errors;
              h((function(e) {
                return (0, a.Z)((0, o.Z)({}, e), (0, t.Z)({}, n, u[n]))
              }))
            }
          },
          A = (0, l.useRef)({}),
          E = function(e) {
            return A.current[e] || (A.current[e] = {
              onChange: q,
              onBlur: j
            }),
              A.current[e]
          },
          I = function(e) {
            var n = e.name,
              r = e.onChange,
              t = e.afterChange,
              a = e.onBlur,
              u = r || t || a ? {
                onChange: function() {
                  for (var e = arguments.length, n = new Array(e), o = 0; o < e; o++)
                    n[o] = arguments[o];
                  r ? r.apply(void 0, (0, i.Z)(n)) : q.apply(void 0, (0, i.Z)(n)),
                    t && t.apply(void 0, (0, i.Z)(n))
                },
                onBlur: function() {
                  for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++)
                    n[r] = arguments[r];
                  a ? a.apply(void 0, (0, i.Z)(n)) : j.apply(void 0, (0, i.Z)(n))
                }
              } : E(n);
            return (0, o.Z)({
              name: n,
              value: c[n],
              errorMessage: f[n]
            }, u)
          };
        return {
          values: c,
          setValues: s,
          resetValues: x,
          errorMessages: f,
          setErrorMessages: h,
          isChanged: m,
          setIsChanged: v,
          handleInputChange: q,
          handleOnBlur: j,
          validate: w,
          getInputProps: I,
          clearError: Z,
          clearErrors: y
        }
      }
  }
}]);