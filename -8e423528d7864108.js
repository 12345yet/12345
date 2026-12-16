"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[65161], {
  526217: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return b
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(294184),
      a = n.n(o),
      l = n(749314),
      s = n(221571),
      c = n(307297),
      u = n(68777),
      d = n(280146);
    function g() {
      var e = (0, c.Z)(["\n  position: relative;\n  width: ", "px;\n  height: ", "px;\n  min-width: ",
        "px;\n  min-height: ", "px;\n  border-radius: 50%;\n  border: 0.5px solid ", ";\n  &.loading {\n    ",
        "\n  }\n  .avatar-initial {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 100%;\n    height: 100%;\n    border-radius: 50%;\n    font-size: ",
        "px;\n    font-weight: 700;\n    line-height: 1;\n    color: #fff;\n    user-select: none;\n  }\n  .svg-image {\n    border-radius: 50%;\n    overflow: hidden;\n    .error-placeholder {\n      background: ",
        ";\n      .avatar-placeholder {\n        width: 100%;\n        height: 100%;\n      }\n    }\n  }\n"]);
      return g = function() {
        return e
      },
        e
    }
    var p = u.default.div.withConfig({
      componentId: "sc-30021f19-0"
    })(g(), (function(e) {
      return e.size
    }), (function(e) {
      return e.size
    }), (function(e) {
      return e.size
    }), (function(e) {
      return e.size
    }), (function(e) {
      return e.theme.colors.border
    }), d.XI, (function(e) {
      return Math.round(.42 * e.size)
    }), (function(e) {
      return e.theme.colors.white
    })),
      m = ["#474bff", "#9948ff", "#12a4c4", "#21a366", "#e0891a", "#e2557a", "#5b6ee1"],
      h = function(e) {
        var t;
        return (null === (t = Array.from(e.trim())[0]) || void 0 === t ? void 0 : t.toUpperCase()) || "?"
      },
      f = function(e) {
        var t = 2166136261;
        return Array.from(e).forEach((function(e) {
          t = Math.imul(t ^ e.codePointAt(0), 16777619)
        })),
          m[(t >>> 0) % m.length]
      },
      _ = function(e, t) {
        var n = e.src,
          i = e.size,
          o = void 0 === i ? 36 : i,
          c = e.className,
          u = e.onClick,
          d = e.isLoading,
          g = e.isExternal,
          m = e.name,
          _ = (0, l.Z)().user,
          b = "/assets/general/avatar-placeholder.svg",
          x = m ? (0, r.jsx)("span", {
            className: "avatar-initial",
            style: {
              background: f(m)
            },
            children: h(m)
          }) : null,
          v = m ? n : n || (g ? b : (null === _ || void 0 === _ ? void 0 : _.image) || b);
        return (0, r.jsx)(p, {
          onClick: u,
          className: a()("avatar", c, {
            loading: d
          }),
          size: o,
          ref: t,
          children: !d && (v ? (0, r.jsx)(s.Z, {
            src: v,
            errorPlaceholder: x || (0, r.jsx)("img", {
              className: "avatar-placeholder",
              src: b,
              alt: "Avatar"
            }),
            activateReferrerPolicy: !0
          }) : x)
        })
      },
      b = (0, i.forwardRef)(_)
  },
  224380: function(e, t, n) {
    n.r(t),
      n.d(t, {
        default: function() {
          return P
        }
      });
    var r = n(626042),
      i = n(269396),
      o = n(785893),
      a = n(880505),
      l = n(459780),
      s = n(307297),
      c = n(68777),
      u = n(496887);
    function d() {
      var e = (0, s.Z)(["\n\t0% { transform: rotate(10deg) }\n\t50% { transform:  rotate(-10deg) }\n\t100% { transform:  rotate(0deg) }\n"]);
      return d = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, s.Z)(["\n    height: ", "px;\n    padding: 0 8px;\n  "]);
      return g = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, s.Z)(["\n      width: 18px;\n      min-width: 18px;\n      height: 24px;\n    "]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, s.Z)(["\n  height: ", "px;\n  display: flex;\n  align-items: center;\n  padding: 0 16px;\n  ",
        "\n  .coffee-cup {\n    width: 22px;\n    min-width: 22px;\n    height: 29px;\n    ",
        "\n  }\n  &:hover {\n    .coffee-cup {\n      animation: ", " 0.25s ease-in 2;\n    }\n  }\n"]);
      return m = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, s.Z)(["\n  0% { transform: translateY(0) rotate(0deg) }\n  25% { transform: translateY(-2px) rotate(-8deg) }\n  75% { transform: translateY(-2px) rotate(8deg) }\n  100% { transform: translateY(0) rotate(0deg) }\n"]);
      return h = function() {
        return e
      },
        e
    }
    function f() {
      var e = (0, s.Z)(["\n    grid-template-columns: auto minmax(0, 1fr);\n    padding: 24px;\n  "]);
      return f = function() {
        return e
      },
        e
    }
    function _() {
      var e = (0, s.Z)(["\n    grid-template-columns: minmax(0, 1fr);\n    justify-items: center;\n    gap: 16px;\n    padding: 24px 20px;\n    text-align: center;\n    background: radial-gradient(\n        320px 200px at 50% 100%,\n        rgba(255, 221, 0, 0.22) 0%,\n        rgba(255, 221, 0, 0) 70%\n      ),\n      ",
        ";\n  "]);
      return _ = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, s.Z)(["\n      font-size: 20px;\n    "]);
      return b = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, s.Z)(["\n      margin-left: auto !important;\n      margin-right: auto !important;\n    "]);
      return x = function() {
        return e
      },
        e
    }
    function v() {
      var e = (0, s.Z)(["\n      justify-content: center;\n    "]);
      return v = function() {
        return e
      },
        e
    }
    function k() {
      var e = (0, s.Z)(["\n      grid-column: 2;\n      justify-self: start;\n    "]);
      return k = function() {
        return e
      },
        e
    }
    function y() {
      var e = (0, s.Z)(["\n      grid-column: 1;\n      justify-self: stretch;\n      width: 100%;\n    "]);
      return y = function() {
        return e
      },
        e
    }
    function w() {
      var e = (0, s.Z)(["\n  position: relative;\n  width: 100%;\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 24px 28px;\n  margin: 24px auto;\n  padding: 28px 32px;\n  overflow: hidden;\n  border: 1px solid ",
        ";\n  border-radius: 16px;\n  /* A warm corner behind the button, on the white of the other cards. */\n  background: radial-gradient(\n      420px 220px at 100% 50%,\n      rgba(255, 221, 0, 0.2) 0%,\n      rgba(255, 221, 0, 0) 70%\n    ),\n    ",
        ";\n  box-shadow: ", ";\n  ", "\n  ",
        "\n\n  .who {\n    position: relative;\n    width: 72px;\n    height: 72px;\n  }\n  .avatar {\n    display: block;\n    width: 72px;\n    height: 72px;\n    border-radius: 50%;\n    object-fit: cover;\n    box-shadow: 0 0 0 3px ",
        ",\n      0 0 0 5px ",
        ";\n  }\n  .badge {\n    position: absolute;\n    right: -8px;\n    bottom: -6px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 32px;\n    height: 32px;\n    border-radius: 50%;\n    background: ",
        ";\n    box-shadow: ",
        ";\n    .coffee-cup {\n      width: 13px;\n      height: 18px;\n    }\n  }\n\n  .words {\n    min-width: 0;\n    p {\n      margin: 0;\n    }\n  }\n  .support {\n    font-family: ",
        ";\n    font-size: 22px;\n    font-weight: 700;\n    line-height: 1.25;\n    color: ", ";\n    ",
        "\n  }\n  .story {\n    max-width: 560px;\n    margin-top: 6px !important;\n    font-size: 15px;\n    line-height: 1.55;\n    color: ",
        ";\n    ",
        "\n  }\n  .facts {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 6px;\n    margin-top: 12px !important;\n    ",
        "\n    span {\n      padding: 4px 10px;\n      border-radius: 20px;\n      background: ",
        ";\n      font-size: 12px;\n      font-weight: 600;\n      color: ",
        ";\n      white-space: nowrap;\n    }\n  }\n\n  .coffee-button {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    height: 60px;\n    padding: 0 26px;\n    border-radius: 14px;\n    background: #ffdd00;\n    box-shadow: 0 6px 16px rgba(255, 190, 0, 0.35);\n    transition: transform 0.15s, box-shadow 0.15s, background 0.15s;\n    ",
        "\n    ",
        "\n    &:hover {\n      background: #ffd400;\n      box-shadow: 0 10px 22px rgba(255, 190, 0, 0.45);\n      transform: translateY(-2px);\n      .coffee-cup {\n        animation: ",
        " 0.5s ease-in-out 2;\n      }\n    }\n    &:active {\n      transform: translateY(0);\n    }\n    &:focus-visible {\n      outline: 3px solid ",
        ";\n      outline-offset: 3px;\n    }\n    .coffee-cup {\n      width: 25px;\n      height: 32px;\n      margin-right: 8px;\n    }\n    .coffee-wordmark {\n      position: relative;\n      top: 3px;\n      width: 152px;\n      height: 31px;\n    }\n  }\n"]);
      return w = function() {
        return e
      },
        e
    }
    function C() {
      var e = (0, s.Z)(["\n      width: 20px;\n      min-width: 20px;\n      height: 27px;\n    "]);
      return C = function() {
        return e
      },
        e
    }
    function j() {
      var e = (0, s.Z)(["\n  height: ",
        "px;\n  display: flex;\n  align-items: center;\n  padding: 0 8px;\n  .coffee-cup {\n    width: 26px;\n    min-width: 26px;\n    height: 36px;\n    ",
        "\n  }\n  &:hover {\n    .coffee-cup {\n      animation: ", " 0.25s ease-in 2;\n    }\n  }\n"]);
      return j = function() {
        return e
      },
        e
    }
    var S = (0, c.keyframes)(d()),
      z = c.default.a.withConfig({
        componentId: "sc-1e3d5f09-0"
      })(m(), (function(e) {
        return e.theme.sizes.headerHeight
      }), u.BC.tablet(g(), (function(e) {
        return e.theme.sizes.headerHeightMobile
      })), u.BC.tablet(p()), S),
      T = (0, c.keyframes)(h()),
      G = c.default.div.withConfig({
        componentId: "sc-1e3d5f09-1"
      })(w(), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.shadows.short
      }), u.BC.tablet(f()), u.BC.phone(_(), (function(e) {
        return e.theme.colors.white
      })), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.shadows.darkShort
      }), (function(e) {
        return e.theme.default.fontHeading
      }), (function(e) {
        return e.theme.colors.font
      }), u.BC.phone(b()), (function(e) {
        return e.theme.colors.font2
      }), u.BC.phone(x()), u.BC.phone(v()), (function(e) {
        return e.theme.colors.background3
      }), (function(e) {
        return e.theme.colors.font2
      }), u.BC.tablet(k()), u.BC.phone(y()), T, (function(e) {
        return e.theme.colors.blue
      })),
      Z = c.default.a.withConfig({
        componentId: "sc-1e3d5f09-2"
      })(j(), (function(e) {
        return e.theme.sizes.headerHeight
      }), u.BC.tablet(C()), S),
      M = 10 * Math.floor(a.reduce((function(e, t) {
        return e + t.list.length
      }), 0) / 10),
      P = function(e) {
        var t = e.type,
          n = void 0 === t ? "box" : t,
          a = e.title,
          s = void 0 === a ? "Enjoying 10015.io?" : a,
          c = e.placement,
          u = void 0 === c ? "page" : c,
          d = function(e) {
            return (0, o.jsx)("img", {
              className: "coffee-cup",
              src: "/assets/general/buy-me-a-coffee-cup-".concat(e, ".svg"),
              alt: "",
              width: "20",
              height: "28"
            })
          },
          g = {
            target: "_blank",
            href: "https://www.buymeacoffee.com/fatihtelis",
            title: "Buy Me A Coffee",
            rel: "noopener noreferrer nofollow"
          };
        return function() {
          switch (n) {
            case "icon":
              return (0, o.jsx)(z, (0, i.Z)((0, r.Z)({
                className: "buy-me-a-coffee-icon"
              }, g), {
                children: d("yellow")
              }));
            case "box":
              return (0, o.jsxs)(G, {
                className: "buy-me-a-coffee-box",
                children: [(0, o.jsxs)("div", {
                  className: "who",
                  children: [(0, o.jsx)("img", {
                    className: "avatar",
                    loading: "lazy",
                    src: "/assets/general/fatih-telis-small.jpg",
                    alt: "Fatih Telis, who makes 10015.io",
                    width: "72",
                    height: "72"
                  }), (0, o.jsx)("span", {
                    className: "badge",
                    children: d("yellow")
                  })]
                }), (0, o.jsxs)("div", {
                  className: "words",
                  children: [(0, o.jsx)("p", {
                    className: "support",
                    children: s
                  }), (0, o.jsx)("p", {
                    className: "story",
                    children: "I'm Fatih. I design and code every tool here on my own, and keep them free with no sign-up. If one of them helped you today, a coffee helps me build the next one."
                  }), (0, o.jsxs)("p", {
                    className: "facts",
                    children: [(0, o.jsxs)("span", {
                      children: [M, "+ free tools"]
                    }), (0, o.jsx)("span", {
                      children: "Online since 2020"
                    }), (0, o.jsx)("span", {
                      children: "Made by one developer"
                    })]
                  })]
                }), (0, o.jsxs)("a", (0, i.Z)((0, r.Z)({
                  id: "buy-me-a-coffee",
                  className: "coffee-button",
                  "aria-label": "Buy me a coffee"
                }, g), {
                  onClick: function() {
                    return (0, l.L9)("support_click", {
                      placement: u
                    })
                  },
                  children: [d("white"), (0, o.jsx)("img", {
                    className: "coffee-wordmark",
                    loading: "lazy",
                    src: "/assets/general/buy-me-a-coffee.svg",
                    alt: "",
                    width: "152",
                    height: "31"
                  })]
                }))]
              });
            case "menu-item":
              return (0, o.jsxs)(Z, (0, i.Z)((0, r.Z)({
                className: "buy-me-a-coffee-menu-item"
              }, g), {
                children: [d("light"), (0, o.jsx)("span", {
                  children: "Buy me a coffee"
                })]
              }));
            default:
              return null
          }
        }()
      }
  },
  604499: function(e, t, n) {
    n.d(t, {
      W2: function() {
        return _
      }
    });
    var r = n(307297),
      i = n(785893),
      o = n(667294),
      a = n(294184),
      l = n.n(a),
      s = n(68777),
      c = n(496887),
      u = n(834164);
    function d() {
      var e = (0, r.Z)(["\n    padding:0 24px;\n    max-width: 100%;\n  "]);
      return d = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, r.Z)(["\n    padding:0 16px;\n  "]);
      return g = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, r.Z)(["\n  max-width: ", ";\n  width: 100%;\n  margin: 0 auto;\n  padding: 0 40px;\n  ", ";\n  ",
        ";\n"]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, r.Z)(["\n  ", ";\n"]);
      return m = function() {
        return e
      },
        e
    }
    var h = (0, s.css)(p(), "".concat(u.J.containerWidth, "px"), c.BC.phone(d()), c.BC.mini(g())),
      f = s.default.div.withConfig({
        componentId: "sc-52bcfac8-0"
      })(m(), h),
      _ = (0, o.forwardRef)((function(e, t) {
        var n = e.className,
          r = e.children;
        return (0, i.jsx)(f, {
          ref: t,
          className: l()("container", n),
          children: r
        })
      }))
  },
  4590: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return C
      }
    });
    var r = n(626042),
      i = n(269396),
      o = n(999534),
      a = n(180342),
      l = n(785893),
      s = n(667294),
      c = n(294184),
      u = n.n(c),
      d = n(723556),
      g = n(988024),
      p = n(670825),
      m = n(970401),
      h = n(307297),
      f = n(68777),
      _ = n(496887);
    function b() {
      var e = (0, h.Z)(["\n  display: flex;\n  width: ", ";\n  max-width: ", ";\n"]);
      return b = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, h.Z)(["\n    height: ", ";\n  "]);
      return x = function() {
        return e
      },
        e
    }
    function v() {
      var e = (0, h.Z)(["\n  position: relative;\n  overflow: hidden;\n  width: ", ";\n  max-width: ", ";\n  height: ",
        ";\n  border-radius: ",
        ";\n  font-size: 16px;\n  font-weight: 700;\n  cursor: pointer;\n  outline: none;\n  transition: 0.25s;\n  ",
        ";\n  display: flex;\n  align-items: center;\n  padding: 0;\n  white-space: nowrap;\n  ",
        "\n  .button-content {\n    padding: 0 16px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 100%;\n    height: 100%;\n    .button-icon {\n      margin: 0 2px;\n      font-size: 17px;\n      color: ",
        ";\n    }\n    .button-icon-right {\n      margin-left: -4px;\n      color: ",
        ";\n      /* The -4px suits chevrons, whose glyphs carry their own side bearing. Any other icon\n         (an external link, say) would touch the label, so it gets the left icon's spacing\n         and size instead. */\n      &:not([class*='bx-chevron']) {\n        margin: 0 2px;\n        font-size: 17px;\n      }\n    }\n    .button-text {\n      position: relative;\n      margin: 0 6px;\n      white-space: nowrap;\n      color: ",
        ";\n      line-height: 1;\n      z-index: 1;\n      pointer-events: none;\n    }\n    .loading {\n      position: absolute;\n      left: 50%;\n      transform: translate(-50%, 0);\n      color: inherit;\n      display: flex;\n      align-items: center;\n      .spinner {\n        margin: 0 2px;\n        .path {\n          stroke: ",
        ";\n        }\n      }\n      .loading-text {\n        margin: 0 6px;\n      }\n    }\n  }\n  // Variants\n  &.primary {\n    background-color: ",
        ";\n    border: 1px solid ", ";\n    color: ", ";\n    &:hover {\n      background: ", ";\n      border-color: ",
        ";\n    }\n    .loading {\n      .spinner {\n        .path {\n          stroke: ",
        ";\n        }\n      }\n    }\n  }\n  &.secondary {\n    background-color: ", ";\n    color: ",
        ";\n    border: 1px solid ", ";\n    &:hover {\n      border-color: ", ";\n      color: ",
        ";\n    }\n    .loading {\n      .spinner {\n        .path {\n          stroke: ",
        ";\n        }\n      }\n    }\n  }\n  &.tertiary {\n    background-color: ", ";\n    color: ",
        ";\n    border: 1px solid ", ";\n    &:hover {\n      border-color: ", ";\n      color: ",
        ";\n    }\n    .loading {\n      .spinner {\n        .path {\n          stroke: ",
        ";\n        }\n      }\n    }\n  }\n  &.disabled {\n    pointer-events: none;\n    opacity: 0.5;\n  }\n  &.midi {\n    height: 36px;\n    border-radius: 18px;\n    font-weight: 500;\n    .button-content {\n      font-size: 14px;\n      padding: 0 16px;\n      .button-text {\n        margin: 0 4px;\n      }\n      .button-icon,\n      .button-icon-right:not([class*='bx-chevron']) {\n        font-size: 16px;\n      }\n    }\n  }\n  &.mini {\n    height: 24px;\n    border-radius: 12px;\n    font-weight: 500;\n    .button-content {\n      font-size: 12px;\n      padding: 0 8px;\n      .button-text {\n        margin: 0 2px;\n      }\n      .button-icon {\n        font-size: 14px;\n      }\n    }\n  }\n"]);
      return v = function() {
        return e
      },
        e
    }
    f.default.a.withConfig({
      componentId: "sc-4a6a17a3-0"
    })(b(), (function(e) {
      return e.fullWidth ? "100%" : "unset"
    }), (function(e) {
      return e.fullWidth ? "100%" : "max-content"
    }));
    var k = f.default.button.withConfig({
      componentId: "sc-4a6a17a3-1"
    })(v(), (function(e) {
      return e.fullWidth ? "100%" : "unset"
    }), (function(e) {
      return e.fullWidth ? "100%" : "max-content"
    }), (function(e) {
      return e.fullHeight ? "56px" : "48px"
    }), (function(e) {
      return e.fullHeight ? "28px" : "24px"
    }), _.bP, _.BC.phone(x(), (function(e) {
      return e.fullHeight ? "50px" : "44px"
    })), (function(e) {
      return e.isLoading ? "transparent" : "inherit"
    }), (function(e) {
      return e.isLoading ? "transparent" : "inherit"
    }), (function(e) {
      return e.isLoading ? "transparent" : "inherit"
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.blueDark
    }), (function(e) {
      return e.theme.colors.blueLight
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blueDark
    }), (function(e) {
      return e.theme.colors.blueDark
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.borderDark
    }), (function(e) {
      return e.theme.colors.borderDarker
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.font2
    })),
      y = function(e, t) {
        var n = e.href,
          a = e.title,
          s = e.target,
          c = void 0 === s ? "_self" : s,
          p = e.rel,
          h = e.children,
          f = e.type,
          _ = void 0 === f ? "button" : f,
          b = e.variant,
          x = void 0 === b ? "primary" : b,
          v = e.className,
          y = e.disabled,
          w = e.icon,
          C = e.iconRight,
          j = e.isLoading,
          S = e.loadingText,
          z = e.fullHeight,
          T = e.fullWidth,
          G = e.midi,
          Z = e.mini,
          M = (0, o.Z)(e, ["href", "title", "target", "rel", "children", "type", "variant", "className", "disabled",
            "icon", "iconRight", "isLoading", "loadingText", "fullHeight", "fullWidth", "midi", "mini"]),
          P = function() {
            switch (x) {
              case "primary":
              default:
                return m.O.white;
              case "secondary":
              case "tertiary":
                return m.O.border
            }
          };
        return (0, l.jsx)(k, (0, i.Z)((0, r.Z)((0, i.Z)((0, r.Z)({}, n ? {
          as: "a",
          href: n,
          title: a || ("string" === typeof h ? h : ""),
          target: c,
          rel: p
        } : {
          type: _
        }), {
          className: u()("button", x, v, {
            midi: G,
            mini: Z,
            disabled: y || j
          }),
          isLoading: j,
          fullWidth: T,
          fullHeight: z,
          ref: t
        }), M), {
          children: (0, l.jsxs)("div", {
            className: "button-content",
            children: [w && (0, l.jsx)("i", {
              className: u()("button-icon", "bx", w)
            }), h && (0, l.jsx)("div", {
              className: "button-text",
              children: h
            }), C && (0, l.jsx)("i", {
              className: u()("button-icon-right", "bx", C)
            }), j && (0, l.jsxs)("div", {
              className: "loading",
              children: [(0, l.jsx)(g.Z, {
                size: 14
              }), (0, l.jsx)("div", {
                className: "loading-text",
                children: S || "Loading"
              })]
            }), (0, l.jsx)(d.Z, {
              color: P()
            })]
          })
        }))
      },
      w = (0, s.forwardRef)(y),
      C = (0, s.memo)(w, (function() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
          t[n] = arguments[n];
        return p.wy.apply(void 0, (0, a.Z)(t).concat([["children", "disabled", "className", "icon", "isLoading",
          "onClick", "href", "variant"]]))
      }))
  },
  461950: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return m
      }
    });
    var r = n(785893),
      i = n(741664),
      o = n.n(i),
      a = n(294184),
      l = n.n(a),
      s = n(307297),
      c = n(68777),
      u = n(496887);
    function d() {
      var e = (0, s.Z)(["\n        height: 32px;\n      "]);
      return d = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, s.Z)(["\n  a {\n    display: flex;\n    align-items: center;\n    img {\n      width: auto;\n      height: 34px;\n      ",
        ";\n    }\n    &.mini {\n      img {\n        height: 24px;\n      }\n    }\n  }\n"]);
      return g = function() {
        return e
      },
        e
    }
    var p = c.default.div.withConfig({
      componentId: "sc-88a8be63-0"
    })(g(), u.BC.phone(d())),
      m = function(e) {
        var t = e.className,
          n = e.on,
          i = void 0 === n ? "light" : n,
          a = e.type,
          s = void 0 === a ? "logo" : a,
          c = e.mini,
          u = void 0 !== c && c;
        return (0, r.jsx)(p, {
          className: l()(t),
          children: (0, r.jsx)(o(), {
            href: "/",
            prefetch: !1,
            children: (0, r.jsx)("a", {
              className: l()({
                mini: u
              }),
              title: "".concat("10015", " Tools Home"),
              children: (0, r.jsx)("img", {
                src: "/brand/".concat(s, "-on-").concat(i, ".svg"),
                alt: "".concat("10015", " Tools"),
                width: u ? 83 : 117,
                height: u ? 24 : 34
              })
            })
          })
        })
      }
  },
  124623: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return k
      }
    });
    var r = n(626042),
      i = n(269396),
      o = n(999534),
      a = n(785893),
      l = n(667294),
      s = n(294184),
      c = n.n(s),
      u = n(973935),
      d = n(670825),
      g = n(307297),
      p = n(68777),
      m = n(779558),
      h = n(496887);
    function f() {
      var e = (0, g.Z)(["\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n"]);
      return f = function() {
        return e
      },
        e
    }
    function _() {
      var e = (0, g.Z)(["\n      top: 12px;\n      font-size: 32px;\n    "]);
      return _ = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, g.Z)(["\n  ",
        ";\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 110;\n  opacity: 0;\n  animation: ",
        " 0.25s ease-in-out forwards;\n  .backdrop {\n    ", ";\n    width: 100%;\n    height: 100%;\n    background: ",
        ";\n    backdrop-filter: blur(2px);\n    border: none;\n    padding: 0;\n    z-index: 1;\n  }\n  .close-icon {\n    position: absolute;\n    top: 16px;\n    right: 16px;\n    font-size: 40px;\n    color: ",
        ";\n    cursor: pointer;\n    z-index: 2;\n    transition: 0.25s;\n    ", ";\n    &:hover {\n      color: ",
        ";\n    }\n  }\n  .content {\n    position: relative;\n    max-width: calc(100vw - 48px);\n    max-height: calc(100vh - 104px);\n    border-radius: 8px;\n    z-index: 2;\n  }\n"]);
      return b = function() {
        return e
      },
        e
    }
    var x = (0, p.keyframes)(f()),
      v = p.default.div.withConfig({
        componentId: "sc-70e816a2-0"
      })(b(), (0, h.v8)("fixed"), x, (0, h.v8)(), (function(e) {
        return (0, m.m4)(e.theme.colors.font, .6)
      }), (function(e) {
        return (0, m.m4)(e.theme.colors.white, .6)
      }), h.BC.mini(_()), (function(e) {
        return (0, m.m4)(e.theme.colors.white, .8)
      })),
      k = function(e) {
        var t = e.children,
          n = e.className,
          s = e.close,
          g = e.hideCloseButton,
          p = e.isOpen,
          m = e.preventClose,
          h = (0, o.Z)(e, ["children", "className", "close", "hideCloseButton", "isOpen", "preventClose"]);
        (0, l.useEffect)((function() {
          return function(e) {
            e ? document.body.classList.remove("no-scroll") : document.body.classList.add("no-scroll")
          }(!p),
            function() {
              document.body.classList.remove("no-scroll")
            }
        }), [p]);
        var f = function() {
          m || s()
        };
        (0, l.useEffect)((function() {
          var e = function(e) {
            27 !== e.keyCode || m || s()
          };
          return p && document.addEventListener("keydown", e),
            function() {
              document.removeEventListener("keydown", e)
            }
        }), [p, m]);
        return p && d.C5 ? (0, u.createPortal)((0, a.jsxs)(v, (0, i.Z)((0, r.Z)({
          className: c()("modal", n, {
            open: p
          })
        }, h), {
          children: [(0, a.jsx)("button", {
            id: "backdrop",
            type: "button",
            className: "backdrop",
            onClick: f,
            "aria-label": "Close modal",
            children: "\xa0"
          }), !g && (0, a.jsx)("i", {
            onClick: f,
            className: "close-icon bx bx-x"
          }), (0, a.jsx)("div", {
            className: "content",
            children: t
          })]
        })), document.getElementById("__next")) : null
      }
  },
  723556: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return g
      }
    });
    var r = n(180342),
      i = n(785893),
      o = n(667294),
      a = n(529727),
      l = n(307297),
      s = n(68777),
      c = n(779558);
    function u() {
      var e = (0, l.Z)(["\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  span {\n    transform: scale(0);\n    border-radius: 100%;\n    position: absolute;\n    opacity: 0.75;\n    background-color: ",
        ";\n    animation-name: ripple;\n    animation-duration: ",
        "ms;\n  }\n  @keyframes ripple {\n    to {\n      opacity: 0;\n      transform: scale(2);\n    }\n  }\n"]);
      return u = function() {
        return e
      },
        e
    }
    var d = s.default.div.withConfig({
      componentId: "sc-a1f9b4f4-0"
    })(u(), (function(e) {
      return (0, c.jb)(-.5, e.color || e.theme.colors.white)
    }), (function(e) {
      return e.duration
    })),
      g = function(e) {
        var t = e.duration,
          n = void 0 === t ? 850 : t,
          l = e.color,
          s = (0, a.Z)().y,
          c = (0, o.useState)([]),
          u = c[0],
          g = c[1];
        !function(e, t, n) {
          (0, o.useEffect)((function() {
            var r = null;
            return e > 0 && (clearTimeout(r), r = setTimeout((function() {
              n(),
                clearTimeout(r)
            }), 4 * t)),
              function() {
                return clearTimeout(r)
              }
          }), [e, t, n])
        }(u.length, n, (function() {
          g([])
        }));
        return (0, i.jsx)(d, {
          duration: n,
          color: l,
          onMouseDown: function(e) {
            var t = e.currentTarget.getBoundingClientRect(),
              n = t.width > t.height ? t.width : t.height,
              i = {
                x: e.pageX - t.x - n / 2,
                y: e.pageY - t.y - n / 2 - s,
                size: n
              };
            g((0, r.Z)(u).concat([i]))
          },
          children: u.length > 0 && u.map((function(e, t) {
            return (0, i.jsx)("span", {
              style: {
                top: e.y,
                left: e.x,
                width: e.size,
                height: e.size
              }
            }, "span-".concat(t))
          }))
        })
      }
  },
  988024: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return d
      }
    });
    var r = n(785893),
      i = n(307297),
      o = n(68777);
    function a() {
      var e = (0, i.Z)(["\n\t0% { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n"]);
      return a = function() {
        return e
      },
        e
    }
    function l() {
      var e = (0, i.Z)(["\n\t 0% {\n    stroke-dasharray: 1, ",
        ";\n    stroke-dashoffset: 0;\n  }\n  50% {\n    stroke-dasharray: ", ", ", ";\n    stroke-dashoffset: -",
        ";\n  }\n  100% {\n    stroke-dasharray: ", ", ", ";\n    stroke-dashoffset: -", ";\n  }\n"]);
      return l = function() {
        return e
      },
        e
    }
    function s() {
      var e = (0, i.Z)(["\n  display: block;\n  width: ", "px;\n  height: ", "px;\n  animation: ",
        " 2s linear infinite;\n  z-index: 2;\n  .path {\n    stroke: ", ";\n    stroke-linecap: round;\n    animation: ",
        " 1.2s ease-in-out infinite;\n  }\n"]);
      return s = function() {
        return e
      },
        e
    }
    var c = (0, o.keyframes)(a()),
      u = o.default.svg.withConfig({
        componentId: "sc-735fefa4-0"
      })(s(), (function(e) {
        return e.size
      }), (function(e) {
        return e.size
      }), c, (function(e) {
        return e.theme.colors[e.color]
      }), (function(e) {
        return function(e) {
          var t = 2 * Math.PI * e.radius;
          return (0, o.keyframes)(l(), 2 * t, t / 2, 2 * t, t / 4, t / 2, 2 * t, t)
        }(e)
      })),
      d = function(e) {
        var t = e.size,
          n = void 0 === t ? 40 : t,
          i = e.color,
          o = void 0 === i ? "blue" : i,
          a = n / (n < 20 ? 8 : 12),
          l = n / 2 - a;
        return (0, r.jsx)(u, {
          size: n,
          color: o,
          radius: l,
          className: "spinner",
          viewBox: "0 0 ".concat(n, " ").concat(n),
          xmlns: "http://www.w3.org/2000/svg",
          children: (0, r.jsx)("circle", {
            className: "path",
            fill: "none",
            strokeWidth: a,
            strokeLinecap: "round",
            cx: n / 2,
            cy: n / 2,
            r: l
          })
        })
      }
  },
  280146: function(e, t, n) {
    n.d(t, {
      EZ: function() {
        return T
      },
      PP: function() {
        return w
      },
      Rq: function() {
        return y
      },
      SC: function() {
        return S
      },
      XI: function() {
        return z
      },
      kI: function() {
        return C
      }
    });
    var r = n(307297),
      i = n(68777),
      o = n(604499),
      a = n(779558),
      l = n(496887);
    function s() {
      var e = (0, r.Z)(["\n    padding-top: 24px;\n    padding-bottom: 24px;\n  "]);
      return s = function() {
        return e
      },
        e
    }
    function c() {
      var e = (0, r.Z)(["\n  position: ", ";\n  margin: 0 auto;\n  padding-top: 32px;\n  padding-bottom: 32px;\n  ",
        ";\n"]);
      return c = function() {
        return e
      },
        e
    }
    function u() {
      var e = (0, r.Z)(["\n    padding: 32px 0;\n  "]);
      return u = function() {
        return e
      },
        e
    }
    function d() {
      var e = (0, r.Z)(["\n    padding: 16px 0;\n  "]);
      return d = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, r.Z)(["\n  padding: 48px 0;\n  ", ";\n  ", ";\n"]);
      return g = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, r.Z)(["\n    font-size: 22px;\n  "]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, r.Z)(["\n    font-size: 21px;\n  "]);
      return m = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, r.Z)(["\n  font-size: 24px;\n  ", ";\n  ", ";\n  .passive {\n    color: ", ";\n  }\n"]);
      return h = function() {
        return e
      },
        e
    }
    function f() {
      var e = (0, r.Z)(["\n    margin: 0 -12px;\n  "]);
      return f = function() {
        return e
      },
        e
    }
    function _() {
      var e = (0, r.Z)(["\n  display: flex;\n  flex-wrap: wrap;\n  margin: 0 -16px;\n  ", ";\n"]);
      return _ = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, r.Z)(["\n  0% {\n    background-position: -1000px 0;\n  }\n  100% {\n    background-position: 1000px 0;\n  }\n"]);
      return b = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, r.Z)(["\n  content-visibility: auto;\n  contain-intrinsic-size: auto ", "px;\n"]);
      return x = function() {
        return e
      },
        e
    }
    function v() {
      var e = (0, r.Z)(["\n  animation: ", " 2s infinite linear;\n  background: ",
        ";\n  background-size: 1000px 100%;\n"]);
      return v = function() {
        return e
      },
        e
    }
    function k() {
      var e = (0, r.Z)(["\n  ::-webkit-scrollbar {\n    width: 6px;\n    height: 6px;\n  }\n  ::-webkit-scrollbar-track {\n    -webkit-box-shadow: inset 0 0 8px ",
        ";\n    -webkit-border-radius: 0;\n    border-radius: 0;\n  }\n  ::-webkit-scrollbar-thumb {\n    -webkit-border-radius: 8px;\n    border-radius: 8px;\n    background: ",
        ";\n    -webkit-box-shadow: inset 0 0 8px ",
        ";\n  }\n  ::-webkit-scrollbar-thumb:window-inactive {\n    background: ", ";\n  }\n"]);
      return k = function() {
        return e
      },
        e
    }
    var y = (0, i.default)(o.W2).attrs((function() {
      return {
        className: "page-container"
      }
    })).withConfig({
      componentId: "sc-87cd7859-0"
    })(c(), (function(e) {
      return e.relative ? "relative" : "initial"
    }), l.BC.phone(s())),
      w = i.default.section.withConfig({
        componentId: "sc-87cd7859-1"
      })(g(), l.BC.tablet(u()), l.BC.phone(d())),
      C = i.default.h1.withConfig({
        componentId: "sc-87cd7859-2"
      })(h(), l.BC.phone(p()), l.BC.mini(m()), (function(e) {
        return e.theme.colors.font2
      })),
      j = (i.default.div.withConfig({
        componentId: "sc-87cd7859-3"
      })(_(), l.BC.mini(f())), (0, i.keyframes)(b())),
      S = function(e) {
        return (0, i.css)(x(), e)
      },
      z = (0, i.css)(v(), j, (function(e) {
        return "linear-gradient(to right, ".concat(e.theme.colors.background3, " 4%, ").concat((0, a._j)(.032, e.theme.colors.background3),
          " 25%, ").concat(e.theme.colors.background3, " 36%)")
      })),
      T = (0, i.css)(k(), (function(e) {
        return (0, a.m4)(e.theme.colors.blue, .2)
      }), (function(e) {
        return (0, a.m4)(e.theme.colors.blue, .1)
      }), (function(e) {
        return (0, a.m4)(e.theme.colors.blue, .1)
      }), (function(e) {
        return (0, a.m4)(e.theme.colors.blue, .3)
      }))
  },
  221571: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return h
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(294184),
      a = n.n(o),
      l = n(988024),
      s = n(670825),
      c = n(307297),
      u = n(68777),
      d = n(779558),
      g = n(496887);
    function p() {
      var e = (0, c.Z)(["\n  ", "\n  line-height: 0;\n  .svg,\n  .controlled-image {\n    ",
        "\n    width: 100%;\n    height: 100%;\n  }\n  .controlled-image {\n    object-fit: cover;\n    object-position: center;\n  }\n  .loading,\n  .error {\n    ",
        "\n    background-color: ",
        ";\n    display: flex;\n    justify-content: center;\n    align-items: center;\n  }\n  .loading {\n    color: ",
        ";\n  }\n  .error {\n    color: ", ";\n    font-size: 24px;\n  }\n  .error-placeholder {\n    ",
        "\n  }\n  .hidden {\n    position: absolute;\n    width: 0;\n    height: 0;\n    opacity: 0;\n    pointer-events: none;\n  }\n  &.controlled {\n    svg {\n      width: 100%;\n      height: 100%;\n      opacity: 0;\n    }\n    .error {\n      font-size: 13px;\n      font-weight: 500;\n      text-align: center;\n      padding: 8px;\n      line-height: 1.5;\n    }\n  }\n"]);
      return p = function() {
        return e
      },
        e
    }
    var m = u.default.div.withConfig({
      componentId: "sc-f81fc559-0"
    })(p(), (0, g.v8)(), (0, g.v8)(), (0, g.v8)(), (function(e) {
      return (0, d.m4)(e.theme.colors.black, .8)
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.red
    }), (0, g.v8)()),
      h = function(e) {
        var t = e.src,
          n = e.alt,
          o = e.className,
          c = e.isControlledImage,
          u = e.activateReferrerPolicy,
          d = e.errorPlaceholder,
          g = e.hideLoader,
          p = e.onLoadStatusChange,
          h = (0, s.B1)(),
          f = (0, i.useState)(""),
          _ = f[0],
          b = f[1],
          x = (0, i.useState)(!1),
          v = x[0],
          k = x[1],
          y = (0, i.useState)(!1),
          w = y[0],
          C = y[1],
          j = (0, i.useState)(""),
          S = j[0],
          z = j[1];
        return (0, i.useEffect)((function() {
          null === p || void 0 === p || p({
            hasError: w,
            isLoading: v
          })
        }), [w, v, p]),
          (0, i.useEffect)((function() {
            h && setTimeout((function() {
              b(S)
            }), 250)
          }), [S]),
          (0, i.useEffect)((function() {
            t !== _ && (k(!!t), C(!1), h ? (b(""), z(t)) : b(t))
          }), [t]),
          (0, i.useMemo)((function() {
            return (0, r.jsxs)(m, {
              className: a()("svg-image", {
                controlled: c
              }, o),
              children: [_ && (0, r.jsx)("svg", {
                className: "svg",
                children: (0, r.jsx)("image", {
                  x: "0",
                  y: "0",
                  width: c ? "0" : "100%",
                  height: c ? "0" : "100%",
                  href: _,
                  xlinkHref: _,
                  preserveAspectRatio: "xMidYMid slice",
                  onLoad: function() {
                    k(!1)
                  },
                  onError: function(e) {
                    console.log("SVG image error", e),
                      C(!0),
                      k(!1)
                  },
                  referrerPolicy: "no-referrer",
                  alt: n
                })
              }), c && !w && (0, r.jsx)("img", {
                className: "controlled-image",
                src: _,
                alt: n
              }), v && !g && (0, r.jsx)("div", {
                className: "loading",
                children: (0, r.jsx)(l.Z, {
                  size: 24
                })
              }), w && (0, r.jsx)(r.Fragment, {
                children: d ? (0, r.jsx)("div", {
                  className: "error-placeholder",
                  children: d
                }) : (0, r.jsx)("div", {
                  className: "error",
                  children: c ? "Image could not be loaded." : (0, r.jsx)("i", {
                    className: "bx bx-x"
                  })
                })
              }), u && (0, r.jsx)("img", {
                loading: "lazy",
                className: "hidden",
                src: _,
                width: "10",
                height: "10",
                alt: "Loader",
                referrerPolicy: "no-referrer"
              })]
            })
          }), [t, _, v, w, c, n, o, d])
      }
  },
  391381: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return z
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(741664),
      a = n.n(o),
      l = n(604499),
      s = n(461950),
      c = JSON.parse('[{"text":"Submit Your Product","link":"/product-finder/submit"},{"text":"About","link":"/about"},{"text":"Terms of Use","link":"/terms"},{"text":"Privacy Policy","link":"/privacy"},{"text":"Contact","link":"/contact"}]'),
      u = n(307297),
      d = n(68777),
      g = n(496887);
    function p() {
      var e = (0, u.Z)(["\n    padding: 32px 0;\n  "]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, u.Z)(["\n    padding: 24px 0;\n  "]);
      return m = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, u.Z)(["\n  display: flex;\n  align-items: center;\n  padding: 48px 0;\n  transition: 0.25s;\n  ",
        ";\n  ", ";\n"]);
      return h = function() {
        return e
      },
        e
    }
    function f() {
      var e = (0, u.Z)(["\n    flex-direction: column;\n  "]);
      return f = function() {
        return e
      },
        e
    }
    function _() {
      var e = (0, u.Z)(["\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  ", ";\n"]);
      return _ = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, u.Z)(["\n    flex-wrap: wrap;\n    margin: 24px 0;\n    justify-content:center;\n  "]);
      return b = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, u.Z)(["\n      margin: 8px;;\n    "]);
      return x = function() {
        return e
      },
        e
    }
    function v() {
      var e = (0, u.Z)(["\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  ",
        ";\n  .menu-item {\n    font-size: 13px;\n    color: ",
        ";\n    white-space: nowrap;\n    margin: 0 16px;\n    transition: 0.25s;\n    &:hover {\n      color: ",
        ";\n    }\n    ", ";\n  }\n"]);
      return v = function() {
        return e
      },
        e
    }
    function k() {
      var e = (0, u.Z)(["\n  display: flex;\n  align-items: center;\n  font-size: 13px;\n  color: ",
        ";\n  white-space: nowrap;\n  i {\n    color: ", ";\n    margin: 0 5px;\n    font-size: 20px;\n  }\n"]);
      return k = function() {
        return e
      },
        e
    }
    var y = d.default.footer.withConfig({
      componentId: "sc-f1cdfd-0"
    })(h(), g.BC.phone(p()), g.BC.mini(m())),
      w = d.default.div.withConfig({
        componentId: "sc-f1cdfd-1"
      })(_(), g.BC.tablet(f())),
      C = d.default.div.withConfig({
        componentId: "sc-f1cdfd-2"
      })(v(), g.BC.tablet(b()), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.font
      }), g.BC.phone(x())),
      j = d.default.div.withConfig({
        componentId: "sc-f1cdfd-3"
      })(k(), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.red
      })),
      S = function() {
        return (0, r.jsx)(y, {
          children: (0, r.jsx)(l.W2, {
            children: (0, r.jsxs)(w, {
              children: [(0, r.jsx)(s.Z, {
                mini: !0
              }), (0, r.jsx)(C, {
                children: c.map((function(e) {
                  return (0, r.jsx)(a(), {
                    href: e.link,
                    children: (0, r.jsx)("a", {
                      className: "menu-item",
                      title: e.text,
                      children: e.text
                    })
                  }, e.link)
                }))
              }), (0, r.jsxs)(j, {
                children: ["Made with", (0, r.jsx)("i", {
                  className: "bx bx-heart"
                }), "in Earth"]
              })]
            })
          })
        })
      },
      z = (0, i.memo)(S)
  },
  821019: function(e, t, n) {
    var r = n(785893),
      i = n(667294),
      o = n(809008),
      a = n.n(o),
      l = n(811163),
      s = n(846734),
      c = n(970401),
      u = function(e) {
        var t = e.title,
          n = e.description,
          i = e.url,
          o = e.ogImage,
          u = e.noIndex,
          d = (0, l.useRouter)(),
          g = "10015 Tools",
          p = t ? "".concat(t, " | ").concat(g) : g,
          m = "".concat("10015.io", " brings all online tools together in one box."),
          h = "".concat("https://10015.io").concat(d.asPath.split(/[?#]/)[0]),
          f = "".concat("https://10015.io", "/og-image.jpg"),
          _ = "".concat("https://10015.io", "/tool-feed"),
          b = "".concat("https://10015.io", "/product-feed");
        return (0, r.jsxs)(a(), {
          children: [(0, r.jsx)("meta", {
            charSet: "UTF-8"
          }), (0, r.jsx)("title", {
            children: p
          }), u && (0, r.jsx)("meta", {
            name: "robots",
            content: "noindex"
          }), (0, r.jsx)("meta", {
            name: "description",
            content: n || m
          }), (0, r.jsx)("meta", {
            name: "viewport",
            content: "width=device-width, initial-scale=1"
          }), (0, r.jsx)("link", {
            rel: "manifest",
            href: "/manifest.json"
          }), (0, r.jsx)("link", {
            rel: "icon",
            sizes: "192x192",
            href: "/icons/icon-192x192.png"
          }), (0, r.jsx)("link", {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: "/icons/icon-180x180.png"
          }), (0, r.jsx)("link", {
            rel: "icon",
            href: "/favicon.ico"
          }), (0, r.jsx)("link", {
            rel: "alternate",
            type: "application/atom+xml",
            title: "Latest Tools",
            href: _
          }), (0, r.jsx)("link", {
            rel: "alternate",
            type: "application/atom+xml",
            title: "Latest Products",
            href: b
          }), (0, r.jsx)("meta", {
            name: "theme-color",
            content: c.O.blue
          }), (0, r.jsx)("meta", {
            property: "og:url",
            content: i || h
          }), (0, r.jsx)("meta", {
            property: "og:type",
            content: "/" === d.pathname ? "website" : "article"
          }), (0, r.jsx)("meta", {
            property: "og:title",
            content: p
          }), (0, r.jsx)("meta", {
            property: "og:description",
            content: n || m
          }), (0, r.jsx)("meta", {
            name: "twitter:card",
            content: "summary_large_image"
          }), (0, r.jsx)("meta", {
            name: "twitter:site",
            content: "@10015io"
          }), (0, r.jsx)("meta", {
            name: "twitter:url",
            content: i || h
          }), (0, r.jsx)("meta", {
            name: "twitter:title",
            content: p
          }), (0, r.jsx)("meta", {
            name: "twitter:description",
            content: n || m
          }), (0, r.jsx)("meta", {
            name: "twitter:image",
            content: o || f
          }), (0, r.jsx)("meta", {
            property: "og:image",
            content: o || f
          }), (0, r.jsx)("meta", {
            property: "og:image:width",
            content: "1200"
          }), (0, r.jsx)("meta", {
            property: "og:image:height",
            content: "630"
          }), i && (0, r.jsx)("link", {
            rel: "canonical",
            href: i
          }), (0, r.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify((0, s.jt)())
            }
          }, "website-schema"), (0, r.jsx)("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: {
              __html: JSON.stringify((0, s.x3)())
            }
          }, "organization-schema"), (0, r.jsx)("link", {
            rel: "preconnect",
            href: "https://partner.googleadservices.com/"
          }), (0, r.jsx)("link", {
            rel: "preconnect",
            href: "https://googleads.g.doubleclick.net/"
          }), (0, r.jsx)("link", {
            rel: "preconnect",
            href: "https://www.googletagservices.com/"
          }), (0, r.jsx)("link", {
            rel: "preconnect",
            href: "https://pagead2.googlesyndication.com/"
          })]
        })
      };
    t.Z = (0, i.memo)(u)
  },
  96069: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return b
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(294184),
      a = n.n(o),
      l = n(769293),
      s = n(307297),
      c = n(68777),
      u = n(496887);
    function d() {
      var e = (0, s.Z)(["\n      position: static;\n    "]);
      return d = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, s.Z)(["\n    display: block !important;\n    height: 100%;\n    position: relative;\n    background: transparent;\n    border: none;\n    padding: 0;\n    cursor: pointer;\n    ",
        "\n  "]);
      return g = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, s.Z)(["\n      width: 100vw;\n      right: 0;\n    "]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, s.Z)(["\n  display: none !important;\n  ",
        ";\n  .results {\n    top: calc(100% - 4px);\n    right: -40px;\n    left: unset;\n    transform: rotateX(90deg);\n    width: 360px;\n    ",
        "\n    &.open {\n      transform: rotateX(0);\n    }\n    .mobile-search-input {\n      width: 100%;\n      padding: 8px;\n      input {\n        width: 100%;\n        height: 40px;\n        padding: 0 16px;\n        border: 1px solid ",
        ";\n        border-radius: 8px;\n      }\n    }\n  }\n"]);
      return m = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, s.Z)(["\n  font-size: 27px;\n  position: relative;\n  top: 3px;\n  color: ",
        ";\n  transition: 0.2s;\n  &.active {\n    color: ", ";\n  }\n"]);
      return h = function() {
        return e
      },
        e
    }
    var f = c.default.button.withConfig({
      componentId: "sc-33cc82a-0"
    })(m(), u.BC.tablet(g(), u.BC.mini(d())), u.BC.mini(p()), (function(e) {
      return e.theme.colors.border
    })),
      _ = c.default.i.withConfig({
        componentId: "sc-33cc82a-1"
      })(h(), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.blue
      })),
      b = function(e) {
        var t = e.type,
          n = e.renderResults,
          o = (0, i.useRef)(null),
          s = (0, i.useRef)(null),
          c = (0, i.useState)(!1),
          u = c[0],
          d = c[1],
          g = (0, i.useState)(!1),
          p = g[0],
          m = g[1],
          h = (0, i.useState)(""),
          b = h[0],
          x = h[1];
        (0, i.useEffect)((function() {
          u && (m(!0), setTimeout((function() {
            s.current && s.current.focus()
          }), 250))
        }), [u]),
          (0, l.Z)(o, (function() {
            return d(!1)
          }));
        var v = (0, r.jsx)("div", {
          className: "mobile-search-input",
          children: (0, r.jsx)("input", {
            placeholder: "Search ".concat(t, "..."),
            "aria-label": "Search ".concat(t),
            value: b,
            onChange: function(e) {
              e.preventDefault(),
                x(e.target.value)
            },
            ref: s
          })
        });
        return (0, r.jsxs)(f, {
          type: "button",
          "aria-label": "Search",
          ref: o,
          children: [(0, r.jsx)(_, {
            onClick: function() {
              return d(!u)
            },
            className: a()("bx", "bx-search", {
              active: u
            })
          }), p && n({
            query: b,
            setQuery: x,
            focused: u,
            setFocused: d,
            mobileSearch: v
          })]
        })
      }
  },
  249433: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return f
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(294184),
      a = n.n(o),
      l = n(769293),
      s = n(307297),
      c = n(278561),
      u = n(68777),
      d = n(779558),
      g = n(496887);
    function p() {
      var e = (0, s.Z)(["\n    display: none;\n  "]);
      return p = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, s.Z)(["\n  position: relative;\n  width: ", "px;\n  height: ", "px;\n  ",
        ";\n  .search {\n    font-size: 20px;\n    position: absolute;\n    left: 12px;\n    top: 50%;\n    transform: translateY(-50%);\n    pointer-events: none;\n  }\n  input {\n    width: 100%;\n    height: 42px;\n    background-color: ",
        ";\n    border: 2px solid ",
        ";\n    border-radius: 8px;\n    padding: 0 40px;\n    transition: 0.25s;\n    &::placeholder {\n      color: ",
        ";\n    }\n    &:focus {\n      border: 2px solid ", ";\n      & + .search {\n        color: ",
        ";\n      }\n    }\n  }\n  .clear-button {\n    position: absolute;\n    top: 50%;\n    right: 8px;\n    transform: translateY(-50%);\n    background-color: ",
        ";\n    color: ",
        ";\n    padding: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border: none;\n    width: 24px;\n    height: 24px;\n    border-radius: 50%;\n    font-size: 20px;\n    opacity: 0;\n    pointer-events: none;\n    transition: 0.1s;\n    cursor: pointer;\n    &.active {\n      opacity: 1;\n      pointer-events: visible;\n    }\n  }\n"]);
      return m = function() {
        return e
      },
        e
    }
    var h = (0, u.default)(c.kC).withConfig({
      componentId: "sc-271c80e5-0"
    })(m(), 400, (function(e) {
      return e.theme.sizes.headerHeight
    }), g.BC.tablet(p()), (function(e) {
      return e.theme.colors.background3
    }), (function(e) {
      return (0, d.m4)(e.theme.colors.border, .5)
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, d.m4)(e.theme.colors.blue, .1)
    }), (function(e) {
      return (0, d.m4)(e.theme.colors.blue, .75)
    })),
      f = function(e) {
        var t = e.type,
          n = e.renderResults,
          o = (0, i.useState)(""),
          s = o[0],
          c = o[1],
          u = (0, i.useState)(!1),
          d = u[0],
          g = u[1],
          p = (0, i.useState)(!1),
          m = p[0],
          f = p[1],
          _ = (0, i.useRef)(null),
          b = (0, i.useRef)(!1);
        (0, i.useEffect)((function() {
          b.current = d
        }), [d]),
          (0, l.Z)(_, (function() {
            return g(!1)
          }));
        var x = function(e, t) {
          e && e.preventDefault();
          var n = Array.from(document.querySelectorAll(".result")),
            r = n.indexOf(document.activeElement),
            i = function() {
              var e = r + t;
              return 1 === t ? e === n.length ? 0 : e : -1 === e ? n.length - 1 : e
            }(),
            o = n[i];
          o ? o.focus() : document.activeElement.blur()
        },
          v = function(e) {
            b.current && ("ArrowDown" === e.key && x(e, 1), "ArrowUp" === e.key && x(e, -1))
          };
        return (0, i.useEffect)((function() {
          return document.addEventListener("keydown", v),
            function() {
              document.removeEventListener("keydown", v)
            }
        }), []),
          (0, r.jsxs)(h, {
            alignItems: "center",
            ref: _,
            children: [(0, r.jsx)("input", {
              value: s,
              onChange: function(e) {
                return c(e.target.value)
              },
              onFocus: function() {
                m ? g(!0) : (f(!0), setTimeout((function() {
                  g(!0)
                }), 50))
              },
              placeholder: "Search ".concat(t),
              "aria-label": "Search ".concat(t)
            }), (0, r.jsx)("i", {
              className: "bx bx-search search"
            }), (0, r.jsx)("button", {
              id: "search-clear-button",
              type: "button",
              onClick: function() {
                return c("")
              },
              className: a()("clear-button", {
                active: s.trim()
              }),
              tabIndex: -999,
              "aria-label": "Clear search",
              children: (0, r.jsx)("i", {
                className: "bx bx-x"
              })
            }), m && n({
              query: s,
              setQuery: c,
              focused: d,
              setFocused: g
            })]
          })
      }
  },
  914110: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return m
      }
    });
    var r = n(785893),
      i = n(667294),
      o = n(505152),
      a = n.n(o),
      l = n(741664),
      s = n.n(l),
      c = n(278561),
      u = n(307297);
    function d() {
      var e = (0, u.Z)(["\n  .empty-result {\n    padding: 12px 24px;\n    font-size: 15px;\n    color: ",
        ";\n    text-align: left;\n    line-height: 1.5;\n    .empty-animation {\n      width: 160px;\n      pointer-events: none;\n    }\n    .empty-result-text {\n      a {\n        font-weight: 500;\n        color: ",
        ";\n      }\n    }\n  }\n"]);
      return d = function() {
        return e
      },
        e
    }
    var g = n(68777).default.div.withConfig({
      componentId: "sc-544a11cd-0"
    })(d(), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.blue
    })),
      p = a()((function() {
        return Promise.all([n.e(60296), n.e(79464)]).then(n.bind(n, 379464))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [379464]
          }
        },
        ssr: !1
      }),
      m = function(e) {
        var t = e.type,
          o = e.linkUrl,
          a = e.linkText,
          l = (0, i.useState)(null),
          u = l[0],
          d = l[1];
        return (0, i.useEffect)((function() {
          n.e(70678).then(n.t.bind(n, 670678, 19)).then((function(e) {
            return d(e.default)
          }))
        }), []),
          (0, r.jsx)(g, {
            children: (0, r.jsxs)(c.kC, {
              className: "empty-result",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              children: [(0, r.jsx)(c.xu, {
                className: "empty-animation",
                children: u && (0, r.jsx)(p, {
                  options: {
                    loop: !1,
                    autoplay: !0,
                    animationData: u,
                    rendererSettings: {
                      preserveAspectRatio: "xMidYMid slice"
                    }
                  }
                })
              }), (0, r.jsxs)(c.xu, {
                className: "empty-result-text",
                mt: 3,
                children: ["There is no ".concat(t, " including the keyword you typed. Please try to reformulate or"),
                  "\xa0", (0, r.jsx)(s(), {
                    href: o,
                    children: (0, r.jsx)("a", {
                      children: a
                    })
                  }), "."]
              })]
            })
          })
      }
  },
  80944: function(e, t, n) {
    n.r(t),
      n.d(t, {
        default: function() {
          return x
        }
      });
    var r = n(626042),
      i = n(269396),
      o = n(180342),
      a = n(785893),
      l = n(741664),
      s = n.n(l),
      c = n(294184),
      u = n.n(c),
      d = n(880505),
      g = n(914110),
      p = n(307297),
      m = n(68777),
      h = n(280146),
      f = n(779558);
    function _() {
      var e = (0, p.Z)(["\n  position: absolute;\n  top: 100%;\n  left: 50%;\n  transform: translateX(-50%) rotateX(90deg);\n  transform-origin: center top;\n  width: ",
        "px;\n  background-color: ", ";\n  border: 1px solid ", ";\n  box-shadow: ",
        ";\n  border-radius: 8px;\n  opacity: 0;\n  pointer-events: none;\n  transition: 0.2s;\n  &.open {\n    opacity: 1;\n    pointer-events: visible;\n    transform: translateX(-50%) rotateX(0);\n  }\n  .content {\n    padding: 16px 0;\n    overflow-y: auto;\n    max-height: 360px;\n    ",
        "\n    .category {\n      .category-title {\n        font-weight: 700;\n        margin-bottom: 8px;\n        padding: 0 24px;\n        text-align: left;\n        span {\n          color: ",
        ";\n        }\n        a {\n          color: ",
        ";\n          transition: 0.2s;\n          &:hover {\n            color: ",
        ";\n          }\n        }\n      }\n      .category-tools {\n        .category-tool {\n          display: flex;\n          align-items: center;\n          width: 100%;\n          padding: 8px 24px;\n          color: ",
        ";\n          transition: 0.25s background-color, 0.25s color;\n          border-top: 1px solid ",
        ";\n          &:last-child {\n            border-bottom: 1px solid ",
        ";\n          }\n          /* As in the side menu: the box is as high as a line of the name, so the larger\n             icon does not make the row higher. */\n          .tool-icon {\n            display: flex;\n            align-items: center;\n            width: 26px;\n            min-width: 26px;\n            height: 22px;\n            margin-right: 10px;\n            img {\n              width: 26px;\n              height: 26px;\n              filter: grayscale(100%);\n              transition: 0.25s;\n            }\n          }\n          .tool-name {\n            white-space: nowrap;\n            font-size: 15px;\n            .highlight {\n              background-color: ",
        ";\n            }\n          }\n          &:focus,\n          &:hover {\n            background-color: ",
        ";\n            color: ",
        ";\n            outline: none;\n            .tool-icon {\n              img {\n                filter: grayscale(0);\n              }\n            }\n          }\n        }\n      }\n      & + .category {\n        .category-title {\n          margin-top: 24px;\n        }\n      }\n    }\n  }\n"]);
      return _ = function() {
        return e
      },
        e
    }
    var b = m.default.div.withConfig({
      componentId: "sc-f00d3a14-0"
    })(_(), 402, (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.shadows.long
    }), h.EZ, (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return (0, f.m4)(e.theme.colors.border, .25)
    }), (function(e) {
      return (0, f.m4)(e.theme.colors.border, .25)
    }), (function(e) {
      return (0, f.m4)(e.theme.colors.blue, .1)
    }), (function(e) {
      return (0, f.m4)(e.theme.colors.background3, .5)
    }), (function(e) {
      return e.theme.colors.blue
    })),
      x = function(e) {
        var t = e.query,
          n = void 0 === t ? "" : t,
          l = e.focused,
          c = e.mobileSearch,
          p = d.map((function(e) {
            return (0, i.Z)((0, r.Z)({}, e), {
              list: e.list.filter((function(e) {
                return !n || e.title.toLowerCase().includes(n.replace(/\u0130/g, "i").trim().toLowerCase())
              }))
            })
          })),
          m = 0 === p.map((function(e) {
            return e.list
          })).reduce((function(e, t) {
            return (0, o.Z)(e).concat((0, o.Z)(t))
          }), []).length;
        return (0, a.jsxs)(b, {
          className: u()("results", {
            open: l
          }),
          children: [c || null, (0, a.jsx)("div", {
            className: "content",
            children: m ? (0, a.jsx)(g.Z, {
              type: "tool",
              linkUrl: "/tool-request",
              linkText: "request a new tool"
            }) : p.map((function(e) {
              return 0 === e.list.length ? null : (0, a.jsxs)("div", {
                className: "category",
                children: [(0, a.jsx)("div", {
                  className: "category-title",
                  children: (0, a.jsx)(s(), {
                    href: "/".concat(e.slug),
                    children: (0, a.jsxs)("a", {
                      title: e.title,
                      children: [(0, a.jsx)("span", {
                        children: "#"
                      }), "\xa0\xa0", e.title]
                    })
                  })
                }), (0, a.jsx)("div", {
                  className: "category-tools",
                  children: e.list.map((function(e) {
                    var t = new RegExp("(".concat(n.trim(), ")"), "gi");
                    return (0, a.jsx)(s(), {
                      href: "/tools/".concat(e.slug),
                      children: (0, a.jsxs)("a", {
                        className: "category-tool result",
                        children: [(0, a.jsx)("div", {
                          className: "tool-icon",
                          children: (0, a.jsx)("img", {
                            loading: "lazy",
                            src: "/assets/tools/list/".concat(e.slug, ".svg"),
                            alt: e.title,
                            width: "26",
                            height: "26"
                          })
                        }), (0, a.jsx)("div", {
                          className: "tool-name",
                          dangerouslySetInnerHTML: {
                            __html: n.trim() ? e.title.replace(t, '<span class="highlight">$1</span>') : e.title
                          }
                        })]
                      })
                    }, e.title)
                  }))
                })]
              }, e.title)
            }))
          })]
        })
      }
  },
  565161: function(e, t, n) {
    n.d(t, {
      Z: function() {
        return yt
      }
    });
    var r = n(147568),
      i = n(626042),
      o = n(10253),
      a = n(307297),
      l = n(570655),
      s = n(785893),
      c = n(667294),
      u = n(505152),
      d = n.n(u),
      g = n(433299),
      p = n(68777),
      m = n(117704),
      h = n(325874),
      f = n(749314),
      _ = n(661221),
      b = n(670825),
      x = n(87864),
      v = n(496887);
    function k() {
      var e = (0, a.Z)(["\n      font-size: 16px;\n    "]);
      return k = function() {
        return e
      },
        e
    }
    function y() {
      var e = (0, a.Z)(["\n      font-size: 22px;\n    "]);
      return y = function() {
        return e
      },
        e
    }
    function w() {
      var e = (0, a.Z)(["\n      font-size: 21px;\n    "]);
      return w = function() {
        return e
      },
        e
    }
    function C() {
      var e = (0, a.Z)(["\n      font-size: 19px;\n    "]);
      return C = function() {
        return e
      },
        e
    }
    function j() {
      var e = (0, a.Z)(["\n      font-size: 18px;\n    "]);
      return j = function() {
        return e
      },
        e
    }
    function S() {
      var e = (0, a.Z)(["\n      font-size: 17px;\n    "]);
      return S = function() {
        return e
      },
        e
    }
    function z() {
      var e = (0, a.Z)(["\n      top: ", ";\n    "]);
      return z = function() {
        return e
      },
        e
    }
    function T() {
      var e = (0, a.Z)(["\n      top: ", ";\n    "]);
      return T = function() {
        return e
      },
        e
    }
    function G() {
      var e = (0, a.Z)(["\n      display: none !important;\n    "]);
      return G = function() {
        return e
      },
        e
    }
    function Z() {
      var e = (0, a.Z)(["\n      display: block !important;\n    "]);
      return Z = function() {
        return e
      },
        e
    }
    function M() {
      var e = (0, a.Z)(["\n      display: none !important;\n    "]);
      return M = function() {
        return e
      },
        e
    }
    function P() {
      var e = (0, a.Z)(["\n      display: block !important;\n    "]);
      return P = function() {
        return e
      },
        e
    }
    function N() {
      var e = (0, a.Z)(["\n      display: none !important;\n    "]);
      return N = function() {
        return e
      },
        e
    }
    function B() {
      var e = (0, a.Z)(["\n  *, ::after, ::before {\n    box-sizing: border-box;\n  }\n  body {\n    font-family: ",
        ";\n    font-size: 17px;\n    line-height: ", ";\n    background-color: ", ";\n    color: ",
        ";\n    text-rendering: optimizelegibility;\n    -webkit-font-smoothing: antialiased;\n    min-width: 320px;\n    overflow-x: hidden;\n    ",
        ";\n    &.no-scroll{\n      overflow-y: hidden;;\n    }\n  }\n  a{\n    text-decoration: none;\n    color: inherit;\n  }\n  ul{\n    margin:0;\n    padding:0;\n  }\n  li{\n    list-style-type: none;\n  }\n  h1,h2,h3,h4,h5,h6{\n    font-family:",
        ";\n    line-height: ",
        ";\n    font-weight: 700;\n  }\n  h1,h2,h3{\n    margin: 0 0 16px;\n  }\n  h4,h5,h6{\n    margin: 0 0 8px;\n  }\n  h1{\n    font-size: 24px;\n    letter-spacing: -0.5px;\n    ",
        ";\n    ", ";\n  }\n  h2{\n    font-size: 21px;\n    letter-spacing: -0.5px;\n    ", ";\n    ",
        ";\n  }\n  h3{\n    font-size: 18px;\n    letter-spacing: -0.5px;\n    ",
        ";\n  }\n  h4,h5,h6{\n    font-size: 16px;\n  }\n  button,input{\n    &:active,\n    &:focus{\n      outline: none;\n    }\n  }\n  /* A ring for the keyboard, on controls that show focus no other way. Text fields are left\n     out: browsers count a click into them as focus-visible too, and their box already shows\n     focus with a light blue border and glow. */\n  button,\n  input[type='checkbox'],\n  input[type='radio'],\n  input[type='range'],\n  input[type='file'],\n  input[type='color']{\n    ",
        ";\n  }\n  hr{\n    height: 1px;\n    background-color: ",
        ";\n    border: none;\n  }\n  input:-webkit-autofill,\n  input:-webkit-autofill:hover, \n  input:-webkit-autofill:focus, \n  input:-webkit-autofill:active  {\n      -webkit-box-shadow: 0 0 0 64px ",
        " inset !important;\n      -webkit-text-fill-color: ",
        " !important;\n      border-radius: 8px;\n  }\n  input::-webkit-outer-spin-button,\n  input::-webkit-inner-spin-button {\n    -webkit-appearance: none;\n    margin: 0;\n  }\n  input[type=number] {\n    -moz-appearance: textfield;\n  }\n  #nprogress {\n    .bar {\n      background: ",
        " !important;\n    }\n    .peg {\n      box-shadow: ",
        " !important;\n    }\n    .spinner {\n      display: none !important;\n    }\n  }\n  .__react_component_tooltip{\n    background-color: ",
        ";\n    color: ",
        ";\n    /* Long tips wrap instead of running across the screen, away from their icon. */\n    max-width: min(320px, calc(100vw - 24px));\n    white-space: normal;\n    line-height: 1.45;\n    text-align: left;\n  }\n  .scroll-to {\n    position: relative;\n    top: ",
        ";\n    ", "\n  }\n  .scroll-to-with-offset {\n    position: relative;\n    top: ", ";\n    ",
        "\n  }\n  @media screen{\n    .print {\n      display: none;\n    }\n  }\n  @media print{\n    body, body * {\n      visibility: hidden;\n      background-color: ",
        ";\n    }\n    .print, .print * {\n      visibility: visible;\n    }\n    .print {\n      position: absolute;\n      left: 0;\n      top: 0;\n    }\n  }\n  .tablet-hidden {\n    ",
        ";\n  }\n  .tablet-visible {\n    display: none !important;\n    ", ";\n  }\n  .mobile-hidden {\n    ",
        ";\n  }\n  .mobile-visible {\n    display: none !important;\n    ", ";\n  }\n  #bmc-wbtn{\n    ", ";\n  }\n"]);
      return B = function() {
        return e
      },
        e
    }
    var I = (0, p.createGlobalStyle)(B(), (function(e) {
      return e.theme.default.fontBody
    }), (function(e) {
      return e.theme.default.lineHeight
    }), (function(e) {
      return e.theme.colors.background
    }), (function(e) {
      return e.theme.colors.font
    }), v.BC.tablet(k()), (function(e) {
      return e.theme.default.fontHeading
    }), (function(e) {
      return e.theme.default.lineHeightHeading
    }), v.BC.phone(y()), v.BC.mini(w()), v.BC.phone(C()), v.BC.mini(j()), v.BC.phone(S()), v.bP, (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return "0 0 10px ".concat(e.theme.colors.blue, ", 0 0 5px ").concat(e.theme.colors.blue)
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return "-".concat(e.theme.sizes.headerHeight, "px")
    }), v.BC.phone(z(), (function(e) {
      return "-".concat(e.theme.sizes.headerHeightMobile, "px")
    })), (function(e) {
      return "-".concat(e.theme.sizes.headerHeight + 24, "px")
    }), v.BC.phone(T(), (function(e) {
      return "-".concat(e.theme.sizes.headerHeightMobile + 24, "px")
    })), (function(e) {
      return e.theme.colors.white
    }), v.BC.tablet(G()), v.BC.tablet(Z()), v.BC.phone(M()), v.BC.phone(P()), v.BC.tablet(N())),
      D = n(391381),
      F = n(821019),
      R = n(741664),
      L = n.n(R),
      A = n(529727),
      E = n(278561),
      H = n(224380),
      W = n(461950),
      O = n(38436),
      V = n(880505),
      q = n(180342),
      U = n(811163),
      Y = n(294184),
      J = n.n(Y),
      X = n(124623),
      K = n(779558);
    function Q() {
      var e = (0, a.Z)(["\n      font-size: 32px;\n      margin-left: 16px;\n    "]);
      return Q = function() {
        return e
      },
        e
    }
    function $() {
      var e = (0, a.Z)(["\n  background: transparent;\n  font-weight: 500;\n  transition: 0.25s;\n  cursor: pointer;\n  &:hover {\n    background: ",
        ";\n    color: ", ";\n  }\n  i {\n    line-height: 0;\n    font-size: 22px;\n    ", "\n  }\n"]);
      return $ = function() {
        return e
      },
        e
    }
    function ee() {
      var e = (0, a.Z)(["\n  0%{\n    opacity: 0;\n    transform: translateY(96px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n"]);
      return ee = function() {
        return e
      },
        e
    }
    function te() {
      var e = (0, a.Z)(["\n      font-size: 40px;\n      top: 24px;\n      right: 24px;\n    "]);
      return te = function() {
        return e
      },
        e
    }
    function ne() {
      var e = (0, a.Z)(["\n          font-size: 27px;\n        "]);
      return ne = function() {
        return e
      },
        e
    }
    function re() {
      var e = (0, a.Z)(["\n            margin-right: 12px;\n          "]);
      return re = function() {
        return e
      },
        e
    }
    function ie() {
      var e = (0, a.Z)(["\n            margin-right: 16px;\n          "]);
      return ie = function() {
        return e
      },
        e
    }
    function oe() {
      var e = (0, a.Z)(["\n            width: 24px;\n            height: 24px;\n          "]);
      return oe = function() {
        return e
      },
        e
    }
    function ae() {
      var e = (0, a.Z)(["\n  background: ", ";\n  ",
        "\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  .close-button {\n    position: absolute;\n    top: 32px;\n    right: 32px;\n    background: transparent;\n    border: 0;\n    padding: 0;\n    color: ",
        ";\n    font-size: 48px;\n    cursor: pointer;\n    z-index: 2;\n    ", "\n  }\n  .close-layer {\n    ",
        "\n    z-index: 1;\n    background: transparent;\n    border: none;\n  }\n  .menu {\n    position: relative;\n    z-index: 2;\n    color: ",
        ";\n    font-family: ",
        ";\n    text-align: center;\n    .menu-item {\n      opacity: 0;\n      transform: translateY(96px);\n      animation: ",
        " 0.25s ease-in-out forwards;\n      a {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        font-size: 40px;\n        line-height: 1.5;\n        font-weight: 700;\n        padding: 4px 6px;\n        width: 100%;\n        cursor: pointer;\n        ",
        "\n        i {\n          margin-right: 16px;\n          ",
        "\n        }\n        img,\n        svg {\n          margin-right: 20px;\n          ",
        "\n        }\n        .brand {\n          width: 32px;\n          height: 32px;\n          ",
        "\n        }\n      }\n      .share {\n        .title {\n          font-weight: 300;\n          margin: 40px 0 8px;\n          color: ",
        ";\n        }\n        .share-button {\n          font-size: 24px;\n          background: transparent;\n          padding: 8px;\n          color: ",
        ";\n          border: 2px solid ",
        ";\n          cursor: pointer;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n        }\n      }\n      span {\n        position: relative;\n        &:after {\n          content: '';\n          position: absolute;\n          left: 0;\n          width: 0;\n          bottom: 0;\n          height: 4px;\n          border-radius: 2px;\n          background: ",
        ";\n          opacity: 0;\n          transition: 0.25s;\n        }\n      }\n      &.active {\n        text-decoration: line-through;\n        a {\n          pointer-events: none;\n          cursor: default;\n        }\n      }\n      &:hover:not(.active) {\n        span {\n          position: relative;\n          &:after {\n            width: 100%;\n            opacity: 1;\n          }\n        }\n      }\n    }\n  }\n"]);
      return ae = function() {
        return e
      },
        e
    }
    var le = (0, p.default)(E.kC).withConfig({
      componentId: "sc-fa6862d0-0"
    })($(), (function(e) {
      return e.theme.colors.background3
    }), (function(e) {
      return e.theme.colors.blue
    }), v.BC.tablet(Q())),
      se = (0, p.keyframes)(ee()),
      ce = p.default.div.withConfig({
        componentId: "sc-fa6862d0-1"
      })(ae(), (function(e) {
        return (0, K.m4)(e.theme.colors.blue, .8)
      }), (0, v.v8)("fixed"), (function(e) {
        return e.theme.colors.white
      }), v.BC.phone(te()), (0, v.v8)(), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.default.fontHeading
      }), se, v.BC.tablet(ne()), v.BC.tablet(re()), v.BC.tablet(ie()), v.BC.tablet(oe()), (function(e) {
        return (0, K.m4)(e.theme.colors.white, .8)
      }), (function(e) {
        return (0, K.m4)(e.theme.colors.white, .8)
      }), (function(e) {
        return (0, K.m4)(e.theme.colors.white, .8)
      }), (function(e) {
        return e.theme.colors.white
      })),
      ue = function() {
        var e = (0, f.Z)().status,
          t = (0, U.useRouter)(),
          n = "authenticated" === e,
          r = (0, c.useState)(!1),
          i = r[0],
          o = r[1],
          a = function() {
            return o(!i)
          },
          l = (0, q.Z)(n ? [] : [{
            key: "login",
            component: (0, s.jsx)("a", {
              onClick: g.signIn,
              title: "Login / Register",
              children: (0, s.jsx)("span", {
                children: "Login / Register"
              })
            })
          }]).concat([{
            key: "product-finder",
            path: "/product-finder",
            component: (0, s.jsx)(L(), {
              href: "/product-finder",
              children: (0, s.jsxs)("a", {
                onClick: a,
                title: "Product Finder",
                children: [(0, s.jsx)("img", {
                  className: "brand",
                  src: "/assets/product-finder/icon-white.svg",
                  alt: "Product Finder"
                }), (0, s.jsx)("span", {
                  children: "Product Finder"
                })]
              })
            })
          }, {
            key: "about",
            path: "/about",
            component: (0, s.jsx)(L(), {
              href: "/about",
              children: (0, s.jsx)("a", {
                onClick: a,
                title: "About",
                children: (0, s.jsx)("span", {
                  children: "About"
                })
              })
            })
          }, {
            key: "terms",
            path: "/terms",
            component: (0, s.jsx)(L(), {
              href: "/terms",
              children: (0, s.jsx)("a", {
                onClick: a,
                title: "Terms of use",
                children: (0, s.jsx)("span", {
                  children: "Terms of use"
                })
              })
            })
          }, {
            key: "privacy",
            path: "/privacy",
            component: (0, s.jsx)(L(), {
              href: "/privacy",
              children: (0, s.jsx)("a", {
                onClick: a,
                title: "Privacy policy",
                children: (0, s.jsx)("span", {
                  children: "Privacy policy"
                })
              })
            })
          }, {
            key: "contact",
            path: "/contact",
            component: (0, s.jsx)(L(), {
              href: "/contact",
              children: (0, s.jsx)("a", {
                onClick: a,
                title: "Contact",
                children: (0, s.jsx)("span", {
                  children: "Contact"
                })
              })
            })
          }, {
            key: "x",
            component: (0, s.jsxs)("a", {
              href: "https://x.com/10015io",
              title: "Follow 10015.io on X",
              target: "_blank",
              rel: "noopener noreferrer",
              children: [(0, s.jsx)("img", {
                className: "brand",
                src: "/assets/general/x-white.svg",
                width: "32",
                height: "32",
                alt: "X"
              }), (0, s.jsx)("span", {
                children: " Follow on X"
              })]
            })
          }, {
            key: "coffee",
            component: (0, s.jsx)(H.default, {
              type: "menu-item"
            })
          }]);
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsxs)(le, {
            onClick: a,
            alignItems: "center",
            px: 3,
            mr: 2,
            children: [(0, s.jsx)("i", {
              className: "bx bx-menu-alt-right"
            }), (0, s.jsx)(E.xu, {
              className: "tablet-hidden",
              pl: 2,
              children: "Menu"
            })]
          }), (0, s.jsx)(X.Z, {
            isOpen: i,
            close: a,
            hideCloseButton: !0,
            children: (0, s.jsxs)(ce, {
              children: [(0, s.jsx)("button", {
                className: "close-button",
                onClick: a,
                children: (0, s.jsx)("i", {
                  className: "bx bx-x"
                })
              }), (0, s.jsx)("button", {
                className: "close-layer",
                onClick: a
              }), (0, s.jsx)("nav", {
                className: "menu",
                children: l.map((function(e, n) {
                  var r = e.path && t.asPath === e.path;
                  return (0, s.jsx)("li", {
                    className: J()("menu-item", {
                      active: r
                    }),
                    style: {
                      animationDelay: "".concat(.1 * (n + 1), "s")
                    },
                    children: e.component
                  }, e.key)
                }))
              })]
            })
          })]
        })
      };
    function de() {
      var e = (0, a.Z)(["\n      padding: 0 12px;\n    "]);
      return de = function() {
        return e
      },
        e
    }
    function ge() {
      var e = (0, a.Z)(["\n  position: relative;\n  .menu-link {\n    &.active {\n      color: ",
        ";\n      font-weight: 600;\n      pointer-events: none;\n      cursor: default;\n    }\n  }\n  .menu-item-title {\n    font-family: ",
        ";\n    font-weight: 500;\n    height: ",
        "px;\n    transition: 0.25s;\n    padding: 0 16px;\n    cursor: pointer;\n    ",
        "\n    i {\n      font-size: 24px;\n    }\n    .left-i,\n    .right-i {\n      font-size: 20px;\n    }\n    .left-i {\n      margin-right: 4px;\n    }\n    .right-i {\n      margin-left: 4px;\n    }\n  }\n  .submenu {\n    position: absolute;\n    top: calc(100% - 8px);\n    left: 50%;\n    transform: translateX(-50%) rotateX(90deg);\n    transform-origin: center top;\n    background-color: ",
        ";\n    border: 1px solid ", ";\n    box-shadow: ",
        ";\n    border-radius: 8px;\n    opacity: 0;\n    pointer-events: none;\n    transition: 0.2s;\n    overflow: hidden;\n    &.columns {\n      display: grid;\n      grid-auto-flow: column;\n      grid-template-rows: repeat(var(--rows), auto);\n      column-gap: 8px;\n      padding: 0 8px;\n    }\n    .submenu-item {\n      display: flex;\n      align-items: center;\n      min-width: max-content;\n      padding: 8px 16px;\n      transition: background-color 0.25s, color 0.25s;\n      font-size: 16px;\n      font-weight: 600;\n      a {\n        width: 100%;\n      }\n      i {\n        font-size: 20px;\n        color: ",
        ";\n        margin-right: 8px;\n      }\n      img {\n        height: 20px;\n        margin-right: 12px;\n        object-fit: contain;\n      }\n      .tool-category-icon {\n        width: 36px;\n        height: 36px;\n        object-fit: contain;\n        margin-right: 8px;\n        margin-left: -8px;\n      }\n      &.link {\n        &:hover {\n          background-color: ",
        ";\n          color: ", ";\n        }\n      }\n      & + .submenu-item {\n        border-top: 1px solid ",
        ";\n      }\n    }\n  }\n  &:hover {\n    .menu-item-title {\n      color: ",
        ";\n    }\n    .submenu {\n      transform: translateX(-50%) rotateX(0);\n      opacity: 1;\n      pointer-events: visible;\n    }\n  }\n"]);
      return ge = function() {
        return e
      },
        e
    }
    var pe = (0, p.default)(E.kC).withConfig({
      componentId: "sc-7d1c17ed-0"
    })(ge(), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.default.fontHeading
    }), (function(e) {
      return e.theme.sizes.headerHeight
    }), v.BC.desktop(de()), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.shadows.long
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, K.m4)(e.theme.colors.background3, .5)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, K.m4)(e.theme.colors.border, .25)
    }), (function(e) {
      return e.theme.colors.blue
    })),
      me = function(e) {
        var t = e.title,
          n = e.className,
          r = e.linkTitle,
          i = e.href,
          o = e.target,
          a = e.rel,
          l = e.submenu,
          c = e.iconLeft,
          u = e.iconRight,
          d = e.submenuColumns,
          g = void 0 === d ? 1 : d,
          p = (0, U.useRouter)();
        return (0, s.jsx)(pe, {
          className: n,
          alignItems: "center",
          children: i ? (0, s.jsx)(L(), {
            href: i,
            children: (0, s.jsx)("a", {
              title: r || t,
              className: J()("menu-link", {
                active: i === p.asPath
              }),
              target: o,
              rel: a,
              children: (0, s.jsxs)(E.kC, {
                className: "menu-item-title",
                alignItems: "center",
                children: [c && (0, s.jsx)("i", {
                  className: J()("left-i", "bx", c)
                }), t, u && (0, s.jsx)("i", {
                  className: J()("right-i", "bx", u)
                })]
              })
            })
          }) : (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsxs)(E.kC, {
              className: "menu-item-title",
              alignItems: "center",
              children: [t, (0, s.jsx)("i", {
                className: "bx bx-chevron-down"
              })]
            }), (0, s.jsx)(E.kC, {
              className: J()("submenu", {
                columns: g > 1
              }),
              flexDirection: "column",
              style: g > 1 ? {
                "--rows": Math.ceil(l.length / g)
              } : void 0,
              children: l
            })]
          })
        })
      },
      he = n(769293),
      fe = n(526217),
      _e = n(723556);
    function be() {
      var e = (0, a.Z)(["\n      padding: 0;\n    "]);
      return be = function() {
        return e
      },
        e
    }
    function xe() {
      var e = (0, a.Z)(["\n        width: 28px;\n        height: 28px;\n        min-width: 28px;\n        min-height: 28px;\n      "]);
      return xe = function() {
        return e
      },
        e
    }
    function ve() {
      var e = (0, a.Z)(["\n      margin-left: 0;\n      padding: 0;\n      background: transparent;\n      color: ",
        ";\n    "]);
      return ve = function() {
        return e
      },
        e
    }
    function ke() {
      var e = (0, a.Z)(["\n        background: transparent;\n      "]);
      return ke = function() {
        return e
      },
        e
    }
    function ye() {
      var e = (0, a.Z)(["\n        display: none;\n      "]);
      return ye = function() {
        return e
      },
        e
    }
    function we() {
      var e = (0, a.Z)(["\n        display: none;\n      "]);
      return we = function() {
        return e
      },
        e
    }
    function Ce() {
      var e = (0, a.Z)(["\n        display: block;\n        font-size: 27px;\n      "]);
      return Ce = function() {
        return e
      },
        e
    }
    function je() {
      var e = (0, a.Z)(["\n  position: relative;\n  min-width: max-content;\n  height: 100%;\n  .profile {\n    position: relative;\n    height: 100%;\n    padding-left: 16px;\n    ",
        "\n    .header-avatar,\n    .loading-avatar {\n      cursor: pointer;\n      ",
        "\n    }\n    .avatar-wrapper {\n      .profile-menu {\n        position: absolute;\n        top: calc(100% - 8px);\n        right: 0;\n        min-width: max-content;\n        background: ",
        ";\n        border-radius: 8px;\n        box-shadow: ", ";\n        border: 1px solid ",
        ";\n        opacity: 0;\n        pointer-events: none;\n        overflow: hidden;\n        transition: opacity 0.2s ease-in-out;\n        &.open {\n          opacity: 1;\n          pointer-events: visible;\n        }\n        .profile-menu-header {\n          min-width: 200px;\n          padding: 24px;\n          .user-info {\n            max-width: 200px;\n            * {\n              white-space: nowrap;\n              overflow: hidden;\n              text-overflow: ellipsis;\n            }\n            .name {\n              font-family: ",
        ";\n              font-size: 20px;\n              font-weight: 700;\n              line-height: 1.2;\n            }\n            .email {\n              font-size: 14px;\n              color: ",
        ";\n            }\n          }\n        }\n        .profile-menu-item {\n          width: 100%;\n          padding: 12px 24px;\n          display: flex;\n          align-items: center;\n          background: ",
        ";\n          border: none;\n          white-space: nowrap;\n          border-top: 1px solid ",
        ";\n          transition: background-color 0.25s, color 0.25s;\n          cursor: pointer;\n          i {\n            font-size: 20px;\n            margin-right: 8px;\n          }\n          &:hover {\n            background: ",
        ";\n            color: ",
        ";\n            font-weight: 500;\n          }\n        }\n      }\n    }\n  }\n  .sign-in-button {\n    position: relative;\n    &.pending {\n      visibility: hidden;\n    }\n    font-size: 16px;\n    padding: 0 20px 0 16px;\n    margin-left: 16px;\n    height: 40px;\n    border-radius: 20px;\n    background: ",
        ";\n    color: ",
        ";\n    border: none;\n    transition: 0.25s;\n    display: flex;\n    align-items: center;\n    overflow: hidden;\n    cursor: pointer;\n    ",
        "\n    &:hover {\n      background: ", ";\n      ",
        "\n    }\n    .sign-in-icon {\n      width: 22px;\n      height: 22px;\n      ",
        "\n    }\n    .sign-in {\n      letter-spacing: 0.25px;\n      font-weight: 500;\n      margin-left: 8px;\n      ",
        "\n    }\n    .mobile-sign-in-icon {\n      display: none;\n      ", "\n    }\n  }\n"]);
      return je = function() {
        return e
      },
        e
    }
    var Se = (0, p.default)(E.kC).withConfig({
      componentId: "sc-e20d5508-0"
    })(je(), v.BC.tablet(be()), v.BC.tablet(xe()), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return e.theme.shadows.long
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.default.fontHeading
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return (0, K.m4)(e.theme.colors.border, .5)
    }), (function(e) {
      return (0, K.m4)(e.theme.colors.background3, .5)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.white
    }), v.BC.tablet(ve(), (function(e) {
      return e.theme.colors.font
    })), (function(e) {
      return e.theme.colors.blueDark
    }), v.BC.tablet(ke()), v.BC.tablet(ye()), v.BC.tablet(we()), v.BC.tablet(Ce())),
      ze = function(e) {
        var t = e.type,
          n = (0, f.Z)(),
          r = n.user,
          i = n.status,
          o = (0, U.useRouter)(),
          a = (0, c.useRef)(null),
          l = (0, c.useState)(!1),
          u = l[0],
          d = l[1];
        (0, he.Z)(a, (function() {
          return d(!1)
        }));
        var p = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          return (0, s.jsxs)("button", {
            id: e ? void 0 : "sign-in-".concat(t),
            type: "button",
            className: J()("sign-in-button", {
              pending: e
            }),
            onClick: e ? void 0 : g.signIn,
            "aria-label": "Sign In",
            "aria-hidden": e || void 0,
            tabIndex: e ? -1 : void 0,
            children: [(0, s.jsx)("svg", {
              className: "sign-in-icon",
              viewBox: "0 0 1024 1024",
              xmlns: "http://www.w3.org/2000/svg",
              children: (0, s.jsx)("path", {
                d: "M521.7 82c-152.5-.4-286.7 78.5-363.4 197.7-3.4 5.3.4 12.3 6.7 12.3h70.3c4.8 0 9.3-2.1 12.3-5.8 7-8.5 14.5-16.7 22.4-24.5 32.6-32.5 70.5-58.1 112.7-75.9 43.6-18.4 90-27.8 137.9-27.8 47.9 0 94.3 9.3 137.9 27.8 42.2 17.8 80.1 43.4 112.7 75.9 32.6 32.5 58.1 70.4 76 112.5C865.7 417.8 875 464.1 875 512c0 47.9-9.4 94.2-27.8 137.8-17.8 42.1-43.4 80-76 112.5s-70.5 58.1-112.7 75.9A352.8 352.8 0 0 1 520.6 866c-47.9 0-94.3-9.4-137.9-27.8A353.84 353.84 0 0 1 270 762.3c-7.9-7.9-15.3-16.1-22.4-24.5-3-3.7-7.6-5.8-12.3-5.8H165c-6.3 0-10.2 7-6.7 12.3C234.9 863.2 368.5 942 520.6 942c236.2 0 428-190.1 430.4-425.6C953.4 277.1 761.3 82.6 521.7 82zM395.02 624v-76h-314c-4.4 0-8-3.6-8-8v-56c0-4.4 3.6-8 8-8h314v-76c0-6.7 7.8-10.5 13-6.3l141.9 112a8 8 0 0 1 0 12.6l-141.9 112c-5.2 4.1-13 .4-13-6.3z",
                fill: "currentColor"
              })
            }), (0, s.jsx)("div", {
              className: "sign-in",
              children: "Sign in"
            }), (0, s.jsx)("i", {
              className: "bx bx-log-in-circle mobile-sign-in-icon"
            }), (0, s.jsx)(_e.Z, {})]
          })
        },
          m = (0, c.useCallback)((function() {
            switch (i) {
              case "loading":
                return p(!0);
              case "authenticated":
                return (0, s.jsx)(E.kC, {
                  className: "profile",
                  alignItems: "center",
                  children: (0, s.jsxs)("div", {
                    className: "avatar-wrapper",
                    ref: a,
                    children: [(0, s.jsx)(fe.Z, {
                      className: "header-avatar",
                      onClick: function() {
                        return d(!u)
                      }
                    }), (0, s.jsxs)("div", {
                      className: J()("profile-menu", {
                        open: u
                      }),
                      children: [(0, s.jsx)(E.xu, {
                        className: "profile-menu-header",
                        children: (0, s.jsxs)(E.kC, {
                          alignItems: "center",
                          children: [(0, s.jsx)(fe.Z, {
                            size: 48
                          }), (0, s.jsxs)(E.xu, {
                            className: "user-info",
                            pl: 3,
                            children: [(0, s.jsx)("div", {
                              className: "name",
                              children: r.name
                            }), (null === r || void 0 === r ? void 0 : r.email) && (0, s.jsx)("div", {
                              className: "email",
                              children: null === r || void 0 === r ? void 0 : r.email
                            })]
                          })]
                        })
                      }), (0, s.jsxs)(E.xu, {
                        children: [(0, s.jsx)(L(), {
                          href: "/profile/products",
                          children: (0, s.jsxs)("a", {
                            className: "profile-menu-item",
                            title: "My Products",
                            children: [(0, s.jsx)("i", {
                              className: "bx bx-package"
                            }), "My products"]
                          })
                        }), (0, s.jsx)(L(), {
                          href: "/profile/orders",
                          children: (0, s.jsxs)("a", {
                            className: "profile-menu-item",
                            title: "Orders",
                            children: [(0, s.jsx)("i", {
                              className: "bx bx-book-content"
                            }), "Orders"]
                          })
                        }), (0, s.jsx)(L(), {
                          href: "/profile/favorites",
                          children: (0, s.jsxs)("a", {
                            className: "profile-menu-item",
                            title: "Favorite Tools",
                            children: [(0, s.jsx)("i", {
                              className: "bx bx-bookmark-heart"
                            }), "Favorite tools"]
                          })
                        }), (0, s.jsx)(L(), {
                          href: "/tool-request",
                          children: (0, s.jsxs)("a", {
                            className: "profile-menu-item",
                            title: "Tool Request",
                            children: [(0, s.jsx)("i", {
                              className: "bx bx-bulb"
                            }), "Request a tool"]
                          })
                        }), (0, s.jsxs)("a", {
                          className: "profile-menu-item",
                          onClick: function() {
                            (0, g.signOut)({
                              callbackUrl: o.asPath.startsWith("/profile") || "/tool-request" === o.asPath ? "/" : void 0
                            })
                          },
                          children: [(0, s.jsx)("i", {
                            className: "bx bx-log-out-circle"
                          }), "Sign out"]
                        })]
                      })]
                    })]
                  })
                });
              case "unauthenticated":
                return p();
              default:
                return null
            }
          }), [i, r, u, d, o.asPath]);
        return b.L2 ? null : (0, s.jsx)(Se, {
          alignItems: "center",
          children: m()
        })
      };
    function Te() {
      var e = (0, a.Z)(["\n    display: none;\n  "]);
      return Te = function() {
        return e
      },
        e
    }
    function Ge() {
      var e = (0, a.Z)(["\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 8px;\n  ",
        "\n  .product-finder {\n    font-family: ",
        ";\n    width: max-content;\n    height: 40px;\n    display: flex;\n    align-items: center;\n    padding: 0 12px;\n    border-radius: 8px;\n    transition: 0.2s;\n    i {\n      font-size: 22px;\n      margin-right: 8px;\n    }\n    /* Product Finder's icon: the primary colour, white with the label on hover. */\n    .icon {\n      flex-shrink: 0;\n      width: 20px;\n      height: 20px;\n      margin-right: 8px;\n      color: ",
        ";\n      transition: color 0.2s;\n    }\n    .label {\n      font-size: 16px;\n      font-weight: 600;\n    }\n    &:hover {\n      background: ",
        ";\n      border-color: ", ";\n      color: ", ";\n      .icon {\n        color: ", ";\n      }\n    }\n  }\n"]);
      return Ge = function() {
        return e
      },
        e
    }
    function Ze() {
      var e = (0, a.Z)(["\n  /* A tool's stage is filling the window (lib/hooks/useFullView). */\n  html[data-full-view] & {\n    display: none;\n  }\n  position: sticky;\n  top: 0;\n  left: 0;\n  right: 0;\n  box-shadow: ",
        ";\n  z-index: 100;\n  background: ",
        ";\n  @supports (backdrop-filter: saturate(180%) blur(20px)) {\n    background: ",
        ";\n    backdrop-filter: saturate(180%) blur(20px);\n  }\n"]);
      return Ze = function() {
        return e
      },
        e
    }
    function Me() {
      var e = (0, a.Z)(["\n    padding: 0 24px;\n  "]);
      return Me = function() {
        return e
      },
        e
    }
    function Pe() {
      var e = (0, a.Z)(["\n    height: ", ";\n  "]);
      return Pe = function() {
        return e
      },
        e
    }
    function Ne() {
      var e = (0, a.Z)(["\n    padding: 0 16px;\n  "]);
      return Ne = function() {
        return e
      },
        e
    }
    function Be() {
      var e = (0, a.Z)(["\n        width: calc((1 / 11) * 100%);\n      "]);
      return Be = function() {
        return e
      },
        e
    }
    function Ie() {
      var e = (0, a.Z)(["\n        width: calc((6 / 11) * 100%);\n      "]);
      return Ie = function() {
        return e
      },
        e
    }
    function De() {
      var e = (0, a.Z)(["\n      width: auto !important;\n      &.mid {\n        flex: 1;\n      }\n    "]);
      return De = function() {
        return e
      },
        e
    }
    function Fe() {
      var e = (0, a.Z)(["\n      &.left {\n        flex: 1;\n      }\n    "]);
      return Fe = function() {
        return e
      },
        e
    }
    function Re() {
      var e = (0, a.Z)(["\n        order:4 ;\n      "]);
      return Re = function() {
        return e
      },
        e
    }
    function Le() {
      var e = (0, a.Z)(["\n        order: 3;\n      "]);
      return Le = function() {
        return e
      },
        e
    }
    function Ae() {
      var e = (0, a.Z)(["\n  width: 100%;\n  height: ",
        ";\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 40px 0 24px;\n  ",
        "\n  ", ";\n  ", ";\n  .header-section {\n    &.left {\n      width: calc((2 / 11) * 100%);\n      ",
        ";\n    }\n    &.mid {\n      width: calc((4 / 11) * 100%);\n    }\n    &.right {\n      width: calc((5 / 11) * 100%);\n      ",
        ";\n    }\n    ", ";\n    ", ";\n  }\n  .section {\n    &:nth-child(3) {\n      order: 3;\n      ",
        ";\n    }\n    &:nth-child(4) {\n      order: 4;\n      ", ";\n    }\n  }\n"]);
      return Ae = function() {
        return e
      },
        e
    }
    function Ee() {
      var e = (0, a.Z)([""]);
      return Ee = function() {
        return e
      },
        e
    }
    function He() {
      var e = (0, a.Z)(["\n    display: flex;\n    height: 100%;\n  "]);
      return He = function() {
        return e
      },
        e
    }
    function We() {
      var e = (0, a.Z)(["\n  display: none;\n  ", ";\n"]);
      return We = function() {
        return e
      },
        e
    }
    function Oe() {
      var e = (0, a.Z)(["\n    flex: auto;\n  "]);
      return Oe = function() {
        return e
      },
        e
    }
    function Ve() {
      var e = (0, a.Z)(["\n  position: relative;\n  flex: 1;\n  max-width: 360px;\n  ",
        ";\n  label {\n    display: none;\n  }\n  input {\n    width: 100%;\n    height: 40px;\n    border-radius: 8px;\n    padding: 0 16px 0 40px;\n    background: transparent;\n    color: ",
        ";\n    border: 1px solid ", ";\n    transition: 0.25s;\n    &::placeholder {\n      color: ",
        ";\n    }\n    &:focus {\n      border: 1px solid ", ";\n      background: ",
        ";\n    }\n  }\n  i {\n    color: ",
        ";\n    font-size: 27px;\n    position: absolute;\n    left: 8px;\n    top: 50%;\n    transform: translateY(calc(-50% + 1px));\n  }\n"]);
      return Ve = function() {
        return e
      },
        e
    }
    var qe = p.default.nav.withConfig({
      componentId: "sc-327bfae5-0"
    })(Ge(), v.BC.tablet(Te()), (function(e) {
      return e.theme.default.fontHeading
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.white
    })),
      Ue = p.default.header.withConfig({
        componentId: "sc-327bfae5-1"
      })(Ze(), (function(e) {
        return e.theme.shadows.short
      }), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return (0, K.m4)(e.theme.colors.background2, e.scrolled ? .9 : 1)
      })),
      Ye = p.default.div.withConfig({
        componentId: "sc-327bfae5-2"
      })(Ae(), (function(e) {
        return "".concat(e.theme.sizes.headerHeight, "px")
      }), v.BC.tablet(Me()), v.BC.phone(Pe(), (function(e) {
        return "".concat(e.theme.sizes.headerHeightMobile, "px")
      })), v.BC.mini(Ne()), v.BC.giant(Be()), v.BC.giant(Ie()), v.BC.desktop(De()), v.BC.tablet(Fe()), v.BC.tablet(Re()),
        v.BC.tablet(Le())),
      Je = (0, p.default)(E.kC).withConfig({
        componentId: "sc-327bfae5-3"
      })(Ee()),
      Xe = (0, p.default)(E.kC).withConfig({
        componentId: "sc-327bfae5-4"
      })(We(), v.BC.tablet(He())),
      Ke = (p.default.form.withConfig({
        componentId: "sc-327bfae5-5"
      })(Ve(), v.BC.phone(Oe()), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.background
      }), (function(e) {
        return e.theme.colors.font2
      })), n(249433)),
      Qe = d()((function() {
        return Promise.resolve().then(n.bind(n, 80944))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [80944]
          }
        },
        ssr: !1
      }),
      $e = function() {
        return (0, s.jsx)(Ke.Z, {
          type: "Tools",
          renderResults: function(e) {
            var t = e.query,
              n = e.focused,
              r = e.setFocused;
            return (0, s.jsx)(Qe, {
              query: t,
              focused: n,
              setFocused: r
            })
          }
        })
      },
      et = n(96069),
      tt = n(80944),
      nt = function() {
        return (0, s.jsx)(et.Z, {
          type: "tool",
          renderResults: function(e) {
            var t = e.query,
              n = e.setQuery,
              r = e.focused,
              i = e.setFocused,
              o = e.mobileSearch;
            return (0, s.jsx)(tt.default, {
              query: t,
              setQuery: n,
              focused: r,
              setFocused: i,
              mobileSearch: o
            })
          }
        })
      },
      rt = d()((function() {
        return n.e(67705).then(n.bind(n, 67705))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [67705]
          }
        }
      }),
      it = d()((function() {
        return Promise.all([n.e(9669), n.e(28743)]).then(n.bind(n, 928743))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [928743]
          }
        }
      }),
      ot = function() {
        return (0, s.jsxs)("svg", {
          className: "icon",
          viewBox: "0 0 800 800",
          fill: "none",
          stroke: "currentColor",
          "aria-hidden": "true",
          children: [(0, s.jsx)("path", {
            d: "M652.058 228.333C659.681 184.841 626.211 145 582.058 145H217.931C173.776 145 140.309 184.841 147.929 228.333",
            strokeWidth: "64"
          }), (0, s.jsx)("path", {
            d: "M583.33 146.997C584.277 138.361 584.75 134.042 584.757 130.476C584.833 96.3547 559.13 67.6854 525.203 64.0447C521.657 63.6641 517.313 63.6641 508.627 63.6641H291.366C282.678 63.6641 278.334 63.6641 274.787 64.0447C240.861 67.6854 215.16 96.3547 215.235 130.475C215.242 134.042 215.715 138.361 216.661 146.997",
            strokeWidth: "64"
          }), (0, s.jsx)("path", {
            d: "M500 600H300",
            strokeWidth: "80",
            strokeLinecap: "round"
          }), (0, s.jsx)("path", {
            d: "M79.4477 459.769C64.5801 354.316 57.1464 301.591 88.7414 267.464C120.336 233.336 176.583 233.336 289.077 233.336H510.917C623.411 233.336 679.657 233.336 711.254 267.464C742.847 301.591 735.414 354.316 720.547 459.769L706.447 559.769C694.787 642.466 688.961 683.813 659.054 708.576C629.147 733.336 585.037 733.336 496.817 733.336H303.176C214.958 733.336 170.848 733.336 140.942 708.576C111.036 683.813 105.206 642.466 93.5467 559.769L79.4477 459.769Z",
            strokeWidth: "80"
          })]
        })
      },
      at = function(e) {
        var t = e.isProductFinder,
          n = (0, A.Z)().y;
        return (0, s.jsx)(Ue, {
          scrolled: n > 0,
          children: (0, s.jsxs)(Ye, {
            children: [(0, s.jsx)(E.kC, {
              className: "section header-section left",
              alignItems: "center",
              pr: 4,
              children: (0, s.jsx)(W.Z, {})
            }), (0, s.jsx)(E.kC, {
              className: "section header-section mid",
              justifyContent: "center",
              px: 6,
              children: t ? (0, s.jsx)(rt, {}) : (0, s.jsx)($e, {})
            }), (0, s.jsx)(Je, {
              className: "section header-section right",
              justifyContent: "flex-end",
              children: (0, s.jsxs)(E.kC, {
                mx: -4,
                children: [!t && (0, s.jsx)(qe, {
                  children: (0, s.jsx)(L(), {
                    href: "/product-finder",
                    alt: "Product Finder",
                    children: (0, s.jsxs)("a", {
                      className: "product-finder",
                      children: [(0, s.jsx)(ot, {}), (0, s.jsx)("div", {
                        className: "label",
                        children: "Product Finder"
                      })]
                    })
                  })
                }), t ? (0, s.jsxs)(s.Fragment, {
                  children: [(0, s.jsx)(me, {
                    className: "tablet-hidden",
                    title: "Submit",
                    href: "/product-finder/submit",
                    iconLeft: "bx-plus"
                  }), (0, s.jsx)(me, {
                    className: "tablet-hidden",
                    title: "Get Featured",
                    href: "/product-finder/feature",
                    iconLeft: "bxs-magic-wand"
                  })]
                }) : (0, s.jsx)(me, {
                  className: "tablet-hidden",
                  title: "Categories",
                  submenuColumns: 2,
                  submenu: V.map((function(e) {
                    return (0, s.jsx)(L(), {
                      href: "/".concat(e.slug),
                      children: (0, s.jsxs)("a", {
                        className: "submenu-item link",
                        title: e.title,
                        children: [(0, s.jsx)("img", {
                          className: "tool-category-icon",
                          loading: "lazy",
                          src: "/assets/tools/categories/".concat(e.slug, ".svg"),
                          alt: e.title,
                          width: "24",
                          height: "18"
                        }), e.title]
                      })
                    }, e.slug)
                  }))
                }), (0, s.jsx)(me, {
                  className: "tablet-hidden",
                  title: "Extensions",
                  submenu: O.map((function(e) {
                    return (0, s.jsxs)("a", {
                      className: "submenu-item link",
                      href: e.url,
                      title: "10015 Tools ".concat(e.type, " Extension"),
                      target: "_blank",
                      rel: "noreferrer",
                      children: [(0, s.jsx)("img", {
                        loading: "lazy",
                        src: e.svg,
                        alt: e.type,
                        width: "20",
                        height: "20"
                      }), "Add to ", e.type]
                    }, e.type)
                  }))
                }), (0, s.jsx)(ue, {}), (0, s.jsx)(E.xu, {
                  className: "tablet-hidden",
                  children: (0, s.jsx)(H.default, {
                    type: "icon"
                  })
                }), (0, s.jsx)(E.xu, {
                  className: "tablet-hidden",
                  children: (0, s.jsx)(ze, {
                    type: "desktop"
                  })
                })]
              })
            }), (0, s.jsxs)(Xe, {
              className: "section",
              alignItems: "center",
              mx: -2,
              children: [(0, s.jsx)(E.xu, {
                height: "100%",
                px: 2,
                children: t ? (0, s.jsx)(it, {}) : (0, s.jsx)(nt, {})
              }), (0, s.jsx)(E.xu, {
                height: "100%",
                px: b.L2 ? 0 : 2,
                children: (0, s.jsx)(ze, {
                  type: "mobile"
                })
              })]
            })]
          })
        })
      },
      lt = (0, c.memo)(at),
      st = n(4590);
    function ct() {
      var e = (0, a.Z)(["\n  background: ",
        ";\n  padding: 24px;\n  border-radius: 8px;\n  .button {\n    i {\n      font-size: 20px !important;\n    }\n  }\n"]);
      return ct = function() {
        return e
      },
        e
    }
    var ut = p.default.div.withConfig({
      componentId: "sc-84aca4be-0"
    })(ct(), (function(e) {
      return e.theme.colors.white
    })),
      dt = function() {
        var e = (0, o.Z)((0, h.Z)(), 2),
          t = e[0].isSignInModalOpen,
          n = e[1];
        return (0, s.jsx)(X.Z, {
          isOpen: t,
          close: function() {
            return n((0, _.My)(!t))
          },
          children: (0, s.jsxs)(ut, {
            children: [(0, s.jsx)("h1", {
              children: "Sign In / Register"
            }), (0, s.jsx)("p", {
              children: "You need to sign in or register to use this feature."
            }), (0, s.jsxs)(E.kC, {
              justifyContent: "flex-end",
              mt: 3,
              mx: -2,
              children: [(0, s.jsx)(E.xu, {
                px: 2,
                children: (0, s.jsx)(st.Z, {
                  variant: "secondary",
                  onClick: g.signIn,
                  icon: "bx-pencil",
                  children: "Register"
                })
              }), (0, s.jsx)(E.xu, {
                px: 2,
                children: (0, s.jsx)(st.Z, {
                  onClick: g.signIn,
                  icon: "bx-log-in-circle",
                  children: "Sign in"
                })
              })]
            })]
          })
        })
      };
    function gt() {
      var e = (0, a.Z)(["\n      width: 200px;\n      height: 50px;\n    "]);
      return gt = function() {
        return e
      },
        e
    }
    function pt() {
      var e = (0, a.Z)(["\n  max-width: 560px;\n  background: ",
        ";\n  padding: 24px;\n  border-radius: 8px;\n  .animation {\n    margin: 0 auto 24px;\n    width: 300px;\n    height: 75px;\n    pointer-events: none;\n    ",
        "\n  }\n  h3 {\n    font-weight: 600;\n  }\n  ul {\n    li {\n      display: flex;\n      align-items: center;\n      margin: 8px 0;\n      i {\n        margin-right: 12px;\n        font-size: 24px;\n        color: ",
        ";\n      }\n    }\n  }\n  .button {\n    margin-top: 12px;\n    i {\n      font-size: 20px !important;\n    }\n  }\n"]);
      return pt = function() {
        return e
      },
        e
    }
    var mt = p.default.div.withConfig({
      componentId: "sc-2ac41479-0"
    })(pt(), (function(e) {
      return e.theme.colors.white
    }), v.BC.tablet(gt()), (function(e) {
      return e.theme.colors.blue
    })),
      ht = d()((function() {
        return Promise.all([n.e(60296), n.e(79464)]).then(n.bind(n, 379464))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [379464]
          }
        },
        ssr: !1
      }),
      ft = function() {
        var e = (0, f.Z)(),
          t = e.isNewUser,
          r = e.user,
          i = (0, c.useState)(!1),
          o = i[0],
          a = i[1],
          l = (0, c.useState)(null),
          u = l[0],
          d = l[1];
        (0, c.useEffect)((function() {
          o && !u && n.e(10080).then(n.t.bind(n, 610080, 19)).then((function(e) {
            return d(e.default)
          }))
        }), [o, u]);
        var g = function() {
          return a(!o)
        };
        return (0, c.useEffect)((function() {
          if (t)
            try {
              "true" === localStorage.getItem("hasSeenWelcomeModal") || (a(!0), localStorage.setItem("hasSeenWelcomeModal",
                !0))
            } catch (e) {}
        }), [t]),
          (0, s.jsx)(X.Z, {
            isOpen: o,
            close: g,
            children: (0, s.jsxs)(mt, {
              children: [o && (0, s.jsx)("div", {
                className: "animation",
                children: u && (0, s.jsx)(ht, {
                  options: {
                    loop: !1,
                    autoplay: !0,
                    animationData: u,
                    rendererSettings: {
                      preserveAspectRatio: "xMidYMid slice"
                    }
                  }
                })
              }), (0, s.jsx)("h2", {
                children: "Hi".concat((null === r || void 0 === r ? void 0 : r.name) ? " ".concat(r.name) : "",
                  "! Thanks for being part of 10015.io")
              }), (0, s.jsx)("p", {
                children: "By signing up as a user, you can:"
              }), (0, s.jsxs)("ul", {
                children: [(0, s.jsxs)("li", {
                  children: [(0, s.jsx)("i", {
                    className: "bx bx-bookmark-heart"
                  }), "Save your favorite tools"]
                }), (0, s.jsxs)("li", {
                  children: [(0, s.jsx)("i", {
                    className: "bx bx-comment"
                  }), "Comment about tools"]
                }), (0, s.jsxs)("li", {
                  children: [(0, s.jsx)("i", {
                    className: "bx bx-bulb"
                  }), "Make a tool request"]
                })]
              }), (0, s.jsx)("p", {
                children: "You will also be informed about the latest and upcoming tools. More features coming up soon!\xa0\xa0\ud83d\ude80"
              }), (0, s.jsx)(E.kC, {
                justifyContent: "flex-end",
                mt: 3,
                mx: -2,
                children: (0, s.jsx)(E.xu, {
                  px: 2,
                  children: (0, s.jsx)(st.Z, {
                    onClick: g,
                    icon: "bx-walk",
                    children: "Start Exploring"
                  })
                })
              })]
            })
          })
      };
    function _t() {
      var e = (0, a.Z)(["\n  position: relative;\n  min-height: calc(100vh - 220px);\n"]);
      return _t = function() {
        return e
      },
        e
    }
    function bt() {
      var e = (0, a.Z)(["\n  position: absolute;\n  left: -9999px;\n  top: 0;\n  /* Above the fixed header, which sits at 100. */\n  z-index: 1000;\n  padding: 10px 16px;\n  border-radius: 0 0 8px 0;\n  background-color: ",
        ";\n  color: #fff;\n  font-size: 14px;\n  font-weight: 600;\n  text-decoration: none;\n  &:focus {\n    left: 0;\n  }\n"]);
      return bt = function() {
        return e
      },
        e
    }
    var xt = d()((function() {
      return n.e(48643).then(n.bind(n, 48643))
    }), {
      loadableGenerated: {
        webpack: function() {
          return [48643]
        }
      },
      ssr: !1
    }),
      vt = p.default.main.withConfig({
        componentId: "sc-2e7965b5-0"
      })(_t()),
      kt = p.default.a.withConfig({
        componentId: "sc-2e7965b5-1"
      })(bt(), (function(e) {
        return e.theme.colors.blue
      })),
      yt = function(e) {
        var t = e.children,
          n = e.meta,
          a = e.showFooter,
          u = void 0 === a || a,
          d = e.hideNav,
          p = void 0 !== d && d,
          v = e.isProductFinder,
          k = (0, o.Z)((0, h.Z)(), 2),
          y = k[0],
          w = y.favs,
          C = y.isAdblockActive,
          j = k[1],
          S = (0, f.Z)(),
          z = S.user,
          T = S.message;
        return (0, c.useEffect)((function() {
          if (!b.WI && null === C) {
            var e = function() {
              var e = (0, r.Z)((function() {
                var e;
                return (0, l.__generator)(this, (function(t) {
                  switch (t.label) {
                    case 0:
                      e = !1,
                        t.label = 1;
                    case 1:
                      return t.trys.push([1, 3,, 4]),
                        [4, fetch(new Request("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
                          method: "HEAD",
                          mode: "no-cors"
                        }))];
                    case 2:
                      return t.sent(),
                        [3, 4];
                    case 3:
                      return t.sent(),
                        e = !0,
                        [3, 4];
                    case 4:
                      return j((0, _.g5)(e)),
                        [2]
                  }
                }))
              }));
              return function() {
                return e.apply(this, arguments)
              }
            }();
            e().catch((function() {}))
          }
        }), []),
          (0, c.useEffect)((function() {
            null === w && (null === z || void 0 === z ? void 0 : z.favs) && j((0, _.vx)(z.favs))
          }), [null === z || void 0 === z ? void 0 : z.favs]),
          (0, c.useEffect)((function() {
            T && ((0, x._N)(T), setTimeout(g.signOut, 1200))
          }), [T]),
          (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsx)(m.Bc, {}), (0, s.jsx)(I, {}), (0, s.jsx)(F.Z, (0, i.Z)({}, n)), (0, s.jsx)(kt, {
              href: "#main-content",
              children: "Skip to content"
            }), !p && (0, s.jsx)(lt, {
              isProductFinder: v
            }), (0, s.jsxs)(vt, {
              id: "main-content",
              children: [t, (0, s.jsx)(xt, {}), (0, s.jsx)(dt, {}), (0, s.jsx)(ft, {})]
            }), u && !p && (0, s.jsx)(D.Z, {})]
          })
      }
  },
  325874: function(e, t, n) {
    var r = n(667294),
      i = n(402247);
    t.Z = function() {
      return (0, r.useContext)(i.Z)
    }
  },
  749314: function(e, t, n) {
    var r = n(433299);
    t.Z = function() {
      var e = (0, r.useSession)(),
        t = e.data,
        n = e.status;
      return {
        user: null === t || void 0 === t ? void 0 : t.user,
        isNewUser: null === t || void 0 === t ? void 0 : t.isNewUser,
        status: "authenticated" !== n || (null === t || void 0 === t ? void 0 : t.accessToken) ? n : "unauthenticated",
        accessToken: null === t || void 0 === t ? void 0 : t.accessToken,
        hash: null === t || void 0 === t ? void 0 : t.hash,
        message: null === t || void 0 === t ? void 0 : t.message
      }
    }
  },
  661221: function(e, t, n) {
    n.d(t, {
      My: function() {
        return l
      },
      g5: function() {
        return r
      },
      nj: function() {
        return o
      },
      vx: function() {
        return i
      },
      xc: function() {
        return a
      }
    });
    var r = function(e) {
      return {
        type: "SET_IS_ADBLOCK_ACTIVE",
        payload: e
      }
    },
      i = function(e) {
        return {
          type: "SET_FAVS",
          payload: e
        }
      },
      o = function(e) {
        return {
          type: "SET_NAVIGATED_FAV",
          payload: e
        }
      },
      a = function(e) {
        return {
          type: "SET_IS_FAVS_UPDATING",
          payload: e
        }
      },
      l = function(e) {
        return {
          type: "SET_IS_SIGN_IN_MODAL_OPEN",
          payload: e
        }
      }
  },
  846734: function(e, t, n) {
    n.d(t, {
      LQ: function() {
        return f
      },
      Nu: function() {
        return x
      },
      Tg: function() {
        return p
      },
      bS: function() {
        return w
      },
      jt: function() {
        return s
      },
      kc: function() {
        return _
      },
      or: function() {
        return h
      },
      vS: function() {
        return b
      },
      wg: function() {
        return m
      },
      x3: function() {
        return d
      }
    });
    var r = n(626042),
      i = n(269396),
      o = "https://10015.io",
      a = "10015 Tools",
      l = function(e) {
        return e.startsWith("http") ? e : "".concat(o).concat(e)
      },
      s = function() {
        return {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: a,
          url: o
        }
      },
      c = ["https://x.com/10015io", "https://www.producthunt.com/posts/10015-tools",
        "https://chrome.google.com/webstore/detail/online-tools-by-10015io/afbphoagjpegnkpeiliacmiiggojdabo",
        "https://addons.mozilla.org/en-US/firefox/addon/online-tools-by-10015-io/"],
      u = {
        "@type": "Person",
        name: "Fatih Telis",
        url: "https://fatihtelis.com",
        sameAs: ["https://www.linkedin.com/in/fatih-telis/", "https://github.com/fatihtelis"]
      },
      d = function() {
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: a,
          url: o,
          logo: "".concat(o, "/icons/icon-192x192.png"),
          sameAs: c,
          founder: u,
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "contact@10015.io",
            url: "".concat(o, "/contact"),
            availableLanguage: "English"
          }
        }
      },
      g = function(e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          n = t.limit,
          r = void 0 === n ? 36 : n;
        return {
          "@type": "ItemList",
          itemListElement: (e || []).slice(0, r).map((function(e, t) {
            return {
              "@type": "ListItem",
              position: t + 1,
              name: e.name,
              url: l(e.url)
            }
          }))
        }
      },
      p = function(e) {
        var t = e.name,
          n = e.description,
          r = e.url,
          i = e.items;
        return {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: t,
          description: n,
          url: l(r),
          mainEntity: g(i)
        }
      },
      m = function(e) {
        return {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: (e || []).map((function(e, t) {
            return {
              "@type": "ListItem",
              position: t + 1,
              name: e.name,
              item: l(e.url)
            }
          }))
        }
      },
      h = function(e) {
        var t,
          n;
        return (0, r.Z)({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: e.name,
          url: e.url,
          image: e.image,
          description: e.shortDescription,
          applicationCategory: null === (t = e.categories) || void 0 === t || null === (n = t[0]) || void 0 === n ? void 0 : n.name,
          datePublished: e.createdAt
        }, ["Free", "Freemium"].includes(e.pricing) ? {
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          }
        } : {})
      },
      f = function(e) {
        var t = e.name,
          n = e.url,
          s = e.description,
          c = e.applicationCategory,
          u = e.dateModified;
        return (0, i.Z)((0, r.Z)({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: t,
          url: l(n),
          description: s,
          applicationCategory: c
        }, u ? {
          dateModified: u
        } : {}), {
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          },
          publisher: {
            "@type": "Organization",
            name: a,
            url: o
          }
        })
      },
      _ = function(e) {
        var t = e.name,
          n = e.description,
          r = e.url,
          i = e.type;
        return {
          "@context": "https://schema.org",
          "@type": void 0 === i ? "WebPage" : i,
          name: t,
          description: n,
          url: l(r),
          isPartOf: {
            "@type": "WebSite",
            name: a,
            url: o
          }
        }
      },
      b = function(e) {
        var t = e.name,
          n = e.description,
          i = e.url,
          s = e.offers;
        return (0, r.Z)({
          "@context": "https://schema.org",
          "@type": "Service",
          name: t,
          description: n,
          url: l(i),
          provider: {
            "@type": "Organization",
            name: a,
            url: o
          }
        }, (null === s || void 0 === s ? void 0 : s.length) ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "".concat(t, " Packages"),
            itemListElement: s.map((function(e) {
              return (0, r.Z)({
                "@type": "Offer",
                name: e.name,
                description: e.description,
                price: e.price,
                priceCurrency: "USD"
              }, "monthly" === e.billing ? {
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: e.price,
                  priceCurrency: "USD",
                  unitCode: "MON",
                  unitText: "MONTH",
                  billingDuration: "P1M"
                }
              } : {})
            }))
          }
        } : {})
      },
      x = function(e) {
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: (e || []).map((function(e) {
            return {
              "@type": "Question",
              name: e.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: e.answer
              }
            }
          }))
        }
      },
      v = /frequently asked questions?|^faqs?$/i,
      k = {
        amp: "&",
        lt: "<",
        gt: ">",
        quot: '"',
        apos: "'",
        "#39": "'",
        nbsp: " "
      },
      y = function(e) {
        return String(null !== e && void 0 !== e ? e : "").replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot|apos|#39|nbsp);/g,
          (function(e, t) {
            return k[t]
          })).replace(/\s+/g, " ").trim()
      },
      w = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          t = [],
          n = !1,
          r = null,
          i = function() {
            (null === r || void 0 === r ? void 0 : r.question) && r.answer.length && t.push({
              question: r.question,
              answer: r.answer.join(" ")
            }),
              r = null
          };
        return e.forEach((function(e) {
          return "h2" === (null === e || void 0 === e ? void 0 : e.type) ? (i(), void (n = v.test(y(e.content)))) : n &&
            (null === e || void 0 === e ? void 0 : e.type) ? "h3" === e.type ? (i(), void (r = {
              question: y(e.content),
              answer: []
            })) : void (r && ("p" === e.type || "p_basic" === e.type ? r.answer.push(y(e.content)) : "ul" !== e.type &&
              "ol" !== e.type || r.answer.push((e.content || []).map(y).join(" ")))) : void 0
        })),
          i(),
          t
      }
  },
  496887: function(e, t, n) {
    n.d(t, {
      BC: function() {
        return d
      },
      bP: function() {
        return m
      },
      v8: function() {
        return g
      },
      vU: function() {
        return p
      }
    });
    var r = n(307297),
      i = n(180342),
      o = n(68777),
      a = n(834164);
    function l() {
      var e = (0, r.Z)(["\n    @media (max-width: ", "px) {\n      ", ";\n    }\n  "]);
      return l = function() {
        return e
      },
        e
    }
    function s() {
      var e = (0, r.Z)(["\n    position: ", ";\n    top: 0;\n    bottom: 0;\n    left: 0;\n    right: 0;\n  "]);
      return s = function() {
        return e
      },
        e
    }
    function c() {
      var e = (0, r.Z)(["\n    background-image: linear-gradient(45deg, #eee 25%, transparent 25%),\n      linear-gradient(-45deg, #eee 25%, transparent 25%),\n      linear-gradient(45deg, transparent 75%, #eee 75%),\n      linear-gradient(-45deg, transparent 75%, #eee 75%) !important;\n    background-size: ",
        ";\n    background-position: ", ";\n    background-color: white;\n  "]);
      return c = function() {
        return e
      },
        e
    }
    function u() {
      var e = (0, r.Z)(["\n  &:focus-visible {\n    outline: 2px solid ", ";\n    outline-offset: 2px;\n  }\n"]);
      return u = function() {
        return e
      },
        e
    }
    var d = Object.keys(a.a).reduce((function(e, t) {
      return e[t] = function() {
        for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++)
          n[r] = arguments[r];
        return (0, o.css)(l(), a.a[t], o.css.apply(void 0, (0, i.Z)(n)))
      },
        e
    }), {}),
      g = function(e) {
        return (0, o.css)(s(), e || "absolute")
      },
      p = function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
        return (0, o.css)(c(), "".concat(2 * e, "px ").concat(2 * e, "px"), "0 0, 0 ".concat(e, "px, ").concat(e, "px -").concat(e,
          "px, -").concat(e, "px 0px"))
      },
      m = (0, o.css)(u(), (function(e) {
        return e.theme.colors.blue
      }))
  },
  38436: function(e) {
    e.exports = JSON.parse('[{"type":"Chrome","url":"https://chrome.google.com/webstore/detail/online-tools-by-10015io/afbphoagjpegnkpeiliacmiiggojdabo","icon":"bxl-chrome","svg":"/assets/extension/browsers/chrome.svg","users":"10,000+","rating":"4.7","store":"Chrome Web Store","checked":"2026-11-20"},{"type":"Firefox","url":"https://addons.mozilla.org/en-US/firefox/addon/online-tools-by-10015-io/","icon":"bxl-firefox","svg":"/assets/extension/browsers/firefox.svg"}]')
  },
  880505: function(e) {
    e.exports = JSON.parse('[{"title":"Text Tools","slug":"text-tools","list":[{"id":"text_to_handwriting_converter","title":"Text to Handwriting Converter","slug":"text-to-handwriting-converter"},{"id":"handwriting_to_font_converter","title":"Handwriting to Font Converter","slug":"handwriting-to-font-converter"},{"id":"handwriting_worksheet_generator","title":"Handwriting Worksheet Generator","slug":"handwriting-worksheet-generator"},{"id":"case_converter","title":"Case Converter","slug":"case-converter"},{"id":"letter_counter","title":"Letter Counter","slug":"letter-counter"},{"id":"multiple_whitespace_remover","title":"Multiple Whitespace Remover","slug":"multiple-whitespace-remover"},{"id":"lorem_ipsum_generator","title":"Lorem Ipsum Generator","slug":"lorem-ipsum-generator"},{"id":"diff_checker","title":"Diff Checker","slug":"diff-checker"},{"id":"speed_reader","title":"Speed Reader","slug":"speed-reader"},{"id":"reading_speed_test","title":"Reading Speed Test","slug":"reading-speed-test"},{"id":"bionic_reading_converter","title":"Bionic Reading Converter","slug":"bionic-reading-converter"},{"id":"google_fonts_pair_finder","title":"Google Fonts Pair Finder","slug":"google-fonts-pair-finder"}]},{"title":"Image Tools","slug":"image-tools","list":[{"id":"online_photo_booth","title":"Online Photo Booth","slug":"online-photo-booth"},{"id":"newspaper_generator","title":"Newspaper Generator","slug":"newspaper-generator"},{"id":"split_flap_display","title":"Split-Flap Display","slug":"split-flap-display"},{"id":"airport_departure_board_generator","title":"Airport Departure Board Generator","slug":"airport-departure-board-generator"},{"id":"image_cropper","title":"Image Cropper","slug":"image-cropper"},{"id":"image_resizer","title":"Image Resizer","slug":"image-resizer"},{"id":"compress_image_to_kb","title":"Compress Image to KB","slug":"compress-image-to-kb"},{"id":"photo_censor","title":"Photo Censor","slug":"photo-censor"},{"id":"add_date_stamp_to_photo","title":"Add Date Stamp to Photo","slug":"add-date-stamp-to-photo"},{"id":"digicam_filter","title":"Digicam Filter","slug":"digicam-filter"},{"id":"disposable_camera_filter","title":"Disposable Camera Filter","slug":"disposable-camera-filter"},{"id":"fisheye_filter","title":"Fisheye Filter","slug":"fisheye-filter"},{"id":"image_filters","title":"Image Filters","slug":"image-filters"},{"id":"instagram_filters","title":"Instagram Filters","slug":"instagram-filters"},{"id":"ten_year_challenge_filter","title":"10 Year Challenge Filter","slug":"10-year-challenge-filter"},{"id":"signature_generator","title":"Signature Generator","slug":"signature-generator"},{"id":"photo_to_signature","title":"Photo to Signature","slug":"photo-to-signature"},{"id":"scan_signature_online","title":"Scan Signature Online","slug":"scan-signature-online"},{"id":"signature_resizer","title":"Signature Resizer","slug":"signature-resizer"},{"id":"thumb_impression_resize","title":"Thumb Impression Resize","slug":"thumb-impression-resize"},{"id":"screenshot_editor","title":"Screenshot Editor","slug":"screenshot-editor"},{"id":"screenshot_stitcher","title":"Screenshot Stitcher","slug":"screenshot-stitcher"},{"id":"image_color_picker","title":"Image Color Picker","slug":"image-color-picker"},{"id":"image_color_extractor","title":"Image Color Extractor","slug":"image-color-extractor"},{"id":"image_average_color_finder","title":"Image Average Color Finder","slug":"image-average-color-finder"},{"id":"svg_to_png_converter","title":"SVG to PNG Converter","slug":"svg-to-png-converter"},{"id":"svg_stroke_to_fill_converter","title":"SVG Stroke to Fill Converter","slug":"svg-stroke-to-fill-converter"},{"id":"svg_blob_generator","title":"SVG Blob Generator","slug":"svg-blob-generator"},{"id":"svg_pattern_generator","title":"SVG Pattern Generator","slug":"svg-pattern-generator"},{"id":"image_to_base64_converter","title":"Image to Base64 Converter","slug":"image-to-base64-converter"},{"id":"image_caption_generator","title":"Image Caption Generator","slug":"image-caption-generator"},{"id":"video_to_live_photo","title":"Video to Live Photo","slug":"video-to-live-photo"},{"id":"video_to_motion_photo","title":"Video to Motion Photo","slug":"video-to-motion-photo"},{"id":"gif_to_live_photo","title":"GIF to Live Photo","slug":"gif-to-live-photo"},{"id":"gif_to_motion_photo","title":"GIF to Motion Photo","slug":"gif-to-motion-photo"},{"id":"live_photo_to_video","title":"Live Photo to Video","slug":"live-photo-to-video"},{"id":"live_photo_to_gif","title":"Live Photo to GIF","slug":"live-photo-to-gif"},{"id":"motion_photo_to_video","title":"Motion Photo to Video","slug":"motion-photo-to-video"},{"id":"video_to_frames","title":"Video to Frames","slug":"video-to-frames"},{"id":"video_splitter","title":"Video Splitter","slug":"video-splitter"},{"id":"loop_video","title":"Loop Video","slug":"loop-video"},{"id":"reverse_video","title":"Reverse Video","slug":"reverse-video"},{"id":"boomerang_video_maker","title":"Boomerang Video Maker","slug":"boomerang-video-maker"},{"id":"movie_barcode_generator","title":"Movie Barcode Generator","slug":"movie-barcode-generator"},{"id":"image_metadata_viewer","title":"Image Metadata Viewer","slug":"image-metadata-viewer"},{"id":"remove_metadata_from_image","title":"Remove Metadata from Image","slug":"remove-metadata-from-image"},{"id":"text_match_cut","title":"Text Match Cut Generator","slug":"text-match-cut"},{"id":"torn_paper_effect","title":"Torn Paper Effect","slug":"torn-paper-effect"},{"id":"paper_unfold_animation","title":"Paper Unfold Animation","slug":"paper-unfold-animation"},{"id":"halftone_generator","title":"Halftone Generator","slug":"halftone-generator"},{"id":"image_dithering","title":"Image Dithering","slug":"image-dithering"},{"id":"pixel_sorting","title":"Pixel Sorting","slug":"pixel-sorting"},{"id":"image_to_ascii_art","title":"Image to ASCII Art","slug":"image-to-ascii-art"},{"id":"video_to_ascii_art","title":"Video to ASCII Art","slug":"video-to-ascii-art"}]},{"title":"PDF Tools","slug":"pdf-tools","list":[{"id":"pdf_editor","title":"PDF Editor","slug":"pdf-editor"},{"id":"pdf_merger","title":"PDF Merger","slug":"pdf-merger"},{"id":"pdf_splitter","title":"PDF Splitter","slug":"pdf-splitter"},{"id":"pdf_compressor","title":"PDF Compressor","slug":"pdf-compressor"},{"id":"sign_pdf","title":"Sign PDF","slug":"sign-pdf"},{"id":"fill_pdf_form","title":"Fill PDF Form","slug":"fill-pdf-form"},{"id":"whiteout_pdf","title":"Whiteout PDF","slug":"whiteout-pdf"},{"id":"redact_pdf","title":"Redact PDF","slug":"redact-pdf"},{"id":"add_text_to_pdf","title":"Add Text to PDF","slug":"add-text-to-pdf"},{"id":"document_scanner","title":"Document Scanner","slug":"document-scanner"},{"id":"pdf_booklet_maker","title":"PDF Booklet Maker","slug":"pdf-booklet-maker"},{"id":"compress_pdf_to_50kb","title":"Compress PDF to 50KB","slug":"compress-pdf-to-50kb"},{"id":"compress_pdf_to_100kb","title":"Compress PDF to 100KB","slug":"compress-pdf-to-100kb"},{"id":"compress_pdf_to_200kb","title":"Compress PDF to 200KB","slug":"compress-pdf-to-200kb"},{"id":"compress_pdf_to_500kb","title":"Compress PDF to 500KB","slug":"compress-pdf-to-500kb"},{"id":"jpg_to_pdf_100kb","title":"JPG to PDF Under 100KB","slug":"jpg-to-pdf-100kb"},{"id":"scanned_pdf_converter","title":"Scanned PDF Converter","slug":"scanned-pdf-converter"},{"id":"comic_reader","title":"Comic Reader","slug":"comic-reader"},{"id":"cbz_to_pdf","title":"CBZ to PDF Converter","slug":"cbz-to-pdf"},{"id":"pdf_to_epub_converter","title":"PDF to EPUB Converter","slug":"pdf-to-epub-converter"}]},{"title":"Social Media Tools","slug":"social-media-tools","list":[{"id":"whatsapp_sticker_maker","title":"WhatsApp Sticker Maker","slug":"whatsapp-sticker-maker"},{"id":"telegram_sticker_maker","title":"Telegram Sticker Maker","slug":"telegram-sticker-maker"},{"id":"discord_sticker_maker","title":"Discord Sticker Maker","slug":"discord-sticker-maker"},{"id":"gif_to_sticker","title":"GIF to Sticker","slug":"gif-to-sticker"},{"id":"instagram_photo_downloader","title":"Instagram Photo Downloader","slug":"instagram-photo-downloader"},{"id":"instagram_unfollowers","title":"Instagram Unfollowers Checker","slug":"instagram-unfollowers"},{"id":"instagram_post_generator","title":"Instagram Post Generator","slug":"instagram-post-generator"},{"id":"instagram_feed_generator","title":"Instagram Feed Generator","slug":"instagram-feed-generator"},{"id":"instagram_story_generator","title":"Instagram Story Generator","slug":"instagram-story-generator"},{"id":"instagram_reel_generator","title":"Instagram Reel Generator","slug":"instagram-reel-generator"},{"id":"instagram_live_generator","title":"Instagram Live Generator","slug":"instagram-live-generator"},{"id":"instagram_dm_generator","title":"Instagram DM Generator","slug":"instagram-dm-generator"},{"id":"instagram_notes_generator","title":"Instagram Notes Generator","slug":"instagram-notes-generator"},{"id":"instagram_comment_generator","title":"Instagram Comment Generator","slug":"instagram-comment-generator"},{"id":"instagram_profile_generator","title":"Instagram Profile Generator","slug":"instagram-profile-generator"},{"id":"instagram_call_screen_generator","title":"Instagram Call Screen Generator","slug":"instagram-call-screen-generator"},{"id":"instagram_profile_picture_maker","title":"Instagram Profile Picture Maker","slug":"instagram-profile-picture-maker"},{"id":"instagram_highlight_covers","title":"Instagram Highlight Cover Maker","slug":"instagram-highlight-covers"},{"id":"instagram_grid_maker","title":"Instagram Grid Maker","slug":"instagram-grid-maker"},{"id":"instagram_wrapped","title":"Instagram Wrapped","slug":"instagram-wrapped"},{"id":"snapchat_wrapped","title":"Snapchat Wrapped","slug":"snapchat-wrapped"},{"id":"tiktok_wrapped","title":"TikTok Wrapped","slug":"tiktok-wrapped"},{"id":"youtube_wrapped","title":"YouTube Wrapped","slug":"youtube-wrapped"},{"id":"whatsapp_wrapped","title":"WhatsApp Wrapped","slug":"whatsapp-wrapped"},{"id":"spotify_wrapped","title":"Spotify Wrapped","slug":"spotify-wrapped"},{"id":"apple_music_wrapped","title":"Apple Music Wrapped","slug":"apple-music-wrapped"},{"id":"netflix_wrapped","title":"Netflix Wrapped","slug":"netflix-wrapped"},{"id":"letterboxd_wrapped","title":"Letterboxd Wrapped","slug":"letterboxd-wrapped"},{"id":"strava_wrapped","title":"Strava Wrapped","slug":"strava-wrapped"},{"id":"github_wrapped","title":"GitHub Wrapped","slug":"github-wrapped"},{"id":"discord_wrapped","title":"Discord Wrapped","slug":"discord-wrapped"},{"id":"tiktok_post_generator","title":"TikTok Post Generator","slug":"tiktok-post-generator"},{"id":"tiktok_live_generator","title":"TikTok LIVE Generator","slug":"tiktok-live-generator"},{"id":"tiktok_profile_generator","title":"TikTok Profile Generator","slug":"tiktok-profile-generator"},{"id":"tiktok_dm_generator","title":"TikTok DM Generator","slug":"tiktok-dm-generator"},{"id":"tiktok_comment_generator","title":"TikTok Comment Generator","slug":"tiktok-comment-generator"},{"id":"tweet_generator","title":"Tweet Generator","slug":"tweet-generator"},{"id":"twitter_dm_generator","title":"Twitter DM Generator","slug":"twitter-dm-generator"},{"id":"tweet_to_image_converter","title":"Tweet to Image Converter","slug":"tweet-to-image-converter"},{"id":"twitter_ad_revenue_generator","title":"Twitter Ad Revenue Generator","slug":"twitter-ad-revenue-generator"},{"id":"youtube_video_page_generator","title":"YouTube Video Page Generator","slug":"youtube-video-page-generator"},{"id":"youtube_shorts_generator","title":"YouTube Shorts Generator","slug":"youtube-shorts-generator"},{"id":"youtube_channel_generator","title":"YouTube Channel Generator","slug":"youtube-channel-generator"},{"id":"youtube_comment_generator","title":"YouTube Comment Generator","slug":"youtube-comment-generator"},{"id":"youtube_thumbnail_preview","title":"YouTube Thumbnail Preview","slug":"youtube-thumbnail-preview"},{"id":"youtube_thumbnail_grabber","title":"YouTube Thumbnail Grabber","slug":"youtube-thumbnail-grabber"},{"id":"vimeo_thumbnail_grabber","title":"Vimeo Thumbnail Grabber","slug":"vimeo-thumbnail-grabber"},{"id":"facebook_post_generator","title":"Facebook Post Generator","slug":"facebook-post-generator"},{"id":"facebook_story_generator","title":"Facebook Story Generator","slug":"facebook-story-generator"},{"id":"facebook_comment_generator","title":"Facebook Comment Generator","slug":"facebook-comment-generator"},{"id":"messenger_chat_generator","title":"Messenger Chat Generator","slug":"messenger-chat-generator"},{"id":"fake_chat_generator","title":"Fake Chat Generator","slug":"fake-chat-generator"},{"id":"telegram_chat_generator","title":"Telegram Chat Generator","slug":"telegram-chat-generator"},{"id":"android_text_message_generator","title":"Android Text Message Generator","slug":"android-text-message-generator"},{"id":"teams_chat_generator","title":"Teams Chat Generator","slug":"teams-chat-generator"},{"id":"chatgpt_conversation_generator","title":"ChatGPT Conversation Generator","slug":"chatgpt-conversation-generator"},{"id":"screen_time_generator","title":"Screen Time Generator","slug":"screen-time-generator"},{"id":"android_screen_time_generator","title":"Android Screen Time Generator","slug":"android-screen-time-generator"},{"id":"monogram_maker","title":"Monogram Maker","slug":"monogram-maker"},{"id":"circle_monogram_maker","title":"Circle Monogram Maker","slug":"circle-monogram-maker"},{"id":"split_monogram_maker","title":"Split Monogram Maker","slug":"split-monogram-maker"},{"id":"three_letter_monogram","title":"3 Letter Monogram Maker","slug":"3-letter-monogram"},{"id":"imessage_chat_generator","title":"iMessage Chat Generator","slug":"imessage-chat-generator"},{"id":"facetime_call_screen_generator","title":"FaceTime Call Screen Generator","slug":"facetime-call-screen-generator"},{"id":"iphone_call_screen_generator","title":"iPhone Call Screen Generator","slug":"iphone-call-screen-generator"},{"id":"iphone_call_history_generator","title":"iPhone Call History Generator","slug":"iphone-call-history-generator"},{"id":"iphone_notes_app_generator","title":"iPhone Notes App Generator","slug":"iphone-notes-app-generator"},{"id":"fake_notification_generator","title":"Fake Notification Generator","slug":"fake-notification-generator"},{"id":"whatsapp_chat_generator","title":"WhatsApp Chat Generator","slug":"whatsapp-chat-generator"},{"id":"whatsapp_status_generator","title":"WhatsApp Status Generator","slug":"whatsapp-status-generator"},{"id":"whatsapp_call_screen_generator","title":"WhatsApp Call Screen Generator","slug":"whatsapp-call-screen-generator"},{"id":"discord_message_generator","title":"Discord Message Generator","slug":"discord-message-generator"},{"id":"discord_dm_generator","title":"Discord DM Generator","slug":"discord-dm-generator"},{"id":"discord_profile_generator","title":"Discord Profile Generator","slug":"discord-profile-generator"},{"id":"discord_call_screen_generator","title":"Discord Call Screen Generator","slug":"discord-call-screen-generator"},{"id":"discord_colored_text_generator","title":"Discord Colored Text Generator","slug":"discord-colored-text-generator"},{"id":"discord_timestamp_generator","title":"Discord Timestamp Generator","slug":"discord-timestamp-generator"},{"id":"spongebob_time_card","title":"SpongeBob Time Card Generator","slug":"spongebob-time-card"},{"id":"spongebob_font_generator","title":"SpongeBob Font Generator","slug":"spongebob-font-generator"},{"id":"snapchat_chat_generator","title":"Snapchat Chat Generator","slug":"snapchat-chat-generator"},{"id":"snapchat_caption_maker","title":"Snapchat Caption Maker","slug":"snapchat-caption-maker"},{"id":"threads_post_generator","title":"Threads Post Generator","slug":"threads-post-generator"},{"id":"bluesky_post_generator","title":"Bluesky Post Generator","slug":"bluesky-post-generator"},{"id":"linkedin_post_generator","title":"LinkedIn Post Generator","slug":"linkedin-post-generator"},{"id":"reddit_post_generator","title":"Reddit Post Generator","slug":"reddit-post-generator"},{"id":"pinterest_post_generator","title":"Pinterest Post Generator","slug":"pinterest-post-generator"},{"id":"outfit_maker","title":"Outfit Maker","slug":"outfit-maker"},{"id":"twitch_chat_overlay","title":"Twitch Chat Overlay","slug":"twitch-chat-overlay"},{"id":"fake_twitch_chat_generator","title":"Fake Twitch Chat Generator","slug":"fake-twitch-chat-generator"},{"id":"tinder_profile_generator","title":"Tinder Profile Generator","slug":"tinder-profile-generator"},{"id":"tinder_chat_generator","title":"Tinder Chat Generator","slug":"tinder-chat-generator"},{"id":"hinge_profile_generator","title":"Hinge Profile Generator","slug":"hinge-profile-generator"},{"id":"bumble_profile_generator","title":"Bumble Profile Generator","slug":"bumble-profile-generator"},{"id":"photo_dump_maker","title":"Photo Dump Maker","slug":"photo-dump-maker"},{"id":"year_in_review_maker","title":"Year in Review Maker","slug":"year-in-review-maker"},{"id":"polaroid_maker","title":"Polaroid Maker","slug":"polaroid-maker"},{"id":"print_polaroid_pictures","title":"Print Polaroid Pictures","slug":"print-polaroid-pictures"},{"id":"vision_board_maker","title":"Vision Board Maker","slug":"vision-board-maker"},{"id":"vision_board_template","title":"Vision Board Template","slug":"vision-board-template"},{"id":"vision_board_wallpaper","title":"Vision Board Wallpaper","slug":"vision-board-wallpaper"},{"id":"digital_vision_board","title":"Digital Vision Board","slug":"digital-vision-board"},{"id":"open_graph_meta_generator","title":"Open Graph Meta Generator","slug":"open-graph-meta-generator"},{"id":"missing_poster_maker","title":"Missing Poster Maker","slug":"missing-poster-maker"},{"id":"emoji_kitchen","title":"Emoji Kitchen","slug":"emoji-kitchen"},{"id":"emoji_mixer","title":"Emoji Mixer","slug":"emoji-mixer"},{"id":"emoji_kitchen_game","title":"Emoji Kitchen Game","slug":"emoji-kitchen-game"}]},{"title":"Gaming Tools","slug":"gaming-tools","list":[{"id":"steam_wrapped","title":"Steam Wrapped","slug":"steam-wrapped"},{"id":"steam_account_value_calculator","title":"Steam Account Value Calculator","slug":"steam-account-value-calculator"},{"id":"steam_random_game_picker","title":"Steam Random Game Picker","slug":"steam-random-game-picker"},{"id":"achievement_generator","title":"Achievement Generator","slug":"achievement-generator"},{"id":"steam_achievement_generator","title":"Steam Achievement Generator","slug":"steam-achievement-generator"},{"id":"playstation_trophy_generator","title":"PlayStation Trophy Generator","slug":"playstation-trophy-generator"},{"id":"minecraft_achievement_generator","title":"Minecraft Achievement Generator","slug":"minecraft-achievement-generator"},{"id":"robux_to_usd","title":"Robux to USD","slug":"robux-to-usd"},{"id":"roblox_tax_calculator","title":"Roblox Tax Calculator","slug":"roblox-tax-calculator"},{"id":"roblox_devex_calculator","title":"Roblox DevEx Calculator","slug":"roblox-devex-calculator"},{"id":"roblox_clothing_template","title":"Roblox Clothing Template","slug":"roblox-clothing-template"},{"id":"roblox_shirt_template","title":"Roblox Shirt Template","slug":"roblox-shirt-template"},{"id":"roblox_pants_template","title":"Roblox Pants Template","slug":"roblox-pants-template"},{"id":"roblox_t_shirt_template","title":"Roblox T-Shirt Template","slug":"roblox-t-shirt-template"},{"id":"roblox_clothing_tester","title":"Roblox Clothing Tester","slug":"roblox-clothing-tester"},{"id":"fortnite_item_shop_today","title":"Fortnite Item Shop Today","slug":"fortnite-item-shop-today"},{"id":"pack_opening_simulator","title":"Pack Opening Simulator","slug":"pack-opening-simulator"},{"id":"gacha_simulator","title":"Gacha Simulator","slug":"gacha-simulator"},{"id":"undertale_text_box_generator","title":"Undertale Text Box Generator","slug":"undertale-text-box-generator"},{"id":"deltarune_text_box_generator","title":"Deltarune Text Box Generator","slug":"deltarune-text-box-generator"},{"id":"gta_wasted_generator","title":"GTA Wasted Generator","slug":"gta-wasted-generator"},{"id":"mission_passed_generator","title":"Mission Passed Generator","slug":"mission-passed-generator"},{"id":"you_died_generator","title":"You Died Generator","slug":"you-died-generator"},{"id":"wanted_poster_maker","title":"Wanted Poster Maker","slug":"wanted-poster-maker"},{"id":"one_piece_wanted_poster_maker","title":"One Piece Wanted Poster Maker","slug":"one-piece-wanted-poster-maker"},{"id":"minecraft_circle_generator","title":"Minecraft Circle Generator","slug":"minecraft-circle-generator"},{"id":"minecraft_sphere_generator","title":"Minecraft Sphere Generator","slug":"minecraft-sphere-generator"},{"id":"minecraft_dome_generator","title":"Minecraft Dome Generator","slug":"minecraft-dome-generator"},{"id":"minecraft_heart","title":"Minecraft Heart Generator","slug":"minecraft-heart"},{"id":"minecraft_pixel_art_generator","title":"Minecraft Pixel Art Generator","slug":"minecraft-pixel-art-generator"},{"id":"minecraft_map_art_generator","title":"Minecraft Map Art Generator","slug":"minecraft-map-art-generator"},{"id":"minecraft_pixel_art_heart","title":"Minecraft Pixel Art Heart","slug":"minecraft-pixel-art-heart"},{"id":"minecraft_font_generator","title":"Minecraft Font Generator","slug":"minecraft-font-generator"},{"id":"minecraft_title_generator","title":"Minecraft Title Generator","slug":"minecraft-title-generator"},{"id":"game_name_generator","title":"Game Name Generator","slug":"game-name-generator"},{"id":"free_fire_stylish_name","title":"Free Fire Stylish Name Generator","slug":"free-fire-stylish-name"},{"id":"pubg_stylish_name","title":"PUBG Stylish Name Generator","slug":"pubg-stylish-name"},{"id":"bgmi_stylish_name","title":"BGMI Stylish Name Generator","slug":"bgmi-stylish-name"},{"id":"mobile_legends_stylish_name","title":"Mobile Legends Stylish Name Generator","slug":"mobile-legends-stylish-name"},{"id":"cod_mobile_name_generator","title":"Call of Duty Mobile Name Generator","slug":"cod-mobile-name-generator"},{"id":"roblox_username_generator","title":"Roblox Username Generator","slug":"roblox-username-generator"},{"id":"fortnite_name_generator","title":"Fortnite Name Generator","slug":"fortnite-name-generator"},{"id":"valorant_name_generator","title":"Valorant Name Generator","slug":"valorant-name-generator"},{"id":"cs2_name_generator","title":"CS2 Name Generator","slug":"cs2-name-generator"},{"id":"nether_portal_calculator","title":"Nether Portal Calculator","slug":"nether-portal-calculator"},{"id":"minecraft_chunk_finder","title":"Minecraft Chunk Finder","slug":"minecraft-chunk-finder"},{"id":"slime_chunk_finder","title":"Slime Chunk Finder","slug":"slime-chunk-finder"},{"id":"sensitivity_converter","title":"Sensitivity Converter","slug":"sensitivity-converter"},{"id":"edpi_calculator","title":"eDPI Calculator","slug":"edpi-calculator"},{"id":"cm_360_calculator","title":"cm/360 Calculator","slug":"cm-360-calculator"},{"id":"speedrun_timer","title":"Speedrun Timer","slug":"speedrun-timer"},{"id":"dnd_token_maker","title":"D&D Token Maker","slug":"dnd-token-maker"},{"id":"vtt_token_maker","title":"VTT Token Maker","slug":"vtt-token-maker"},{"id":"roll20_token_maker","title":"Roll20 Token Maker","slug":"roll20-token-maker"},{"id":"dnd_token_borders","title":"D&D Token Borders","slug":"dnd-token-borders"}]},{"title":"Sports Tools","slug":"sports-tools","list":[{"id":"basketball_scoreboard","title":"Basketball Scoreboard","slug":"basketball-scoreboard"},{"id":"basketball_shot_clock","title":"Basketball Shot Clock","slug":"basketball-shot-clock"},{"id":"basketball_timer","title":"Basketball Timer","slug":"basketball-timer"},{"id":"basketball_stat_tracker","title":"Basketball Stat Tracker","slug":"basketball-stat-tracker"},{"id":"basketball_score_sheet","title":"Basketball Score Sheet","slug":"basketball-score-sheet"},{"id":"basketball_shot_chart","title":"Basketball Shot Chart","slug":"basketball-shot-chart"},{"id":"padel_scoreboard","title":"Padel Scoreboard","slug":"padel-scoreboard"},{"id":"tennis_scoreboard","title":"Tennis Scoreboard","slug":"tennis-scoreboard"},{"id":"pickleball_scoreboard","title":"Pickleball Scoreboard","slug":"pickleball-scoreboard"},{"id":"pickleball_score_keeper","title":"Pickleball Score Keeper","slug":"pickleball-score-keeper"},{"id":"online_scoreboard","title":"Online Scoreboard","slug":"online-scoreboard"},{"id":"baseball_bat_size_calculator","title":"Baseball Bat Size Calculator","slug":"baseball-bat-size-calculator"},{"id":"baseball_bat_size_chart","title":"Baseball Bat Size Chart","slug":"baseball-bat-size-chart"},{"id":"youth_baseball_bat_size_chart","title":"Youth Baseball Bat Size Chart","slug":"youth-baseball-bat-size-chart"},{"id":"bat_drop_calculator","title":"Bat Drop Calculator","slug":"bat-drop-calculator"},{"id":"fastpitch_bat_size_chart","title":"Fastpitch Bat Size Chart","slug":"fastpitch-bat-size-chart"},{"id":"darts_scorer","title":"Darts Scorer","slug":"darts-scorer"},{"id":"cricket_darts_scorer","title":"Cricket Darts Scorer","slug":"cricket-darts-scorer"},{"id":"darts_checkout_chart","title":"Darts Checkout Chart","slug":"darts-checkout-chart"},{"id":"golf_shot_tracer","title":"Golf Shot Tracer","slug":"golf-shot-tracer"},{"id":"stableford_calculator","title":"Stableford Calculator","slug":"stableford-calculator"},{"id":"course_handicap_calculator","title":"Course Handicap Calculator","slug":"course-handicap-calculator"},{"id":"football_lineup_builder","title":"Football Lineup Builder","slug":"football-lineup-builder"},{"id":"football_tactics_board","title":"Football Tactics Board","slug":"football-tactics-board"},{"id":"football_player_card_maker","title":"Football Player Card Maker","slug":"football-player-card-maker"},{"id":"football_manager_profile_generator","title":"Football Manager Profile Generator","slug":"football-manager-profile-generator"},{"id":"transfermarkt_profile_generator","title":"Transfermarkt Profile Generator","slug":"transfermarkt-profile-generator"},{"id":"champions_league_draw_simulator","title":"Champions League Draw Simulator","slug":"champions-league-draw-simulator"},{"id":"draw_simulator","title":"Draw Simulator","slug":"draw-simulator"},{"id":"jersey_maker","title":"Jersey Maker","slug":"jersey-maker"},{"id":"football_kit_creator","title":"Football Kit Creator","slug":"football-kit-creator"},{"id":"basketball_jersey_maker","title":"Basketball Jersey Maker","slug":"basketball-jersey-maker"},{"id":"jersey_font_generator","title":"Jersey Font Generator","slug":"jersey-font-generator"},{"id":"football_shirt_font_generator","title":"Football Shirt Font Generator","slug":"football-shirt-font-generator"},{"id":"race_timer","title":"Race Timer","slug":"race-timer"}]},{"title":"Music & Audio Tools","slug":"music-and-audio-tools","list":[{"id":"reverse_audio","title":"Reverse Audio","slug":"reverse-audio"},{"id":"reverse_singing","title":"Reverse Singing Challenge","slug":"reverse-singing"},{"id":"vocal_range_test","title":"Vocal Range Test","slug":"vocal-range-test"},{"id":"perfect_pitch_test","title":"Perfect Pitch Test","slug":"perfect-pitch-test"},{"id":"tone_deaf_test","title":"Tone Deaf Test","slug":"tone-deaf-test"},{"id":"ear_training","title":"Ear Training","slug":"ear-training"},{"id":"audio_cutter","title":"Audio Cutter","slug":"audio-cutter"},{"id":"mp3_cutter","title":"MP3 Cutter","slug":"mp3-cutter"},{"id":"audio_joiner","title":"Audio Joiner","slug":"audio-joiner"},{"id":"iphone_ringtone_maker","title":"iPhone Ringtone Maker","slug":"iphone-ringtone-maker"},{"id":"mp3_to_m4r","title":"MP3 to M4R Converter","slug":"mp3-to-m4r"},{"id":"video_to_ringtone","title":"Video to Ringtone","slug":"video-to-ringtone"},{"id":"lyrics_video_maker","title":"Lyrics Video Maker","slug":"lyrics-video-maker"},{"id":"music_visualizer","title":"Music Visualizer","slug":"music-visualizer"},{"id":"mp3_to_mp4","title":"MP3 to MP4","slug":"mp3-to-mp4"},{"id":"slowed_and_reverb_generator","title":"Slowed and Reverb Generator","slug":"slowed-and-reverb-generator"},{"id":"nightcore_maker","title":"Nightcore Maker","slug":"nightcore-maker"},{"id":"8d_audio_converter","title":"8D Audio Converter","slug":"8d-audio-converter"},{"id":"bass_booster_online","title":"Bass Booster Online","slug":"bass-booster-online"},{"id":"pitch_changer","title":"Pitch Changer","slug":"pitch-changer"},{"id":"key_changer","title":"Key Changer","slug":"key-changer"},{"id":"audio_speed_changer","title":"Audio Speed Changer","slug":"audio-speed-changer"},{"id":"slow_down_audio","title":"Slow Down Audio","slug":"slow-down-audio"},{"id":"drum_machine","title":"Drum Machine","slug":"drum-machine"},{"id":"beat_maker","title":"Beat Maker","slug":"beat-maker"},{"id":"bpm_finder","title":"BPM Finder","slug":"bpm-finder"},{"id":"song_key_finder","title":"Song Key Finder","slug":"song-key-finder"},{"id":"tap_tempo","title":"Tap Tempo","slug":"tap-tempo"},{"id":"camelot_wheel","title":"Camelot Wheel","slug":"camelot-wheel"},{"id":"acapella_extractor","title":"Acapella Extractor","slug":"acapella-extractor"},{"id":"vocal_remover_online","title":"Vocal Remover Online","slug":"vocal-remover-online"},{"id":"stem_splitter","title":"Stem Splitter","slug":"stem-splitter"},{"id":"audio_to_midi","title":"Audio to MIDI Converter","slug":"audio-to-midi"},{"id":"mp3_to_midi","title":"MP3 to MIDI Converter","slug":"mp3-to-midi"},{"id":"voice_to_midi","title":"Voice to MIDI","slug":"voice-to-midi"},{"id":"midi_to_mp3","title":"MIDI to MP3 Converter","slug":"midi-to-mp3"},{"id":"midi_to_wav","title":"MIDI to WAV Converter","slug":"midi-to-wav"},{"id":"midi_player_online","title":"MIDI Player Online","slug":"midi-player-online"},{"id":"midi_file_viewer","title":"MIDI File Viewer","slug":"midi-file-viewer"},{"id":"engine_sound_simulator","title":"Engine Sound Simulator","slug":"engine-sound-simulator"},{"id":"f1_engine_sound_simulator","title":"F1 Engine Sound Simulator","slug":"f1-engine-sound-simulator"},{"id":"exhaust_sound_simulator","title":"Exhaust Sound Simulator","slug":"exhaust-sound-simulator"},{"id":"motorcycle_engine_sound_simulator","title":"Motorcycle Engine Sound Simulator","slug":"motorcycle-engine-sound-simulator"},{"id":"harley_sound_simulator","title":"Harley Sound Simulator","slug":"harley-sound-simulator"},{"id":"lyrics_card_generator","title":"Lyrics Card Generator","slug":"lyrics-card-generator"},{"id":"album_cover_maker","title":"Album Cover Maker","slug":"album-cover-maker"},{"id":"album_chart_maker","title":"Album Chart Maker","slug":"album-chart-maker"},{"id":"spotify_receipt_generator","title":"Spotify Receipt Generator","slug":"spotify-receipt-generator"},{"id":"line_distribution_maker","title":"Line Distribution Maker","slug":"line-distribution-maker"},{"id":"bias_sorter","title":"Bias Sorter","slug":"bias-sorter"},{"id":"photocard_maker","title":"Photocard Maker","slug":"photocard-maker"},{"id":"kpop_photobooth","title":"K-pop Photobooth","slug":"kpop-photobooth"}]},{"title":"Games & Randomizers","slug":"games-and-randomizers","list":[{"id":"spin_the_wheel","title":"Spin the Wheel","slug":"spin-the-wheel"},{"id":"horse_race_simulator","title":"Horse Race Simulator","slug":"horse-race-simulator"},{"id":"duck_race_simulator","title":"Duck Race Simulator","slug":"duck-race-simulator"},{"id":"claw_machine_name_picker","title":"Claw Machine Name Picker","slug":"claw-machine-name-picker"},{"id":"reindeer_race_simulator","title":"Reindeer Race Simulator","slug":"reindeer-race-simulator"},{"id":"marble_race_generator","title":"Marble Race Generator","slug":"marble-race-generator"},{"id":"country_marble_race","title":"Country Marble Race","slug":"country-marble-race"},{"id":"list_randomizer","title":"List Randomizer","slug":"list-randomizer"},{"id":"random_group_generator","title":"Random Group Generator","slug":"random-group-generator"},{"id":"dice_roller","title":"Dice Roller","slug":"dice-roller"},{"id":"dnd_dice_roller","title":"D&D Dice Roller","slug":"dnd-dice-roller"},{"id":"roll_a_d20","title":"Roll a D20","slug":"roll-a-d20"},{"id":"lottery_simulator","title":"Lottery Simulator","slug":"lottery-simulator"},{"id":"powerball_simulator","title":"Powerball Simulator","slug":"powerball-simulator"},{"id":"mega_millions_simulator","title":"Mega Millions Simulator","slug":"mega-millions-simulator"},{"id":"euromillions_simulator","title":"EuroMillions Simulator","slug":"euromillions-simulator"},{"id":"lottery_number_generator","title":"Lottery Number Generator","slug":"lottery-number-generator"},{"id":"hunger_games_simulator","title":"Hunger Games Simulator","slug":"hunger-games-simulator"},{"id":"drag_race_simulator","title":"Drag Race Simulator","slug":"drag-race-simulator"},{"id":"squid_game_simulator","title":"Squid Game Simulator","slug":"squid-game-simulator"},{"id":"love_island_simulator","title":"Love Island Simulator","slug":"love-island-simulator"},{"id":"survivor_simulator","title":"Survivor Simulator","slug":"survivor-simulator"},{"id":"big_brother_simulator","title":"Big Brother Simulator","slug":"big-brother-simulator"},{"id":"traitors_simulator","title":"Traitors Simulator","slug":"traitors-simulator"},{"id":"windows_11_simulator","title":"Windows 11 Simulator","slug":"windows-11-simulator"},{"id":"windows_xp_simulator","title":"Windows XP Simulator","slug":"windows-xp-simulator"},{"id":"windows_95_simulator","title":"Windows 95 Simulator","slug":"windows-95-simulator"},{"id":"macos_simulator_online","title":"macOS Simulator","slug":"macos-simulator-online"},{"id":"fake_windows_update_screen","title":"Fake Windows Update Screen","slug":"fake-windows-update-screen"},{"id":"hacker_typer","title":"Hacker Typer","slug":"hacker-typer"},{"id":"fake_hacker_screen","title":"Fake Hacker Screen","slug":"fake-hacker-screen"},{"id":"tier_list_maker","title":"Tier List Maker","slug":"tier-list-maker"},{"id":"bracket_maker","title":"Bracket Maker","slug":"bracket-maker"},{"id":"imposter_game","title":"Imposter Game","slug":"imposter-game"},{"id":"charades_generator","title":"Charades Generator","slug":"charades-generator"},{"id":"charades_online","title":"Charades Online","slug":"charades-online"},{"id":"jeopardy_game_maker","title":"Jeopardy-Style Game Maker","slug":"jeopardy-game-maker"},{"id":"six_degrees_of_kevin_bacon_game","title":"Six Degrees of Kevin Bacon Game","slug":"six-degrees-of-kevin-bacon-game"},{"id":"secret_santa_generator","title":"Secret Santa Generator","slug":"secret-santa-generator"},{"id":"white_elephant_game","title":"White Elephant Game","slug":"white-elephant-game"},{"id":"word_guess_maker","title":"Word Guess Maker","slug":"word-guess-maker"},{"id":"word_groups_maker","title":"Word Groups Maker","slug":"word-groups-maker"},{"id":"bingo_card_generator","title":"Bingo Card Generator","slug":"bingo-card-generator"},{"id":"christmas_bingo_card_generator","title":"Christmas Bingo Card Generator","slug":"christmas-bingo-card-generator"},{"id":"goals_bingo_card_maker","title":"Goals Bingo Card Maker","slug":"goals-bingo-card-maker"},{"id":"word_search_generator","title":"Word Search Generator","slug":"word-search-generator"},{"id":"maze_generator","title":"Maze Generator","slug":"maze-generator"},{"id":"chess_clock","title":"Chess Clock","slug":"chess-clock"},{"id":"board_game_timer","title":"Board Game Timer","slug":"board-game-timer"},{"id":"block_blast_solver","title":"Block Blast Solver","slug":"block-blast-solver"},{"id":"rubiks_cube_solver_2x2","title":"2x2 Rubik\'s Cube Solver","slug":"2x2-rubiks-cube-solver"},{"id":"rubiks_cube_solver","title":"Rubik\'s Cube Solver","slug":"rubiks-cube-solver"},{"id":"rubiks_cube_solver_4x4","title":"4x4 Rubik\'s Cube Solver","slug":"4x4-rubiks-cube-solver"},{"id":"rubiks_cube_solver_5x5","title":"5x5 Rubik\'s Cube Solver","slug":"5x5-rubiks-cube-solver"},{"id":"rubiks_cube_simulator","title":"Rubik\'s Cube Simulator","slug":"rubiks-cube-simulator"},{"id":"rubiks_cube_timer","title":"Rubik\'s Cube Timer","slug":"rubiks-cube-timer"}]},{"title":"Science & Math Simulators","slug":"science-and-math-simulators","list":[{"id":"game_of_life_simulator","title":"Game of Life Simulator","slug":"game-of-life-simulator"},{"id":"particle_life_simulator","title":"Particle Life Simulator","slug":"particle-life-simulator"},{"id":"falling_sand_simulator","title":"Falling Sand Simulator","slug":"falling-sand-simulator"},{"id":"pendulum_simulator","title":"Pendulum Simulator","slug":"pendulum-simulator"},{"id":"double_pendulum_simulator","title":"Double Pendulum Simulator","slug":"double-pendulum-simulator"},{"id":"newtons_cradle_simulator","title":"Newton\'s Cradle Simulator","slug":"newtons-cradle-simulator"},{"id":"galton_board_simulator","title":"Galton Board Simulator","slug":"galton-board-simulator"},{"id":"mandelbrot_zoom","title":"Mandelbrot Zoom","slug":"mandelbrot-zoom"},{"id":"prime_spiral","title":"Prime Spiral","slug":"prime-spiral"},{"id":"sieve_of_eratosthenes","title":"Sieve of Eratosthenes","slug":"sieve-of-eratosthenes"},{"id":"riemann_hypothesis_visualizer","title":"Riemann Hypothesis Visualizer","slug":"riemann-hypothesis-visualizer"},{"id":"harmonograph","title":"Harmonograph","slug":"harmonograph"},{"id":"spirograph","title":"Spirograph","slug":"spirograph"},{"id":"gravity_simulator","title":"Gravity Simulator","slug":"gravity-simulator"},{"id":"solar_system_simulator","title":"Solar System Simulator","slug":"solar-system-simulator"},{"id":"projectile_motion_simulator","title":"Projectile Motion Simulator","slug":"projectile-motion-simulator"}]},{"title":"Art & Craft Tools","slug":"art-and-craft-tools","list":[{"id":"perler_bead_pattern_maker","title":"Perler Bead Pattern Maker","slug":"perler-bead-pattern-maker"},{"id":"cross_stitch_pattern_maker","title":"Cross Stitch Pattern Maker","slug":"cross-stitch-pattern-maker"},{"id":"lego_mosaic_maker","title":"LEGO Mosaic Maker","slug":"lego-mosaic-maker"},{"id":"pixel_art_converter","title":"Pixel Art Converter","slug":"pixel-art-converter"},{"id":"paint_by_numbers_generator","title":"Paint by Numbers Generator","slug":"paint-by-numbers-generator"},{"id":"string_art_generator","title":"String Art Generator","slug":"string-art-generator"},{"id":"stencil_maker","title":"Stencil Maker","slug":"stencil-maker"},{"id":"letter_stencil_generator","title":"Letter Stencil Generator","slug":"letter-stencil-generator"},{"id":"image_to_stencil","title":"Image to Stencil","slug":"image-to-stencil"},{"id":"pose_maker","title":"Pose Maker","slug":"pose-maker"},{"id":"pose_reference","title":"Pose Reference","slug":"pose-reference"},{"id":"gesture_drawing","title":"Gesture Drawing","slug":"gesture-drawing"},{"id":"personalized_wrapping_paper_maker","title":"Personalized Wrapping Paper Maker","slug":"personalized-wrapping-paper-maker"},{"id":"graph_paper_generator","title":"Graph Paper Generator","slug":"graph-paper-generator"}]},{"title":"3D Printing Tools","slug":"3d-printing-tools","list":[{"id":"step_to_stl","title":"STEP to STL Converter","slug":"step-to-stl"},{"id":"three_mf_to_stl","title":"3MF to STL Converter","slug":"3mf-to-stl"},{"id":"obj_to_stl","title":"OBJ to STL Converter","slug":"obj-to-stl"},{"id":"glb_to_stl","title":"GLB to STL Converter","slug":"glb-to-stl"},{"id":"stl_to_3mf","title":"STL to 3MF Converter","slug":"stl-to-3mf"},{"id":"image_to_stl","title":"Image to STL Converter","slug":"image-to-stl"},{"id":"lithophane_maker","title":"Lithophane Maker","slug":"lithophane-maker"},{"id":"3d_print_cost_calculator","title":"3D Print Cost Calculator","slug":"3d-print-cost-calculator"},{"id":"gcode_viewer","title":"G-code Viewer","slug":"gcode-viewer"}]},{"title":"Device Tests","slug":"device-tests","list":[{"id":"keyboard_tester","title":"Keyboard Tester","slug":"keyboard-tester"},{"id":"mouse_tester","title":"Mouse Tester","slug":"mouse-tester"},{"id":"controller_tester","title":"Controller Tester","slug":"controller-tester"},{"id":"stick_drift_test","title":"Stick Drift Test","slug":"stick-drift-test"},{"id":"cps_test","title":"CPS Test","slug":"cps-test"},{"id":"reaction_time_test","title":"Reaction Time Test","slug":"reaction-time-test"},{"id":"f1_reaction_test","title":"F1 Reaction Test","slug":"f1-reaction-test"},{"id":"mic_test","title":"Mic Test","slug":"mic-test"},{"id":"sound_test","title":"Sound Test","slug":"sound-test"},{"id":"webcam_test","title":"Webcam Test","slug":"webcam-test"},{"id":"dead_pixel_test","title":"Dead Pixel Test","slug":"dead-pixel-test"},{"id":"refresh_rate_test","title":"Refresh Rate Test","slug":"refresh-rate-test"},{"id":"ufo_test","title":"UFO Test","slug":"ufo-test"},{"id":"fps_test","title":"FPS Test","slug":"fps-test"},{"id":"input_lag_test","title":"Input Lag Test","slug":"input-lag-test"}]},{"title":"Typing Tools","slug":"typing-tools","list":[{"id":"typing_test","title":"Typing Test","slug":"typing-test"},{"id":"wpm_test","title":"WPM Test","slug":"wpm-test"},{"id":"typing_test_1_minute","title":"1 Minute Typing Test","slug":"typing-test-1-minute"},{"id":"typing_test_5_minutes","title":"5 Minute Typing Test","slug":"typing-test-5-minutes"},{"id":"typing_certificate","title":"Typing Certificate","slug":"typing-certificate"},{"id":"typing_practice","title":"Typing Practice","slug":"typing-practice"},{"id":"typing_games","title":"Typing Games","slug":"typing-games"},{"id":"code_typing_test","title":"Code Typing Test","slug":"code-typing-test"}]},{"title":"QR & Barcode Tools","slug":"qr-and-barcode-tools","list":[{"id":"qr_code_scanner","title":"QR Code Scanner","slug":"qr-code-scanner"},{"id":"scan_qr_code_from_image","title":"Scan QR Code from Image","slug":"scan-qr-code-from-image"},{"id":"qr_code_checker","title":"QR Code Checker","slug":"qr-code-checker"},{"id":"wifi_qr_code_scanner","title":"Wi-Fi QR Code Scanner","slug":"wifi-qr-code-scanner"},{"id":"barcode_scanner","title":"Barcode Scanner","slug":"barcode-scanner"},{"id":"qr_code_generator","title":"QR Code Generator","slug":"qr-code-generator"},{"id":"bulk_qr_code_generator","title":"Bulk QR Code Generator","slug":"bulk-qr-code-generator"},{"id":"barcode_generator","title":"Barcode Generator","slug":"barcode-generator"}]},{"title":"Faith Tools","slug":"faith-tools","list":[{"id":"bible_timeline","title":"Bible Timeline","slug":"bible-timeline"},{"id":"kings_of_israel_and_judah_timeline","title":"Kings of Israel and Judah Timeline","slug":"kings-of-israel-and-judah-timeline"},{"id":"bible_timeline_chart","title":"Bible Timeline Chart","slug":"bible-timeline-chart"},{"id":"bible_trivia","title":"Bible Trivia","slug":"bible-trivia"},{"id":"books_of_the_bible_quiz","title":"Books of the Bible Quiz","slug":"books-of-the-bible-quiz"},{"id":"books_of_the_bible_game","title":"Books of the Bible Game","slug":"books-of-the-bible-game"},{"id":"prayer_timer","title":"Prayer Timer","slug":"prayer-timer"},{"id":"lectio_divina_timer","title":"Lectio Divina Timer","slug":"lectio-divina-timer"},{"id":"centering_prayer_timer","title":"Centering Prayer Timer","slug":"centering-prayer-timer"},{"id":"hour_of_prayer_timer","title":"Hour of Prayer Timer","slug":"hour-of-prayer-timer"},{"id":"online_rosary","title":"Online Rosary","slug":"online-rosary"},{"id":"rosary_mysteries_today","title":"Rosary Mysteries Today","slug":"rosary-mysteries-today"},{"id":"meditation_timer","title":"Meditation Timer","slug":"meditation-timer"},{"id":"breathing_timer","title":"Breathing Timer","slug":"breathing-timer"}]},{"title":"Military Tools","slug":"military-tools","list":[{"id":"military_time_converter","title":"Military Time Converter","slug":"military-time-converter"},{"id":"zulu_time_converter","title":"Zulu Time Converter","slug":"zulu-time-converter"},{"id":"dtg_converter","title":"DTG Converter","slug":"dtg-converter"},{"id":"julian_date_converter","title":"Julian Date Converter","slug":"julian-date-converter"},{"id":"aft_calculator","title":"AFT Calculator","slug":"aft-calculator"},{"id":"air_force_pt_calculator","title":"Air Force PT Calculator","slug":"air-force-pt-calculator"},{"id":"navy_prt_calculator","title":"Navy PRT Calculator","slug":"navy-prt-calculator"},{"id":"marine_pft_calculator","title":"Marine PFT Calculator","slug":"marine-pft-calculator"},{"id":"army_body_fat_calculator","title":"Army Body Fat Calculator","slug":"army-body-fat-calculator"}]},{"title":"Security Tools","slug":"security-tools","list":[{"id":"strong_random_password_generator","title":"Strong Random Password Generator","slug":"strong-random-password-generator"},{"id":"md5_encrypt_decrypt","title":"MD5 Encrypt/Decrypt","slug":"md5-encrypt-decrypt"},{"id":"sha1_encrypt_decrypt","title":"SHA1 Encrypt/Decrypt","slug":"sha1-encrypt-decrypt"},{"id":"sha224_encrypt_decrypt","title":"SHA224 Encrypt/Decrypt","slug":"sha224-encrypt-decrypt"},{"id":"sha256_encrypt_decrypt","title":"SHA256 Encrypt/Decrypt","slug":"sha256-encrypt-decrypt"},{"id":"sha384_encrypt_decrypt","title":"SHA384 Encrypt/Decrypt","slug":"sha384-encrypt-decrypt"},{"id":"sha512_encrypt_decrypt","title":"SHA512 Encrypt/Decrypt","slug":"sha512-encrypt-decrypt"},{"id":"sha3_generator","title":"SHA3 Hash Generator","slug":"sha3-generator"},{"id":"bcrypt_generator","title":"Bcrypt Generator & Checker","slug":"bcrypt-generator"},{"id":"ntlm_hash_generator","title":"NTLM Hash Generator","slug":"ntlm-hash-generator"},{"id":"hash_identifier","title":"Hash Identifier","slug":"hash-identifier"},{"id":"crc32_calculator","title":"CRC32 Calculator","slug":"crc32-calculator"},{"id":"jwt_encoder_decoder","title":"JWT Encoder/Decoder","slug":"jwt-encoder-decoder"}]},{"title":"Coding Tools","slug":"coding-tools","list":[{"id":"code_to_image_converter","title":"Code to Image Converter","slug":"code-to-image-converter"},{"id":"url_slug_generator","title":"URL Slug Generator","slug":"url-slug-generator"},{"id":"react_native_shadow_generator","title":"React Native Shadow Generator","slug":"react-native-shadow-generator"},{"id":"base64_encoder_decoder","title":"Base64 Encoder/Decoder","slug":"base64-encoder-decoder"},{"id":"html_encoder_decoder","title":"HTML Encoder/Decoder","slug":"html-encoder-decoder"},{"id":"url_encoder_decoder","title":"URL Encoder/Decoder","slug":"url-encoder-decoder"},{"id":"html_minifier","title":"HTML Minifier","slug":"html-minifier"},{"id":"css_minifier","title":"CSS Minifier","slug":"css-minifier"},{"id":"javascript_minifier","title":"JavaScript Minifier","slug":"javascript-minifier"},{"id":"html_formatter","title":"HTML Formatter","slug":"html-formatter"},{"id":"css_formatter","title":"CSS Formatter","slug":"css-formatter"},{"id":"javascript_formatter","title":"JavaScript Formatter","slug":"javascript-formatter"},{"id":"json_formatter","title":"JSON Formatter","slug":"json-formatter"},{"id":"json_validator","title":"JSON Validator","slug":"json-validator"},{"id":"json_tree_viewer","title":"JSON Tree Viewer","slug":"json-tree-viewer"},{"id":"json_diff","title":"JSON Diff","slug":"json-diff"},{"id":"imei_generator","title":"IMEI Generator","slug":"imei-generator"},{"id":"har_viewer","title":"HAR Viewer","slug":"har-viewer"},{"id":"har_sanitizer","title":"HAR Sanitizer","slug":"har-sanitizer"},{"id":"sorting_algorithm_visualizer","title":"Sorting Algorithm Visualizer","slug":"sorting-algorithm-visualizer"}]},{"title":"CSS Tools","slug":"css-tools","list":[{"id":"css_loader_generator","title":"CSS Loader Generator","slug":"css-loader-generator"},{"id":"css_checkbox_generator","title":"CSS Checkbox Generator","slug":"css-checkbox-generator"},{"id":"css_switch_generator","title":"CSS Switch Generator","slug":"css-switch-generator"},{"id":"css_box_shadow_generator","title":"CSS Box Shadow Generator","slug":"css-box-shadow-generator"},{"id":"css_border_radius_generator","title":"CSS Border Radius Generator","slug":"css-border-radius-generator"},{"id":"css_glassmorphism_generator","title":"CSS Glassmorphism Generator","slug":"css-glassmorphism-generator"},{"id":"css_gradient_generator","title":"CSS Gradient Generator","slug":"css-gradient-generator"},{"id":"css_clip_path_generator","title":"CSS Clip Path Generator","slug":"css-clip-path-generator"},{"id":"css_triangle_generator","title":"CSS Triangle Generator","slug":"css-triangle-generator"},{"id":"css_background_pattern_generator","title":"CSS Background Pattern Generator","slug":"css-background-pattern-generator"},{"id":"css_text_glitch_effect_generator","title":"CSS Text Glitch Effect Generator","slug":"css-text-glitch-effect-generator"},{"id":"css_cubic_bezier_generator","title":"CSS Cubic Bezier Generator","slug":"css-cubic-bezier-generator"}]},{"title":"Color Tools","slug":"color-tools","list":[{"id":"seasonal_color_analysis","title":"Seasonal Color Analysis","slug":"seasonal-color-analysis"},{"id":"color_shades_generator","title":"Color Shades Generator","slug":"color-shades-generator"},{"id":"color_mixer","title":"Color Mixer","slug":"color-mixer"},{"id":"ai_color_palette_generator","title":"AI Color Palette Generator","slug":"ai-color-palette-generator"},{"id":"hex_to_rgba_converter","title":"HEX to RGBA Converter","slug":"hex-to-rgba-converter"},{"id":"rgba_to_hex_converter","title":"RGBA to HEX Converter","slug":"rgba-to-hex-converter"}]},{"title":"Miscellaneous Tools","slug":"miscellaneous-tools","list":[{"id":"tire_size_comparison","title":"Tire Size Comparison","slug":"tire-size-comparison"},{"id":"wheel_offset_calculator","title":"Wheel Offset Calculator","slug":"wheel-offset-calculator"},{"id":"drill_bit_size_chart","title":"Drill Bit Size Chart","slug":"drill-bit-size-chart"},{"id":"screw_size_chart","title":"Screw Size Chart","slug":"screw-size-chart"},{"id":"tap_drill_chart","title":"Tap Drill Chart","slug":"tap-drill-chart"},{"id":"naruto_hand_signs","title":"Naruto Hand Signs","slug":"naruto-hand-signs"},{"id":"jutsu_hand_signs","title":"Jutsu Hand Signs","slug":"jutsu-hand-signs"},{"id":"vegetable_garden_planner","title":"Vegetable Garden Planner","slug":"vegetable-garden-planner"},{"id":"raised_bed_garden_planner","title":"Raised Bed Garden Planner","slug":"raised-bed-garden-planner"},{"id":"companion_planting_chart","title":"Companion Planting Chart","slug":"companion-planting-chart"},{"id":"last_frost_date_by_zip_code","title":"Last Frost Date by ZIP Code","slug":"last-frost-date-by-zip-code"},{"id":"usda_hardiness_zone_map","title":"USDA Hardiness Zone Map","slug":"usda-hardiness-zone-map"},{"id":"fence_calculator","title":"Fence Calculator","slug":"fence-calculator"},{"id":"fence_picket_calculator","title":"Fence Picket Calculator","slug":"fence-picket-calculator"},{"id":"paver_calculator","title":"Paver Calculator","slug":"paver-calculator"},{"id":"paver_base_calculator","title":"Paver Base Calculator","slug":"paver-base-calculator"},{"id":"retaining_wall_calculator","title":"Retaining Wall Calculator","slug":"retaining-wall-calculator"},{"id":"classroom_screen","title":"Classroom Screen","slug":"classroom-screen"},{"id":"classroom_timer","title":"Classroom Timer","slug":"classroom-timer"},{"id":"seating_chart_maker","title":"Seating Chart Maker","slug":"seating-chart-maker"},{"id":"pupillary_distance_measure","title":"Pupillary Distance Measure","slug":"pupillary-distance-measure"},{"id":"ring_sizer","title":"Ring Sizer","slug":"ring-sizer"},{"id":"ring_sizer_printable","title":"Printable Ring Sizer","slug":"ring-sizer-printable"},{"id":"ring_size_chart","title":"Ring Size Chart","slug":"ring-size-chart"},{"id":"ring_size_converter","title":"Ring Size Converter","slug":"ring-size-converter"},{"id":"ring_size_calculator","title":"Ring Size Calculator","slug":"ring-size-calculator"},{"id":"diamond_size_on_finger","title":"Diamond Size on Finger","slug":"diamond-size-on-finger"},{"id":"diamond_size_chart","title":"Diamond Size Chart","slug":"diamond-size-chart"},{"id":"carat_to_mm_converter","title":"Carat to MM Converter","slug":"carat-to-mm-converter"},{"id":"mm_to_carat","title":"MM to Carat","slug":"mm-to-carat"},{"id":"watch_size_for_wrist","title":"Watch Size for Wrist","slug":"watch-size-for-wrist"},{"id":"watch_size_calculator","title":"Watch Size Calculator","slug":"watch-size-calculator"},{"id":"lug_to_lug_calculator","title":"Lug to Lug Calculator","slug":"lug-to-lug-calculator"},{"id":"shoe_lacing_styles","title":"Shoe Lacing Styles","slug":"shoe-lacing-styles"},{"id":"how_to_lace_shoes","title":"How to Lace Shoes","slug":"how-to-lace-shoes"},{"id":"shoelace_length_calculator","title":"Shoelace Length Calculator","slug":"shoelace-length-calculator"},{"id":"shoelace_length_chart","title":"Shoelace Length Chart","slug":"shoelace-length-chart"},{"id":"heel_lock_lacing","title":"Heel Lock Lacing","slug":"heel-lock-lacing"},{"id":"feet_and_inches_calculator","title":"Feet and Inches Calculator","slug":"feet-and-inches-calculator"},{"id":"inch_fraction_calculator","title":"Inch Fraction Calculator","slug":"inch-fraction-calculator"},{"id":"cut_list_optimizer","title":"Cut List Optimizer","slug":"cut-list-optimizer"},{"id":"roof_pitch_calculator","title":"Roof Pitch Calculator","slug":"roof-pitch-calculator"},{"id":"rafter_calculator","title":"Rafter Calculator","slug":"rafter-calculator"},{"id":"birdsmouth_cut_calculator","title":"Birdsmouth Cut Calculator","slug":"birdsmouth-cut-calculator"},{"id":"roof_pitch_to_degrees","title":"Roof Pitch to Degrees","slug":"roof-pitch-to-degrees"},{"id":"stair_calculator","title":"Stair Calculator","slug":"stair-calculator"},{"id":"stair_stringer_calculator","title":"Stair Stringer Calculator","slug":"stair-stringer-calculator"},{"id":"wallpaper_calculator","title":"Wallpaper Calculator","slug":"wallpaper-calculator"},{"id":"cat_translator","title":"Cat Translator","slug":"cat-translator"},{"id":"dog_translator","title":"Dog Translator","slug":"dog-translator"},{"id":"games_for_cats","title":"Games for Cats","slug":"games-for-cats"},{"id":"dog_whistle_sound","title":"Dog Whistle Sound","slug":"dog-whistle-sound"},{"id":"dog_clicker_sound","title":"Dog Clicker Sound","slug":"dog-clicker-sound"},{"id":"google_maps_timeline_visualizer","title":"Google Maps Timeline Visualizer","slug":"google-maps-timeline-visualizer"},{"id":"visited_countries_map","title":"Visited Countries Map","slug":"visited-countries-map"},{"id":"isometric_map_finder","title":"Isometric Map Finder","slug":"isometric-map-finder"},{"id":"call_santa","title":"Call Santa","slug":"call-santa"},{"id":"letter_from_santa","title":"Letter from Santa","slug":"letter-from-santa"},{"id":"letter_to_santa","title":"Letter to Santa","slug":"letter-to-santa"},{"id":"naughty_or_nice_list_checker","title":"Naughty or Nice List Checker","slug":"naughty-or-nice-list-checker"},{"id":"nutrition_facts_label_maker","title":"Nutrition Facts Label Maker","slug":"nutrition-facts-label-maker"},{"id":"family_tree_maker","title":"Family Tree Maker","slug":"family-tree-maker"},{"id":"family_tree_with_photos","title":"Family Tree with Photos","slug":"family-tree-with-photos"},{"id":"blank_family_tree","title":"Blank Family Tree","slug":"blank-family-tree"},{"id":"printable_calendar_generator","title":"Printable Calendar Generator","slug":"printable-calendar-generator"},{"id":"life_in_weeks_calendar","title":"Life in Weeks Calendar","slug":"life-in-weeks-calendar"},{"id":"new_year_countdown","title":"New Year Countdown","slug":"new-year-countdown"},{"id":"how_many_days_until_new_year","title":"How Many Days Until New Year","slug":"how-many-days-until-new-year"},{"id":"countdown_timer_obs","title":"Countdown Timer for OBS","slug":"countdown-timer-obs"},{"id":"savings_challenge","title":"Savings Challenge Generator","slug":"savings-challenge"},{"id":"52_week_savings_challenge","title":"52 Week Savings Challenge","slug":"52-week-savings-challenge"},{"id":"100_envelope_challenge","title":"100 Envelope Challenge","slug":"100-envelope-challenge"},{"id":"timetable_maker","title":"Timetable Maker","slug":"timetable-maker"},{"id":"class_schedule_maker","title":"Class Schedule Maker","slug":"class-schedule-maker"},{"id":"genogram_maker","title":"Genogram Maker","slug":"genogram-maker"},{"id":"height_comparison","title":"Height Comparison","slug":"height-comparison"},{"id":"character_height_comparison","title":"Character Height Comparison","slug":"character-height-comparison"},{"id":"birth_chart_calculator","title":"Birth Chart Calculator","slug":"birth-chart-calculator"},{"id":"synastry_chart","title":"Synastry Chart","slug":"synastry-chart"},{"id":"composite_chart_calculator","title":"Composite Chart Calculator","slug":"composite-chart-calculator"},{"id":"astrocartography_map","title":"Astrocartography Map","slug":"astrocartography-map"},{"id":"relocation_chart","title":"Relocation Chart","slug":"relocation-chart"},{"id":"bazi_calculator","title":"BaZi Calculator","slug":"bazi-calculator"},{"id":"chinese_zodiac_calculator","title":"Chinese Zodiac Calculator","slug":"chinese-zodiac-calculator"},{"id":"chinese_zodiac_compatibility","title":"Chinese Zodiac Compatibility","slug":"chinese-zodiac-compatibility"},{"id":"chinese_zodiac_element_calculator","title":"Chinese Zodiac Element Calculator","slug":"chinese-zodiac-element-calculator"},{"id":"chinese_zodiac_chart","title":"Chinese Zodiac Chart","slug":"chinese-zodiac-chart"},{"id":"chinese_zodiac_2027","title":"Chinese Zodiac 2027","slug":"chinese-zodiac-2027"},{"id":"chinese_gender_calendar","title":"Chinese Gender Calendar","slug":"chinese-gender-calendar"},{"id":"chinese_gender_chart","title":"Chinese Gender Chart","slug":"chinese-gender-chart"},{"id":"lunar_age_calculator","title":"Lunar Age Calculator","slug":"lunar-age-calculator"},{"id":"cousin_chart","title":"Cousin Chart","slug":"cousin-chart"},{"id":"cousin_calculator","title":"Cousin Calculator","slug":"cousin-calculator"},{"id":"family_relationship_calculator","title":"Family Relationship Calculator","slug":"family-relationship-calculator"},{"id":"vedic_astrology_calculator","title":"Vedic Astrology Calculator","slug":"vedic-astrology-calculator"},{"id":"nakshatra_calculator","title":"Nakshatra Calculator","slug":"nakshatra-calculator"},{"id":"dasha_calculator","title":"Dasha Calculator","slug":"dasha-calculator"},{"id":"planetary_hours_today","title":"Planetary Hours Today","slug":"planetary-hours-today"},{"id":"planetary_hours_calculator","title":"Planetary Hours Calculator","slug":"planetary-hours-calculator"},{"id":"star_map_generator","title":"Star Map Generator","slug":"star-map-generator"},{"id":"fake_iban_generator","title":"Fake IBAN Generator","slug":"fake-iban-generator"},{"id":"resistor_color_code","title":"Resistor Color Code Calculator","slug":"resistor-color-code"},{"id":"smd_resistor_code","title":"SMD Resistor Code Calculator","slug":"smd-resistor-code"},{"id":"capacitor_code","title":"Capacitor Code Calculator","slug":"capacitor-code"}]}]')
  }
}]);