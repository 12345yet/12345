"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[75504], {
  52399: function(n, e, t) {
    t.d(e, {
      Z: function() {
        return z
      }
    });
    var i = t(626042),
      s = t(999534),
      r = t(180342),
      a = t(785893),
      o = t(667294),
      l = t(294184),
      c = t.n(l),
      h = t(55073),
      u = t(723556),
      d = t(670825),
      p = t(307297),
      f = t(68777),
      g = t(779558),
      m = t(496887);
    function b() {
      var n = (0, p.Z)(["\n    height: 40px;\n  "]);
      return b = function() {
        return n
      },
        n
    }
    function x() {
      var n = (0, p.Z)(["\n  position: relative;\n  width: 100%;\n  height: 56px;\n  display: flex;\n  align-items: center;\n  transition: 0.25s;\n  ",
        ";\n  &.inline {\n    width: auto;\n    height: auto;\n  }\n  /* A full-width row that takes only the height of its box, for lists of options. */\n  &.compact {\n    height: auto;\n    min-height: 32px;\n  }\n  &.disabled {\n    opacity: 0.5;\n    pointer-events: none;\n  }\n"]);
      return x = function() {
        return n
      },
        n
    }
    function v() {
      var n = (0, p.Z)(["\n  display: flex;\n  align-items: center;\n  max-width: max-content;\n  cursor: pointer;\n  &.disabled {\n    opacity: 0.5;\n    pointer-events: none;\n  }\n  .checkbox-text {\n    margin-left: 10px;\n    position: relative;\n    top: 1px;\n    white-space: nowrap;\n    .required {\n      color: ",
        ";\n    }\n    .info-icon {\n      margin: 0 4px;\n      vertical-align: -1px;\n      cursor: pointer;\n    }\n  }\n"]);
      return v = function() {
        return n
      },
        n
    }
    function w() {
      var n = (0, p.Z)(["\n  display: flex;\n  align-items: center;\n"]);
      return w = function() {
        return n
      },
        n
    }
    function k() {
      var n = (0, p.Z)(["\n  fill: none;\n  stroke: white;\n  stroke-width: 2px;\n  ", ";\n  polyline {\n    stroke: ",
        ";\n  }\n"]);
      return k = function() {
        return n
      },
        n
    }
    function y() {
      var n = (0, p.Z)(["\n  display: none;\n"]);
      return y = function() {
        return n
      },
        n
    }
    function j() {
      var n = (0, p.Z)(["\n  position: relative;\n  width: 18px;\n  height: 18px;\n  color: ", ";\n  background: ",
        ";\n  border: 2px solid ",
        ";\n  border-radius: 4px;\n  margin-top: 2px;\n  .circle {\n    position: absolute;\n    width: 18px;\n    height: 18px;\n    background: ",
        ";\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);\n    opacity: 0;\n    border-radius: 50%;\n    overflow: hidden;\n  }\n  &:hover {\n    .circle {\n      width: 36px;\n      height: 36px;\n      opacity: 1;\n    }\n  }\n  ",
        " {\n    visibility: ", ";\n  }\n"]);
      return j = function() {
        return n
      },
        n
    }
    function M() {
      var n = (0, p.Z)(["\n  position: absolute;\n  color: ", ";\n  font-size: 10px;\n  top: 100%;\n"]);
      return M = function() {
        return n
      },
        n
    }
    var A = f.default.div.withConfig({
      componentId: "sc-3310e455-0"
    })(x(), m.BC.phone(b())),
      T = f.default.label.withConfig({
        componentId: "sc-3310e455-1"
      })(v(), (function(n) {
        return n.theme.colors.red
      })),
      N = f.default.div.withConfig({
        componentId: "sc-3310e455-2"
      })(w()),
      R = f.default.svg.withConfig({
        componentId: "sc-3310e455-3"
      })(k(), (0, m.v8)(), (function(n) {
        return n.theme.colors.blue
      })),
      C = f.default.input.withConfig({
        componentId: "sc-3310e455-4"
      })(y()),
      L = f.default.div.withConfig({
        componentId: "sc-3310e455-5"
      })(j(), (function(n) {
        return (0, g.jb)(-.8, n.theme.colors.blue)
      }), (function(n) {
        return n.theme.colors.background2
      }), (function(n) {
        return n.theme.colors.border
      }), (function(n) {
        return (0, g.jb)(-.9, n.theme.colors.blue)
      }), R, (function(n) {
        return n.checked ? "visible" : "hidden"
      })),
      S = f.default.div.withConfig({
        componentId: "sc-3310e455-6"
      })(M(), (function(n) {
        return n.theme.colors.red
      })),
      B = function(n, e) {
        var t = n.className,
          r = n.value,
          o = n.label,
          l = n.disabled,
          d = n.required,
          p = n.errorMessage,
          f = n.inline,
          g = n.compact,
          m = n.tooltip,
          b = (0, s.Z)(n, ["className", "value", "label", "disabled", "required", "errorMessage", "inline", "compact",
            "tooltip"]),
          x = Boolean(r);
        return (0, a.jsxs)(A, {
          className: c()("checkbox", t, {
            disabled: l,
            inline: f,
            compact: g
          }),
          children: [(0, a.jsxs)(T, {
            children: [(0, a.jsxs)(N, {
              children: [(0, a.jsx)(C, (0, i.Z)({
                type: "checkbox",
                checked: x,
                ref: e
              }, b)), (0, a.jsxs)(L, {
                checked: x,
                children: [(0, a.jsx)(R, {
                  viewBox: "0 0 24 24",
                  children: (0, a.jsx)("polyline", {
                    points: "20 6 9 17 4 12",
                    strokeWidth: "4"
                  })
                }), (0, a.jsx)("div", {
                  className: "circle",
                  children: (0, a.jsx)(u.Z, {})
                })]
              })]
            }), (0, a.jsxs)("div", {
              className: "checkbox-text",
              children: [o, d && (0, a.jsx)("span", {
                className: "required",
                children: "*"
              }), m && (0, a.jsx)(a.Fragment, {
                children: (0, a.jsx)(h.Z, {
                  text: m,
                  onClick: function(n) {
                    return n.preventDefault()
                  }
                })
              })]
            })]
          }), (0, a.jsx)(S, {
            children: p
          })]
        })
      },
      P = (0, o.forwardRef)(B),
      z = (0, o.memo)(P, (function() {
        for (var n = arguments.length, e = new Array(n), t = 0; t < n; t++)
          e[t] = arguments[t];
        return d.wy.apply(void 0, (0, r.Z)(e).concat([["value", "label", "disabled", "className", "onChange",
          "errorMessage", "tooltip"]]))
      }))
  },
  835913: function(n, e, t) {
    t.d(e, {
      Z: function() {
        return f
      }
    });
    var i = t(626042),
      s = t(269396),
      r = t(999534),
      a = t(785893),
      o = t(667294),
      l = t(278561),
      c = t(4590),
      h = t(582030),
      u = t(307297);
    function d() {
      var n = (0, u.Z)(["\n  position: relative;\n  .main-text {\n    position: relative;\n    top: ",
        ";\n    opacity: ",
        ";\n    transition: 0.2s;\n    i {\n      font-size: 18px;\n      margin-right: 6px;\n    }\n  }\n  .copied {\n    position: absolute;\n    top: ",
        ";\n    left: 50%;\n    transform: translate(-50%, -50%);\n    opacity: ",
        ";\n    transition: 0.2s;\n    i {\n      font-size: 18px;\n      margin-right: 6px;\n    }\n  }\n"]);
      return d = function() {
        return n
      },
        n
    }
    var p = t(68777).default.div.withConfig({
      componentId: "sc-7c6bbe43-0"
    })(d(), (function(n) {
      return n.isCopied ? "-20px" : "0"
    }), (function(n) {
      return n.isCopied ? 0 : 1
    }), (function(n) {
      return n.isCopied ? "50%" : "200%"
    }), (function(n) {
      return n.isCopied ? 1 : 0
    })),
      f = function(n) {
        var e = n.copyText,
          t = void 0 === e ? "" : e,
          u = n.buttonText,
          d = void 0 === u ? "Copy" : u,
          f = (0, r.Z)(n, ["copyText", "buttonText"]),
          g = (0, o.useState)(!1),
          m = g[0],
          b = g[1];
        return (0, a.jsx)(c.Z, (0, s.Z)((0, i.Z)({
          onClick: function() {
            b(!0),
              (0, h.T)(t, !1),
              setTimeout((function() {
                b(!1)
              }), 1600)
          }
        }, f), {
          children: (0, a.jsxs)(p, {
            isCopied: m,
            children: [(0, a.jsxs)(l.kC, {
              className: "main-text",
              alignItems: "center",
              children: [(0, a.jsx)("i", {
                className: "bx bx-copy"
              }), d]
            }), (0, a.jsxs)(l.kC, {
              className: "copied",
              alignItems: "center",
              children: [(0, a.jsx)("i", {
                className: "bx bx-check-square"
              }), "Copied!"]
            })]
          })
        }))
      }
  },
  365729: function(n, e, t) {
    t.d(e, {
      Z: function() {
        return A
      }
    });
    var i = t(626042),
      s = t(269396),
      r = t(999534),
      a = t(180342),
      o = t(785893),
      l = t(667294),
      c = t(294184),
      h = t.n(c),
      u = t(940255),
      d = (t(609105), t(278561)),
      p = t(777515),
      f = t(55073),
      g = t(670825),
      m = t(307297),
      b = t(68777),
      x = t(779558),
      v = t(496887);
    function w() {
      var n = (0, m.Z)(["\n  width: 100%;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 56px;\n  &.disabled {\n    opacity: 0.5;\n    pointer-events: none;\n  }\n  .rangeslider {\n    margin: 6px 0 0;\n    height: 8px;\n    border-radius: 5px;\n    background: ",
        ";\n    cursor: pointer;\n    box-shadow: none;\n    .rangeslider__fill {\n      background: ",
        ";\n      box-shadow: none;\n    }\n    .rangeslider__handle {\n      width: 20px;\n      height: 20px;\n      box-shadow: none;\n      border: 1px solid ",
        ";\n      background: ",
        ";\n      cursor: ew-resize;\n      &:before {\n        content: '';\n        width: 20px;\n        height: 20px;\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        opacity: 1;\n        transition: 0.25s;\n      }\n      &:hover {\n        &:before {\n          opacity: 1;\n          box-shadow: 0 0 0 4px ",
        ";\n        }\n      }\n      &:after {\n        display: none;\n      }\n      &:focus {\n        outline: none;\n      }\n      ",
        ";\n    }\n    .rangeslider__labels {\n      .rangeslider__label-item {\n        font-size: 12px;\n        color: ",
        ";\n        top: 0px;\n      }\n    }\n  }\n"]);
      return w = function() {
        return n
      },
        n
    }
    function k() {
      var n = (0, m.Z)(["\n  height: 27px;\n  line-height: 27px;\n  font-size: 12px;\n  color: ",
        ";\n  display: flex;\n  align-items: center;\n  .main-icon {\n    font-size: 13px;\n    margin-right: 6px;\n  }\n  .info-icon {\n    margin: 0.5px 4px 0;\n    cursor: pointer;\n  }\n  .highlight {\n    font-weight: 600;\n  }\n"]);
      return k = function() {
        return n
      },
        n
    }
    var y = b.default.div.withConfig({
      componentId: "sc-e9f2e254-0"
    })(w(), (function(n) {
      return n.theme.colors.border
    }), (function(n) {
      return n.theme.colors.blue
    }), (function(n) {
      return n.theme.colors.border
    }), (function(n) {
      return n.theme.colors.white
    }), (function(n) {
      return (0, x.jb)(-.8, n.theme.colors.blue)
    }), v.bP, (function(n) {
      return n.theme.colors.font3
    })),
      j = b.default.div.withConfig({
        componentId: "sc-e9f2e254-1"
      })(k(), (function(n) {
        return n.theme.colors.font2
      })),
      M = (0, l.forwardRef)((function(n, e) {
        var t = n.name,
          a = n.value,
          c = n.unit,
          g = n.icon,
          m = n.min,
          b = n.max,
          x = n.className,
          v = n.label,
          w = n.disabled,
          k = n.onChange,
          M = n.decimal,
          A = n.tooltip,
          T = n.showRange,
          N = void 0 !== T && T,
          R = n.valueLabel,
          C = (0, r.Z)(n, ["name", "value", "unit", "icon", "min", "max", "className", "label", "disabled", "onChange",
            "decimal", "tooltip", "showRange", "valueLabel"]),
          L = (0, l.useState)(Number(a)),
          S = L[0],
          B = L[1];
        return (0, p.V)((function() {
          return k({
            target: {
              name: t,
              value: (n = S, Number.isInteger(n) ? n : Number(parseFloat(n).toFixed(M || 1)))
            }
          });
          var n
        }), 10, [S]),
          (0, l.useEffect)((function() {
            Number(a) !== S && B(Number(a))
          }), [a]),
          (0, o.jsxs)(y, {
            className: h()("range", x, {
              disabled: w
            }),
            children: [v && (0, o.jsx)(j, {
              children: (0, o.jsxs)(d.kC, {
                alignItems: "center",
                justifyContent: "space-between",
                flex: 1,
                children: [(0, o.jsxs)(d.kC, {
                  alignItems: "center",
                  children: [g && (0, o.jsx)("i", {
                    className: h()("main-icon", "bx", g)
                  }), "".concat(v, ":"), "\xa0", (0, o.jsx)("span", {
                    className: "highlight",
                    children: null !== R && void 0 !== R ? R : "".concat(a).concat(c || "")
                  }), A && (0, o.jsx)(f.Z, {
                    text: A
                  })]
                }), N && (0, o.jsxs)(d.xu, {
                  px: 1,
                  children: ["Range:\xa0", (0, o.jsx)("span", {
                    className: "highlight",
                    children: "".concat(m, "-").concat(b)
                  })]
                })]
              })
            }), (0, o.jsx)(u.Z, (0, s.Z)((0, i.Z)({
              name: t,
              value: a,
              min: m,
              max: b,
              onChange: B
            }, C), {
              ref: e
            }))]
          })
      })),
      A = (0, l.memo)(M, (function() {
        for (var n = arguments.length, e = new Array(n), t = 0; t < n; t++)
          e[t] = arguments[t];
        return g.wy.apply(void 0, (0, a.Z)(e).concat([["value", "label", "valueLabel", "disabled", "className",
          "onChange", "min", "max"]]))
      }))
  },
  611966: function(n, e, t) {
    var i = t(626042),
      s = t(269396),
      r = t(180342),
      a = t(785893),
      o = t(667294),
      l = t(505152),
      c = t.n(l),
      h = t(294184),
      u = t.n(h),
      d = t(670825),
      p = t(511936),
      f = c()((function() {
        return Promise.all([t.e(27341), t.e(53655)]).then(t.bind(t, 53655))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [53655]
          }
        },
        loading: function() {
          return (0, a.jsx)(p.Nm, {
            className: "select"
          })
        }
      }),
      g = ["formatOptionLabel", "getOptionLabel", "filterOption", "components", "isMulti", "isClearable", "onMenuOpen",
        "onMenuClose", "menuIsOpen", "menuPlacement", "menuPosition", "noOptionsMessage"],
      m = function(n) {
        return "string" === typeof n || "number" === typeof n
      },
      b = function(n, e) {
        var t = n.options,
          r = void 0 === t ? [] : t,
          l = n.label,
          c = n.name,
          h = n.value,
          d = n.disabled,
          b = n.className,
          x = n.onChange,
          v = n.afterChange,
          w = n.errorMessage,
          k = n.required,
          y = n.onBlur,
          j = n.isSearchable,
          M = void 0 !== j && j,
          A = n.isOptionDisabled,
          T = n.isLoading,
          N = (0, o.useMemo)((function() {
            return (r || []).map((function(n) {
              return Array.isArray(n.options) ? n : {
                label: null,
                options: [n]
              }
            }))
          }), [r]),
          R = (0, o.useMemo)((function() {
            return N.flatMap((function(n) {
              return n.options
            }))
          }), [N]);
        if (n.rich || M || g.some((function(e) {
          return Boolean(n[e])
        })) || !R.every((function(n) {
          return m(n.label)
        })) || N.some((function(n) {
          return null !== n.label && !m(n.label)
        })))
          return (0, a.jsx)(f, (0, s.Z)((0, i.Z)({}, n), {
            selectRef: e
          }));
        var C = c,
          L = [void 0, null, ""].includes(h),
          S = R.findIndex((function(n) {
            return n.value === h
          })),
          B = L && Boolean(w),
          P = -1,
          z = function(n) {
            return P += 1,
              (0, a.jsx)("option", {
                value: P,
                disabled: Boolean(n.isDisabled || (null === A || void 0 === A ? void 0 : A(n))),
                children: n.label
              }, P)
          };
        return (0, a.jsxs)(p.SD, {
          className: u()("select", b, {
            filled: R.length && !L,
            error: B,
            disabled: d
          }),
          children: [(0, a.jsxs)(p.WV, {
            id: C,
            name: c,
            ref: e,
            className: u()({
              error: B
            }),
            value: S >= 0 ? String(S) : "",
            disabled: d || T,
            "aria-busy": T || void 0,
            onChange: function(n) {
              var e = R[Number(n.target.value)];
              e && (x && x({
                target: {
                  name: c,
                  value: e.value
                }
              }), v && v())
            },
            onBlur: function() {
              y && y({
                target: {
                  name: c,
                  value: h
                }
              })
            },
            children: [S < 0 && (0, a.jsx)("option", {
              value: "",
              disabled: !0,
              hidden: !0,
              "aria-hidden": "true"
            }), N.map((function(n, e) {
              return null === n.label ? n.options.map(z) : (0, a.jsx)("optgroup", {
                label: n.label,
                children: n.options.map(z)
              }, "group-".concat(e))
            }))]
          }), (0, a.jsx)("i", {
            className: "bx bx-chevron-down select-chevron",
            "aria-hidden": "true"
          }), l && (0, a.jsxs)(p.ar, {
            htmlFor: C,
            children: [l, k && (0, a.jsx)("span", {
              className: "required",
              children: "*"
            })]
          }), L && (0, a.jsx)(p.BD, {
            children: w
          })]
        })
      },
      x = (0, o.forwardRef)(b);
    e.Z = (0, o.memo)(x, (function() {
      for (var n = arguments.length, e = new Array(n), t = 0; t < n; t++)
        e[t] = arguments[t];
      return d.wy.apply(void 0, (0, r.Z)(e).concat([["options", "value", "disabled", "isOptionDisabled", "className",
        "label", "onChange", "afterChange", "errorMessage"]]))
    }))
  },
  511936: function(n, e, t) {
    t.d(e, {
      BD: function() {
        return g
      },
      Nm: function() {
        return b
      },
      SD: function() {
        return f
      },
      WV: function() {
        return m
      },
      ar: function() {
        return p
      }
    });
    var i = t(307297),
      s = t(68777),
      r = t(280146),
      a = t(779558),
      o = t(496887);
    function l() {
      var n = (0, i.Z)(["\n  position: absolute;\n  top: 50%;\n  left: 16px;\n  right: 36px;\n  height: 27px;\n  line-height: 27px;\n  transform: translateY(-50%);\n  font-size: 16px;\n  color: ",
        ";\n  transition: 0.15s;\n  pointer-events: none;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  z-index: 1;\n  .required {\n    color: ",
        ";\n  }\n"]);
      return l = function() {
        return n
      },
        n
    }
    function c() {
      var n = (0, i.Z)(["\n  position: relative;\n  width: 100%;\n  &.disabled {\n    opacity: 0.5;\n    &:before {\n      content: '';\n      ",
        "\n      z-index: 1;\n      cursor: not-allowed;\n    }\n  }\n  &.filled ", ", &.focused ",
        " {\n    font-size: 12px;\n    top: 0;\n    transform: translateY(0);\n  }\n  * {\n    ", "\n  }\n"]);
      return c = function() {
        return n
      },
        n
    }
    function h() {
      var n = (0, i.Z)(["\n  position: absolute;\n  color: ", ";\n  font-size: 10px;\n  top: 100%;\n"]);
      return h = function() {
        return n
      },
        n
    }
    function u() {
      var n = (0, i.Z)(["\n  display: block;\n  width: 100%;\n  height: 56px;\n  margin: 0;\n  /* 56 - 26 - 6 - 2 (borders) leaves 22px, a full line: with 8px at the bottom the line box\n     was 20px and overflow cut the descenders of g, y and p. */\n  padding: 26px 40px 6px 16px;\n  border: 1px solid ",
        ";\n  border-radius: 8px;\n  background: ", ";\n  color: ",
        ";\n  font: inherit;\n  font-size: 16px;\n  line-height: 22px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;\n  appearance: none;\n  -webkit-appearance: none;\n  transition: border-color 0.15s;\n  &:hover {\n    border-color: ",
        ";\n  }\n  &:focus {\n    outline: none;\n    border-color: ", ";\n    box-shadow: 0 0 0 2px ",
        ";\n  }\n  &.error {\n    border-color: ",
        ";\n  }\n  &:disabled {\n    cursor: not-allowed;\n  }\n  /* react-select's indicator colours: grey, darker on hover, darkest while focused. */\n  & + .select-chevron {\n    position: absolute;\n    top: 50%;\n    right: 10px;\n    transform: translateY(-50%);\n    font-size: 22px;\n    color: hsl(0, 0%, 80%);\n    pointer-events: none;\n  }\n  &:hover + .select-chevron {\n    color: hsl(0, 0%, 60%);\n  }\n  &:focus + .select-chevron {\n    color: hsl(0, 0%, 40%);\n  }\n"]);
      return u = function() {
        return n
      },
        n
    }
    function d() {
      var n = (0, i.Z)(["\n  height: 56px;\n  border: 1px solid ", ";\n  border-radius: 8px;\n  background: ", ";\n"]);
      return d = function() {
        return n
      },
        n
    }
    var p = s.default.label.withConfig({
      componentId: "sc-8ef3bfe7-0"
    })(l(), (function(n) {
      return n.theme.colors.font3
    }), (function(n) {
      return n.theme.colors.red
    })),
      f = s.default.div.withConfig({
        componentId: "sc-8ef3bfe7-1"
      })(c(), (0, o.v8)(), p, p, r.EZ),
      g = s.default.div.withConfig({
        componentId: "sc-8ef3bfe7-2"
      })(h(), (function(n) {
        return n.theme.colors.red
      })),
      m = s.default.select.withConfig({
        componentId: "sc-8ef3bfe7-3"
      })(u(), (function(n) {
        return n.theme.colors.border
      }), (function(n) {
        return n.theme.colors.background2
      }), (function(n) {
        return n.theme.colors.font
      }), (function(n) {
        return n.theme.colors.gray
      }), (function(n) {
        return n.theme.colors.blue
      }), (function(n) {
        return (0, a.m4)(n.theme.colors.blue, .1)
      }), (function(n) {
        return n.theme.colors.red
      })),
      b = s.default.div.withConfig({
        componentId: "sc-8ef3bfe7-4"
      })(d(), (function(n) {
        return n.theme.colors.border
      }), (function(n) {
        return n.theme.colors.background2
      }))
  },
  55073: function(n, e, t) {
    var i = t(785893),
      s = t(667294),
      r = t(294184),
      a = t.n(r),
      o = t(687484),
      l = t(378306),
      c = 0;
    e.Z = function(n) {
      var e = n.text,
        t = n.className,
        r = n.onClick,
        h = (0, l.Z)(),
        u = (0, s.useState)((function() {
          return "info-tip-".concat(c += 1)
        }))[0];
      return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)("i", {
          "data-tip": e,
          "data-for": h ? u : void 0,
          "data-place": "top",
          "data-effect": "solid",
          "data-multiline": !0,
          className: a()("info-icon", "bx", "bx-info-circle", t),
          onClick: r,
          role: "img",
          "aria-label": "string" === typeof e ? e : void 0
        }), h && (0, i.jsx)(o.Z, {
          id: u
        })]
      })
    }
  },
  378306: function(n, e, t) {
    var i = t(667294);
    e.Z = function() {
      var n = (0, i.useState)(!1),
        e = n[0],
        t = n[1];
      return (0, i.useEffect)((function() {
        return t(!0)
      }), []),
        e
    }
  },
  582030: function(n, e, t) {
    t.d(e, {
      T: function() {
        return a
      }
    });
    var i = t(87864),
      s = t(832705),
      r = function(n) {
        var e = document.createElement("textarea");
        e.value = n,
          e.style.top = "0",
          e.style.left = "0",
          e.style.position = "fixed",
          document.body.appendChild(e),
          e.focus(),
          e.select();
        try {
          document.execCommand("copy") ? (0, i.x9)(s.Vp) : (0, i._N)(s.vU)
        } catch (t) {
          (0, i._N)(s.vU)
        }
        document.body.removeChild(e)
      },
      a = function(n) {
        var e = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        n ? navigator.clipboard ? navigator.clipboard.writeText(n).then((function() {
          e && (0, i.x9)(s.Vp)
        }), (function() {
          return (0, i._N)(s.vU)
        })) : r(n) : (0, i.L6)(s.cS)
      }
  },
  909283: function(n, e, t) {
    t.d(e, {
      A: function() {
        return L
      },
      YR: function() {
        return P
      },
      R8: function() {
        return S
      },
      rg: function() {
        return T
      }
    });
    var i = t(10253),
      s = t(785893),
      r = t(294184),
      a = t.n(r),
      o = t(626042),
      l = t(999534),
      c = t(667294),
      h = [48, 47],
      u = {
        v8: {
          kind: "front",
          angle: 45,
          layers: 4,
          pins: [0, 90, 180, 270]
        },
        "flat-plane-v8": {
          kind: "front",
          angle: 45,
          layers: 4,
          pins: [0, 180]
        },
        v10: {
          kind: "front",
          angle: 45,
          layers: 5,
          pins: [0, 72, 144, 216, 288]
        },
        v6: {
          kind: "front",
          angle: 30,
          layers: 3,
          pins: [0, 120, 240]
        },
        "v6-turbo": {
          kind: "front",
          angle: 45,
          layers: 3,
          pins: [0, 120, 240],
          turbo: !0
        },
        v12: {
          kind: "front",
          angle: 30,
          layers: 6,
          pins: [0, 120, 240]
        },
        w16: {
          kind: "front",
          banks: [-52.5, -37.5, 37.5, 52.5],
          layers: 2,
          pins: [0, 90, 180, 270],
          turbo: !0,
          narrow: !0
        },
        "inline-3": {
          kind: "inline",
          firing: [1, 2, 3],
          turbo: !0
        },
        "inline-5": {
          kind: "inline",
          firing: [1, 2, 4, 5, 3],
          turbo: !0
        },
        "jdm-i6": {
          kind: "inline",
          firing: [1, 5, 3, 6, 2, 4],
          turbo: 2
        },
        "inline-6": {
          kind: "inline",
          firing: [1, 5, 3, 6, 2, 4],
          turbo: !0
        },
        "inline-4": {
          kind: "inline",
          firing: [1, 3, 4, 2]
        },
        boxer: {
          kind: "front",
          angle: 90,
          layers: 2,
          pins: [0, 180],
          boxer: !0,
          turbo: !0
        },
        "flat-6": {
          kind: "front",
          angle: 90,
          layers: 3,
          pins: [0, 120, 240],
          boxer: !0
        },
        rotary: {
          kind: "rotary",
          rotors: 2
        },
        "three-rotor": {
          kind: "rotary",
          rotors: 3
        },
        "v-twin": {
          kind: "front",
          angle: 22.5,
          layers: 1,
          pins: [0]
        },
        diesel: {
          kind: "inline",
          firing: [1, 5, 3, 6, 2, 4],
          turbo: !0,
          tall: !0
        },
        "moto-single": {
          kind: "inline",
          firing: [1]
        },
        "moto-twin-360": {
          kind: "inline",
          firing: [1, 2],
          angles: [0, 360]
        },
        "moto-twin-270": {
          kind: "inline",
          firing: [1, 2],
          angles: [0, 270]
        },
        "moto-vtwin-45": {
          kind: "front",
          angle: 22.5,
          layers: 1,
          pins: [0]
        },
        "moto-vtwin-90": {
          kind: "front",
          angle: 45,
          layers: 1,
          pins: [0]
        },
        "moto-triple": {
          kind: "inline",
          firing: [1, 2, 3],
          angles: [0, 240, 480]
        },
        "moto-i4": {
          kind: "inline",
          firing: [1, 2, 4, 3]
        },
        "moto-cp-i4": {
          kind: "inline",
          firing: [1, 3, 2, 4],
          angles: [0, 450, 270, 540]
        },
        "moto-v4": {
          kind: "front",
          angle: 45,
          layers: 2,
          pins: [0, 70]
        },
        "moto-2t": {
          kind: "inline",
          firing: [1],
          angles: [0],
          chamber: !0
        }
      },
      d = function(n) {
        var e = n.ph,
          t = (0, l.Z)(n, ["ph"]);
        return (0, s.jsx)("rect", (0, o.Z)({
          className: "es-piston",
          style: {
            "--ph": "".concat(e, "deg")
          },
          rx: "1"
        }, t))
      },
      p = function(n) {
        var e = n.x,
          t = n.y;
        return (0, s.jsxs)("g", {
          className: "es-turbo",
          children: [(0, s.jsx)("path", {
            className: "f",
            d: "M".concat(e, " ").concat(t - 5.5, "h6.5v3.5h-2.2")
          }), (0, s.jsx)("circle", {
            className: "f",
            cx: e,
            cy: t,
            r: "5.5"
          }), (0, s.jsx)("circle", {
            cx: e,
            cy: t,
            r: "2"
          })]
        })
      },
      f = function(n) {
        for (var e = function(n) {
          b.forEach((function(e) {
            var t = (0, i.Z)(e, 2),
              s = t[0],
              r = t[1];
            return w.push(v(s, r, n))
          }))
        }, t = n.angle, r = n.banks, a = n.layers, o = n.pins, l = n.boxer, c = n.turbo, u = n.narrow, f = (0, i.Z)(h, 2),
          g = f[0], m = f[1], b = (r || [-t, t]).map((function(n) {
            return [n, l ? -90 : n]
          })), x = u ? 4.5 : 7, v = function(n, e, t) {
            var i = 0 === t;
            return (0, s.jsxs)("g", {
              className: i ? void 0 : "back",
              transform: "translate(".concat(1.7 * t, " ").concat(1.5 * -t, ") rotate(").concat(n, " ").concat(g, " ").concat(m,
                ")"),
              children: [(0, s.jsx)("rect", {
                className: "f",
                x: g - x,
                y: m - 35,
                width: 2 * x,
                height: "21",
                rx: "1.5"
              }), i && (0, s.jsx)(d, {
                ph: e,
                x: g - x + 1.5,
                y: m - 33,
                width: 2 * x - 3,
                height: "6"
              }), (0, s.jsx)("rect", {
                className: "f",
                x: g - x - 1.5,
                y: m - 40,
                width: 2 * x + 3,
                height: "5",
                rx: "1.5"
              }), (0, s.jsx)("path", {
                d: "M".concat(g, " ").concat(m - 40, "v-2.5")
              })]
            }, "".concat(n, "-").concat(t))
          }, w = [], k = a - 1; k >= 0; k -= 1)
          e(k);
        return (0, s.jsxs)(s.Fragment, {
          children: [c && (0, s.jsx)(p, {
            x: g,
            y: 18
          }), w, (0, s.jsx)("circle", {
            className: "f",
            cx: g,
            cy: m,
            r: "15"
          }), (0, s.jsxs)("g", {
            className: "es-crank",
            children: [(0, s.jsx)("circle", {
              cx: g,
              cy: m,
              r: "7"
            }), o.map((function(n) {
              return (0, s.jsx)("circle", {
                className: "es-pin",
                cx: g + 4.4 * Math.sin(n * Math.PI / 180),
                cy: m - 4.4 * Math.cos(n * Math.PI / 180),
                r: "1.6"
              }, n)
            }))]
          })]
        })
      },
      g = function(n) {
        var e = n.firing,
          t = n.angles,
          i = n.turbo,
          r = n.tall,
          a = n.chamber,
          o = e.length,
          l = o >= 6 ? 11 : 13,
          c = o * l,
          h = 48 - c / 2 - (i ? 4 : 0) - (a ? 18 : 0),
          u = Array(o);
        e.forEach((function(n, e) {
          u[n - 1] = 720 / o * e % 360
        })),
          t && t.forEach((function(n, e) {
            return u[e] = n % 360
          }));
        var f = r ? [3, 9] : [6, 6];
        return (0, s.jsxs)(s.Fragment, {
          children: [i && (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsx)("path", {
              d: "M".concat(h + c + 2, " 15h3")
            }), (0, s.jsx)(p, {
              x: h + c + 10,
              y: 17
            }), 2 === i && (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsx)("path", {
                d: "M".concat(h + c + 2, " 30h3")
              }), (0, s.jsx)(p, {
                x: h + c + 10,
                y: 32
              })]
            })]
          }), u.map((function(n, e) {
            return (0, s.jsxs)("g", {
              children: [(0, s.jsx)("rect", {
                className: "f",
                x: h + e * l + 1,
                y: "12",
                width: l - 2,
                height: "22",
                rx: "1"
              }), (0, s.jsx)(d, {
                ph: n,
                x: h + e * l + 2,
                y: "13",
                width: l - 4,
                height: "6"
              })]
            }, e)
          })), (0, s.jsx)("rect", {
            className: "f",
            x: h - 2,
            y: f[0],
            width: c + 4,
            height: f[1],
            rx: "2"
          }), r && u.map((function(n, e) {
            return (0, s.jsx)("path", {
              d: "M".concat(h + e * l + l / 2, " ").concat(f[0], "v-2.5")
            }, e)
          })), (0, s.jsx)("rect", {
            className: "f",
            x: h - 4,
            y: "34",
            width: c + 8,
            height: r ? 14 : 12,
            rx: "2"
          }), (0, s.jsx)("path", {
            d: "M".concat(h - 7, " 40h3")
          }), (0, s.jsx)("rect", {
            className: "f",
            x: h + 4,
            y: r ? 48 : 46,
            width: c - 8,
            height: "6",
            rx: "2"
          }), a && (0, s.jsx)("path", {
            className: "f",
            d: "M".concat(h + c + 4, " 22c8 0 10-4 18-4h10c6 0 8 3 12 3v6c-4 0-6 3-12 3h-10c-8 0-10-4-18-4z")
          })]
        })
      },
      m = function(n, e, t, i) {
        for (var s = [], r = 0; r < 96; r += 1) {
          var a = r / 96 * Math.PI * 2;
          s.push("".concat((n + i * Math.cos(3 * a) + t * Math.cos(a)).toFixed(2), " ").concat((e + i * Math.sin(3 * a) + t * Math.sin(a)).toFixed(2)))
        }
        return "M".concat(s.join("L"), "Z")
      },
      b = function(n, e, t) {
        var s = [0, 120, 240].map((function(i) {
          return [n + t * Math.cos(i * Math.PI / 180), e + t * Math.sin(i * Math.PI / 180)]
        })),
          r = function(n) {
            var e = (0, i.Z)(n, 2),
              s = e[0],
              r = e[1];
            return "A".concat(1.9 * t, " ").concat(1.9 * t, " 0 0 1 ").concat(s.toFixed(2), " ").concat(r.toFixed(2))
          };
        return "M".concat(s[0][0], " ").concat(s[0][1]).concat(r(s[1])).concat(r(s[2])).concat(r(s[0]), "Z")
      },
      x = function(n) {
        var e = n.rotors;
        return (0, s.jsxs)(s.Fragment, {
          children: [Array.from({
            length: e - 1
          }, (function(n, t) {
            return e - 1 - t
          })).map((function(n) {
            return (0, s.jsxs)("g", {
              className: "back",
              transform: "translate(".concat(6 * n, " ").concat(-5 * n, ")"),
              children: [(0, s.jsx)("path", {
                className: "f",
                d: m(48, 36, 20, 3)
              }), (0, s.jsx)("path", {
                d: b(51, 36, 18)
              })]
            }, n)
          })), (0, s.jsx)("path", {
            className: "f",
            d: m(48, 36, 20, 3)
          }), (0, s.jsx)("path", {
            d: "M48 52v3M44 52.5l-1 2.8"
          }), (0, s.jsxs)("g", {
            className: "es-rotor",
            children: [(0, s.jsx)("path", {
              className: "f",
              d: b(48, 36, 18)
            }), (0, s.jsx)("circle", {
              cx: "48",
              cy: "36",
              r: "6"
            })]
          }), (0, s.jsx)("circle", {
            className: "es-pin",
            cx: "48",
            cy: "36",
            r: "2.2"
          })]
        })
      },
      v = (0, c.forwardRef)((function(n, e) {
        var t = n.id,
          i = u[t];
        return i ? (0, s.jsxs)("svg", {
          ref: e,
          className: "es-art",
          viewBox: "0 0 96 64",
          "aria-hidden": "true",
          focusable: "false",
          children: ["front" === i.kind && (0, s.jsx)(f, (0, o.Z)({}, i)), "inline" === i.kind && (0, s.jsx)(g, (0, o.Z)({},
            i)), "rotary" === i.kind && (0, s.jsx)(x, (0, o.Z)({}, i))]
        }) : null
      }));
    v.displayName = "EngineArt";
    var w = v,
      k = t(639421),
      y = t(513096),
      j = [["rev", "Rev", "Rev in neutral, standing still"], ["auto", "Auto",
        "Drive with an automatic gearbox that shifts by itself"], ["manual", "Manual",
          "Drive and shift yourself with the gear lever (Q and E)"]],
      M = {
        rev: "Hold the pedal to rev, let go to hear it crackle.",
        auto: "Hold the gas to pull away; the gearbox shifts by itself.",
        manual: "Tap + or \u2212 on the gear lever, or press E and Q."
      },
      A = [["kmh", "km/h", !1, "Speed in kilometres per hour"], ["mph", "mph", !0, "Speed in miles per hour"]],
      T = function(n) {
        var e = n.label,
          t = n.short,
          r = n.options,
          o = n.value,
          l = n.onChange,
          c = n.tips,
          h = n.disabled;
        return (0, s.jsxs)("div", {
          className: "es-field",
          children: [(t || e) && (0, s.jsx)("span", {
            className: "es-field-label",
            children: t || e
          }), (0, s.jsx)("div", {
            className: "es-seg",
            role: "radiogroup",
            "aria-label": e,
            children: r.map((function(n, e) {
              var t = (0, i.Z)(n, 2),
                r = t[0],
                u = t[1];
              return (0, s.jsx)("button", {
                type: "button",
                role: "radio",
                "aria-checked": o === r,
                className: a()({
                  "is-active": o === r
                }),
                disabled: h,
                onClick: function() {
                  return l(r)
                },
                "data-tip": c ? c[e] : void 0,
                children: u
              }, r)
            }))
          })]
        })
      },
      N = function(n) {
        var e = n.currentTarget.firstChild.getBoundingClientRect(),
          t = (n.clientY - e.top) / e.height;
        return Math.max(.1, Math.min(1, (1 - t) / .85))
      },
      R = function(n) {
        var e = n.kind,
          t = n.className,
          i = n.down,
          r = n.amount,
          o = void 0 === r ? 1 : r,
          l = n.onPress,
          c = n.onMove,
          h = n.onRelease,
          u = n.label,
          d = n.keyHint,
          p = n.tip;
        return (0, s.jsxs)("button", {
          type: "button",
          className: a()("es-pedal", "is-".concat(e), t, {
            "is-down": i
          }),
          style: {
            "--p": o
          },
          "aria-label": p,
          "aria-pressed": i,
          "data-tip": p,
          onPointerDown: function(n) {
            var e,
              t;
            n.button > 0 || (n.preventDefault(), null === (t = (e = n.currentTarget).setPointerCapture) || void 0 === t ||
              t.call(e, n.pointerId), l(N(n)))
          },
          onPointerMove: function(n) {
            if (c)
              if (i)
                c(N(n));
              else if ("mouse" === n.pointerType) {
                var e = N(n);
                n.currentTarget.style.setProperty("--aim", e),
                  n.currentTarget.style.setProperty("--aim-pct", Math.round(100 * e))
              }
          },
          onPointerUp: h,
          onPointerCancel: h,
          onLostPointerCapture: h,
          onContextMenu: function(n) {
            return n.preventDefault()
          },
          children: [(0, s.jsx)("span", {
            className: "es-pedal-plate",
            children: (0, s.jsx)("span", {
              className: "es-pedal-pad",
              children: c && (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsx)("span", {
                  className: "es-pedal-fill"
                }), (0, s.jsx)("span", {
                  className: "es-pedal-aim"
                })]
              })
            })
          }), (0, s.jsxs)("span", {
            className: "es-pedal-label",
            children: [u, " ", c ? (0, s.jsxs)("span", {
              className: "es-pedal-slot",
              children: [(0, s.jsxs)("b", {
                className: a()({
                  "is-on": i
                }),
                "aria-hidden": !i,
                children: [Math.round(100 * o), "%"]
              }), (0, s.jsx)("kbd", {
                className: a()({
                  "is-off": i
                }),
                children: d
              })]
            }) : (0, s.jsx)("kbd", {
              children: d
            })]
          })]
        })
      },
      C = function(n) {
        var e = n.gear,
          t = n.kick,
          i = n.onShift,
          r = n.paddles,
          o = function(n, e, t, r) {
            return (0, s.jsxs)("button", {
              type: "button",
              className: a()("es-lever-half", n > 0 ? "is-up" : "is-down"),
              onPointerDown: function(e) {
                e.button > 0 || (e.preventDefault(), i(n))
              },
              onClick: function(e) {
                return 0 === e.detail && i(n)
              },
              "aria-label": n > 0 ? "Shift up" : "Shift down",
              "data-tip": r,
              children: [(0, s.jsx)("span", {
                children: e
              }), (0, s.jsx)("kbd", {
                children: t
              })]
            })
          };
        return (0, s.jsxs)("div", {
          className: a()("es-lever", {
            "is-up": t > 0,
            "is-down": t < 0,
            "is-paddles": r
          }),
          role: "group",
          "aria-label": r ? "Shift paddles" : "Gear lever",
          children: [(0, s.jsxs)("span", {
            className: "es-lever-gate",
            children: [o(1, "+", "E", "Shift up: E or right arrow"), o(-1, "\u2212", "Q", "Shift down: Q or left arrow"),
              (0, s.jsx)("span", {
                className: "es-lever-slot",
                "aria-hidden": "true"
              }), (0, s.jsx)("span", {
                className: "es-lever-knob",
                "aria-hidden": "true",
                children: e
              })]
          }), (0, s.jsx)("span", {
            className: "es-pedal-label",
            children: r ? "Paddles" : "Gear"
          })]
        })
      },
      L = function(n) {
        var e = n.sim,
          t = n.hints,
          r = void 0 === t ? M : t,
          o = n.modes,
          l = void 0 === o ? j : o,
          c = n.paddles,
          h = n.bike,
          u = n.title,
          d = n.display,
          p = n.children,
          f = e.engine,
          g = e.view,
          m = e.mode,
          b = e.mph,
          x = e.refs,
          v = e.gearLabel,
          w = g.running,
          T = g.cranking,
          N = g.cut,
          L = g.launch,
          S = r[m];
        return e.scripting ? S = "Playing a scripted run\u2026" : T ? S = "Cranking\u2026" : w ? L && (S = "Launch control: revs held. Let go of the brake to launch.") : S = h ? "Engine off. Hold the throttle grip (higher on it is more throttle) or press Start." : "Engine off. Hold the gas pedal (higher on it is more gas) or press Start.",
          (0, s.jsxs)("div", {
            className: a()("es-panel", {
              "is-cut": N,
              "is-off": !w && !T
            }),
            ref: x.panel,
            children: [!d && (0, s.jsx)("div", {
              className: "es-lights",
              ref: x.lights,
              "aria-hidden": "true",
              children: Array.from({
                length: y.BB
              }, (function(n, e) {
                return (0, s.jsx)("span", {
                  className: e < 4 ? "g" : e < 8 ? "y" : "r"
                }, e)
              }))
            }), (0, s.jsxs)("div", {
              className: "es-main",
              children: [d ? (0, s.jsxs)("div", {
                className: "es-display",
                children: [d, (0, s.jsx)("p", {
                  className: "es-status",
                  "aria-live": "polite",
                  children: S
                })]
              }) : (0, s.jsxs)(s.Fragment, {
                children: [(0, s.jsx)("div", {
                  className: "es-gauge",
                  children: (0, s.jsx)(k.Z, {
                    max: (0, y.Cu)(f),
                    redline: f.redline,
                    rpmRef: x.rpm,
                    ref: x.needle
                  }, f.id)
                }), (0, s.jsxs)("div", {
                  className: "es-info",
                  children: [(0, s.jsx)("div", {
                    className: "es-name",
                    children: u || f.name
                  }), (0, s.jsxs)("div", {
                    className: "es-layout",
                    children: [f.layout, " \xb7 ", (0, s.jsx)("span", {
                      children: f.firing
                    })]
                  }), (0, s.jsxs)("div", {
                    className: "es-readouts",
                    children: [(0, s.jsxs)("div", {
                      className: "es-read es-gear",
                      children: [(0, s.jsx)("span", {
                        children: "Gear"
                      }), (0, s.jsx)("b", {
                        children: v
                      })]
                    }), (0, s.jsxs)("div", {
                      className: "es-read",
                      children: [(0, s.jsx)("span", {
                        children: "Speed"
                      }), (0, s.jsx)("b", {
                        ref: x.speed,
                        children: "0"
                      }), (0, s.jsx)("small", {
                        children: b ? "mph" : "km/h"
                      })]
                    }), (0, s.jsxs)("div", {
                      className: "es-read",
                      children: [(0, s.jsx)("span", {
                        children: "Firing"
                      }), (0, s.jsx)("b", {
                        ref: x.firing,
                        children: "0"
                      }), (0, s.jsx)("small", {
                        children: "Hz"
                      })]
                    })]
                  }), (0, s.jsxs)("div", {
                    className: "es-meter",
                    children: [(0, s.jsx)("span", {
                      children: "Throttle"
                    }), (0, s.jsx)("i", {
                      children: (0, s.jsx)("em", {
                        ref: x.throttle
                      })
                    })]
                  }), f.turbo ? (0, s.jsxs)("div", {
                    className: "es-meter",
                    children: [(0, s.jsx)("span", {
                      children: "Boost"
                    }), (0, s.jsx)("i", {
                      children: (0, s.jsx)("em", {
                        ref: x.boost,
                        className: "is-boost"
                      })
                    })]
                  }) : null, (0, s.jsx)("p", {
                    className: "es-status",
                    "aria-live": "polite",
                    children: S
                  })]
                })]
              }), (0, s.jsxs)("div", {
                className: "es-pedals",
                children: ["manual" === m && (0, s.jsx)(C, {
                  gear: v,
                  kick: e.kick,
                  onShift: e.shiftLever,
                  paddles: c
                }), h && "manual" === m && (0, s.jsx)(R, {
                  kind: "brake",
                  className: "is-clutch",
                  down: e.clutchDown,
                  onPress: e.pressClutch,
                  onRelease: e.releaseClutch,
                  label: "Clutch",
                  keyHint: "C",
                  tip: "Clutch: hold to rev free of the wheel, let go with the revs up to launch. Or hold C"
                }), "rev" !== m && (0, s.jsx)(R, {
                  kind: "brake",
                  down: e.brakeDown,
                  onPress: e.pressBrake,
                  onRelease: e.releaseBrake,
                  label: "Brake",
                  keyHint: "S",
                  tip: "Brake: hold, or hold S"
                }), (0, s.jsx)(R, {
                  kind: "gas",
                  className: h ? "is-grip" : void 0,
                  down: e.gasDown,
                  amount: e.gasAmount,
                  onPress: e.pressGas,
                  onMove: e.moveGas,
                  onRelease: e.releaseGas,
                  label: h ? "Throttle" : "Gas",
                  keyHint: "W",
                  tip: h ? "Throttle: hold to twist it open. Press higher for more, lower for less. Or hold W" : "Gas: hold to rev. Press higher for more gas, lower for less. Or hold W"
                })]
              })]
            }), (0, s.jsxs)("div", {
              className: "es-bar",
              children: [(0, s.jsxs)("button", {
                type: "button",
                className: a()("es-ignition", {
                  "is-on": w || T
                }),
                onClick: e.toggleIgnition,
                "data-tip": w || T ? "Stop the engine (I)" : "Start the engine (I)",
                children: [(0, s.jsx)("i", {
                  className: "bx bx-key"
                }), w || T ? "Stop" : "Start"]
              }), p, (0, s.jsx)("div", {
                className: "es-modes",
                role: "radiogroup",
                "aria-label": "Gearbox",
                children: l.map((function(n) {
                  var t = (0, i.Z)(n, 3),
                    r = t[0],
                    o = t[1],
                    l = t[2];
                  return (0, s.jsx)("button", {
                    type: "button",
                    role: "radio",
                    "aria-checked": m === r,
                    className: a()({
                      "is-active": m === r
                    }),
                    onClick: function() {
                      return e.chooseMode(r)
                    },
                    "data-tip": l,
                    children: o
                  }, r)
                }))
              }), (0, s.jsx)("div", {
                className: "es-modes es-units",
                role: "radiogroup",
                "aria-label": "Speed unit",
                children: A.map((function(n) {
                  var t = (0, i.Z)(n, 4),
                    r = t[0],
                    o = t[1],
                    l = t[2],
                    c = t[3];
                  return (0, s.jsx)("button", {
                    type: "button",
                    role: "radio",
                    "aria-checked": b === l,
                    className: a()({
                      "is-active": b === l
                    }),
                    onClick: function() {
                      return e.chooseUnits(l)
                    },
                    "data-tip": c,
                    children: o
                  }, r)
                }))
              })]
            })]
          })
      },
      S = function(n) {
        var e = n.engines,
          t = void 0 === e ? "engines" : e,
          i = n.count,
          r = void 0 === i ? 10 : i,
          a = n.gas,
          o = void 0 === a ? "gas" : a,
          l = n.clutch;
        return (0, s.jsxs)("p", {
          className: "es-keys",
          children: [(0, s.jsx)("kbd", {
            children: "W"
          }), " ", (0, s.jsx)("kbd", {
            children: "Space"
          }), " ", o, " \xb7 ", (0, s.jsx)("kbd", {
            children: "S"
          }), " brake \xb7", " ", l && (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsx)("kbd", {
              children: "C"
            }), " clutch \xb7", " "]
          }), (0, s.jsx)("kbd", {
            children: "Q"
          }), " ", (0, s.jsx)("kbd", {
            children: "E"
          }), " shift \xb7 ", (0, s.jsx)("kbd", {
            children: "1"
          }), "\u2013", (0, s.jsx)("kbd", {
            children: r >= 10 ? 0 : r
          }), " ", (0, s.jsx)("kbd", {
            children: "["
          }), " ", (0, s.jsx)("kbd", {
            children: "]"
          }), " ", t, " \xb7 ", (0, s.jsx)("kbd", {
            children: "I"
          }), " start/stop \xb7 ", (0, s.jsx)("kbd", {
            children: "R"
          }), " record"]
        })
      },
      B = function(n) {
        return 360 !== n.cycle || n.bike ? "cyl" : "rotors"
      },
      P = function(n) {
        var e = n.sim,
          t = n.label,
          i = void 0 === t ? "Engine" : t,
          r = n.sub,
          o = n.className,
          l = n.art;
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)("div", {
            className: a()("es-engines", o),
            role: "radiogroup",
            "aria-label": i,
            children: e.engines.map((function(n, t) {
              return (0, s.jsxs)("button", {
                type: "button",
                role: "radio",
                "aria-checked": n.id === e.engineId,
                className: a()("es-engine", {
                  "is-active": n.id === e.engineId
                }),
                onClick: function() {
                  return e.selectEngine(n.id)
                },
                title: n.blurb,
                children: [l ? l(n) : (0, s.jsx)(w, {
                  id: n.art || n.id,
                  ref: n.id === e.engineId ? e.refs.art : void 0
                }), (0, s.jsx)("span", {
                  className: "es-engine-name",
                  children: n.name
                }), (0, s.jsx)("span", {
                  className: "es-engine-sub",
                  children: r ? r(n) : "".concat(n.cylinders, " ").concat(B(n), " \xb7 ").concat((n.redline / 1e3).toFixed(1),
                    "k rpm")
                }), t < 10 && (0, s.jsx)("kbd", {
                  children: (t + 1) % 10
                })]
              }, n.id)
            }))
          }), (0, s.jsx)("p", {
            className: "es-blurb",
            children: e.engine.blurb
          })]
        })
      }
  },
  567895: function(n, e, t) {
    t.d(e, {
      XJ: function() {
        return C
      },
      zt: function() {
        return j
      },
      KN: function() {
        return B
      },
      $x: function() {
        return A
      }
    });
    var i = t(147568),
      s = t(10253),
      r = t(180342),
      a = t(570655),
      o = t(785893),
      l = t(667294),
      c = t(294184),
      h = t.n(c),
      u = t(4590),
      d = t(52399),
      p = t(835913),
      f = t(365729),
      g = t(611966),
      m = t(909283),
      b = function(n) {
        var e = n.channels,
          t = n.sampleRate,
          i = e[0].length,
          s = e.length,
          a = new ArrayBuffer(44 + i * s * 2),
          o = new DataView(a),
          l = function(n, e) {
            return (0, r.Z)(e).forEach((function(e, t) {
              return o.setUint8(n + t, e.charCodeAt(0))
            }))
          };
        l(0, "RIFF"),
          o.setUint32(4, 36 + i * s * 2, !0),
          l(8, "WAVE"),
          l(12, "fmt "),
          o.setUint32(16, 16, !0),
          o.setUint16(20, 1, !0),
          o.setUint16(22, s, !0),
          o.setUint32(24, t, !0),
          o.setUint32(28, t * s * 2, !0),
          o.setUint16(32, 2 * s, !0),
          o.setUint16(34, 16, !0),
          l(36, "data"),
          o.setUint32(40, i * s * 2, !0);
        for (var c = 44, h = 0; h < i; h += 1)
          for (var u = 0; u < s; u += 1) {
            var d = Math.max(-1, Math.min(1, e[u][h]));
            o.setInt16(c, d < 0 ? 32768 * d : 32767 * d, !0),
              c += 2
          }
        return new Blob([a], {
          type: "audio/wav"
        })
      },
      x = [8e3, 11025, 12e3, 16e3, 22050, 24e3, 32e3, 44100, 48e3],
      v = function() {
        var n = (0, i.Z)((function(n) {
          var e,
            i,
            r,
            o,
            l,
            c,
            h,
            u,
            d,
            p,
            f,
            g;
          return (0, a.__generator)(this, (function(a) {
            switch (a.label) {
              case 0:
                return [4, t.e(48281).then(t.bind(t, 108222))];
              case 1:
                e = a.sent().Mp3Encoder,
                  i = x.includes(n.sampleRate) ? n : function(n, e) {
                    var t = n.sampleRate / e,
                      i = Math.floor(n.channels[0].length / t);
                    return {
                      channels: n.channels.map((function(n) {
                        for (var e = new Float32Array(i), s = 0; s < i; s += 1) {
                          var r = s * t,
                            a = Math.floor(r),
                            o = r - a;
                          e[s] = n[a] + ((n[a + 1] || 0) - n[a]) * o
                        }
                        return e
                      })),
                      sampleRate: e
                    }
                  }(n, 48e3),
                  r = new e(2, i.sampleRate, 192),
                  o = function(n) {
                    for (var e = new Int16Array(n.length), t = 0; t < n.length; t += 1)
                      e[t] = 32767 * Math.max(-1, Math.min(1, n[t]));
                    return e
                  },
                  l = (0, s.Z)(i.channels.map(o), 2),
                  c = l[0],
                  h = l[1],
                  u = [],
                  d = 73728,
                  p = 0,
                  a.label = 2;
              case 2:
                return p < c.length ? ((f = r.encodeBuffer(c.subarray(p, p + d), h.subarray(p, p + d))).length && u.push(new Uint8Array(f)),
                  [4, new Promise((function(n) {
                    return setTimeout(n, 0)
                  }))]) : [3, 5];
              case 3:
                a.sent(),
                  a.label = 4;
              case 4:
                return p += d,
                  [3, 2];
              case 5:
                return (g = r.flush()).length && u.push(new Uint8Array(g)),
                  [2, new Blob(u, {
                    type: "audio/mpeg"
                  })]
            }
          }))
        }));
        return function(e) {
          return n.apply(this, arguments)
        }
      }(),
      w = t(513096),
      k = [["launch", "Launch control",
        "Two-step limiter. In Rev it holds launch revs with bangs. Driving, hold the brake and the gas from a stop, then let go of the brake."],
        ["antilag", "Anti-lag",
          "Turbo engines: fuel burns in the exhaust off throttle, so the turbo stays spooled and the exhaust bangs."], ["sc",
            "Supercharger",
            "Engines without a turbo: a belt-driven blower adds power and a whine that rises with the revs."], ["whine",
              "Straight-cut gears", "A race gearbox: gear whine that rises with road speed."], ["chain", "Chain whine",
                "Motorcycles: the drive chain sings with road speed and rattles harder under power and on a lift."], ["jake",
                  "Engine brake", "Diesel: the jake brake barks and slows the truck when you lift."], ["blown",
                    "Blown diffuser",
                    "2010\u20132011 V8: the engine keeps firing off throttle to blow exhaust over the diffuser, a crackling, off-beat overrun."]],
      y = [["0", "Off"], ["1", "On"], ["2", "Loud"]],
      j = function(n) {
        var e = n.sim,
          t = n.keys,
          i = void 0 === t ? ["launch", "antilag", "sc", "whine", "jake"] : t,
          r = n.extra,
          a = n.title,
          l = void 0 === a ? "Effects" : a,
          c = k.filter((function(n) {
            var e = (0, s.Z)(n, 1)[0];
            return i.includes(e)
          }));
        return (0, o.jsxs)("section", {
          className: "es-box",
          "aria-label": l,
          children: [(0, o.jsx)("h3", {
            className: "es-box-title",
            children: l
          }), (0, o.jsxs)("div", {
            className: "es-fx",
            children: [c.map((function(n) {
              var t = (0, s.Z)(n, 3),
                i = t[0],
                r = t[1],
                a = t[2],
                l = (0, w.dx)(i, e.engine);
              return (0, o.jsx)(d.Z, {
                compact: !0,
                name: "fx-".concat(i),
                label: r,
                tooltip: l ? a : "".concat(a, " Not on this engine."),
                value: l && e.fx[i],
                disabled: !l,
                tabIndex: l ? void 0 : -1,
                "aria-disabled": !l,
                onChange: function(n) {
                  return l && e.toggleFx(i, n.target.checked)
                }
              }, i)
            })), r]
          }), (0, o.jsx)(m.rg, {
            label: "Pops and crackle on lift-off",
            short: "Pops and crackle",
            options: y,
            value: String(e.pops),
            onChange: function(n) {
              return e.setPops(Number(n))
            }
          })]
        })
      },
      M = function(n) {
        return n ? "".concat(n.toFixed(2), " s") : "\u2013"
      },
      A = function(n) {
        var e = n.sim,
          t = n.toolName,
          s = void 0 === t ? "Engine Sound Simulator" : t,
          r = n.script,
          c = e.view.run,
          d = (0, l.useState)(!1),
          f = d[0],
          g = d[1],
          m = function(n) {
            return e.mph ? "".concat(Math.round(2.23694 * n), " mph") : "".concat(Math.round(3.6 * n), " km/h")
          },
          b = c ? c.state : 0,
          x = c && (c.t100 || c.t60 || c.t402),
          v = "Switch to Auto or Manual and stop: the timer arms itself.";
        1 === b && (v = "Armed. Floor it to start the clock."),
          2 === b && (v = "Timing\u2026 keep your foot down."),
          3 === b && (v = "Quarter mile done. Stop to run again."),
          4 === b && (v = "Run stopped when you braked or lifted. Stop to run again.");
        var w = x ? ["".concat(e.engine.name, ":"), c.t60 ? "0\u201360 mph ".concat(M(c.t60)) : "", c.t100 ? "0\u2013100 km/h ".concat(M(c.t100)) : "",
          c.t402 ? "\xbc mile ".concat(M(c.t402), " at ").concat(m(c.trap)) : ""].filter(Boolean).join(" \xb7 ") : "",
          k = function() {
            var n = (0, i.Z)((function() {
              var n,
                t,
                i,
                s;
              return (0, a.__generator)(this, (function(a) {
                switch (a.label) {
                  case 0:
                    n = e.statusRef.current,
                      t = n ? n.speed : 0,
                      "rev" === e.mode && (e.chooseMode("auto"), e.send({
                        type: "mode",
                        mode: 1
                      })),
                      i = .8 + t / 7,
                      s = e.fx.launch ? [[0, 0, 1], [i, 1, 1], [i + 1.6, 1, 0], [i + 24, 0, 0]] : [[0, 0, 1], [i, 1, 0],
                        [i + 22, 0, 0]],
                      g(!0),
                      a.label = 1;
                  case 1:
                    return a.trys.push([1, 3,, 4]),
                      [4, r ? r(s) : e.playScript(s)];
                  case 2:
                    return a.sent(),
                      [3, 4];
                  case 3:
                    return a.sent(),
                      [3, 4];
                  case 4:
                    return g(!1),
                      [2]
                }
              }))
            }));
            return function() {
              return n.apply(this, arguments)
            }
          }();
        return (0, o.jsxs)("section", {
          className: "es-box",
          "aria-label": "Run timer",
          children: [(0, o.jsx)("h3", {
            className: "es-box-title",
            children: "0\u2013100 and quarter mile"
          }), (0, o.jsxs)("div", {
            className: "es-times",
            children: [(0, o.jsxs)("div", {
              className: h()("es-time", {
                "is-live": 2 === b
              }),
              children: [(0, o.jsx)("span", {
                children: "Clock"
              }), (0, o.jsx)("b", {
                ref: e.refs.runTime,
                children: c && c.t ? c.t.toFixed(1) : "0.0"
              })]
            }), (0, o.jsxs)("div", {
              className: "es-time",
              children: [(0, o.jsx)("span", {
                children: "0\u201360 mph"
              }), (0, o.jsx)("b", {
                children: M(c && c.t60)
              })]
            }), (0, o.jsxs)("div", {
              className: "es-time",
              children: [(0, o.jsx)("span", {
                children: "0\u2013100 km/h"
              }), (0, o.jsx)("b", {
                children: M(c && c.t100)
              })]
            }), (0, o.jsxs)("div", {
              className: "es-time",
              children: [(0, o.jsx)("span", {
                children: "0\u2013200 km/h"
              }), (0, o.jsx)("b", {
                children: M(c && c.t200)
              })]
            }), (0, o.jsxs)("div", {
              className: "es-time",
              children: [(0, o.jsx)("span", {
                children: "\xbc mile"
              }), (0, o.jsx)("b", {
                children: M(c && c.t402)
              }), c && c.trap ? (0, o.jsxs)("small", {
                children: ["at ", m(c.trap)]
              }) : null]
            })]
          }), (0, o.jsx)("p", {
            className: "es-box-note",
            "aria-live": "polite",
            children: v
          }), (0, o.jsxs)("div", {
            className: "es-box-actions",
            children: [(0, o.jsx)(u.Z, {
              midi: !0,
              variant: "secondary",
              icon: "bx-timer",
              onClick: k,
              disabled: f,
              children: f ? "Running\u2026" : "Do a run for me"
            }), x ? (0, o.jsx)(p.Z, {
              midi: !0,
              variant: "secondary",
              buttonText: "Copy result",
              copyText: "".concat(w, " (").concat(s, ") ").concat(e.shareUrl)
            }) : null]
          })]
        })
      },
      T = [[0, 0], [.4, .45], [.75, 0], [1.6, 1], [3.4, 0], [5.2, 0]],
      N = function(n, e, t) {
        var i,
          a = (0, s.Z)(t, 3),
          o = a[0],
          l = a[1],
          c = a[2],
          h = window.devicePixelRatio || 1,
          u = n.clientWidth,
          d = n.clientHeight;
        n.width = Math.round(u * h),
          n.height = Math.round(d * h);
        var p = n.getContext("2d");
        p.scale(h, h);
        var f = getComputedStyle(n),
          g = [f.getPropertyValue("--a").trim(), f.getPropertyValue("--b").trim()],
          m = f.getPropertyValue("--grid").trim(),
          b = (i = Math).max.apply(i, (0, r.Z)(e.map((function(n) {
            return n.length ? n[n.length - 1][0] - n[0][0] : 0
          }))).concat([1]));
        p.strokeStyle = m,
          p.lineWidth = 1;
        for (var x = 1; x < 4; x += 1)
          p.beginPath(),
            p.moveTo(0, d * x / 4),
            p.lineTo(u, d * x / 4),
            p.stroke();
        e.forEach((function(n, e) {
          n.length && (p.strokeStyle = g[e], p.lineWidth = 2, p.setLineDash(e ? [6, 4] : []), p.beginPath(), n.forEach((function(e,
            t) {
              var i = (e[0] - n[0][0]) / b * u,
                s = Math.max(0, Math.min(1, (e[o] - l) / (c - l))),
                r = d - 4 - s * (d - 8);
              t ? p.lineTo(i, r) : p.moveTo(i, r)
            })), p.stroke())
        }))
      },
      R = function(n) {
        var e,
          t;
        if (!n || !n.length)
          return null;
        var i = (e = Math).max.apply(e, (0, r.Z)(n.map((function(n) {
          return n[1]
        })))),
          s = n.filter((function(n) {
            return n[2] > -90
          })).map((function(n) {
            return n[2]
          }));
        return {
          peak: i,
          db: s.length ? (t = Math).max.apply(t, (0, r.Z)(s)) : -90,
          avg: s.length ? 10 * Math.log10(s.reduce((function(n, e) {
            return n + Math.pow(10, e / 10)
          }), 0) / s.length) : -90
        }
      },
      C = function(n) {
        var e = n.sim,
          t = n.aLabel,
          s = n.aCfg,
          r = n.choices,
          c = n.defaultB,
          d = n.title,
          p = void 0 === d ? "A/B comparison" : d,
          f = n.note,
          m = void 0 === f ? "Plays the same blip and full rev on both, one after the other, and draws their revs." : f,
          b = n.steps,
          x = void 0 === b ? T : b,
          v = n.gearbox,
          k = void 0 === v ? "rev" : v,
          y = n.loudness,
          j = void 0 !== y && y,
          M = (0, l.useState)(c || r[0].value),
          A = M[0],
          C = M[1],
          L = (0, l.useState)(null),
          S = L[0],
          B = L[1],
          P = (0, l.useRef)(null),
          z = r.find((function(n) {
            return n.value === A
          })) || r[0],
          I = Math.max((0, w.Cu)(s), (0, w.Cu)(z.cfg)),
          U = function(n) {
            return j ? [2, -60, 0] : [1, 0, n.maxRpm]
          };
        (0, l.useEffect)((function() {
          S && P.current && N(P.current, S.traces, U(S))
        }), [S]),
          (0, l.useEffect)((function() {
            if (S) {
              var n = function() {
                return P.current && N(P.current, S.traces, U(S))
              };
              return window.addEventListener("resize", n),
                function() {
                  return window.removeEventListener("resize", n)
                }
            }
          }), [S]);
        var F = function() {
          var n = (0, i.Z)((function() {
            var n,
              i;
            return (0, a.__generator)(this, (function(r) {
              switch (r.label) {
                case 0:
                  return e.mode !== k && (e.chooseMode(k), e.send({
                    type: "mode",
                    mode: {
                      rev: 0,
                      auto: 1,
                      manual: 2
                    }[k]
                  })),
                    n = [t, z.label],
                    [4, e.compare([s, z.cfg], x)];
                case 1:
                  return (i = r.sent()) && B({
                    traces: i,
                    labels: n,
                    maxRpm: I,
                    stats: i.map(R)
                  }),
                    [2]
              }
            }))
          }));
          return function() {
            return n.apply(this, arguments)
          }
        }();
        return (0, o.jsxs)("section", {
          className: "es-box es-compare",
          "aria-label": p,
          children: [(0, o.jsx)("h3", {
            className: "es-box-title",
            children: p
          }), (0, o.jsxs)("div", {
            className: "es-compare-row",
            children: [(0, o.jsxs)("div", {
              className: "es-compare-a",
              children: [(0, o.jsx)("span", {
                className: "es-field-label",
                children: "A (now)"
              }), (0, o.jsx)("b", {
                children: t
              })]
            }), (0, o.jsx)(g.Z, {
              name: "compare-b",
              label: "B",
              options: r.map((function(n) {
                return {
                  value: n.value,
                  label: n.label
                }
              })),
              value: A,
              onChange: function(n) {
                return C(n.target.value)
              }
            }), (0, o.jsx)(u.Z, {
              midi: !0,
              variant: "primary",
              icon: "bx-play",
              onClick: F,
              disabled: e.scripting,
              children: e.scripting ? "Playing\u2026" : "Play A then B"
            })]
          }), (0, o.jsx)("p", {
            className: "es-box-note",
            children: m
          }), S && (0, o.jsxs)(o.Fragment, {
            children: [(0, o.jsx)("canvas", {
              ref: P,
              className: "es-chart",
              role: "img",
              "aria-label": "".concat(j ? "Loudness" : "Revs", " over time: ").concat(S.labels[0], " solid, ").concat(S.labels[1],
                " dashed")
            }), (0, o.jsxs)("div", {
              className: "es-legend",
              children: [S.labels.map((function(n, e) {
                var t = S.stats[e];
                return (0, o.jsxs)("span", {
                  className: h()("es-legend-item", e ? "is-b" : "is-a"),
                  children: [(0, o.jsx)("i", {
                    "aria-hidden": "true"
                  }), (0, o.jsx)("b", {
                    children: e ? "B" : "A"
                  }), " ", n, t && " \xb7 peak ".concat(10 * Math.round(t.peak / 10), " rpm"), t && j && " \xb7 ".concat(t.avg.toFixed(1),
                    " dB average")]
                }, n + e)
              })), j && S.stats[0] && S.stats[1] && (0, o.jsxs)("span", {
                className: "es-legend-diff",
                children: ["B is ", Math.abs(S.stats[1].avg - S.stats[0].avg).toFixed(1), " dB", " ", S.stats[1].avg >= S.stats[0].avg ? "louder" : "quieter",
                  " than A"]
              })]
            })]
          })]
        })
      },
      L = [["all", "Whole take"], ["ring", "Ringtone 30 s"], ["loop", "Loop 4 s"]],
      S = function(n) {
        var e = n.sim,
          t = n.names,
          s = e.rec,
          r = (0, l.useMemo)((function() {
            return function(n, e) {
              var t = n.reduce((function(n, e) {
                return n + e.length
              }), 0) / 2,
                i = new Float32Array(t),
                s = new Float32Array(t),
                r = 0;
              return n.forEach((function(n) {
                for (var e = 0; e < n.length; e += 2, r += 1)
                  i[r] = n[e],
                    s[r] = n[e + 1]
              })),
                {
                  channels: [i, s],
                  sampleRate: e
                }
            }(s.chunks, s.sampleRate)
          }), [s.chunks, s.sampleRate]),
          c = function(n) {
            return n.channels[0].length / n.sampleRate
          }(r),
          h = (0, l.useState)("all"),
          p = h[0],
          g = h[1],
          x = (0, l.useState)(0),
          k = x[0],
          y = x[1],
          j = (0, l.useState)(Math.round(10 * c) / 10),
          M = j[0],
          A = j[1],
          T = (0, l.useState)(!1),
          N = T[0],
          R = T[1],
          C = (0, l.useState)("mp3"),
          S = C[0],
          B = C[1],
          P = (0, l.useState)(""),
          z = P[0],
          I = P[1],
          U = (0, l.useState)(!1),
          F = U[0],
          Z = U[1],
          q = Math.min(k, Math.max(0, c - .5)),
          D = Math.max(.5, Math.min(M, c - q)),
          E = N ? D - Math.min(.25, .2 * D) : D,
          O = (0, l.useMemo)((function() {
            return function(n, e, t, i) {
              var s = n.sampleRate,
                r = Math.max(0, Math.round(e * s)),
                a = Math.min(n.channels[0].length, Math.round(t * s)),
                o = Math.max(1, a - r),
                l = i ? Math.min(Math.round(.25 * s), Math.floor(.2 * o)) : 0,
                c = o - l,
                h = Math.min(Math.round(.01 * s), Math.floor(c / 4));
              return {
                channels: n.channels.map((function(n) {
                  for (var e = new Float32Array(c), t = 0; t < c; t += 1)
                    e[t] = n[r + t];
                  if (l)
                    for (var i = 0; i < l; i += 1) {
                      var s = (i + .5) / l;
                      e[i] = n[r + i] * Math.sin(s * Math.PI / 2) + n[r + c + i] * Math.cos(s * Math.PI / 2)
                    }
                  else
                    for (var a = 0; a < h; a += 1) {
                      var o = a / h;
                      e[a] *= o,
                        e[c - 1 - a] *= o
                    }
                  return e
                })),
                sampleRate: s
              }
            }(r, q, q + D, N)
          }), [r, q, D, N]);
        (0, l.useEffect)((function() {
          var n = setTimeout((function() {
            var n = URL.createObjectURL(b(O));
            I((function(e) {
              return e && URL.revokeObjectURL(e),
                n
            }))
          }), 250);
          return function() {
            return clearTimeout(n)
          }
        }), [O]),
          (0, l.useEffect)((function() {
            return function() {
              return z && URL.revokeObjectURL(z)
            }
          }), [z]);
        var W = function() {
          var n = (0, i.Z)((function() {
            var n,
              e;
            return (0, a.__generator)(this, (function(i) {
              switch (i.label) {
                case 0:
                  Z(!0),
                    i.label = 1;
                case 1:
                  return i.trys.push([1,, 5, 6]),
                    "mp3" !== S ? [3, 3] : [4, v(O)];
                case 2:
                  return n = i.sent(),
                    [3, 4];
                case 3:
                  n = b(O),
                    i.label = 4;
                case 4:
                  return e = N ? "-loop" : "ring" === p ? "-ringtone" : "",
                    function(n, e) {
                      var t = URL.createObjectURL(n),
                        i = document.createElement("a");
                      i.href = t,
                        i.download = e,
                        document.body.appendChild(i),
                        i.click(),
                        i.remove(),
                        setTimeout((function() {
                          return URL.revokeObjectURL(t)
                        }), 5e3)
                    }(n, "".concat(t.file, "-").concat(s.name).concat(e, ".").concat(S)),
                    [3, 6];
                case 5:
                  return Z(!1),
                    [7];
                case 6:
                  return [2]
              }
            }))
          }));
          return function() {
            return n.apply(this, arguments)
          }
        }();
        return (0, o.jsxs)("div", {
          className: "es-take",
          children: [(0, o.jsxs)("div", {
            className: "es-take-head",
            children: [(0, o.jsx)("audio", {
              controls: !0,
              loop: N,
              src: z || void 0
            }), (0, o.jsxs)("span", {
              className: "es-take-info",
              children: [t.title(s.name), " \xb7 ", (0, w.mC)(c), s.capped ? " \xb7 stopped at the one-minute limit" : ""]
            }), (0, o.jsx)("button", {
              type: "button",
              className: "es-x",
              onClick: e.discardRecording,
              "data-tip": "Discard this recording",
              "aria-label": "Discard this recording",
              children: (0, o.jsx)("i", {
                className: "bx bx-x"
              })
            })]
          }), (0, o.jsxs)("div", {
            className: "es-take-edit",
            children: [(0, o.jsx)(m.rg, {
              label: "Cut",
              options: L,
              value: p,
              onChange: function(n) {
                if (g(n), "all" === n)
                  y(0),
                    A(Math.round(10 * c) / 10),
                    R(!1);
                else if ("ring" === n)
                  A(Math.min(30, Math.round(10 * (c - q)) / 10)),
                    R(!1);
                else {
                  var e = Math.min(4, c);
                  y(Math.max(0, Math.round((c - e) / 2 * 10) / 10)),
                    A(e),
                    R(!0)
                }
              }
            }), (0, o.jsx)(f.Z, {
              name: "take-start",
              label: "Start",
              unit: " s",
              min: 0,
              max: Math.max(.1, Math.floor(10 * (c - .5)) / 10),
              step: .1,
              decimal: 1,
              value: q,
              onChange: function(n) {
                return y(Number(n.target.value))
              }
            }), (0, o.jsx)(f.Z, {
              name: "take-length",
              label: "Length",
              unit: " s",
              min: .5,
              max: Math.max(.6, Math.floor(10 * (c - q)) / 10),
              step: .1,
              decimal: 1,
              value: D,
              onChange: function(n) {
                return A(Number(n.target.value))
              }
            }), (0, o.jsx)(d.Z, {
              compact: !0,
              name: "take-loop",
              label: "Seamless loop",
              tooltip: "Fades the last quarter second into the start, so the file repeats without a click.",
              value: N,
              onChange: function(n) {
                return R(n.target.checked)
              }
            })]
          }), (0, o.jsxs)("div", {
            className: "es-take-save",
            children: [(0, o.jsx)(m.rg, {
              label: "File format",
              short: "Format",
              options: [["mp3", "MP3"], ["wav", "WAV"]],
              value: S,
              onChange: B
            }), (0, o.jsxs)(u.Z, {
              midi: !0,
              variant: "primary",
              icon: "bx-download",
              onClick: W,
              isLoading: F,
              children: ["Download ", S.toUpperCase(), " \xb7 ", E.toFixed(1), " s"]
            })]
          })]
        })
      },
      B = function(n) {
        var e = n.sim,
          t = n.names,
          i = n.children;
        return (0, o.jsxs)(o.Fragment, {
          children: [(0, o.jsxs)("div", {
            className: "es-actions",
            children: [(0, o.jsx)(u.Z, {
              midi: !0,
              variant: "rec" === e.rec.state ? "primary" : "secondary",
              className: h()("es-rec", {
                "is-rec": "rec" === e.rec.state
              }),
              onClick: e.toggleRecording,
              icon: "rec" === e.rec.state ? "bx-stop" : "bx-radio-circle-marked",
              children: "rec" === e.rec.state ? "Stop ".concat((0, w.mC)(e.recTime)) : "Record"
            }), (0, o.jsx)(p.Z, {
              midi: !0,
              variant: "secondary",
              buttonText: "Copy link",
              copyText: e.shareUrl
            }), i, (0, o.jsx)("span", {
              className: "es-note",
              children: "rec" === e.rec.state ? "Rev it now; press R or Stop to finish." : "Records up to one minute; save it as MP3 or WAV, a ringtone or a loop."
            })]
          }), "done" === e.rec.state && (0, o.jsx)(S, {
            sim: e,
            names: t
          }, e.rec.take)]
        })
      }
  },
  639421: function(n, e, t) {
    t.d(e, {
      j: function() {
        return l
      }
    });
    var i = t(10253),
      s = t(785893),
      r = t(667294),
      a = 120,
      o = 100,
      l = function(n) {
        return 270 * Math.max(0, Math.min(1, n)) - 135
      },
      c = function(n) {
        return Math.round(100 * n) / 100
      },
      h = function(n, e) {
        var t = n * Math.PI / 180;
        return [a + e * Math.sin(t), a - e * Math.cos(t)]
      },
      u = function(n, e, t) {
        var s = (0, i.Z)(h(l(n), t), 2),
          r = s[0],
          a = s[1],
          o = (0, i.Z)(h(l(e), t), 2),
          c = o[0],
          u = o[1],
          d = 270 * (e - n) > 180 ? 1 : 0;
        return "M".concat(r.toFixed(2), " ").concat(a.toFixed(2), "A").concat(t, " ").concat(t, " 0 ").concat(d, " 1 ").concat(c.toFixed(2),
          " ").concat(u.toFixed(2))
      },
      d = (0, r.forwardRef)((function(n, e) {
        for (var t = n.max, r = n.redline, d = n.rpmRef, p = t > 12e3 ? 1e3 : 500, f = t / p, g = [], m = 0; m <= f; m += 1) {
          var b = m % 2 === 0,
            x = l(m / f),
            v = (0, i.Z)(h(x, o).map(c), 2),
            w = v[0],
            k = v[1],
            y = (0, i.Z)(h(x, o - (b ? 13 : 7)).map(c), 2),
            j = y[0],
            M = y[1],
            A = m * p >= r;
          if (g.push((0, s.jsx)("line", {
            x1: w,
            y1: k,
            x2: j,
            y2: M,
            className: A ? "es-tick is-red" : "es-tick",
            strokeWidth: b ? 2.4 : 1.4
          }, m)), b) {
            var T = (0, i.Z)(h(x, 73).map(c), 2),
              N = T[0],
              R = T[1];
            g.push((0, s.jsx)("text", {
              x: N,
              y: R,
              className: A ? "es-num is-red" : "es-num",
              children: m * p / 1e3
            }, "t".concat(m)))
          }
        }
        return (0, s.jsxs)("svg", {
          className: "es-tach",
          viewBox: "0 0 240 240",
          "aria-hidden": "true",
          children: [(0, s.jsx)("circle", {
            cx: a,
            cy: a,
            r: 112,
            className: "es-dial"
          }), (0, s.jsx)("path", {
            d: u(0, 1, o),
            className: "es-track"
          }), (0, s.jsx)("path", {
            d: u(r / t, 1, 97),
            className: "es-redzone"
          }), g, (0, s.jsx)("text", {
            x: a,
            y: 82,
            className: "es-unit",
            children: "\xd71000 r/min"
          }), (0, s.jsx)("text", {
            x: a,
            y: 204,
            className: "es-rpm",
            ref: d,
            children: "OFF"
          }), (0, s.jsx)("g", {
            ref: e,
            style: {
              transform: "rotate(".concat(l(0), "deg)")
            },
            className: "es-needle",
            children: (0, s.jsx)("line", {
              x1: a,
              y1: 136,
              x2: a,
              y2: 26
            })
          }), (0, s.jsx)("circle", {
            cx: a,
            cy: a,
            r: 7,
            className: "es-hub"
          })]
        })
      }));
    d.displayName = "Tach",
      e.Z = (0, r.memo)(d)
  },
  380001: function(n, e, t) {
    t.d(e, {
      F: function() {
        return s
      },
      mW: function() {
        return o
      },
      ue: function() {
        return r
      }
    });
    var i = t(626042),
      s = function(n, e) {
        return Array.from({
          length: n
        }, (function(t, i) {
          return [720 / n * i, i % 2, e[i % e.length]]
        }))
      },
      r = {
        cycle: 720,
        cut: .035,
        peak: .68,
        rise: .12,
        decay: 3.2,
        noise: .35,
        fb: -.5,
        damp: .35,
        tailMs: 1.1,
        mufflerQ: .8,
        cross: .15,
        width: .5,
        jitter: .1,
        lope: .15,
        timing: 1.5,
        intake: .25,
        turbo: 0,
        diesel: 0,
        pops: 1,
        gain: 1,
        crank: .75,
        crankRpm: 240,
        starter: 1,
        mass: 1500,
        drag: .42,
        gears: [3.2, 2.1, 1.5, 1.16, .92, .76],
        final: 3.6,
        wheel: .33,
        shiftUp: .2
      },
      a = [{
        id: "v8",
        name: "Muscle V8",
        layout: "Cross-plane V8",
        cylinders: 8,
        firing: "1-8-4-3-6-5-7-2",
        blurb: "Uneven pulses on each bank give the deep, lumpy burble of an American muscle car.",
        group: "v",
        cyl: [[0, 0, .2], [90, 1, .9], [180, 1, .3], [270, 0, 1.1], [360, 1, .6], [450, 0, .5], [540, 0, .9], [630, 1,
          .1]],
        idle: 750,
        redline: 6500,
        limiter: 6800,
        torque: 560,
        inertia: .84,
        peak: .6,
        pulseDeg: 80,
        noise: .32,
        pipeMs: [6.2, 6.9],
        fb: -.55,
        muffler: 1100,
        body: [110, 5],
        cross: .18,
        width: .55,
        jitter: .13,
        lope: .32,
        intake: .3,
        pops: 1,
        popHz: 90,
        gain: .72,
        mass: 1700
      }, {
        id: "flat-plane-v8",
        name: "Flat-plane V8",
        layout: "Flat-plane V8",
        cylinders: 8,
        firing: "1-5-3-7-4-8-2-6",
        blurb: "Each bank fires evenly like an inline-4, so it screams to 9,000 rpm like an Italian supercar.",
        group: "v",
        cyl: s(8, [.3, .35, .32, .37]),
        idle: 1e3,
        redline: 9e3,
        limiter: 9200,
        torque: 520,
        inertia: .384,
        pulseDeg: 62,
        noise: .45,
        pipeMs: [4.1, 4.4],
        fb: -.5,
        muffler: 1900,
        body: [180, 3],
        cross: .1,
        width: .5,
        jitter: .07,
        lope: .1,
        intake: .35,
        pops: 1.1,
        popHz: 130,
        gain: .95,
        mass: 1450,
        gears: [3.1, 2.2, 1.65, 1.3, 1.04, .85, .7],
        final: 3.9,
        shiftUp: .12
      }, {
        id: "v6",
        name: "Raspy V6",
        layout: "60\xb0 V6",
        cylinders: 6,
        firing: "1-2-3-4-5-6",
        blurb: "Even 120\xb0 pulses split over two short banks: a hard-edged rasp that sharpens past 6,000 rpm.",
        group: "v",
        cyl: s(6, [.4, .55, .45]),
        idle: 750,
        redline: 7400,
        limiter: 7600,
        torque: 380,
        inertia: .33,
        peak: .7,
        pulseDeg: 70,
        noise: .48,
        pipeMs: [4.8, 5.3],
        fb: -.5,
        muffler: 1500,
        body: [150, 3],
        cross: .2,
        width: .4,
        jitter: .08,
        lope: .12,
        intake: .4,
        pops: 1,
        popHz: 120,
        gain: .95
      }, {
        id: "v10",
        name: "V10",
        layout: "90\xb0 V10, even firing",
        cylinders: 10,
        firing: "1-6-5-10-2-7-3-8-4-9",
        blurb: "Ten cylinders at 72\xb0 intervals: a hard, metallic howl that climbs to 8,700 rpm.",
        group: "v",
        cyl: s(10, [.25, .3, .28, .33, .26]),
        idle: 950,
        redline: 8700,
        limiter: 8900,
        torque: 570,
        inertia: .39,
        pulseDeg: 58,
        noise: .42,
        pipeMs: [3.6, 3.9],
        fb: -.52,
        muffler: 2100,
        body: [200, 3],
        cross: .12,
        jitter: .07,
        lope: .1,
        intake: .35,
        pops: 1,
        popHz: 140,
        gain: .87,
        mass: 1550,
        gears: [3.1, 2.2, 1.65, 1.3, 1.04, .85, .7],
        final: 3.9,
        shiftUp: .12
      }, {
        id: "v12",
        name: "V12",
        layout: "60\xb0 V12",
        cylinders: 12,
        firing: "1-7-5-11-3-9-6-12-2-8-4-10",
        blurb: "A firing pulse every 60\xb0: the smoothest, highest-pitched wail of the grand tourers.",
        group: "v",
        cyl: s(12, [.2, .24, .22, .26, .21, .25]),
        idle: 900,
        redline: 8500,
        limiter: 8700,
        torque: 690,
        inertia: .54,
        pulseDeg: 52,
        noise: .38,
        pipeMs: [3.2, 3.4],
        fb: -.48,
        muffler: 2300,
        body: [220, 2],
        cross: .12,
        jitter: .05,
        lope: .06,
        intake: .4,
        pops: .8,
        popHz: 150,
        gain: .76,
        mass: 1700,
        gears: [3.1, 2.2, 1.65, 1.3, 1.04, .85, .7],
        final: 3.6,
        shiftUp: .14
      }, {
        id: "w16",
        name: "Quad-turbo W16",
        layout: "W16, four banks, four turbos",
        cylinders: 16,
        firing: "Every 45\xb0 of the crank",
        blurb: "Sixteen cylinders on one crank and four turbos: a smooth, deep roar and a gale of boost.",
        group: "v",
        cyl: s(16, [.3, .5, .4, .6]),
        idle: 700,
        redline: 6700,
        limiter: 6900,
        torque: 1600,
        inertia: 1.2,
        peak: .45,
        pulseDeg: 70,
        noise: .3,
        pipeMs: [6.5, 6.8],
        fb: -.5,
        muffler: 1150,
        body: [100, 3],
        cross: .3,
        width: .4,
        jitter: .05,
        lope: .05,
        intake: .3,
        turbo: 1.2,
        pops: .5,
        popHz: 85,
        gain: .8,
        mass: 2e3,
        drag: .38,
        gears: [3.2, 2.1, 1.55, 1.2, .95, .78, .63],
        final: 3.6,
        shiftUp: .1
      }, {
        id: "inline-3",
        name: "Turbo Inline-3",
        layout: "Inline-3, turbocharged",
        cylinders: 3,
        firing: "1-2-3",
        blurb: "Three cylinders, one every 240\xb0: an off-beat thrum like half a straight-six, with a turbo on top.",
        group: "inline",
        cyl: [[0, 0, .3], [240, 1, .35], [480, 0, .4]],
        idle: 800,
        redline: 6500,
        limiter: 6700,
        torque: 250,
        inertia: .18,
        peak: .45,
        pulseDeg: 90,
        noise: .4,
        pipeMs: [5.5, 5.5],
        fb: -.55,
        muffler: 1100,
        body: [120, 4],
        cross: .5,
        width: .1,
        jitter: .1,
        lope: .15,
        intake: .35,
        turbo: 1,
        pops: .9,
        popHz: 110,
        gain: .92,
        mass: 1150,
        final: 4.1
      }, {
        id: "inline-4",
        name: "High-rev Inline-4",
        layout: "Inline-4, 4-2-1 header",
        cylinders: 4,
        firing: "1-3-4-2",
        blurb: "A naturally aspirated four that rasps to 8,500 rpm with a hard intake bark at the top.",
        group: "inline",
        cyl: [[0, 0, .3], [180, 1, .3], [360, 0, .35], [540, 1, .35]],
        idle: 850,
        redline: 8500,
        limiter: 8700,
        torque: 230,
        inertia: .195,
        peak: .8,
        pulseDeg: 70,
        noise: .5,
        pipeMs: [4.6, 4.6],
        fb: -.45,
        muffler: 1800,
        body: [190, 2],
        cross: .5,
        width: .1,
        jitter: .08,
        lope: .1,
        intake: .55,
        pops: .9,
        popHz: 140,
        gain: 1.27,
        mass: 1150,
        final: 4.2,
        shiftUp: .15
      }, {
        id: "inline-5",
        name: "Turbo Inline-5",
        layout: "Inline-5, turbocharged",
        cylinders: 5,
        firing: "1-2-4-5-3",
        blurb: "Five pulses every 144\xb0 and runners of different lengths: the warbling rally five-cylinder.",
        group: "inline",
        cyl: [[0, 0, .2], [144, 1, .7], [288, 0, .4], [432, 1, .9], [576, 0, .5]],
        idle: 850,
        redline: 7e3,
        limiter: 7200,
        torque: 480,
        inertia: .3,
        peak: .6,
        pulseDeg: 75,
        noise: .45,
        pipeMs: [5.2, 5.6],
        fb: -.55,
        muffler: 1300,
        body: [140, 4],
        cross: .5,
        width: .2,
        jitter: .1,
        lope: .2,
        intake: .35,
        turbo: 1.1,
        pops: 1.2,
        popHz: 115,
        gain: 1,
        mass: 1500
      }, {
        id: "inline-6",
        name: "Turbo Inline-6",
        layout: "Inline-6, turbocharged",
        cylinders: 6,
        firing: "1-5-3-6-2-4",
        blurb: "Perfectly balanced straight six with a turbo whistle and a flutter when you lift.",
        group: "inline",
        cyl: [[0, 0, .3], [120, 1, .4], [240, 0, .35], [360, 1, .3], [480, 0, .4], [600, 1, .35]],
        idle: 800,
        redline: 7e3,
        limiter: 7200,
        torque: 500,
        inertia: .45,
        pulseDeg: 70,
        noise: .4,
        pipeMs: [5, 5],
        fb: -.5,
        muffler: 1500,
        body: [160, 3],
        cross: .5,
        width: .15,
        jitter: .06,
        lope: .08,
        intake: .3,
        turbo: 1,
        pops: .8,
        popHz: 120,
        gain: .88
      }, {
        id: "jdm-i6",
        name: "JDM Twin-turbo Straight-6",
        layout: "Straight-6, twin turbos",
        cylinders: 6,
        firing: "1-5-3-6-2-4",
        blurb: "The tuner-era Japanese six: smooth and metallic to 8,000 rpm, two big turbos and a loud flutter.",
        group: "inline",
        cyl: [[0, 0, .25], [120, 1, .3], [240, 0, .3], [360, 1, .25], [480, 0, .3], [600, 1, .3]],
        idle: 850,
        redline: 7800,
        limiter: 8e3,
        torque: 520,
        inertia: .38,
        peak: .7,
        pulseDeg: 64,
        noise: .5,
        pipeMs: [4.4, 4.4],
        fb: -.45,
        muffler: 2200,
        body: [170, 2],
        cross: .5,
        width: .25,
        jitter: .07,
        lope: .08,
        intake: .45,
        turbo: 1.4,
        turbos: 2,
        pops: 1.2,
        popHz: 125,
        gain: .85,
        mass: 1500
      }, {
        id: "boxer",
        name: "Turbo Boxer-4",
        layout: "Flat-4, unequal-length headers",
        cylinders: 4,
        firing: "1-3-2-4",
        blurb: "Unequal-length headers make the pulses reach the turbo in uneven pairs: the famous boxer rumble.",
        group: "flat",
        cyl: [[0, 0, .1], [180, 0, 1.9], [360, 1, .4], [540, 1, 2.3]],
        idle: 800,
        redline: 7e3,
        limiter: 7200,
        torque: 400,
        inertia: .32,
        pulseDeg: 85,
        noise: .42,
        pipeMs: [5.6, 5.6],
        fb: -.55,
        muffler: 1150,
        body: [130, 4],
        cross: .5,
        width: .1,
        jitter: .12,
        lope: .2,
        intake: .3,
        turbo: 1,
        pops: 1.1,
        popHz: 100,
        gain: .8,
        mass: 1450
      }, {
        id: "flat-6",
        name: "Flat-6",
        layout: "Flat-6, naturally aspirated",
        cylinders: 6,
        firing: "1-6-2-4-3-5",
        blurb: "Two banks of three lying flat, firing in turn: the metallic wail of a sports car at 9,000 rpm.",
        group: "flat",
        cyl: s(6, [.35, .4, .38]),
        idle: 900,
        redline: 9e3,
        limiter: 9200,
        torque: 470,
        inertia: .3,
        peak: .8,
        pulseDeg: 62,
        noise: .45,
        pipeMs: [4, 4.2],
        fb: -.48,
        muffler: 2100,
        body: [175, 3],
        cross: .2,
        width: .45,
        jitter: .06,
        lope: .08,
        intake: .5,
        pops: 1,
        popHz: 135,
        gain: .95,
        mass: 1450,
        gears: [3.1, 2.2, 1.65, 1.3, 1.04, .85, .7],
        final: 3.9,
        shiftUp: .1
      }, {
        id: "rotary",
        name: "Twin-rotor Rotary",
        layout: "2-rotor Wankel",
        cylinders: 2,
        firing: "Each rotor fires once per shaft turn",
        blurb: "Two rotors and sharp exhaust ports: the buzzing brap-brap idle and a howl past 9,000 rpm.",
        group: "flat",
        cycle: 360,
        cyl: [[0, 0, .2], [180, 1, .3]],
        idle: 900,
        redline: 9e3,
        limiter: 9300,
        torque: 260,
        inertia: .192,
        peak: .78,
        pulseDeg: 150,
        rise: .04,
        decay: 2.4,
        noise: .6,
        pipeMs: [4.2, 4.5],
        fb: -.5,
        muffler: 1700,
        body: [150, 3],
        cross: .5,
        width: .15,
        jitter: .22,
        lope: .5,
        intake: .3,
        pops: 1.4,
        popHz: 150,
        gain: 1.06,
        mass: 1300,
        final: 4.3,
        crankRpm: 300,
        shiftUp: .15
      }, {
        id: "three-rotor",
        name: "Three-rotor Rotary",
        layout: "3-rotor Wankel",
        cylinders: 3,
        firing: "Three rotors, 120\xb0 apart on the shaft",
        blurb: "A third rotor smooths the brap into a high, sawing howl, the sound of rotary race cars.",
        group: "flat",
        cycle: 360,
        cyl: [[0, 0, .2], [120, 1, .25], [240, 0, .3]],
        idle: 1e3,
        redline: 9e3,
        limiter: 9300,
        torque: 400,
        inertia: .24,
        peak: .75,
        pulseDeg: 130,
        rise: .04,
        decay: 2.4,
        noise: .6,
        pipeMs: [4, 4.3],
        fb: -.5,
        muffler: 2e3,
        body: [170, 3],
        cross: .5,
        width: .15,
        jitter: .18,
        lope: .45,
        intake: .3,
        turbo: 1,
        pops: 1.5,
        popHz: 140,
        gain: .8,
        mass: 1300,
        final: 4.1,
        crankRpm: 300,
        shiftUp: .15
      }, {
        id: "v-twin",
        name: "V-twin Motorcycle",
        layout: "45\xb0 V-twin, shared crankpin",
        cylinders: 2,
        firing: "Fires at 0\xb0 and 405\xb0",
        blurb: "Uneven 315\xb0 and 405\xb0 gaps between the two cylinders give the potato-potato beat of a cruiser bike.",
        group: "bike",
        cyl: [[0, 0, .2], [405, 1, .45]],
        idle: 900,
        redline: 5800,
        limiter: 6e3,
        torque: 160,
        inertia: .165,
        peak: .5,
        pulseDeg: 95,
        noise: .35,
        pipeMs: [5.4, 6],
        fb: -.58,
        muffler: 900,
        body: [90, 5],
        cross: .35,
        width: .2,
        jitter: .12,
        lope: .22,
        intake: .25,
        pops: 1.3,
        popHz: 80,
        gain: .82,
        mass: 380,
        drag: .3,
        gears: [2.8, 1.9, 1.45, 1.17, 1, .86],
        final: 3.1,
        wheel: .32,
        crankRpm: 320,
        shiftUp: .15
      }, {
        id: "diesel",
        name: "Turbo Diesel Truck",
        layout: "Inline-6 diesel, turbocharged",
        cylinders: 6,
        firing: "1-5-3-6-2-4",
        blurb: "Big pistons and compression ignition: a low grumble, injector clatter and a spooling turbo.",
        group: "bike",
        cyl: [[0, 0, .3], [120, 1, .4], [240, 0, .35], [360, 1, .3], [480, 0, .4], [600, 1, .35]],
        idle: 650,
        redline: 3200,
        limiter: 3350,
        cut: .06,
        torque: 1100,
        inertia: 2.86,
        peak: .5,
        pulseDeg: 95,
        noise: .3,
        pipeMs: [7.5, 7.5],
        fb: -.55,
        muffler: 800,
        body: [95, 5],
        cross: .5,
        width: .1,
        jitter: .08,
        lope: .12,
        intake: .35,
        turbo: 1.3,
        diesel: .6,
        pops: 0,
        popHz: 90,
        gain: 1.01,
        mass: 3200,
        drag: .7,
        gears: [4.7, 3.1, 2.1, 1.6, 1.25, 1],
        final: 3.7,
        wheel: .38,
        crank: 1.1,
        crankRpm: 180,
        shiftUp: .3
      }].map((function(n) {
        return (0, i.Z)({}, r, n)
      })),
      o = (a.map((function(n) {
        return n.id
      })), function(n) {
        return a.find((function(e) {
          return e.id === n
        })) || a[0]
      });
    e.ZP = a
  },
  261108: function(n, e, t) {
    t.d(e, {
      G: function() {
        return o
      },
      i: function() {
        return l
      }
    });
    var i = t(307297),
      s = t(68777);
    function r() {
      var n = (0, i.Z)(["\n  width: 100%;\n  margin: 0 0 24px;\n  color: ",
        ";\n  -webkit-tap-highlight-color: transparent;\n\n  button {\n    font: inherit;\n    cursor: pointer;\n  }\n  kbd {\n    display: inline-block;\n    min-width: 18px;\n    padding: 0 4px;\n    border: 1px solid ",
        ";\n    border-bottom-width: 2px;\n    border-radius: 4px;\n    background: ", ";\n    color: ",
        ";\n    font-family: inherit;\n    font-size: 11px;\n    font-weight: 700;\n    line-height: 15px;\n    text-align: center;\n  }\n  :focus-visible {\n    outline: 2px solid ",
        ";\n    outline-offset: 2px;\n  }\n\n  /* Tooltips on hover and keyboard focus; not on touch, where a held pedal would show one.\n     The info icons of form controls bring their own tooltip, so they are left out. */\n  [data-tip]:not(.info-icon) {\n    position: relative;\n  }\n  [data-tip]:not(.info-icon)::after {\n    content: attr(data-tip);\n    position: absolute;\n    bottom: calc(100% + 8px);\n    left: 50%;\n    z-index: 5;\n    padding: 5px 8px;\n    border-radius: 6px;\n    background: ",
        ";\n    color: #fff;\n    font-size: 12px;\n    font-weight: 500;\n    line-height: 1.3;\n    white-space: nowrap;\n    text-transform: none;\n    letter-spacing: 0;\n    opacity: 0;\n    pointer-events: none;\n    transform: translateX(-50%);\n    transition: opacity 0.12s;\n  }\n  @media (hover: hover) {\n    [data-tip]:not(.info-icon):hover::after {\n      opacity: 1;\n      transition-delay: 0.35s;\n    }\n  }\n  [data-tip]:not(.info-icon):focus-visible::after {\n    opacity: 1;\n  }\n  .es-pedal.is-down::after {\n    visibility: hidden;\n  }\n  .es-pedals [data-tip]::after {\n    left: auto;\n    right: 0;\n    transform: none;\n  }\n\n  /* The instrument panel. */\n  .es-panel {\n    padding: 16px 20px 16px;\n    border-radius: 16px;\n    background: ",
        ";\n    color: ",
        ";\n    user-select: none;\n    -webkit-user-select: none;\n\n    :focus-visible {\n      outline-color: ",
        ";\n    }\n  }\n  .es-lights {\n    display: flex;\n    justify-content: center;\n    gap: 6px;\n    margin-bottom: 6px;\n\n    span {\n      width: 22px;\n      height: 6px;\n      border-radius: 2px;\n      background: ",
        ";\n    }\n    .g.is-on {\n      background: #2bc46d;\n    }\n    .y.is-on {\n      background: #f5b82e;\n    }\n    .r.is-on {\n      background: ",
        ";\n    }\n  }\n  .is-cut .es-lights span.is-on {\n    animation: es-flash 0.12s steps(2) infinite;\n  }\n  @keyframes es-flash {\n    50% {\n      background: ",
        ";\n    }\n  }\n\n  .es-main {\n    display: grid;\n    grid-template-columns: minmax(200px, 290px) minmax(0, 1fr) auto;\n    grid-template-areas: 'gauge info pedals';\n    align-items: center;\n    gap: 8px 26px;\n  }\n  .es-gauge {\n    grid-area: gauge;\n    min-width: 0;\n  }\n  .es-display {\n    grid-column: 1 / span 2;\n    grid-row: 1;\n    min-width: 0;\n\n    .es-status {\n      margin-top: 10px;\n      text-align: center;\n    }\n  }\n  .es-info {\n    grid-area: info;\n    min-width: 0;\n  }\n  .es-pedals {\n    grid-area: pedals;\n    display: flex;\n    justify-content: flex-end;\n    align-items: flex-end;\n    gap: 14px;\n  }\n\n  /* Tachometer. */\n  .es-tach {\n    display: block;\n    width: 100%;\n    height: auto;\n    font-variant-numeric: tabular-nums;\n  }\n  .es-dial {\n    fill: ",
        ";\n    stroke: ",
        ";\n    stroke-width: 1;\n  }\n  .es-track {\n    fill: none;\n    stroke: #3a3e4c;\n    stroke-width: 1.5;\n  }\n  .es-redzone {\n    fill: none;\n    stroke: ",
        ";\n    stroke-width: 6;\n  }\n  .es-tick {\n    stroke: #c9ccd8;\n    stroke-linecap: round;\n  }\n  .es-tick.is-red {\n    stroke: ",
        ";\n  }\n  .es-num {\n    fill: ",
        ";\n    font-size: 15px;\n    font-weight: 600;\n    text-anchor: middle;\n    dominant-baseline: central;\n  }\n  .es-num.is-red {\n    fill: ",
        ";\n  }\n  .es-unit {\n    fill: ",
        ";\n    font-size: 9px;\n    font-weight: 600;\n    letter-spacing: 0.06em;\n    text-anchor: middle;\n  }\n  .es-rpm {\n    fill: #fff;\n    font-size: 25px;\n    font-weight: 700;\n    text-anchor: middle;\n    font-variant-numeric: tabular-nums;\n  }\n  .is-off .es-rpm {\n    fill: ",
        ";\n  }\n  .es-needle {\n    transform-box: view-box;\n    transform-origin: 120px 120px;\n\n    line {\n      stroke: ",
        ";\n      stroke-width: 3.5;\n      stroke-linecap: round;\n    }\n  }\n  .es-hub {\n    fill: ",
        ";\n    stroke: ",
        ";\n    stroke-width: 2;\n  }\n\n  /* Readouts. */\n  .es-name {\n    font-size: 22px;\n    font-weight: 700;\n    line-height: 1.2;\n  }\n  .es-layout {\n    margin-top: 2px;\n    color: ",
        ";\n    font-size: 13px;\n\n    span {\n      white-space: nowrap;\n    }\n  }\n  .es-readouts {\n    display: grid;\n    grid-template-columns: repeat(3, auto);\n    justify-content: start;\n    gap: 6px 26px;\n    margin: 16px 0 14px;\n  }\n  /* Label on top, the number and its unit side by side; the number keeps room for three digits\n     so the unit never moves or wraps as the speed climbs past 99. */\n  .es-read {\n    display: grid;\n    grid-template-columns: auto auto;\n    justify-content: start;\n    align-items: baseline;\n    gap: 0 5px;\n    min-width: 0;\n\n    span {\n      grid-column: 1 / -1;\n      color: ",
        ";\n      font-size: 11px;\n      font-weight: 600;\n      letter-spacing: 0.08em;\n      text-transform: uppercase;\n    }\n    b {\n      min-width: 3ch;\n      font-size: 30px;\n      font-weight: 700;\n      line-height: 1.15;\n      font-variant-numeric: tabular-nums;\n    }\n    small {\n      color: ",
        ";\n      font-size: 13px;\n      white-space: nowrap;\n    }\n  }\n  .es-gear b {\n    min-width: 2ch;\n  }\n  .es-meter {\n    display: grid;\n    grid-template-columns: 64px minmax(0, 220px);\n    align-items: center;\n    gap: 10px;\n    margin-top: 7px;\n\n    span {\n      color: ",
        ";\n      font-size: 11px;\n      font-weight: 600;\n      letter-spacing: 0.08em;\n      text-transform: uppercase;\n    }\n    i {\n      display: block;\n      height: 6px;\n      overflow: hidden;\n      border-radius: 3px;\n      background: ",
        ";\n    }\n    em {\n      display: block;\n      height: 100%;\n      background: ",
        ";\n      transform: scaleX(0);\n      transform-origin: left center;\n    }\n    .is-boost {\n      background: #47b8ff;\n    }\n  }\n  .es-status {\n    min-height: 20px;\n    margin: 14px 0 0;\n    color: #b9bccb;\n    font-size: 13px;\n    line-height: 1.5;\n  }\n\n  /* Pedals: the pad tips forward on its bottom hinge while held. */\n  .es-pedal {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 10px;\n    padding: 0;\n    border: 0;\n    background: none;\n    color: ",
        ";\n    touch-action: none;\n    -webkit-touch-callout: none;\n  }\n  /* The gear lever, seen from above: a knob in a straight gate, + ahead and \u2212 behind. */\n  .es-lever {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 10px;\n  }\n  .es-lever-gate {\n    position: relative;\n    display: block;\n    width: 64px;\n    height: 172px;\n    border: 1px solid #4a4f5f;\n    border-radius: 12px;\n    background: #23262e;\n    box-shadow: 0 9px 0 -1px #08090c;\n  }\n  .es-lever-slot {\n    position: absolute;\n    top: 34px;\n    bottom: 34px;\n    left: 50%;\n    width: 8px;\n    margin-left: -4px;\n    border-radius: 4px;\n    background: #0b0c10;\n    pointer-events: none;\n  }\n  .es-lever-knob {\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 46px;\n    height: 46px;\n    margin: -23px 0 0 -23px;\n    border: 1px solid #5a5f70;\n    border-radius: 50%;\n    background: #3a3e4c;\n    box-shadow: 0 4px 0 #08090c;\n    color: ",
        ";\n    font-size: 18px;\n    font-weight: 700;\n    font-variant-numeric: tabular-nums;\n    pointer-events: none;\n    transition: transform 0.09s ease-out;\n  }\n  .es-lever.is-up .es-lever-knob {\n    transform: translateY(-30px);\n  }\n  .es-lever.is-down .es-lever-knob {\n    transform: translateY(30px);\n  }\n  .es-lever-half {\n    position: absolute;\n    left: 0;\n    right: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 5px;\n    height: 50%;\n    padding: 0;\n    border: 0;\n    background: none;\n    color: ",
        ";\n    font-size: 18px;\n    font-weight: 700;\n    line-height: 1;\n    touch-action: none;\n    -webkit-touch-callout: none;\n\n    :hover,\n    :active {\n      color: ",
        ";\n    }\n    kbd {\n      border-color: ", ";\n      background: ", ";\n      color: ",
        ";\n    }\n  }\n  .es-lever-half.is-up {\n    top: 0;\n    align-items: flex-start;\n    padding-top: 9px;\n    border-radius: 12px 12px 0 0;\n  }\n  .es-lever-half.is-down {\n    bottom: 0;\n    align-items: flex-end;\n    padding-bottom: 9px;\n    border-radius: 0 0 12px 12px;\n  }\n  .es-pedal-plate {\n    display: block;\n    width: 108px;\n    height: 172px;\n    perspective: 520px;\n  }\n  .is-brake .es-pedal-plate {\n    width: 112px;\n    height: 112px;\n  }\n  .es-pedal-pad {\n    display: block;\n    width: 100%;\n    height: 100%;\n    border: 1px solid #4a4f5f;\n    border-radius: 12px;\n    background: repeating-linear-gradient(180deg, #363a47 0 7px, #23262e 7px 12px);\n    box-shadow: 0 9px 0 -1px #08090c;\n    transform-origin: 50% 100%;\n    transition: transform 0.11s ease-out, box-shadow 0.11s ease-out;\n  }\n  .es-pedal:hover .es-pedal-pad {\n    border-color: #626879;\n  }\n  .es-pedal.is-down .es-pedal-pad {\n    box-shadow: 0 3px 0 -1px #08090c;\n    transform: rotateX(calc(var(--p, 1) * 30deg)) translateY(calc(var(--p, 1) * 3px));\n  }\n  .is-gas.is-down .es-pedal-pad {\n    border-color: ",
        ";\n  }\n  /* The gas pad fills up to the throttle while held; with a mouse a line shows where a press\n     would put it. */\n  .is-gas .es-pedal-pad {\n    position: relative;\n    overflow: hidden;\n  }\n  .es-pedal-fill {\n    position: absolute;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    height: calc(var(--p, 1) * 100%);\n    background: ",
        ";\n    opacity: 0;\n    transition: height 0.08s linear;\n  }\n  .es-pedal.is-down .es-pedal-fill {\n    opacity: 0.45;\n  }\n  .es-pedal-aim {\n    position: absolute;\n    left: 0;\n    right: 0;\n    bottom: calc(var(--aim, 1) * 85%);\n    border-top: 2px solid ",
        ";\n    opacity: 0;\n    pointer-events: none;\n    counter-reset: aim var(--aim-pct, 100);\n\n    ::after {\n      content: counter(aim) '%';\n      position: absolute;\n      right: 6px;\n      bottom: 3px;\n      padding: 1px 5px;\n      border-radius: 4px;\n      background: #08090c;\n      color: ",
        ";\n      font-size: 11px;\n      font-weight: 700;\n    }\n  }\n  @media (hover: hover) {\n    .es-pedal:not(.is-down):hover .es-pedal-aim {\n      opacity: 1;\n    }\n  }\n  .es-pedal-label b {\n    min-width: 34px;\n    color: ",
        ";\n    font-weight: 700;\n    font-variant-numeric: tabular-nums;\n  }\n  .es-pedal-slot {\n    display: inline-grid;\n    justify-items: start;\n\n    > * {\n      grid-area: 1 / 1;\n    }\n    b:not(.is-on),\n    kbd.is-off {\n      visibility: hidden;\n    }\n  }\n  .es-pedal-label {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    color: ",
        ";\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n\n    kbd {\n      border-color: ",
        ";\n      background: ", ";\n      color: ",
        ";\n    }\n  }\n\n  /* Bottom bar of the panel. */\n  .es-bar {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px;\n    margin-top: 14px;\n    padding-top: 14px;\n    border-top: 1px solid ",
        ";\n  }\n  .es-ignition {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    height: 36px;\n    padding: 0 14px;\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: ", ";\n    color: ",
        ";\n    font-size: 14px;\n    font-weight: 600;\n\n    i {\n      font-size: 18px;\n    }\n    :hover {\n      border-color: #5a5f70;\n    }\n  }\n  .es-ignition.is-on {\n    border-color: ",
        ";\n    color: #ff9a6b;\n  }\n  .es-modes {\n    display: inline-flex;\n    padding: 3px;\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: #1b1e27;\n\n    button {\n      height: 28px;\n      padding: 0 14px;\n      border: 0;\n      border-radius: 7px;\n      background: none;\n      color: #a7abbd;\n      font-size: 13px;\n      font-weight: 600;\n\n      :hover {\n        color: ",
        ";\n      }\n    }\n    .is-active,\n    .is-active:hover {\n      background: ", ";\n      color: ",
        ";\n    }\n  }\n  /* km/h or mph, at the right end of the bar. */\n  .es-units {\n    margin-left: auto;\n  }\n\n  /* Below the panel. */\n  .es-keys {\n    margin: 10px 0 18px;\n    color: ",
        ";\n    font-size: 12px;\n    line-height: 1.9;\n  }\n  .es-engines {\n    display: grid;\n    grid-template-columns: repeat(6, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .es-engine {\n    --card: ",
        ";\n    position: relative;\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n    min-width: 0;\n    padding: 10px 12px;\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: ", ";\n    color: ",
        ";\n    text-align: left;\n\n    :hover {\n      border-color: ",
        ";\n    }\n    kbd {\n      position: absolute;\n      right: 9px;\n      bottom: 9px;\n    }\n  }\n  .es-engine.is-active {\n    --card: ",
        ";\n    border-color: ", ";\n    background: ", ";\n    box-shadow: inset 0 0 0 1px ",
        ";\n  }\n  .es-art {\n    display: block;\n    width: 100%;\n    height: 60px;\n    margin: 0 0 8px;\n    color: ",
        ";\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 1.15;\n    stroke-linejoin: round;\n    stroke-linecap: round;\n    --crank: 30deg;\n\n    .f {\n      fill: var(--card);\n    }\n    .back {\n      opacity: 0.5;\n    }\n    .es-piston,\n    .es-pin {\n      fill: currentColor;\n      stroke: none;\n    }\n    .es-piston {\n      opacity: 0.6;\n      transform: translateY(calc((1 - cos(var(--crank) - var(--ph, 0deg))) * 4px));\n    }\n    .es-crank {\n      transform-box: view-box;\n      transform-origin: 48px 47px;\n      transform: rotate(var(--crank));\n    }\n    .es-rotor {\n      transform-box: view-box;\n      transform-origin: 48px 36px;\n      transform: translate(calc(cos(var(--crank)) * 3px), calc(sin(var(--crank)) * 3px))\n        rotate(calc(var(--crank) / 3));\n    }\n  }\n  .es-engine.is-active .es-art {\n    color: ",
        ";\n  }\n  .es-engine-name {\n    font-size: 14px;\n    font-weight: 700;\n    line-height: 1.3;\n  }\n  .es-engine-sub {\n    padding-right: 22px;\n    color: ",
        ";\n    font-size: 12px;\n  }\n  .es-blurb {\n    margin: 10px 0 16px;\n    color: ",
        ";\n    font-size: 14px;\n    line-height: 1.5;\n  }\n  /* Settings and recording, in one tray under the engines. */\n  .es-tray {\n    margin-top: 4px;\n    border: 1px solid ",
        ";\n    border-radius: 12px;\n    background: ",
        ";\n  }\n  .es-settings {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n    align-items: end;\n    gap: 14px 28px;\n    padding: 12px 18px 16px;\n  }\n  .es-field {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n  }\n  .es-field-label {\n    height: 27px;\n    color: ",
        ";\n    font-size: 12px;\n    line-height: 27px;\n    white-space: nowrap;\n  }\n  .es-seg {\n    display: inline-flex;\n    padding: 2px;\n    border: 1px solid ",
        ";\n    border-radius: 9px;\n    background: ",
        ";\n\n    button {\n      min-width: 52px;\n      height: 28px;\n      padding: 0 12px;\n      border: 0;\n      border-radius: 7px;\n      background: none;\n      color: ",
        ";\n      font-size: 13px;\n      font-weight: 600;\n      white-space: nowrap;\n\n      :hover {\n        color: ",
        ";\n      }\n    }\n    .is-active,\n    .is-active:hover {\n      background: ", ";\n      color: ",
        ";\n      box-shadow: 0 0 0 1px ",
        ";\n    }\n  }\n  .es-actions {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px;\n    padding: 12px 18px;\n    border-top: 1px solid ",
        ";\n  }\n  .es-rec:not(.is-rec) i {\n    color: #e5372c;\n  }\n  .es-note {\n    margin-left: auto;\n    color: ",
        ";\n    font-size: 12px;\n  }\n  .es-take {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px 14px;\n    padding: 12px 18px;\n    border-top: 1px solid ",
        ";\n\n    audio {\n      height: 40px;\n      max-width: 100%;\n    }\n  }\n  .es-take-info {\n    flex: 1;\n    min-width: 140px;\n    color: ",
        ";\n    font-size: 14px;\n  }\n  .es-x {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 36px;\n    height: 36px;\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: ", ";\n    color: ",
        ";\n    font-size: 20px;\n\n    ::after {\n      left: auto;\n      right: 0;\n      transform: none;\n    }\n  }\n\n  /* Effects, the run timer and the comparison: plain boxes under the engines. */\n  .es-extras {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);\n    gap: 12px;\n    margin-bottom: 12px;\n  }\n  .es-box {\n    min-width: 0;\n    padding: 14px 18px 16px;\n    border: 1px solid ",
        ";\n    border-radius: 12px;\n    background: ",
        ";\n  }\n  .es-compare {\n    margin-bottom: 12px;\n  }\n  .es-box-title {\n    margin: 0 0 10px;\n    font-size: 15px;\n    font-weight: 700;\n  }\n  .es-box-note {\n    margin: 10px 0 0;\n    color: ",
        ";\n    font-size: 13px;\n    line-height: 1.45;\n  }\n  .es-box-actions {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 10px;\n    margin-top: 12px;\n  }\n  .es-fx .checkbox-text,\n  .es-take .checkbox-text {\n    font-size: 14px;\n  }\n  .es-box .es-seg {\n    align-self: flex-start;\n  }\n  .es-fx {\n    display: grid;\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 0 16px;\n    margin-bottom: 6px;\n\n    .checkbox {\n      min-width: 0;\n    }\n  }\n  .es-times {\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .es-time {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    padding: 8px 10px;\n    border: 1px solid ",
        ";\n    border-radius: 8px;\n\n    span {\n      color: ",
        ";\n      font-size: 12px;\n      white-space: nowrap;\n    }\n    b {\n      font-size: 18px;\n      font-variant-numeric: tabular-nums;\n      white-space: nowrap;\n    }\n    small {\n      color: ",
        ";\n      font-size: 12px;\n      white-space: nowrap;\n    }\n  }\n  .es-time.is-live b {\n    color: ",
        ";\n  }\n  .es-compare-row {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr) auto;\n    align-items: end;\n    gap: 12px 16px;\n\n    .select {\n      margin: 0;\n    }\n  }\n  .es-compare-a {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    padding-bottom: 8px;\n\n    b {\n      overflow: hidden;\n      font-size: 15px;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n  }\n  .es-chart {\n    --a: ",
        ";\n    --b: ", ";\n    --grid: ",
        ";\n    display: block;\n    width: 100%;\n    height: 150px;\n    margin-top: 12px;\n    border: 1px solid ",
        ";\n    border-radius: 8px;\n  }\n  .es-legend {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 6px 18px;\n    margin-top: 8px;\n    color: ",
        ";\n    font-size: 13px;\n  }\n  .es-legend-item i {\n    display: inline-block;\n    width: 18px;\n    margin-right: 6px;\n    vertical-align: middle;\n    border-top: 2px solid ",
        ";\n  }\n  .es-legend-item.is-b i {\n    border-top: 2px dashed ",
        ";\n  }\n  .es-legend-diff {\n    flex-basis: 100%;\n    color: ",
        ";\n    font-weight: 600;\n  }\n  .es-take {\n    display: block;\n  }\n  .es-engines.is-five {\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n  }\n  .es-box-note.is-top {\n    margin: 0 0 12px;\n  }\n  .es-box-row {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: flex-end;\n    gap: 12px 16px;\n  }\n  .es-seg button:disabled {\n    color: ",
        ";\n    cursor: default;\n    opacity: 0.6;\n  }\n  /* Exhaust page: the five setups, then the crossover, pipe and listening spot. */\n  .es-exhaust {\n    margin-bottom: 12px;\n  }\n  .es-setups {\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    gap: 8px;\n  }\n  .es-setup {\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n    min-width: 0;\n    padding: 10px 12px;\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: ", ";\n    color: ",
        ";\n    text-align: left;\n\n    :hover {\n      border-color: ",
        ";\n    }\n    b {\n      font-size: 14px;\n    }\n    span {\n      color: ",
        ";\n      font-size: 12px;\n      line-height: 1.4;\n    }\n  }\n  .es-setup.is-active {\n    --card: ",
        ";\n    border-color: ", ";\n    background: ", ";\n    box-shadow: inset 0 0 0 1px ",
        ";\n  }\n  .es-setup {\n    --card: ",
        ";\n  }\n  /* The exhaust line of each setup: removed parts are dashed outlines the pipe runs through. */\n  .es-xart {\n    display: block;\n    width: 100%;\n    height: 44px;\n    margin-bottom: 6px;\n    color: ",
        ";\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 1.3;\n    stroke-linejoin: round;\n    stroke-linecap: round;\n\n    .f {\n      fill: var(--card);\n    }\n    .is-gone {\n      opacity: 0.55;\n      stroke-dasharray: 2 2.5;\n    }\n  }\n  .es-setup.is-active .es-xart {\n    color: ",
        ";\n  }\n  .es-xo {\n    width: 22px;\n    height: 11px;\n    margin-right: 6px;\n    vertical-align: -1px;\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 1.6;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n  }\n  .es-exhaust-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 16px;\n    margin-bottom: 10px;\n\n    .es-box-title {\n      margin: 0;\n    }\n    > :last-child {\n      flex: 0 1 240px;\n      min-width: 0;\n      margin: 0;\n    }\n  }\n  .es-exhaust-row {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 6px 24px;\n    margin-top: 10px;\n  }\n  .es-meter.is-light {\n    grid-template-columns: 48px minmax(0, 1fr);\n    margin-top: 14px;\n\n    span {\n      color: ",
        ";\n    }\n    i {\n      height: 8px;\n      background: ", ";\n    }\n    em {\n      background: ",
        ";\n      transition: none;\n    }\n  }\n  .es-take-head {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 10px 14px;\n  }\n  .es-take-edit {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr) auto;\n    align-items: end;\n    gap: 10px 24px;\n    margin-top: 10px;\n  }\n  .es-take-save {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: end;\n    gap: 10px 16px;\n    margin-top: 12px;\n  }\n\n  @media (hover: none) {\n    .es-keys,\n    .es-engine kbd,\n    .es-pedal-label kbd,\n    .es-lever kbd {\n      display: none;\n    }\n  }\n\n  @media (max-width: 1000px) {\n    .es-engines,\n    .es-engines.is-five {\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n    }\n    .es-setups {\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n    .es-extras {\n      grid-template-columns: minmax(0, 1fr);\n    }\n  }\n\n  @media (max-width: 860px) {\n    .es-engines,\n    .es-engines.is-five {\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n    }\n    .es-settings {\n      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n    }\n    .es-take-edit {\n      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n\n      > .es-field {\n        grid-column: 1 / -1;\n      }\n    }\n  }\n\n  @media (max-width: 700px) {\n    .es-panel {\n      padding: 14px 14px 14px;\n    }\n    .es-main {\n      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n      grid-template-areas:\n        'gauge info'\n        'pedals pedals';\n      gap: 12px 14px;\n    }\n    .es-name {\n      font-size: 18px;\n    }\n    .es-layout {\n      font-size: 12px;\n    }\n    .es-readouts {\n      grid-template-columns: repeat(2, auto);\n      gap: 6px 18px;\n      margin: 10px 0 8px;\n    }\n    .es-read b {\n      font-size: 24px;\n    }\n    .es-meter {\n      grid-template-columns: 58px minmax(0, 1fr);\n    }\n    .es-status {\n      display: none;\n    }\n    .es-pedals {\n      justify-content: center;\n      gap: 18px;\n      padding-top: 6px;\n    }\n    .es-pedal-plate {\n      width: 104px;\n      height: 130px;\n    }\n    .is-brake .es-pedal-plate {\n      width: 104px;\n      height: 96px;\n    }\n    /* One swipeable row, so the engines sit right under the panel. */\n    .es-engines,\n    .es-engines.is-five {\n      grid-template-columns: none;\n      grid-auto-flow: column;\n      grid-auto-columns: 44%;\n      overflow-x: auto;\n      padding-bottom: 6px;\n      scroll-snap-type: x mandatory;\n      scrollbar-width: thin;\n    }\n    .es-engine {\n      scroll-snap-align: start;\n    }\n    .es-keys {\n      margin: 8px 0 12px;\n    }\n    .es-ignition {\n      height: 42px;\n    }\n    .es-lever-gate {\n      width: 56px;\n      height: 130px;\n    }\n    .es-lever-knob {\n      width: 40px;\n      height: 40px;\n      margin: -20px 0 0 -20px;\n    }\n    .es-lever.is-up .es-lever-knob {\n      transform: translateY(-22px);\n    }\n    .es-lever.is-down .es-lever-knob {\n      transform: translateY(22px);\n    }\n    .es-modes button {\n      height: 36px;\n    }\n    .es-settings {\n      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n      gap: 10px 16px;\n      padding: 8px 14px 14px;\n\n      > :nth-child(-n + 2) {\n        grid-column: 1 / -1;\n      }\n    }\n    .es-actions,\n    .es-take {\n      padding: 12px 14px;\n    }\n    .es-note {\n      flex-basis: 100%;\n      margin-left: 0;\n    }\n    .es-seg {\n      display: flex;\n\n      button {\n        flex: 1 0 auto;\n      }\n    }\n    .es-take-info {\n      flex-basis: 100%;\n    }\n    .es-box {\n      padding: 12px 14px 14px;\n    }\n    .es-setups {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n    .es-exhaust-row .es-field {\n      flex-basis: 100%;\n    }\n    .es-box .es-seg {\n      align-self: stretch;\n    }\n    .es-times {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n\n      > :first-child {\n        grid-column: 1 / -1;\n      }\n    }\n    .es-compare-row {\n      grid-template-columns: minmax(0, 1fr);\n    }\n    .es-take-edit {\n      grid-template-columns: minmax(0, 1fr);\n    }\n  }\n"]);
      return r = function() {
        return n
      },
        n
    }
    var a = function(n) {
      return function(e) {
        return e.theme.colors[n]
      }
    },
      o = {
        bg: "#14161d",
        face: "#1b1e27",
        line: "#2b2f3b",
        well: "#232631",
        edge: "#353946",
        text: "#e9eaf2",
        muted: "#8d91a6",
        needle: "#ff6a2b",
        red: "#ff4a3d"
      },
      l = s.default.div.withConfig({
        componentId: "sc-4a126060-0"
      })(r(), a("font"), a("border"), a("white"), a("font3"), a("blue"), a("font"), o.bg, o.text, o.needle, o.well, o.red,
        o.well, o.face, o.line, o.red, o.red, o.text, o.red, o.muted, o.muted, o.needle, o.well, o.needle, o.muted, o.muted,
        o.muted, o.muted, o.well, o.needle, o.text, o.text, o.muted, o.text, o.edge, o.well, o.muted, o.needle, o.needle,
        o.text, o.text, o.needle, o.muted, o.edge, o.well, o.muted, o.line, o.edge, o.well, o.text, o.needle, o.line, o.text,
        o.text, o.bg, a("font3"), a("white"), a("border"), a("white"), a("font"), a("borderDark"), a("tag"), a("blue"),
        a("tag"), a("blue"), a("font3"), a("blue"), a("font3"), a("font2"), a("border"), a("white"), a("font2"), a("border"),
        a("background3"), a("font2"), a("font"), a("white"), a("blue"), a("border"), a("border"), a("font3"), a("border"),
        a("font2"), a("border"), a("white"), a("font2"), a("border"), a("white"), a("font3"), a("border"), a("font3"), a("font2"),
        a("blue"), a("blue"), a("font"), a("border"), a("border"), a("font2"), a("blue"), a("font"), a("font"), a("font3"),
        a("border"), a("white"), a("font"), a("borderDark"), a("font3"), a("tag"), a("blue"), a("tag"), a("blue"), a("white"),
        a("font3"), a("blue"), a("font3"), a("background3"), a("blue"))
  },
  513096: function(n, e, t) {
    t.d(e, {
      BB: function() {
        return x
      },
      mC: function() {
        return y
      },
      ZP: function() {
        return A
      },
      dx: function() {
        return M
      },
      Cu: function() {
        return k
      }
    });
    var i = t(147568),
      s = t(414924),
      r = t(626042),
      a = t(269396),
      o = t(10253),
      l = t(180342),
      c = t(570655),
      h = t(667294),
      u = t(811163),
      d = t(639421),
      p = t(307297);
    function f() {
      var n = (0, p.Z)(["\nconst TAU = Math.PI * 2;\nconst DEG = 180 / Math.PI;\nconst clamp = (x, a, b) => (x < a ? a : x > b ? b : x);\nconst smooth = x => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };\n\nclass Biquad {\n  constructor() { this.b0 = 1; this.b1 = 0; this.b2 = 0; this.a1 = 0; this.a2 = 0; this.z1 = 0; this.z2 = 0; }\n  set(type, f, q, db, sr) {\n    const w = (TAU * Math.min(Math.max(f, 10), sr * 0.45)) / sr;\n    const cs = Math.cos(w), sn = Math.sin(w), al = sn / (2 * q);\n    const A = Math.pow(10, (db || 0) / 40);\n    let b0, b1, b2, a0, a1, a2;\n    if (type === 'lp') { b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = b0; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al; }\n    else if (type === 'hp') { b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = b0; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al; }\n    else if (type === 'bp') { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al; }\n    else if (type === 'peak') { b0 = 1 + al * A; b1 = -2 * cs; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * cs; a2 = 1 - al / A; }\n    else {\n      const sq = 2 * Math.sqrt(A) * (sn / Math.SQRT2);\n      b0 = A * (A + 1 - (A - 1) * cs + sq); b1 = 2 * A * (A - 1 - (A + 1) * cs); b2 = A * (A + 1 - (A - 1) * cs - sq);\n      a0 = A + 1 + (A - 1) * cs + sq; a1 = -2 * (A - 1 + (A + 1) * cs); a2 = A + 1 + (A - 1) * cs - sq;\n    }\n    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = a1 / a0; this.a2 = a2 / a0;\n  }\n  run(x) {\n    const y = this.b0 * x + this.z1;\n    this.z1 = this.b1 * x - this.a1 * y + this.z2;\n    this.z2 = this.b2 * x - this.a2 * y;\n    return y;\n  }\n  reset() { this.z1 = 0; this.z2 = 0; }\n}\n\n// A pipe: a delay loop whose length sets the resonance; the open end reflects the wave back\n// inverted, and the hot walls damp the highs on each trip.\nclass Pipe {\n  constructor(n) { this.n = n; this.buf = new Float32Array(n); this.i = 0; this.lp = 0; this.d = 200; this.fb = -0.5; this.damp = 0.4; }\n  run(x) {\n    const r = this.i - this.d;\n    let a = Math.floor(r);\n    const fr = r - a;\n    if (a < 0) a += this.n;\n    let b = a + 1;\n    if (b >= this.n) b -= this.n;\n    const dv = this.buf[a] + (this.buf[b] - this.buf[a]) * fr;\n    this.lp += (dv - this.lp) * this.damp;\n    const y = x + this.fb * this.lp;\n    this.buf[this.i] = y;\n    this.i = this.i + 1 >= this.n ? 0 : this.i + 1;\n    return y;\n  }\n  reset() { this.buf.fill(0); this.lp = 0; }\n}\n\nclass EngineCore {\n  constructor(sr) {\n    this.sr = sr;\n    this.seed = (Math.random() * 4294967296) >>> 0;\n    this.cfg = null;\n    this.w = 0; this.v = 0; this.gear = 0; this.mode = 0;\n    this.gas = 0; this.brake = 0; this.clutch = 0; this.ped = 0; this.pedPrev = 0; this.te = 0;\n    this.running = false; this.crankT = 0; this.flare = 0;\n    this.idleI = 0; this.cutT = 0; this.shiftT = 0; this.shiftDir = 0; this.shiftLen = 0.2; this.shiftPop = 0;\n    this.boost = 0; this.bovT = 9; this.bovA = 0;\n    this.heat = 0; this.load = 0; this.loadS = 0; this.fuel = false; this.fireS = 0; this.fireCut = false;\n    this.theta = 0; this.wPrev = 0;\n    this.pops = 1; this.bassDb = 3;\n    // Effects the driver switches on: anti-lag, two-step launch control, supercharger, straight-cut\n    // gears, a diesel's engine brake, the hot-blown overrun of a 2010s Formula 1 V8, and a\n    // motorcycle's drive chain.\n    this.fx = { antilag: false, launch: false, sc: false, whine: false, jake: false, blown: false, chain: false };\n    this.launchOn = false; this.overrun = false; this.jakeOn = false;\n    this.burble = 0; this.burbleLen = 1; this.chain = 0; this.wasFuel = false;\n    // Afterfire voices: unburnt fuel lighting off in the hot pipe behind the engine.\n    this.voA = new Float32Array(12); this.voT = new Float32Array(12); this.voF = new Float32Array(12);\n    this.voB = new Uint8Array(12); this.voC = new Float32Array(12); this.voN = 0; this.nzRaw = 0;\n    this.popLp = [new Biquad(), new Biquad()];\n    // A standing-start run: 0-60 mph, 0-100 and 0-200 km/h and the quarter mile.\n    this.dist = 0; this.runDist = 0;\n    this.run = { state: 0, t: 0, t60: 0, t100: 0, t200: 0, t402: 0, trap: 0 };\n    // A list of pedal moves played in time, for comparisons that need the same run on each engine.\n    this.script = null; this.scriptT = 0; this.scriptI = 0; this.scriptId = 0; this.scriptDone = 0;\n    this.lap = null; this.lastLap = null;\n    // Where the listener is: 0 by the tailpipe, 1 in the driver's seat, 2 at the trackside.\n    this.listener = 0; this.flyX = 0; this.flyD = 14;\n    this.dl = [new Float32Array(1 << 17), new Float32Array(1 << 17)]; this.dlI = 0; this.air = 0;\n    this.cabLp = [new Biquad(), new Biquad()]; this.cabBoom = [new Biquad(), new Biquad()];\n    // A two-stroke: how far it is on the pipe (in its powerband), and the ring of its thin steel\n    // expansion chamber, struck by every pulse.\n    this.onPipe = 0; this.ringBp = new Biquad(); this.chPh = 0; this.chRat = 0;\n    // A big air-cooled pushrod twin: the thud of each big cylinder felt in the chest, one voice per\n    // pipe, and the tick of its valvetrain, a few clicks through each turn.\n    this.thA = [0, 0]; this.thT = [0, 0]; this.thPh = [0, 0];\n    this.tkA = new Float32Array(6); this.tkT = new Float32Array(6); this.tkN = 0;\n    this.tickBp = new Biquad(); this.tickBp2 = new Biquad();\n    this.scPh = 0; this.gwPh = 0; this.ersPh = 0; this.lvl = -90; this.lvlAcc = 0; this.lvlN = 0;\n    this.fade = 1; this.fadeTo = 1; this.pending = null;\n    this.pipes = [new Pipe(4096), new Pipe(4096)];\n    this.tail = [new Pipe(512), new Pipe(512)];\n    this.muf = [new Biquad(), new Biquad()];\n    this.muf2 = [new Biquad(), new Biquad()];\n    // Rasp: the hiss of gas tearing through an open pipe, riding on each pulse past the muffler.\n    this.raspBp = [new Biquad(), new Biquad()];\n    this.body = [new Biquad(), new Biquad()];\n    this.rad = [0, 0];\n    this.shelf = [new Biquad(), new Biquad()];\n    this.intakeBp = new Biquad();\n    this.knockBp = new Biquad();\n    this.bovHp = new Biquad();\n    this.hissBp = new Biquad();\n    this.starterBp = new Biquad();\n    this.windLp = new Biquad();\n    this.env = 0; this.knock = 0; this.turboPh = 0; this.starterPh = 0;\n    this.lim = 1; this.dc = [0, 0, 0, 0];\n    this.pt = new Float32Array(16); this.pL = new Float32Array(16); this.pA = new Float32Array(16); this.pR = new Float32Array(16);\n    this.nzL = 0; this.envF = 0; this.comp = 0; this.autoHold = 0;\n    this.active = new Uint8Array(16);\n    this.hissBp.set('bp', 3600, 1.4, 0, sr);\n    this.bovHp.set('hp', 1400, 0.7, 0, sr);\n    this.starterBp.set('bp', 520, 0.9, 0, sr);\n    this.windLp.set('lp', 500, 0.6, 0, sr);\n    this.knockBp.set('bp', 2300, 3, 0, sr);\n    this.setBass(3);\n  }\n\n  rand() { this.seed = (this.seed * 1664525 + 1013904223) >>> 0; return this.seed / 2147483648 - 1; }\n\n  setBass(db) { this.bassDb = db; for (const s of this.shelf) s.set('shelf', 120, 0.7, db, this.sr); }\n\n  setEngine(cfg) {\n    if (this.cfg && (this.running || this.w > 1)) { this.pending = cfg; this.fadeTo = 0; return; }\n    this.apply(cfg);\n  }\n\n  apply(cfg) {\n    const old = this.cfg;\n    const sr = this.sr;\n    if (old && this.w > 1) {\n      const f = (this.w * 60 / TAU - old.idle) / (old.redline - old.idle);\n      this.w = ((cfg.idle + clamp(f, -0.3, 1) * (cfg.redline - cfg.idle)) * TAU) / 60;\n    }\n    this.cfg = cfg;\n    // Moving in gear, the new engine takes the gear of its own box that fits the road speed.\n    if (this.gear > 0) {\n      this.gear = this.fitGear(this.w);\n      if (this.v >= 1) this.w = Math.max(this.wheelW(this.gear), (cfg.idle * TAU) / 60);\n    }\n    for (let b = 0; b < 2; b++) {\n      const p = this.pipes[b];\n      p.reset(); p.d = cfg.pipeMs[b] * 0.001 * sr; p.fb = cfg.fb; p.damp = cfg.damp;\n      const t = this.tail[b];\n      t.reset(); t.d = cfg.tailMs * 0.001 * sr; t.fb = 0.3; t.damp = 0.5;\n      this.muf[b].reset(); this.muf[b].set('lp', cfg.muffler, cfg.mufflerQ, 0, sr);\n      this.muf2[b].reset(); this.muf2[b].set('lp', cfg.muffler * (cfg.mufSlope || 2.2), 0.6, 0, sr);\n      this.raspBp[b].reset(); this.raspBp[b].set('bp', cfg.raspHz || 2400, 0.6, 0, sr);\n      this.body[b].reset(); this.body[b].set('peak', cfg.body[0], 1.4, cfg.body[1], sr);\n    }\n    this.ringBp.reset(); if (cfg.ring) this.ringBp.set('bp', cfg.ring[0], cfg.ring[2] || 9, 0, sr);\n    this.tickBp.reset(); this.tickBp.set('bp', 3400, 1.6, 0, sr);\n    this.tickBp2.reset(); this.tickBp2.set('bp', 1150, 4, 0, sr);\n    this.onPipe = 0;\n    this.active.fill(0); this.voA.fill(0);\n    this.boost = 0; this.knock = 0; this.env = 0; this.burble = 0; this.chain = 0;\n    const tone = cfg.popTone || clamp(cfg.muffler * 4, 2500, 9000);\n    for (let b = 0; b < 2; b++) {\n      this.popLp[b].reset(); this.popLp[b].set('lp', tone, 0.7, 0, sr);\n      this.cabLp[b].reset(); this.cabLp[b].set('lp', 1500, 0.6, 0, sr);\n      this.cabBoom[b].reset(); this.cabBoom[b].set('peak', cfg.droneHz || 110, 2, cfg.droneDb === undefined ? 9 : cfg.droneDb, sr);\n    }\n  }\n\n  start() {\n    if (this.running || this.crankT > 0 || !this.cfg) return;\n    this.crankT = this.cfg.crank;\n  }\n\n  quickStart() {\n    if (this.running || !this.cfg) return;\n    this.crankT = 0; this.running = true; this.idleI = 0.06;\n    this.w = Math.max(this.w, (this.cfg.idle * 0.95 * TAU) / 60); this.flare = 0.25;\n  }\n\n  stop() { this.running = false; this.crankT = 0; }\n\n  // The onboard lap: a driver who knows where each corner of the track starts and ends brakes\n  // late to the speed the car's grip and downforce allow in it, holds that through the corner and\n  // floors it on the way out. The lap is flying: it starts and ends at the exit of the last corner.\n  startLap(track, id) {\n    if (!this.cfg || !track) return;\n    const last = track.corners[track.corners.length - 1];\n    this.script = null;\n    this.roll(Math.min(this.cornerV(last[2]), 90));\n    this.lap = { corners: track.corners, len: track.length, sectors: track.sectors.map(f => f * track.length), pos: 0, t: 0, splits: [] };\n    this.scriptId = id || 0;\n  }\n\n  // The fastest a corner of radius r can be taken: grip, plus downforce growing with speed.\n  cornerV(r) {\n    const c = this.cfg;\n    const k = 1 / r - (c.downforce || 0) / c.mass;\n    return k <= 0 ? 1e9 : Math.sqrt((c.grip || 9) / k);\n  }\n\n  lapDrive(dt) {\n    const L = this.lap;\n    const c = this.cfg;\n    const v = this.v;\n    L.pos += v * dt; L.t += dt;\n    while (L.splits.length < L.sectors.length && L.pos >= L.sectors[L.splits.length]) L.splits.push(L.t);\n    if (L.pos >= L.len) {\n      this.lastLap = { t: L.t, splits: [...L.splits, L.t], engine: c.id };\n      this.lap = null; this.gas = 0; this.brake = 0; this.scriptDone = this.scriptId;\n      return;\n    }\n    const dec = (c.brakeG || 9) * 0.9;\n    let gas = 1;\n    let brake = 0;\n    for (let i = 0; i < L.corners.length; i++) {\n      const [s, e, r] = L.corners[i];\n      if (e <= L.pos) continue;\n      const vc = this.cornerV(r) * 0.97;\n      if (L.pos >= s) {\n        // In the corner: hold its speed.\n        gas = Math.min(gas, clamp(0.35 + (vc - v) * 0.5, 0, 1));\n        if (v > vc * 1.04) brake = Math.max(brake, clamp((v - vc) * 0.15, 0, 1));\n      } else if (v > vc && s - L.pos <= (v * v - vc * vc) / (2 * dec) + v * 0.04) {\n        // The braking point of a corner ahead.\n        brake = 1;\n      }\n    }\n    this.gas = brake >= 1 ? 0 : gas;\n    this.brake = brake;\n  }\n\n  // Puts the car on the move at v m/s in the gear that fits, for a fly-by.\n  roll(v) {\n    if (!this.cfg) return;\n    this.quickStart();\n    this.v = v;\n    if (this.mode === 0) this.setMode(1);\n    this.gear = this.fitGear((this.cfg.redline * 0.85 * TAU) / 60);\n    this.w = this.wheelW(this.gear);\n  }\n\n  setListener(m, x0, d) {\n    this.listener = m;\n    if (m === 2) { this.flyX = x0 || -320; this.flyD = d || 14; this.dl[0].fill(0); this.dl[1].fill(0); }\n  }\n\n  // Engine speed the wheels ask for in gear g at the present road speed.\n  wheelW(g) { const c = this.cfg; return (this.v / c.wheel) * c.gears[g - 1] * c.final; }\n\n  // The gear that puts the engine nearest wTarget at this road speed without reaching the limiter.\n  // Faster than the car goes in top gear, it comes down to its top speed.\n  fitGear(wTarget) {\n    const c = this.cfg;\n    if (this.v < 1) return 1;\n    const lim = (c.limiter * 0.95 * TAU) / 60;\n    let best = c.gears.length, err = Infinity;\n    for (let g = 1; g <= c.gears.length; g++) {\n      const ww = this.wheelW(g);\n      if (ww <= lim && Math.abs(ww - wTarget) < err) { err = Math.abs(ww - wTarget); best = g; }\n    }\n    const top = this.wheelW(best);\n    if (top > lim) this.v *= lim / top;\n    return best;\n  }\n\n  shift(dir) {\n    const c = this.cfg;\n    if (!c || this.shiftT > 0) return;\n    const g = clamp(this.gear + dir, 0, c.gears.length);\n    if (g === this.gear) return;\n    if (this.mode === 1 && g === 0) return;\n    // A motorcycle's box is 1-N-2-3-4-5-6: kicking down from first finds no neutral below it.\n    if (c.bike && this.mode === 2 && g === 0) return;\n    // Like a real sequential box, it refuses a gear that would throw the engine past its limiter.\n    if (g > 0 && (this.wheelW(g) * 60) / TAU > c.limiter * 0.98) return;\n    this.gear = g; this.shiftDir = dir;\n    this.shiftLen = dir > 0 ? c.shiftUp : c.shiftDown || 0.24;\n    this.shiftT = this.shiftLen;\n    // A hard upshift: a race box cuts the ignition for a few hundredths of a second, which gives a\n    // short brap of small cracks; a road car's driver (or its gearbox) lifts, so a hot exhaust may\n    // burble once or twice as the throttle shuts, and a turbo blows off.\n    const hard = dir > 0 && this.ped > 0.5 && (this.w * 60) / TAU > c.redline * 0.55;\n    this.shiftPop = 0;\n    if (hard && c.shiftUp < 0.1) this.shiftPop = 2 + (this.rand() > 0 ? 1 : 0);\n    else if (hard) {\n      this.burbleLen = this.burble = 0.08 + 0.12 * this.heat;\n      if (c.turbo && !this.fx.antilag && this.boost > 0.35 && this.bovT > 0.3) {\n        this.bovT = 0; this.bovA = this.boost * 0.75; this.boost *= 0.6;\n      }\n    }\n  }\n\n  setMode(m) {\n    this.mode = m;\n    if (m === 0) this.gear = 0;\n    else if (this.gear === 0 && this.cfg) {\n      // Rolling out of neutral, it takes the gear that fits the speed, not first.\n      const idleW = (this.cfg.idle * TAU) / 60;\n      this.gear = this.fitGear(clamp(this.w, idleW * 1.5, (this.cfg.redline * 0.7 * TAU) / 60));\n    } else if (this.gear === 0) this.gear = 1;\n  }\n\n  torqueCurve(x) {\n    // A two-stroke's expansion chamber only works in a band of revs: below it the engine is flat,\n    // then it comes on the pipe with a rush, and past the band it falls away.\n    const band = this.cfg.band;\n    if (band) {\n      const on = smooth((x - band[0]) / 0.12);\n      const off = x > band[1] ? clamp(1 - (x - band[1]) / 0.25, 0.25, 1) : 1;\n      return (0.46 + 0.74 * on) * off;\n    }\n    const p = this.cfg.peak;\n    const d = (x - p) / (x < p ? p : 1.3 - p);\n    return Math.max(0.3, 1 - 0.55 * d * d);\n  }\n\n  physics(dt) {\n    if (this.lap) this.lapDrive(dt);\n    const c = this.cfg;\n    const idleW = (c.idle * TAU) / 60;\n    const redW = (c.redline * TAU) / 60;\n    const r = c.wheel;\n    this.pedPrev = this.ped;\n    const tgt = this.running || this.crankT > 0 ? this.gas : 0;\n    this.ped += clamp(tgt - this.ped, -dt * 9, dt * 7);\n\n    // Turbo boost builds with throttle and revs, with lag; a sharp lift dumps it with a flutter.\n    // Anti-lag keeps it spooled off the throttle by burning fuel in the hot side.\n    if (c.turbo) {\n      const bt = this.overrun && this.fx.antilag ? 0.8 : this.fuel ? clamp(this.ped * ((this.w / redW - 0.22) / 0.35), 0, 1) : 0;\n      const spool = this.overrun && this.fx.antilag ? 4 : 1.5;\n      this.boost += (bt - this.boost) * dt * (bt > this.boost ? spool : 5);\n    }\n\n    if (this.crankT > 0) {\n      this.crankT -= dt;\n      const cw = (c.crankRpm * TAU) / 60;\n      this.w += (cw - this.w) * Math.min(1, dt * 8);\n      this.fuel = false;\n      if (this.crankT <= 0) { this.running = true; this.flare = 0.9; this.idleI = 0.05; }\n      return;\n    }\n\n    if (this.cutT > 0) this.cutT -= dt;\n    if (this.flare > 0) this.flare -= dt;\n    const rpm = (this.w * 60) / TAU;\n    const fx = this.fx;\n    // Two-step: standing still with the gas floored (and the brake held in gear), a second, lower\n    // limiter holds the launch revs and bangs away until the car moves.\n    this.launchOn = fx.launch && this.running && this.v < 0.5 && (this.gear === 0 || this.brake > 0) && this.ped > 0.6;\n    const limit = this.launchOn ? c.launchRpm || c.redline * 0.55 : c.limiter;\n    if (this.running && rpm >= limit && this.cutT <= 0) this.cutT = this.launchOn ? 0.03 : c.cut;\n    // Anti-lag (turbo) and the blown-diffuser map keep firing off the throttle, late and rough.\n    this.overrun = ((fx.antilag && c.turbo) || (fx.blown && c.blown)) && this.running && this.ped < 0.1 && rpm > c.idle * 1.6;\n    this.jakeOn = fx.jake && c.diesel && this.running && this.ped < 0.03 && rpm > c.idle * 1.2;\n    if (this.burble > 0) this.burble -= dt;\n\n    let gear = this.gear;\n    if (this.shiftT > 0) {\n      this.shiftT -= dt;\n      if (this.shiftT <= 0) this.shiftT = 0;\n    }\n\n    // The idle controller holds the idle speed with a little air when the pedal is up.\n    if (this.running) {\n      this.idleI = clamp(this.idleI + ((idleW - this.w) / idleW) * dt * 2.5, 0, 0.5);\n    }\n    const idleThr = this.running ? clamp(this.idleI + ((idleW - this.w) / idleW) * 1.8, 0, 0.7) : 0;\n    let thr = this.running ? Math.max(this.ped, idleThr, this.flare > 0 ? this.flare * 0.5 : 0) : 0;\n    // During a shift the gearbox cuts the power on the way up and blips the throttle on the way down.\n    let blipW = 0;\n    if (this.shiftT > 0 && gear > 0) {\n      if (this.shiftDir > 0) thr = idleThr;\n      else {\n        const G = c.gears[gear - 1] * c.final;\n        blipW = (this.v / r) * G;\n        thr = Math.max(thr, clamp(((blipW - this.w) / this.w) * 5, 0, 1));\n      }\n    }\n    // Decel fuel cut: off the pedal above idle the injectors stop.\n    const coast = this.ped < 0.03 && this.w > idleW * 1.5 && !(blipW && thr > 0.05) && this.flare <= 0 && !this.overrun;\n    this.fuel = this.running && this.cutT <= 0 && !coast;\n    // Lifting off from high revs opens a window of pops and crackle, longer when the pipes are hot.\n    if (this.wasFuel && !this.fuel && this.cutT <= 0 && rpm > c.idle * 2) {\n      this.burbleLen = this.burble = (0.35 + 1.1 * this.heat) * (0.6 + 0.4 * clamp(rpm / c.redline, 0, 1));\n    }\n    this.wasFuel = this.fuel;\n    if (this.overrun) thr = Math.max(thr, 0.14);\n    if (this.shiftT > 0 && this.shiftDir > 0 && gear > 0 && this.w > idleW * 1.5) this.fuel = false;\n\n    const x = this.w / redW;\n    // A supercharger adds torque from low revs; anti-lag and the blown map fire so late they barely push.\n    const tq = c.torque * (c.turbo ? 0.72 + 0.53 * this.boost : fx.sc ? 1.25 : 1) * (this.overrun && this.ped < 0.1 ? 0.25 : 1);\n    const Te = this.fuel ? thr * tq * this.torqueCurve(x) : 0;\n    this.te = Te;\n    // The engine brake opens the exhaust valves at the top of compression and throws that work away.\n    const Tj = this.jakeOn ? c.torque * 0.55 * clamp((rpm - c.idle) / c.idle, 0, 1) : 0;\n    const Tf = c.torque * (0.03 + 0.06 * x + 0.12 * x * x + 0.58 * x * (1 - (this.fuel ? thr : 0))) + Tj;\n    this.load = this.fuel ? clamp(Te / c.torque, 0, 1.4) : 0;\n    this.heat = clamp(this.heat + dt * (this.load * x * 1.6 - 0.3), 0, 1);\n\n    let Tc = 0;\n    if (gear > 0) {\n      const G = c.gears[gear - 1] * c.final;\n      const ww = (this.v / r) * G;\n      const kMax = (c.torque * 7) / idleW;\n      // An automated clutch. It slips while the wheels turn the engine slower than the launch\n      // revs, which rise with the pedal as a driver slips the clutch higher for a hard start, and\n      // locks as the wheels catch up. A car stopped in gear idles; the gas pulls it away.\n      // Only pulling away: on the move in a higher gear the clutch stays in.\n      const launching = gear <= 2 && this.v < 12;\n      const biteW = idleW * (1 + (launching ? 1.4 * this.ped * this.ped : 0));\n      const bite = ((0.4 * c.torque) / idleW) * smooth((this.w - biteW) / (idleW * 0.8));\n      const lock = smooth((ww - biteW + idleW * 0.45) / (idleW * 0.7));\n      let k = Math.max(kMax * lock, bite);\n      // Left foot on the brake for a launch: the clutch stays out until the brake comes off.\n      if (fx.launch && this.brake > 0 && this.v < 0.5) k = 0;\n      // A race car has no creep: off the pedals at low speed its clutch opens.\n      if (c.creep === false && this.ped < 0.05 && this.v < 12) k = 0;\n      // The clutch opens for the first half of a shift and closes again over the second.\n      if (this.shiftT > 0) k *= smooth(((this.shiftLen - this.shiftT) / this.shiftLen - 0.5) * 2);\n      // A rider's clutch lever (Manual only): pulled in, the engine spins free of the wheel; let\n      // out with the revs up, it bites and slips, which is how a bike launches.\n      if (this.clutch && this.mode === 2) k = 0;\n      Tc = clamp(k * (this.w - ww), -c.torque * 3, c.torque * 3);\n      const m = c.mass;\n      // Grip (with downforce growing with speed) caps the drive the tyres take: past it the\n      // wheels spin and the engine flares instead of pushing the car harder.\n      if (c.grip) {\n        const cap = ((c.grip * m + (c.downforce || 0) * this.v * this.v) * r) / G;\n        Tc = clamp(Tc, -cap * 2, cap);\n      }\n      const F = (Tc * G) / r;\n      const drag = c.drag * this.v * this.v + (this.v > 0.05 ? m * 0.12 : 0);\n      this.v = Math.max(0, this.v + ((F - drag - this.brake * m * (c.brakeG || 9)) / m) * dt);\n    } else {\n      const drag = c.drag * this.v * this.v + (this.v > 0.05 ? c.mass * 0.12 : 0);\n      this.v = Math.max(0, this.v - ((drag + this.brake * c.mass * (c.brakeG || 9)) / c.mass) * dt);\n    }\n\n    this.w += ((Te - Tf - Tc) / c.inertia) * dt;\n    if (!this.running && this.w < 12) this.w = Math.max(0, this.w - dt * 60);\n    if (this.w < 0) this.w = 0;\n\n    // Automatic gearbox.\n    if (this.autoHold > 0) this.autoHold -= dt;\n    if (this.mode === 1 && this.running && this.shiftT <= 0) {\n      if (gear === 0) this.gear = 1;\n      const braking = this.brake > 0;\n      const up = c.idle + (c.limiter * 0.96 - c.idle) * (0.28 + 0.72 * this.ped);\n      const rpmNow = (this.w * 60) / TAU;\n      // It shifts up only for the driver's foot on the gas, or to save the engine from the limiter:\n      // off both pedals the gear it is in stays, as after a braking downshift. It goes by the revs\n      // the wheels give the engine: while the clutch still slips at a launch, a higher gear would\n      // only make it slip more.\n      const rpmWheels = ((this.v / r) * c.gears[Math.max(1, gear) - 1] * c.final * 60) / TAU;\n      const rpmUp = Math.min(rpmNow, rpmWheels * 1.05);\n      // After an upshift it settles a moment, so lifting at high revs takes one gear, not two.\n      const wantsUp =\n        (this.gas > 0.05 && rpmUp > up && this.autoHold <= 0) || rpmUp > c.redline * 0.97;\n      if (!braking && wantsUp && gear < c.gears.length && this.v > 1) {\n        this.shift(1);\n        this.autoHold = 0.35;\n      }\n      else if (gear > 1) {\n        // Walks down the gears as the car slows: one gear at a time while braking, so each one\n        // is heard, and kicks down when the pedal is floored. Coasting, it steps down while the\n        // engine still turns briskly, as a sporty automatic does, ready to pull again.\n        const coastDown = Math.max(c.idle * 2.2, c.redline * 0.3);\n        const down = braking\n          ? Math.max(c.redline * 0.45, c.idle * 2.2)\n          : coastDown + (c.redline * 0.5 - coastDown) * this.ped;\n        const Gd = c.gears[gear - 2] * c.final;\n        const after = ((this.v / r) * Gd * 60) / TAU;\n        // On the gas it never drops into a gear it would shift straight back out of.\n        const fits = after < c.redline * 0.8 && (this.ped <= 0.05 || after < up * 0.95);\n        const kick = this.ped > 0.9 && rpmNow < c.redline * c.peak * 0.8 && after < c.redline * 0.85;\n        const stopping = this.v < 1.5 && this.ped < 0.1;\n        if (kick || ((rpmNow < down && fits) || stopping) && this.autoHold <= 0) {\n          this.shift(-1);\n          // Each gear is held a moment, so a hard stop walks down the box instead of dropping it.\n          this.autoHold = 0.45;\n        }\n      }\n    }\n\n    // The run timer starts when a car standing in gear moves off.\n    this.dist += this.v * dt;\n    if (this.listener === 2) this.flyX += this.v * dt;\n    const run = this.run;\n    if (run.state === 2) {\n      run.t += dt; this.runDist += this.v * dt;\n      if (!run.t60 && this.v >= 26.8224) run.t60 = run.t;\n      if (!run.t100 && this.v >= 27.7778) run.t100 = run.t;\n      if (!run.t200 && this.v >= 55.5556) run.t200 = run.t;\n      if (this.runDist >= 402.336) { run.t402 = run.t; run.trap = this.v; run.state = 3; }\n      else if (this.brake > 0 || (run.t > 1.5 && this.v < 0.05) || run.t > 90 || !this.running) run.state = 4;\n    } else if (run.state === 1 && this.ped > 0.05 && !this.brake) {\n      run.state = 2; run.t = 0; run.t60 = 0; run.t100 = 0; run.t200 = 0; run.t402 = 0; run.trap = 0; this.runDist = 0;\n    } else if (this.v < 0.05 && run.state !== 1) {\n      // Armed again once the car stands in gear; a finished run keeps its times until then.\n      if (this.running && this.gear > 0 && this.mode > 0) run.state = 1;\n    }\n\n    // A sharp lift with boost up dumps it through the compressor: the flutter.\n    if (c.turbo && !this.fx.antilag && this.pedPrev - this.ped > dt * 6 && this.ped < 0.4 && this.boost > 0.35 && this.bovT > 0.3) {\n      this.bovT = 0; this.bovA = this.boost; this.boost *= 0.4;\n    }\n  }\n\n  trigger(i) {\n    const c = this.cfg;\n    const sr = this.sr;\n    const rpm = (this.w * 60) / TAU;\n    const degPerSample = ((this.w * DEG) / sr) || 1e-6;\n    let L = c.pulseDeg / degPerSample;\n    L = clamp(L, sr * 0.00035, sr * 0.014);\n    // More gas through the pipes each second: the exhaust gets louder as the revs rise.\n    const loud = Math.sqrt(Math.max(rpm, 1) / c.idle);\n    let A;\n    // Pumping air only: the soft pulse of a cylinder that does not fire, a hollow whoosh that grows\n    // with the revs, so a lift at high revs drops the note without going silent.\n    const spin = clamp((rpm - c.idle) / (c.redline - c.idle), 0, 1);\n    const motor = this.w > 20 ? (this.crankT > 0 ? 0.16 : 0.1 + 0.14 * spin) * loud : 0;\n    const fire = this.fireS;\n    if (this.jakeOn && !this.fuel) {\n      // The engine brake's bark: compressed air let out at the top of each stroke.\n      A = (0.75 + 0.25 * this.rand()) * loud;\n      this.knock = Math.max(this.knock, 0.9);\n    } else if (fire > 0.01) {\n      const idleness = clamp(1 - (rpm - c.idle) / (c.idle * 1.4), 0, 1);\n      const jit = c.jitter + c.lope * idleness;\n      let F = (0.42 + 0.8 * this.loadS) * (1 + this.rand() * jit) * loud;\n      if (c.band) {\n        // Off the pipe at light throttle a two-stroke's charge is too thin to light every turn: it\n        // four-strokes, the ring-ding of an idling dirt bike. On the pipe each pulse hits harder.\n        const lean = clamp(1 - this.ped * 3, 0, 1) * (1 - this.onPipe);\n        if ((this.rand() + 1) * 0.5 < 0.45 * lean) F *= 0.12;\n        F *= 1 + 0.7 * this.onPipe;\n      }\n      // Fired late on the overrun: weaker, rougher pulses.\n      if (this.overrun && this.ped < 0.1) F = (0.3 + 0.25 * Math.abs(this.rand())) * loud;\n      A = motor + (F - motor) * fire;\n      if (c.diesel) this.knock = Math.max(this.knock, (0.5 + this.loadS) * fire);\n    } else {\n      A = motor;\n    }\n    // Cylinders that do not breathe alike: a big twin's rear cylinder runs hotter, on its own pipe,\n    // and beats harder than the front, so the beats come in pairs.\n    if (c.cyl[i][3]) A *= c.cyl[i][3];\n    if (c.thump && fire > 0.01) {\n      const b = c.cyl[i][1];\n      // Felt most at idle and low revs; at speed the beats run together and the thud fades.\n      this.thA[b] = A * c.thump[0] * (1 - 0.75 * spin);\n      this.thT[b] = -c.cyl[i][2] * 0.001 * sr;\n      this.thPh[b] = 0;\n    }\n    if (c.tick && this.w > 20) {\n      // Two valve events per cylinder turn audible as clicks: the lifters and pushrods.\n      for (const off of [150, 410]) {\n        const v = (this.tkN = (this.tkN + 1) % 6);\n        this.tkA[v] = c.tick * (0.7 + 0.3 * (this.rand() + 1) * 0.5) * (1 - 0.6 * spin);\n        this.tkT[v] = -off / degPerSample;\n      }\n    }\n    this.afterfire(i, rpm);\n    // Hot, fast gas and overlapping pulses even out the header beat at high revs.\n    const even = 1 - 0.35 * clamp(rpm / c.redline, 0, 1);\n    // Each combustion comes a touch early or late, which roughens the upper harmonics as in a real engine.\n    const late = ((1 + this.rand()) * c.timing) / degPerSample;\n    this.pt[i] = -c.cyl[i][2] * 0.001 * sr * even - late;\n    this.pL[i] = L;\n    // The valve takes time to open: a blowdown never rises faster than about 0.4 ms.\n    this.pR[i] = Math.max(c.rise, (0.0004 * sr) / L);\n    this.pA[i] = A;\n    this.active[i] = 1;\n  }\n\n  // Unburnt fuel in the exhaust lights off after this cylinder's pulse: crackle on a normal lift,\n  // bangs on the limiter, the two-step and anti-lag, one crack on a hard upshift.\n  afterfire(i, rpm) {\n    const c = this.cfg;\n    if (!this.running || !this.pops || !c.pops) return;\n    // Pops per second, turned into a chance at each exhaust pulse.\n    let rate = 0, big = 0;\n    if (this.cutT > 0) { rate = this.launchOn ? 30 : 16; big = this.launchOn ? 0.7 : 0.25; }\n    else if (this.overrun) { rate = this.fx.antilag ? 18 : 14; big = this.fx.antilag ? 0.7 : 0.05; }\n    else if (!this.fuel && this.burble > 0 && rpm > c.idle * 1.6) {\n      const left = this.burble / this.burbleLen;\n      rate = (2 + 14 * left * left) * (0.5 + this.heat);\n      big = 0.1 * this.heat;\n    }\n    const perSec = Math.max(1, (rpm / 60) * (c.cyl.length / (c.cycle / 360)));\n    let p = (rate / perSec) * c.pops * (this.pops > 1 ? 1.6 : 1);\n    // Pops come in bursts: one makes the next few pulses more likely to pop too.\n    p += this.chain;\n    if (this.shiftPop > 0) { p = 0.8; big = 0; this.shiftPop--; }\n    if ((this.rand() + 1) * 0.5 >= p) { this.chain *= 0.6; return; }\n    this.chain = Math.min(0.35, this.chain * 0.4 + (rate > 0 ? 0.12 : 0));\n    const u = (this.rand() + 1) * 0.5;\n    const size = u < big ? 1.1 + 0.9 * u / Math.max(big, 0.01) : 0.3 + 0.6 * u;\n    const v = (this.voN = (this.voN + 1) % 12);\n    this.voA[v] = size;\n    // It lights off some way down the pipe, a few milliseconds after the pulse.\n    this.voT[v] = -(c.cyl[i][2] + 2 + 4 * (this.rand() + 1) * 0.5) * 0.001 * this.sr;\n    this.voF[v] = (c.popHz || 120) * (0.8 + 0.4 * (this.rand() + 1) * 0.5);\n    this.voB[v] = c.cyl[i][1];\n    this.voC[v] = 0;\n  }\n\n  render(outL, outR, n) {\n    // A scripted run sets the pedals in time.\n    if (this.script) {\n      this.scriptT += n / this.sr;\n      const sc = this.script;\n      while (this.scriptI < sc.length && sc[this.scriptI][0] <= this.scriptT) {\n        const st = sc[this.scriptI++];\n        this.gas = st[1]; this.brake = st[2] || 0;\n        if (st[3]) this.shift(st[3]);\n      }\n      if (this.scriptI >= sc.length) { this.script = null; this.gas = 0; this.brake = 0; this.scriptDone = this.scriptId; }\n    }\n    // A new engine takes over between blocks, once the old one has faded out: the loop below\n    // works with one engine's cylinders from start to end.\n    if (this.pending && this.fade === 0) { this.apply(this.pending); this.pending = null; this.fadeTo = 1; }\n    const c = this.cfg;\n    if (!c) { outL.fill(0); outR.fill(0); return; }\n    const sr = this.sr;\n    const dtB = n / sr;\n    const w0 = this.w;\n    const steps = 4;\n    for (let s = 0; s < steps; s++) this.physics(dtB / steps);\n    const w1 = this.w;\n    this.loadS += (this.load - this.loadS) * Math.min(1, dtB * 18);\n    // How fully the cylinders fire. Shutting or opening the throttle empties or fills the intake\n    // manifold over a few hundredths of a second, so the note fades out and swells back instead of\n    // switching; the limiter and the two-step cut the spark, which is instant.\n    const on = this.fuel ? 1 : 0;\n    if (this.cutT > 0) { this.fireS = 0; this.fireCut = true; }\n    else if (this.fireCut) { this.fireS = on; this.fireCut = false; }\n    else {\n      const quick = c.shiftUp < 0.1;\n      const k = on > this.fireS ? (quick ? 90 : 15) : quick ? 160 : 35;\n      this.fireS += (on - this.fireS) * Math.min(1, dtB * k);\n    }\n    const x = w1 / ((c.redline * TAU) / 60);\n    const silent = w0 < 0.5 && w1 < 0.5 && this.crankT <= 0 && this.bovT > 1 && this.listener !== 2;\n\n    // Hot gas shortens the pipes a little under load.\n    for (let b = 0; b < 2; b++) this.pipes[b].d = c.pipeMs[b] * 0.001 * sr * (1 - 0.06 * this.loadS);\n    this.intakeBp.set('bp', 180 + 900 * x * (0.6 + 0.4 * this.ped), 1.1, 0, sr);\n\n    const cyl = c.cyl;\n    const nc = cyl.length;\n    const cycle = c.cycle;\n    const noiseAmt = c.noise;\n        const decay = c.decay;\n    const cross = c.cross;\n    const width = c.width;\n    const gain = c.gain * 0.42;\n    if (c.band) {\n      const pipeT = this.fuel ? smooth((x - c.band[0]) / 0.1) * (0.35 + 0.65 * this.ped) : 0;\n      this.onPipe += (pipeT - this.onPipe) * Math.min(1, dtB * 10);\n    }\n    const rasp = ((c.rasp || 0) + (c.pipeRasp || 0) * this.onPipe) * 0.9;\n    const ringA = c.ring ? c.ring[1] * (1 + 0.8 * this.onPipe) : 0;\n    const thump = c.thump;\n    const tickOn = Boolean(c.tick);\n    // A drive chain: each link meeting the sprocket teeth sings at the road speed, and rattles\n    // harder under power and as the slack snaps over on a lift.\n    const chOn = this.fx.chain && c.bike && this.gear > 0 && this.v > 0.3;\n    const chA = chOn ? 0.05 * (0.45 + 0.6 * this.loadS + (this.fuel ? 0 : 0.35)) * Math.min(1, this.v / 6) : 0;\n    const chInc = chOn ? ((this.v / (TAU * c.wheel)) * (c.sprocket || 42)) / sr : 0;\n    const intakeAmt = c.intake * (0.12 + this.ped) * (0.25 + x);\n    const intakeNorm = 1 / Math.sqrt(Math.max(w1, 1) / ((c.idle * TAU) / 60));\n    const turbo = c.turbo || 0;\n    const whineF = 900 + this.boost * 5600 + x * 600;\n    const whineA = turbo * 0.02 * this.boost * (0.35 + this.ped);\n    const hissA = turbo * 0.012 * this.boost * this.ped;\n    const windA = Math.min(0.06, this.v * this.v * 0.000012);\n    const popAtk = 0.00025 * sr;\n    const popGain = 1.4;\n    const tailLen = 0.09 * sr;\n    const fx = this.fx;\n    const rpmB = (w1 * 60) / TAU;\n    // Whines: a Roots blower turns with the crank, straight-cut gears mesh with the road speed, and\n    // a hybrid's motor-generator sings with both.\n    const scA = fx.sc && !turbo ? 0.07 * (0.25 + 0.75 * this.ped) * (0.25 + x) : 0;\n    const scInc = ((rpmB / 60) * 2.4 * 6) / sr;\n    const gwOn = fx.whine && this.gear > 0 && this.v > 0.3;\n    const gwA = gwOn ? 0.11 * (0.35 + this.loadS + (this.fuel ? 0 : 0.35)) * Math.min(1, this.v / 8) : 0;\n    const gwInc = gwOn ? ((rpmB / 60) * (14 + 5 * (c.gears.length - this.gear))) / sr : 0;\n    const ersA = c.ers ? c.ers * 0.012 * (0.2 + this.ped + this.brake * 0.8) * Math.min(1, x * 1.5) : 0;\n    const ersInc = ((rpmB / 60) * 3.2) / sr;\n    const cabin = this.listener === 1;\n    const fly = this.listener === 2;\n    const knockDec = Math.exp(-1 / (0.004 * sr));\n    const fadeOut = 1 / (0.05 * sr);\n    const fadeIn = 1 / (0.12 * sr);\n    const cranking = this.crankT > 0;\n    const compAtk = 1 - Math.exp(-1 / (0.002 * sr));\n    const compRel = 1 - Math.exp(-1 / (0.25 * sr));\n\n    for (let k = 0; k < n; k++) {\n      if (this.fade !== this.fadeTo) {\n        const step = this.fade < this.fadeTo ? fadeIn : fadeOut;\n        this.fade += this.fade < this.fadeTo ? step : -step;\n        if (Math.abs(this.fade - this.fadeTo) < step) {\n          this.fade = this.fadeTo;\n        }\n      }\n      if (silent && this.fade >= 0) { outL[k] = 0; outR[k] = 0; continue; }\n      const w = w0 + ((w1 - w0) * (k + 1)) / n;\n      const dth = (w * DEG) / sr;\n      const prev = this.theta;\n      let th = prev + dth;\n      let wrapped = false;\n      if (th >= cycle) { th -= cycle; wrapped = true; }\n      this.theta = th;\n      if (dth > 0) {\n        for (let i = 0; i < nc; i++) {\n          const a = cyl[i][0];\n          if (wrapped ? a > prev || a <= th : a > prev && a <= th) this.trigger(i);\n        }\n      }\n      const nz = this.rand();\n      const nzHp = nz - this.nzRaw;\n      this.nzRaw = nz;\n      // Gas turbulence has little above a few kHz.\n      this.nzL += (nz - this.nzL) * 0.28;\n      const nzP = this.nzL * 2.2;\n      let b0 = 0, b1 = 0, combust = 0;\n      for (let i = 0; i < nc; i++) {\n        let v = 0;\n        if (this.active[i]) {\n          const t = this.pt[i];\n          if (t >= 0) {\n            const u = t / this.pL[i];\n            const r = this.pR[i];\n            let sh;\n            if (u < r) { const s = u / r; sh = s * s * (3 - 2 * s); } else sh = Math.exp(-(u - r) * decay);\n            v = this.pA[i] * sh * (1 + noiseAmt * nzP);\n            combust += this.pA[i] * sh;\n            if (u > 7) this.active[i] = 0;\n          }\n          this.pt[i] = t + 1;\n        }\n        if (cyl[i][1]) b1 += v; else b0 += v;\n      }\n      // X-pipe: some of each bank's pulse crosses to the other.\n      const x0 = b0 * (1 - cross) + b1 * cross;\n      const x1 = b1 * (1 - cross) + b0 * cross;\n      this.env += (combust - this.env) * 0.002;\n      this.envF += (combust - this.envF) * 0.05;\n\n      // Afterfire: a sharp crack, the boom of the pipe it lights off in, and a scatter of ticks.\n      let p0 = 0, p1 = 0;\n      for (let v = 0; v < 12; v++) {\n        const a = this.voA[v];\n        if (a <= 0) continue;\n        const t = this.voT[v];\n        this.voT[v] = t + 1;\n        if (t < 0) continue;\n        const crackLen = 0.0018 * sr * (0.6 + 0.4 * a);\n        const env = t < popAtk ? t / popAtk : Math.exp(-(t - popAtk) / crackLen);\n        const boomLen = 0.028 * sr * (0.5 + 0.5 * a);\n        let y = nzHp * env * 1.5 + Math.sin((TAU * this.voF[v] * t) / sr) * Math.exp(-t / boomLen) * (0.25 + 0.3 * a);\n        if (t < tailLen && (this.rand() + 1) * 0.5 < 0.006 * Math.exp((-3 * t) / tailLen) * a) this.voC[v] = this.rand() * 0.9;\n        y += this.voC[v];\n        this.voC[v] *= 0.5;\n        y *= a;\n        if (this.voB[v]) p1 += y; else p0 += y;\n        if (t > tailLen * 1.5) this.voA[v] = 0;\n      }\n\n      let L = 0, R = 0;\n      for (let b = 0; b < 2; b++) {\n        let y = this.pipes[b].run(b ? x1 : x0);\n        y = this.tail[b].run(y);\n        const d = y - this.rad[b];\n        this.rad[b] = y;\n        y = this.muf[b].run(d * 3 + y);\n        y = this.muf2[b].run(y);\n        y = this.body[b].run(y);\n        if (rasp) y += this.raspBp[b].run(nz * Math.abs(b ? x1 : x0)) * rasp;\n        if (thump && this.thA[b] > 1e-4) {\n          // The thud: a low note that drops in pitch as it dies, like a struck drum.\n          const t = this.thT[b];\n          this.thT[b] = t + 1;\n          if (t >= 0) {\n            const f = thump[1] * (b ? 0.9 : 1) * (1 + 0.7 * Math.exp(-t / (0.012 * sr)));\n            this.thPh[b] = (this.thPh[b] + f / sr) % 1;\n            const e = (1 - Math.exp(-t / (0.0025 * sr))) * Math.exp(-t / (thump[2] * sr));\n            y += Math.sin(this.thPh[b] * TAU) * e * this.thA[b];\n            if (t > thump[2] * 6 * sr) this.thA[b] = 0;\n          }\n        }\n        y += this.popLp[b].run(b ? p1 : p0) * popGain;\n        if (b) { L += y * (1 - width) * 0.5; R += y * (1 + width) * 0.5; }\n        else { L += y * (1 + width) * 0.5; R += y * (1 - width) * 0.5; }\n      }\n\n      // The intake roars in bursts, one with each cylinder's intake stroke.\n      let mid = this.intakeBp.run(nz * (0.2 + (this.env * 0.6 + this.envF * 1.2) * intakeNorm)) * intakeAmt;\n      if (c.diesel && this.knock > 0.001) { mid += this.knockBp.run(nz * this.knock) * c.diesel; this.knock *= knockDec; }\n      if (turbo && this.boost > 0.01) {\n        this.turboPh += whineF / sr; if (this.turboPh > 1) this.turboPh -= 1;\n        mid += Math.sin(this.turboPh * TAU) * whineA + this.hissBp.run(nz) * hissA;\n      }\n      if (this.bovT < 0.7) {\n        const t = this.bovT;\n        const gate = Math.sin(t * TAU * 15) > -0.2 ? 1 : 0.15;\n        mid += this.bovHp.run(nz) * turbo * 0.5 * this.bovA * Math.exp(-t * 5) * gate;\n        this.bovT += 1 / sr;\n      }\n      if (cranking) {\n        const rpm = (w * 60) / TAU;\n        this.starterPh += (rpm / 60) * 11 / sr; if (this.starterPh > 1) this.starterPh -= 1;\n        const comp = Math.cos((th / cycle) * TAU * (nc / (cycle / 360)) * 0.5);\n        mid += this.starterBp.run((this.starterPh * 2 - 1) * 0.9 + nz * 0.25) * 0.28 * c.starter * (1 - 0.35 * comp);\n      }\n      if (windA > 0.0005) mid += this.windLp.run(nz) * windA * (cabin ? 2.5 : 1);\n      if (scA) { this.scPh = (this.scPh + scInc) % 1; mid += (Math.sin(this.scPh * TAU) + 0.35 * Math.sin(this.scPh * 2 * TAU)) * scA; }\n      if (ringA) mid += this.ringBp.run(b0 + b1) * ringA;\n      if (tickOn) {\n        let tk = 0;\n        for (let v = 0; v < 6; v++) {\n          const a = this.tkA[v];\n          if (a <= 0) continue;\n          const t = this.tkT[v];\n          this.tkT[v] = t + 1;\n          if (t < 0) continue;\n          tk += nzHp * Math.exp(-t / (0.0009 * sr)) * a;\n          if (t > 0.012 * sr) this.tkA[v] = 0;\n        }\n        mid += this.tickBp.run(tk) + this.tickBp2.run(tk) * 0.6;\n      }\n      if (chA) {\n        this.chPh = (this.chPh + chInc) % 1;\n        const ph = this.chPh * TAU;\n        const link = 0.5 + 0.5 * Math.sin(ph);\n        this.chRat += (nz * link * link * link * link - this.chRat) * 0.35;\n        mid += (Math.sin(ph) * 0.5 + Math.sin(2 * ph) * 0.3 + Math.sin(3 * ph) * 0.15 + this.chRat * 1.4) * chA;\n      }\n      if (gwA) { this.gwPh = (this.gwPh + gwInc) % 1; mid += (Math.sin(this.gwPh * TAU) + 0.25 * Math.sin(this.gwPh * 3 * TAU)) * gwA; }\n      if (ersA) { this.ersPh = (this.ersPh + ersInc * 9) % 1; mid += Math.sin(this.ersPh * TAU) * ersA; }\n\n      const g = gain * this.fade * this.fade;\n      L = (L + mid) * g;\n      R = (R + mid) * g;\n      L = this.shelf[0].run(L);\n      R = this.shelf[1].run(R);\n      // In the driver's seat the body cuts the highs and the cabin booms at its own note: the drone.\n      if (cabin) {\n        L = this.cabBoom[0].run(this.cabLp[0].run(L)) * 0.7;\n        R = this.cabBoom[1].run(this.cabLp[1].run(R)) * 0.7;\n      }\n      // DC blocker, a gentle compressor that keeps full throttle loud but clean, and a soft clip.\n      const l1 = L - this.dc[0] + 0.995 * this.dc[1]; this.dc[0] = L; this.dc[1] = l1;\n      const r1 = R - this.dc[2] + 0.995 * this.dc[3]; this.dc[2] = R; this.dc[3] = r1;\n      const pk = Math.max(Math.abs(l1), Math.abs(r1));\n      this.comp += (pk - this.comp) * (pk > this.comp ? compAtk : compRel);\n      this.lim = this.comp > 0.42 ? Math.pow(this.comp / 0.42, -0.67) : 1;\n      let oL = Math.tanh(l1 * this.lim * 1.3) / 1.3;\n      let oR = Math.tanh(r1 * this.lim * 1.3) / 1.3;\n      this.lvlAcc += oL * oL + oR * oR;\n      // At the trackside the car is a moving point: its sound reaches the listener late by the\n      // distance (the Doppler shift), quieter and duller far away, and pans as it passes.\n      if (fly) {\n        const N = 1 << 17;\n        const dlL = this.dl[0], dlR = this.dl[1];\n        dlL[this.dlI] = oL; dlR[this.dlI] = oR;\n        const xp = this.flyX + (this.v * k) / sr;\n        const rr = Math.sqrt(xp * xp + this.flyD * this.flyD);\n        const del = Math.min(N - 4, (rr / 343) * sr);\n        let ri = this.dlI - del;\n        if (ri < 0) ri += N;\n        const a0 = Math.floor(ri), fr = ri - a0, a1 = (a0 + 1) & (N - 1);\n        const m = (dlL[a0] + (dlL[a1] - dlL[a0]) * fr + dlR[a0] + (dlR[a1] - dlR[a0]) * fr) * 0.5;\n        const fc = 18000 / (1 + rr / 35);\n        this.air += (m - this.air) * (1 - Math.exp((-TAU * fc) / sr));\n        const g = Math.min(1.4, (this.flyD * 1.4) / rr);\n        const pan = clamp(xp / rr, -1, 1) * 0.7;\n        oL = this.air * g * (1 - pan);\n        oR = this.air * g * (1 + pan);\n        this.dlI = (this.dlI + 1) & (N - 1);\n      }\n      outL[k] = oL;\n      outR[k] = oR;\n    }\n    this.lvlN += n;\n    if (this.lvlN >= sr * 0.1) {\n      const db = 10 * Math.log10(this.lvlAcc / (2 * this.lvlN) + 1e-9);\n      this.lvl = db;\n      this.lvlAcc = 0; this.lvlN = 0;\n    }\n  }\n\n  status() {\n    const c = this.cfg;\n    return {\n      rpm: (this.w * 60) / TAU,\n      gear: this.gear,\n      speed: this.v,\n      ped: this.ped,\n      boost: this.boost,\n      cut: this.cutT > 0,\n      running: this.running,\n      cranking: this.crankT > 0,\n      shifting: this.shiftT > 0,\n      brake: this.brake,\n      lap: this.lap ? { pos: this.lap.pos, t: this.lap.t, len: this.lap.len, splits: this.lap.splits.slice() } : null,\n      lastLap: this.lastLap,\n      engine: c ? c.id : '',\n      launch: this.launchOn,\n      overrun: this.overrun,\n      run: { ...this.run },\n      db: this.lvl,\n      flyX: this.flyX,\n      scriptDone: this.scriptDone,\n      pipe: this.onPipe,\n      hp: (this.te * this.w) / 745.7,\n      clutch: this.clutch,\n    };\n  }\n}\n\nif (typeof registerProcessor === 'function') {\n  class EngineProcessor extends AudioWorkletProcessor {\n    constructor() {\n      super();\n      this.core = new EngineCore(sampleRate);\n      this.tick = 0;\n      this.rec = null;\n      this.recN = 0;\n      this.port.onmessage = e => this.onMessage(e.data);\n    }\n    onMessage(m) {\n      const c = this.core;\n      if (m.type === 'engine') c.setEngine(m.cfg);\n      else if (m.type === 'input') { c.gas = m.gas; c.brake = m.brake; c.clutch = m.clutch || 0; }\n      else if (m.type === 'start') c.start();\n      else if (m.type === 'quick') c.quickStart();\n      else if (m.type === 'stop') c.stop();\n      else if (m.type === 'mode') c.setMode(m.mode);\n      else if (m.type === 'shift') c.shift(m.dir);\n      else if (m.type === 'pops') c.pops = m.on === true ? 1 : m.on === false ? 0 : m.on;\n      else if (m.type === 'fx') Object.assign(c.fx, m.fx);\n      else if (m.type === 'script') { c.script = m.steps; c.scriptT = 0; c.scriptI = 0; c.scriptId = m.id || 0; if (!m.steps) { c.lap = null; c.gas = 0; c.brake = 0; } }\n      else if (m.type === 'lap') c.startLap(m.steps, m.id);\n      else if (m.type === 'listener') c.setListener(m.mode, m.x0, m.d);\n      else if (m.type === 'roll') c.roll(m.v);\n      else if (m.type === 'bass') c.setBass(m.db);\n      else if (m.type === 'rec') {\n        if (m.on) { this.rec = new Float32Array(16384); this.recN = 0; }\n        else if (this.rec) { this.flush(true); this.rec = null; }\n      }\n    }\n    flush(last) {\n      const chunk = this.rec.slice(0, this.recN);\n      this.port.postMessage({ type: 'rec', chunk, last }, [chunk.buffer]);\n      this.recN = 0;\n    }\n    process(inputs, outputs) {\n      const out = outputs[0];\n      const L = out[0];\n      const R = out[1] || out[0];\n      try {\n        this.core.render(L, R, L.length);\n      } catch (e) {\n        // One bad block must not silence the processor for good.\n        L.fill(0); R.fill(0);\n      }\n      if (this.rec) {\n        for (let i = 0; i < L.length; i++) { this.rec[this.recN++] = L[i]; this.rec[this.recN++] = R[i]; }\n        if (this.recN >= this.rec.length) this.flush(false);\n      }\n      this.tick += L.length;\n      if (this.tick >= sampleRate / 30) { this.tick = 0; this.port.postMessage({ type: 'status', s: this.core.status() }); }\n      return true;\n    }\n  }\n  registerProcessor('engine-sim', EngineProcessor);\n}\n"]);
      return f = function() {
        return n
      },
        n
    }
    var g = String.raw(f()),
      m = function(n) {
        var e = n.onStatus,
          t = n.onRecording,
          i = (0, h.useRef)(null),
          s = (0, h.useRef)(null),
          r = (0, h.useRef)(null),
          a = (0, h.useRef)([]),
          o = (0, h.useRef)(null),
          l = (0, h.useRef)([]),
          c = (0, h.useRef)(.8),
          u = (0, h.useRef)({
            onStatus: e,
            onRecording: t
          });
        u.current = {
          onStatus: e,
          onRecording: t
        };
        var d = (0, h.useRef)(!1),
          p = (0, h.useCallback)((function(n) {
            "rec" === n.type && (d.current = n.on),
              s.current ? s.current.port.postMessage(n) : a.current.push(n)
          }), []),
          f = (0, h.useCallback)((function() {
            if (i.current)
              "running" !== i.current.state && i.current.resume();
            else {
              var n = window.AudioContext || window.webkitAudioContext;
              if (n) {
                try {
                  navigator.audioSession && (navigator.audioSession.type = "playback")
                } catch (h) {}
                var e = new n({
                  latencyHint: "interactive"
                });
                i.current = e,
                  e.resume();
                var t = URL.createObjectURL(new Blob([g], {
                  type: "application/javascript"
                }));
                e.audioWorklet.addModule(t).then((function() {
                  var n = new AudioWorkletNode(e, "engine-sim", {
                    numberOfInputs: 0,
                    outputChannelCount: [2]
                  }),
                    t = e.createGain();
                  t.gain.value = c.current,
                    n.connect(t).connect(e.destination),
                    n.port.onmessage = function(n) {
                      var t,
                        i,
                        s = n.data;
                      if ("status" === s.type)
                        o.current = s.s,
                          null === (i = (t = u.current).onStatus) || void 0 === i || i.call(t, s.s);
                      else if ("rec" === s.type && (l.current.push(s.chunk), s.last)) {
                        var r,
                          a,
                          c = l.current;
                        l.current = [],
                          null === (a = (r = u.current).onRecording) || void 0 === a || a.call(r, c, e.sampleRate)
                      }
                    },
                    s.current = n,
                    r.current = t,
                    a.current.forEach((function(e) {
                      return n.port.postMessage(e)
                    })),
                    a.current = []
                })).finally((function() {
                  return URL.revokeObjectURL(t)
                }))
              }
            }
          }), []),
          m = (0, h.useCallback)((function(n) {
            c.current = n;
            var e = r.current;
            e && e.gain.setTargetAtTime(n, e.context.currentTime, .03)
          }), []);
        return (0, h.useEffect)((function() {
          var n = function() {
            var n = i.current;
            n && (document.hidden ? d.current || n.suspend() : n.resume())
          };
          return document.addEventListener("visibilitychange", n),
            function() {
              var e;
              document.removeEventListener("visibilitychange", n),
                null === (e = i.current) || void 0 === e || e.close()
            }
        }), []),
          {
            ensure: f,
            send: p,
            setVolume: m,
            statusRef: o,
            ctxRef: i
          }
      },
      b = {
        rev: 0,
        auto: 1,
        manual: 2
      },
      x = 10,
      v = "engine-sound-simulator-units",
      w = ["antilag", "launch", "sc", "whine", "jake", "blown", "chain"],
      k = function(n) {
        return 1e3 * Math.ceil((n.limiter + 400) / 1e3)
      },
      y = function(n) {
        return "".concat(Math.floor(n / 60), ":").concat(String(Math.floor(n % 60)).padStart(2, "0"))
      },
      j = function(n) {
        return new Promise((function(e) {
          return setTimeout(e, n)
        }))
      },
      M = function(n, e) {
        return "antilag" === n ? Boolean(e.turbo) && !e.diesel : "sc" === n ? !e.turbo && !e.diesel && 720 === e.cycle &&
          e.cylinders > 2 : "jake" === n ? Boolean(e.diesel) : "blown" === n ? Boolean(e.blown) : "chain" !== n ||
          Boolean(e.bike)
      },
      A = function(n) {
        var e = n.engines,
          t = n.defaults,
          p = void 0 === t ? {} : t,
          f = n.makeCfg,
          g = n.extraParams,
          y = n.onKey,
          M = n.storageUnits,
          A = void 0 === M || M,
          T = (0, u.useRouter)(),
          N = e[0].id,
          R = (0, r.Z)({
            engine: N,
            gearbox: "rev",
            pops: 1,
            bass: 3
          }, p),
          C = (0, h.useCallback)((function(n) {
            return e.find((function(e) {
              return e.id === n
            })) || e[0]
          }), [e]),
          L = (0, h.useState)(R.engine),
          S = L[0],
          B = L[1],
          P = (0, h.useState)(R.gearbox),
          z = P[0],
          I = P[1],
          U = (0, h.useState)(0),
          F = U[0],
          Z = U[1],
          q = (0, h.useRef)(0),
          D = (0, h.useState)(80),
          E = D[0],
          O = D[1],
          W = (0, h.useState)(R.bass),
          H = W[0],
          V = W[1],
          G = (0, h.useState)(R.pops),
          _ = G[0],
          X = G[1],
          Y = (0, h.useState)((function() {
            return Object.fromEntries(w.map((function(n) {
              return [n, Boolean(R[n])]
            })))
          })),
          Q = Y[0],
          K = Y[1],
          $ = (0, h.useState)(!1),
          J = $[0],
          nn = $[1],
          en = (0, h.useState)({
            running: !1,
            cranking: !1,
            gear: 0,
            cut: !1,
            launch: !1,
            run: null
          }),
          tn = en[0],
          sn = en[1],
          rn = (0, h.useState)(!1),
          an = rn[0],
          on = rn[1],
          ln = (0, h.useState)(1),
          cn = ln[0],
          hn = ln[1],
          un = (0, h.useState)(!1),
          dn = un[0],
          pn = un[1],
          fn = (0, h.useState)(!1),
          gn = fn[0],
          mn = fn[1],
          bn = (0, h.useState)({
            state: "idle"
          }),
          xn = bn[0],
          vn = bn[1],
          wn = (0, h.useState)(0),
          kn = wn[0],
          yn = wn[1],
          jn = (0, h.useState)(""),
          Mn = jn[0],
          An = jn[1],
          Tn = (0, h.useState)(!1),
          Nn = Tn[0],
          Rn = Tn[1],
          Cn = C(S),
          Ln = (0, h.useMemo)((function() {
            return f ? f(Cn) : Cn
          }), [Cn, f]),
          Sn = (0, h.useRef)(Cn);
        Sn.current = Cn;
        var Bn = (0, h.useRef)(Ln);
        Bn.current = Ln;
        var Pn = (0, h.useRef)(tn);
        Pn.current = tn;
        var zn = (0, h.useRef)(z);
        zn.current = z;
        var In = (0, h.useRef)(J);
        In.current = J;
        var Un = (0, h.useRef)({
          gas: 0,
          brake: 0,
          clutch: 0
        }),
          Fn = (0, h.useRef)(null),
          Zn = (0, h.useRef)(!0),
          qn = (0, h.useRef)(0),
          Dn = (0, h.useRef)(null),
          En = (0, h.useRef)(null),
          On = (0, h.useRef)(0),
          Wn = (0, h.useRef)(""),
          Hn = (0, h.useRef)(!1),
          Vn = (0, h.useRef)(0),
          Gn = {
            panel: (0, h.useRef)(null),
            needle: (0, h.useRef)(null),
            rpm: (0, h.useRef)(null),
            speed: (0, h.useRef)(null),
            firing: (0, h.useRef)(null),
            throttle: (0, h.useRef)(null),
            boost: (0, h.useRef)(null),
            lights: (0, h.useRef)(null),
            art: (0, h.useRef)(null),
            runTime: (0, h.useRef)(null),
            level: (0, h.useRef)(null)
          },
          _n = (0, h.useCallback)((function(n) {
            nn(n);
            try {
              localStorage.setItem(v, n ? "mph" : "kmh")
            } catch (e) {}
          }), []),
          Xn = (0, h.useCallback)((function(n) {
            var e = Pn.current,
              t = n.run,
              i = !e.run || e.run.state !== t.state || e.run.t60 !== t.t60 || e.run.t100 !== t.t100 || e.run.t200 !== t.t200 ||
              e.run.t402 !== t.t402;
            if ((e.running !== n.running || e.cranking !== n.cranking || e.gear !== n.gear || e.cut !== n.cut || e.launch !== n.launch ||
              i) && sn({
                running: n.running,
                cranking: n.cranking,
                gear: n.gear,
                cut: n.cut,
                launch: n.launch,
                run: i ? t : e.run
              }), En.current && En.current.push([performance.now(), n.rpm, n.db]), Dn.current && n.scriptDone === Dn.current.id) {
                var s = Dn.current.resolve;
                Dn.current = null,
                  s()
              }
          }), []),
          Yn = (0, h.useCallback)((function(n, e) {
            var t = n.reduce((function(n, e) {
              return n + e.length
            }), 0) / 2 / e;
            Vn.current += 1,
              vn({
                state: "done",
                take: Vn.current,
                chunks: n,
                sampleRate: e,
                seconds: t,
                name: Wn.current,
                capped: Hn.current
              })
          }), []),
          Qn = m({
            onStatus: Xn,
            onRecording: Yn
          }),
          Kn = Qn.ensure,
          $n = Qn.send,
          Jn = Qn.setVolume,
          ne = Qn.statusRef,
          ee = (0, h.useCallback)((function(n) {
            var e = n.key || n.id;
            Fn.current !== e && (Fn.current = e, $n({
              type: "engine",
              cfg: n
            }))
          }), [$n]);
        (0, h.useEffect)((function() {
          return ee(Ln)
        }), [Ln, ee]),
          (0, h.useEffect)((function() {
            if (T.isReady) {
              var n = T.query;
              e.some((function(e) {
                return e.id === n.engine
              })) && B(n.engine),
                void 0 !== b[n.gearbox] && I(n.gearbox),
                ["0", "1", "2"].includes(n.pops) && X(Number(n.pops));
              var t = Number(n.bass);
              if (void 0 !== n.bass && Number.isFinite(t) && V(Math.max(-6, Math.min(9, Math.round(t)))), n.fx) {
                var i = String(n.fx).split(",");
                K(Object.fromEntries(w.map((function(n) {
                  return [n, i.includes(n)]
                }))))
              }
              var s = n.units;
              if ("mph" !== s && "kmh" !== s)
                try {
                  s = A ? localStorage.getItem(v) : null
                } catch (r) {
                  s = null
                }
              nn("mph" === s || "kmh" === s ? "mph" === s : /^en-(US|GB|LR|MM)$/i.test(navigator.language || ""))
            }
          }), [T.isReady]),
          (0, h.useEffect)((function() {
            return $n({
              type: "mode",
              mode: b[z]
            })
          }), [z, $n]),
          (0, h.useEffect)((function() {
            return $n({
              type: "pops",
              on: _
            })
          }), [_, $n]),
          (0, h.useEffect)((function() {
            return $n({
              type: "bass",
              db: H
            })
          }), [H, $n]),
          (0, h.useEffect)((function() {
            return $n({
              type: "fx",
              fx: Q
            })
          }), [Q, $n]),
          (0, h.useEffect)((function() {
            return Jn(Math.pow(E / 100, 1.5))
          }), [E, Jn]),
          (0, h.useEffect)((function() {
            var n = new URLSearchParams({
              engine: S
            });
            z !== R.gearbox && n.set("gearbox", z),
              _ !== R.pops && n.set("pops", String(_)),
              H !== R.bass && n.set("bass", String(H));
            var e = w.filter((function(n) {
              return Q[n]
            }));
            e.join() !== w.filter((function(n) {
              return R[n]
            })).join() && n.set("fx", e.join(",") || "none"),
              "rev" !== z && n.set("units", J ? "mph" : "kmh"),
              Object.entries(g || {}).forEach((function(e) {
                var t = (0, o.Z)(e, 2),
                  i = t[0],
                  s = t[1];
                void 0 !== s && null !== s && "" !== s && n.set(i, String(s))
              })),
              An("".concat(window.location.origin).concat(window.location.pathname, "?").concat(n))
          }), [S, z, _, H, J, Q, g]);
        var te = (0, h.useCallback)((function() {
          return $n((0, r.Z)({
            type: "input"
          }, Un.current))
        }), [$n]),
          ie = (0, h.useCallback)((function() {
            if (Dn.current) {
              $n({
                type: "script",
                steps: null
              });
              var n = Dn.current.reject;
              Dn.current = null,
                n(new Error("cancelled"))
            }
          }), [$n]),
          se = (0, h.useCallback)((function() {
            var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
            Kn(),
              ie();
            var e = Pn.current;
            e.running || e.cranking || $n({
              type: "quick"
            }),
              Un.current.gas = n,
              te(),
              on(!0),
              hn(n)
          }), [Kn, $n, te, ie]),
          re = (0, h.useCallback)((function(n) {
            Math.abs(n - Un.current.gas) < .02 || (Un.current.gas = n, te(), hn(n))
          }), [te]),
          ae = (0, h.useCallback)((function() {
            Un.current.gas && (Un.current.gas = 0, te(), on(!1))
          }), [te]),
          oe = (0, h.useCallback)((function() {
            Kn(),
              ie(),
              Un.current.brake = 1,
              te(),
              pn(!0)
          }), [Kn, te, ie]),
          le = (0, h.useCallback)((function() {
            Un.current.brake && (Un.current.brake = 0, te(), pn(!1))
          }), [te]),
          ce = (0, h.useCallback)((function() {
            Kn(),
              Un.current.clutch = 1,
              te(),
              mn(!0)
          }), [Kn, te]),
          he = (0, h.useCallback)((function() {
            Un.current.clutch && (Un.current.clutch = 0, te(), mn(!1))
          }), [te]),
          ue = (0, h.useCallback)((function(n) {
            Kn();
            var e = C(n);
            ee(f ? f(e) : e),
              B(n);
            var t = Pn.current;
            t.running || t.cranking || $n({
              type: "start"
            })
          }), [Kn, $n, ee, C, f]),
          de = (0, h.useCallback)((function() {
            Kn();
            var n = Pn.current;
            $n({
              type: n.running || n.cranking ? "stop" : "start"
            })
          }), [Kn, $n]),
          pe = (0, h.useCallback)((function(n) {
            Kn(),
              I(n)
          }), [Kn]),
          fe = (0, h.useCallback)((function(n) {
            Kn();
            var e = zn.current;
            if ("manual" !== e) {
              if (n < 0 && "rev" === e)
                return;
              if (I("manual"), $n({
                type: "mode",
                mode: 2
              }), "rev" === e)
                return
            }
            $n({
              type: "shift",
              dir: n
            })
          }), [Kn, $n]),
          ge = (0, h.useCallback)((function(n) {
            fe(n),
              Z(n),
              clearTimeout(q.current),
              q.current = setTimeout((function() {
                return Z(0)
              }), 170)
          }), [fe]),
          me = (0, h.useCallback)((function(n, e) {
            Kn(),
              K((function(t) {
                return (0, a.Z)((0, r.Z)({}, t), (0, s.Z)({}, n, void 0 === e ? !t[n] : e))
              }))
          }), [Kn]),
          be = (0, h.useCallback)((function(n) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "script";
            Kn();
            var t = Pn.current;
            t.running || t.cranking || $n({
              type: "quick"
            }),
              Un.current = {
                gas: 0,
                brake: 0
              },
              on(!1),
              pn(!1),
              qn.current += 1;
            var i = qn.current;
            return new Promise((function(t, s) {
              Dn.current = {
                id: i,
                resolve: t,
                reject: s
              },
                $n({
                  type: e,
                  steps: n,
                  id: i
                })
            }))
          }), [Kn, $n]),
          xe = (0, h.useCallback)(function() {
            var n = (0, i.Z)((function(n, e) {
              var t,
                i,
                s,
                r = arguments;
              return (0, c.__generator)(this, (function(a) {
                switch (a.label) {
                  case 0:
                    t = (r.length > 2 && void 0 !== r[2] ? r[2] : {}).before,
                      Kn(),
                      Rn(!0),
                      i = [],
                      a.label = 1;
                  case 1:
                    a.trys.push([1, 8,, 9]),
                      s = 0,
                      a.label = 2;
                  case 2:
                    return s < n.length ? (ee(n[s]), Pn.current.running || $n({
                      type: "quick"
                    }), t && t(s), [4, j(900)]) : [3, 7];
                  case 3:
                    return a.sent(),
                      En.current = [],
                      [4, be(e)];
                  case 4:
                    return a.sent(),
                      [4, j(250)];
                  case 5:
                    a.sent(),
                      i.push(En.current),
                      En.current = null,
                      a.label = 6;
                  case 6:
                    return s += 1,
                      [3, 2];
                  case 7:
                    return [3, 9];
                  case 8:
                    return a.sent(),
                      i.length = 0,
                      [3, 9];
                  case 9:
                    return En.current = null,
                      Rn(!1),
                      ee(Bn.current),
                      [2, i.length === n.length ? i : null]
                }
              }))
            }));
            return function(e, t) {
              return n.apply(this, arguments)
            }
          }(), [Kn, $n, ee, be]),
          ve = (0, h.useCallback)((function() {
            return $n({
              type: "rec",
              on: !1
            })
          }), [$n]),
          we = (0, h.useCallback)((function() {
            Kn();
            var n = Pn.current;
            n.running || n.cranking || $n({
              type: "start"
            }),
              Hn.current = !1,
              Wn.current = Sn.current.id,
              On.current = performance.now(),
              yn(0),
              vn({
                state: "rec"
              }),
              $n({
                type: "rec",
                on: !0
              })
          }), [Kn, $n]),
          ke = (0, h.useCallback)((function() {
            "rec" === xn.state ? ve() : we()
          }), [xn.state, we, ve]),
          ye = (0, h.useCallback)((function() {
            return vn({
              state: "idle"
            })
          }), []);
        (0, h.useEffect)((function() {
          if ("rec" === xn.state) {
            var n = setInterval((function() {
              var n = (performance.now() - On.current) / 1e3;
              yn(n),
                n >= 60 && (Hn.current = !0, ve())
            }), 250);
            return function() {
              return clearInterval(n)
            }
          }
        }), [xn.state, ve]);
        var je = (0, h.useRef)({});
        je.current = {
          pressGas: se,
          releaseGas: ae,
          pressBrake: oe,
          releaseBrake: le,
          pressClutch: ce,
          releaseClutch: he,
          shiftLever: ge,
          selectEngine: ue,
          toggleIgnition: de,
          toggleRecording: ke,
          onKey: y,
          engines: e
        },
          (0, h.useEffect)((function() {
            var n = new IntersectionObserver((function(n) {
              var e = (0, o.Z)(n, 1)[0];
              Zn.current = e.isIntersecting
            })),
              e = Gn.panel.current && Gn.panel.current.parentElement;
            e && n.observe(e);
            var t = function(n) {
              if (!(!Zn.current || n.metaKey || n.ctrlKey || n.altKey || (e = n.target, e && ("INPUT" === e.tagName && !/^(checkbox|radio|button|range)$/i.test(e.type) ||
                /^(textarea|select)$/i.test(e.tagName) || e.isContentEditable)))) {
                  var e,
                    t = je.current,
                    i = n.key.toLowerCase(),
                    s = !0;
                  if (t.onKey && t.onKey(i, n))
                    s = !0;
                  else if ("w" === i || "arrowup" === i || " " === i)
                    n.repeat || t.pressGas(1);
                  else if ("s" === i || "arrowdown" === i)
                    n.repeat || t.pressBrake();
                  else if ("c" === i && Sn.current.bike)
                    n.repeat || t.pressClutch();
                  else if ("e" === i || "arrowright" === i)
                    n.repeat || t.shiftLever(1);
                  else if ("q" === i || "arrowleft" === i)
                    n.repeat || t.shiftLever(-1);
                  else if (/^[0-9]$/.test(i)) {
                    var r = "0" === i ? 9 : Number(i) - 1;
                    t.engines[r] && t.selectEngine(t.engines[r].id)
                  } else if ("[" !== i && "]" !== i || n.repeat)
                    "i" !== i || n.repeat ? "r" !== i || n.repeat ? s = !1 : t.toggleRecording() : t.toggleIgnition();
                  else {
                    var a = t.engines,
                      o = a.findIndex((function(n) {
                        return n.id === Sn.current.id
                      })),
                      l = a[(o + ("]" === i ? 1 : a.length - 1)) % a.length];
                    t.selectEngine(l.id)
                  }
                  s && n.preventDefault()
                }
            },
              i = function(n) {
                var e = n.key.toLowerCase(),
                  t = je.current;
                "w" === e || "arrowup" === e || " " === e ? t.releaseGas() : "s" === e || "arrowdown" === e ? t.releaseBrake() : "c" === e &&
                  t.releaseClutch()
              },
              s = function() {
                je.current.releaseGas(),
                  je.current.releaseBrake(),
                  je.current.releaseClutch()
              };
            return window.addEventListener("keydown", t),
              window.addEventListener("keyup", i),
              window.addEventListener("blur", s),
              function() {
                n.disconnect(),
                  window.removeEventListener("keydown", t),
                  window.removeEventListener("keyup", i),
                  window.removeEventListener("blur", s)
              }
          }), []),
          (0, h.useEffect)((function() {
            var n,
              e = 0,
              t = -1,
              i = 30,
              s = 0,
              r = -60,
              a = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
              o = function(c) {
                var h = ne.current,
                  u = Bn.current,
                  p = s ? Math.min(.05, (c - s) / 1e3) : 0;
                if (s = c, h && Gn.art.current && !a && (h.running || h.cranking) && (i = (i + 360 * p * (.4 + 2.6 * Math.min(1,
                  h.rpm / u.redline))) % 1080, Gn.art.current.style.setProperty("--crank", "".concat(i.toFixed(1), "deg"))),
                  h && u) {
                    e += .4 * (h.rpm - e),
                      Math.abs(h.rpm - e) < 2 && (e = h.rpm),
                      Gn.needle.current && (Gn.needle.current.style.transform = "rotate(".concat((0, d.j)(e / k(u)),
                        "deg)")),
                      Gn.rpm.current && (Gn.rpm.current.textContent = !h.running && !h.cranking && e < 5 ? "OFF" : String(10 * Math.round(e / 10)));
                    var f = 3.6 * h.speed;
                    Gn.speed.current && (Gn.speed.current.textContent = String(Math.round(In.current ? f / 1.609344 : f))),
                      Gn.firing.current && (Gn.firing.current.textContent = String(Math.round(function(n, e) {
                        return e / 60 * (n.cylinders / (n.cycle / 360))
                      }(u, e)))),
                      Gn.throttle.current && (Gn.throttle.current.style.transform = "scaleX(".concat(h.ped.toFixed(3),
                        ")")),
                      Gn.boost.current && (Gn.boost.current.style.transform = "scaleX(".concat(h.boost.toFixed(3), ")")),
                      Gn.runTime.current && 2 === h.run.state && (Gn.runTime.current.textContent = h.run.t.toFixed(1)),
                      Gn.level.current && (r += .15 * (Math.max(-60, h.db) - r), Gn.level.current.style.transform = "scaleX(".concat(Math.max(0,
                        (r + 48) / 48).toFixed(3), ")"));
                    var g = Gn.lights.current,
                      m = g ? g.children.length : x,
                      b = .62 * u.redline,
                      v = Math.max(0, Math.min(m, Math.ceil((e - b) / (u.limiter - b) * m)));
                    v !== t && g && (t = v, (0, l.Z)(g.children).forEach((function(n, e) {
                      return n.classList.toggle("is-on", e < v)
                    })), g.classList.toggle("is-full", v === m))
                  }
                n = requestAnimationFrame(o)
              };
            return n = requestAnimationFrame(o),
              function() {
                return cancelAnimationFrame(n)
              }
          }), [ne]);
        var Me = "rev" === z || 0 === tn.gear ? "N" : "auto" === z ? "D".concat(tn.gear) : String(tn.gear);
        return {
          engines: e,
          engine: Cn,
          cfg: Ln,
          engineId: S,
          getEngine: C,
          selectEngine: ue,
          mode: z,
          chooseMode: pe,
          view: tn,
          gearLabel: Me,
          kick: F,
          shiftLever: ge,
          gasDown: an,
          gasAmount: cn,
          brakeDown: dn,
          pressGas: se,
          moveGas: re,
          releaseGas: ae,
          pressBrake: oe,
          releaseBrake: le,
          clutchDown: gn,
          pressClutch: ce,
          releaseClutch: he,
          toggleIgnition: de,
          volume: E,
          setVolume: O,
          bass: H,
          setBass: V,
          pops: _,
          setPops: X,
          fx: Q,
          toggleFx: me,
          mph: J,
          chooseUnits: _n,
          rec: xn,
          recTime: kn,
          toggleRecording: ke,
          discardRecording: ye,
          shareUrl: Mn,
          scripting: Nn,
          playScript: be,
          compare: xe,
          send: $n,
          ensure: Kn,
          statusRef: ne,
          refs: Gn
        }
      }
  },
  997650: function(n, e, t) {
    t.d(e, {
      YD: function() {
        return h
      }
    });
    var i = t(667294);
    const s = new Map,
      r = new WeakMap;
    let a,
      o = 0;
    function l(n) {
      return Object.keys(n).sort().filter((e => void 0 !== n[e])).map((e => {
        return `${e}_${"root" === e ? (t = n.root, t ? (r.has(t) || (o += 1, r.set(t, o.toString())), r.get(t)) : "0") : n[e]}`;
        var t
      })).toString()
    }
    function c(n, e, t = {}, i = a) {
      if ("undefined" === typeof window.IntersectionObserver && void 0 !== i) {
        const s = n.getBoundingClientRect();
        return e(i, {
          isIntersecting: i,
          target: n,
          intersectionRatio: "number" === typeof t.threshold ? t.threshold : 0,
          time: 0,
          boundingClientRect: s,
          intersectionRect: s,
          rootBounds: s
        }),
          () => {}
      }
      const {
        id: r,
        observer: o,
        elements: c
      } = function(n) {
        let e = l(n),
          t = s.get(e);
        if (!t) {
          const i = new Map;
          let r;
          const a = new IntersectionObserver((e => {
            e.forEach((e => {
              var t;
              const s = e.isIntersecting && r.some((n => e.intersectionRatio >= n));
              n.trackVisibility && "undefined" === typeof e.isVisible && (e.isVisible = s),
                null == (t = i.get(e.target)) || t.forEach((n => {
                  n(s, e)
                }))
            }))
          }), n);
          r = a.thresholds || (Array.isArray(n.threshold) ? n.threshold : [n.threshold || 0]),
            t = {
              id: e,
              observer: a,
              elements: i
            },
            s.set(e, t)
        }
        return t
      }(t);
      let h = c.get(n) || [];
      return c.has(n) || c.set(n, h),
        h.push(e),
        o.observe(n),
        function() {
          h.splice(h.indexOf(e), 1),
            0 === h.length && (c.delete(n), o.unobserve(n)),
            0 === c.size && (o.disconnect(), s.delete(r))
        }
    }
    i.Component;
    function h({
      threshold: n,
      delay: e,
      trackVisibility: t,
      rootMargin: s,
      root: r,
      triggerOnce: a,
      skip: o,
      initialInView: l,
      fallbackInView: h,
      onChange: u
    } = {}) {
      var d;
      const [p, f] = i.useState(null),
        g = i.useRef(),
        [m, b] = i.useState({
          inView: !!l,
          entry: void 0
        });
      g.current = u,
        i.useEffect((() => {
          if (o || !p)
            return;
          let i;
          return i = c(p, ((n, e) => {
            b({
              inView: n,
              entry: e
            }),
              g.current && g.current(n, e),
              e.isIntersecting && a && i && (i(), i = void 0)
          }), {
            root: r,
            rootMargin: s,
            threshold: n,
            trackVisibility: t,
            delay: e
          }, h),
            () => {
              i && i()
            }
        }), [Array.isArray(n) ? n.toString() : n, p, r, s, a, o, t, h, e]);
      const x = null == (d = m.entry) ? void 0 : d.target;
      i.useEffect((() => {
        p || !x || a || o || b({
          inView: !!l,
          entry: void 0
        })
      }), [p, x, a, o, l]);
      const v = [f, m.inView, m.entry];
      return v.ref = v[0],
        v.inView = v[1],
        v.entry = v[2],
        v
    }
  },
  832705: function(n) {
    n.exports = JSON.parse('{"Vp":"Copied to clipboard successfully!","vU":"A problem occured when copying to clipboard.","cS":"Nothing to copy to clipboard.","ro":"Your browser does not support copying to clipboard."}')
  }
}]);