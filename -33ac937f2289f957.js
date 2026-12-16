"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[77650], {
  929911: function(e, n, t) {
    var r = t(626042),
      o = t(785893),
      a = t(667294),
      i = t(505152),
      s = t.n(i),
      l = t(4590),
      c = t(579456),
      u = s()((function() {
        return t.e(8966).then(t.bind(t, 608966))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [608966]
          }
        },
        ssr: !1
      });
    n.Z = function(e) {
      var n = (0, a.useState)(!1),
        t = n[0],
        i = n[1];
      return (0, o.jsxs)(c.$, {
        children: [(0, o.jsx)(l.Z, {
          variant: "tertiary",
          onClick: function() {
            return i(!0)
          },
          icon: "bx bxs-share-alt",
          "aria-label": "Share",
          children: "Share"
        }), (0, o.jsx)(u, (0, r.Z)({
          isOpen: t,
          toggle: function() {
            return i(!t)
          }
        }, e))]
      })
    }
  },
  579456: function(e, n, t) {
    t.d(n, {
      $: function() {
        return u
      },
      d: function() {
        return d
      }
    });
    var r = t(307297),
      o = t(68777),
      a = t(496887);
    function i() {
      var e = (0, r.Z)(["\n        font-size: 12px;\n        padding: 0 8px;\n      "]);
      return i = function() {
        return e
      },
        e
    }
    function s() {
      var e = (0, r.Z)(["\n        margin-left: 2px;\n      "]);
      return s = function() {
        return e
      },
        e
    }
    function l() {
      var e = (0, r.Z)(["\n  .button {\n    height: 32px;\n    border-radius: 16px;\n    .button-content {\n      font-size: 13px;\n      padding: 0 12px;\n      ",
        ";\n    }\n    .button-text {\n      ", ";\n    }\n  }\n"]);
      return l = function() {
        return e
      },
        e
    }
    function c() {
      var e = (0, r.Z)(["\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 24px;\n  font-size: 14px;\n  color: ",
        ";\n  i {\n    font-size: 14px;\n    color: ",
        ";\n  }\n  button {\n    padding: 0;\n    border: none;\n    background: none;\n    color: ",
        ";\n    font: inherit;\n    font-weight: 600;\n    cursor: pointer;\n    &:hover {\n      text-decoration: underline;\n    }\n  }\n"]);
      return c = function() {
        return e
      },
        e
    }
    var u = o.default.div.withConfig({
      componentId: "sc-9a08077f-0"
    })(l(), a.BC.tablet(i()), a.BC.mini(s())),
      d = o.default.div.withConfig({
        componentId: "sc-9a08077f-1"
      })(c(), (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.borderDarker
      }), (function(e) {
        return e.theme.colors.blue
      }))
  },
  500631: function(e, n, t) {
    var r = t(180342),
      o = t(880505);
    n.Z = o.map((function(e) {
      return e.list
    })).reduce((function(e, n) {
      return (0, r.Z)(e).concat((0, r.Z)(n))
    }), [])
  },
  886810: function(e, n, t) {
    t.d(n, {
      D: function() {
        return x
      },
      o: function() {
        return m
      }
    });
    var r = t(307297),
      o = t(135360),
      a = t(68777),
      i = t(463836),
      s = t(280146),
      l = t(496887);
    function c() {
      var e = (0, r.Z)(["\n    width: 100%;\n    margin-bottom: 16px;\n  "]);
      return c = function() {
        return e
      },
        e
    }
    function u() {
      var e = (0, r.Z)(['\n      flex: 1 0 auto;\n      flex-direction: column;\n      gap: 2px;\n      height: 50px;\n      /* A short name ("DM") still gets a tab of a fair width, so a long family scrolls\n         rather than squeezing every tab to its letters. */\n      min-width: 64px;\n      padding: 0 8px;\n      font-size: 12px;\n      line-height: 1.2;\n    ']);
      return u = function() {
        return e
      },
        e
    }
    function d() {
      var e = (0, r.Z)(["\n      min-width: 58px;\n      padding: 0 6px;\n      font-size: 11.5px;\n    "]);
      return d = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, r.Z)(["\n  --rail: ",
        ";\n  display: flex;\n  gap: 2px;\n  width: max-content;\n  max-width: 100%;\n  margin-bottom: 20px;\n  padding: 4px;\n  border: 1px solid ",
        ";\n  border-radius: 12px;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: none;\n  -webkit-overflow-scrolling: touch;\n  &::-webkit-scrollbar {\n    display: none;\n  }\n  /* Scroll shadows: the covers move with the content and hide the shadows, which stay at\n     the edges, until there is something to scroll to on that side. */\n  background: linear-gradient(to right, var(--rail) 30%, transparent) left center / 32px 100%\n      no-repeat local,\n    linear-gradient(to left, var(--rail) 30%, transparent) right center / 32px 100% no-repeat local,\n    radial-gradient(\n        farthest-side at 0 50%,\n        ",
        ",\n        transparent\n      )\n      left center / 12px 100% no-repeat scroll,\n    radial-gradient(\n        farthest-side at 100% 50%,\n        ",
        ",\n        transparent\n      )\n      right center / 12px 100% no-repeat scroll,\n    var(--rail);\n  ",
        "\n\n  .platform-tab {\n    position: relative;\n    display: flex;\n    flex: 0 0 auto;\n    align-items: center;\n    justify-content: center;\n    gap: 7px;\n    height: 36px;\n    padding: 0 14px;\n    border-radius: 9px;\n    white-space: nowrap;\n    font-size: 14px;\n    font-weight: 600;\n    color: ",
        ";\n    transition: color 0.2s, background-color 0.2s, box-shadow 0.2s;\n    /* On a phone the icon goes above the name, so a tab is only as wide as its name and a\n       family of three or four fits the screen without scrolling. */\n    ",
        "\n    ",
        "\n\n    i {\n      font-size: 17px;\n      opacity: 0.85;\n    }\n    svg {\n      flex-shrink: 0;\n      width: 16px;\n      height: 16px;\n    }\n\n    &:hover {\n      color: ",
        ";\n      background-color: ", ";\n    }\n    &:focus-visible {\n      outline: 2px solid ",
        ";\n      outline-offset: -2px;\n    }\n\n    &.active {\n      color: ", ";\n      background-color: ",
        ";\n      box-shadow: 0 1px 3px ", ",\n        0 0 0 1px ",
        ";\n      cursor: default;\n      i {\n        opacity: 1;\n      }\n    }\n  }\n"]);
      return b = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, r.Z)(["\n        margin-left: 16px;\n      "]);
      return p = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, r.Z)(["\n  .preview-box {\n    /* No justify-content here: centring a wider child pushes its overflow off the left\n       edge where it cannot be scrolled to. The auto margin below centres it only when\n       there is room. */\n    display: flex;\n    padding: 32px 16px;\n    border: 1px solid ",
        ";\n    border-radius: 8px;\n    background-color: ", ";\n    overflow-x: auto;\n    ",
        "\n\n    /* A transparent export needs to look transparent while you are editing it. */\n    &.checkered {\n      background-color: #ffffff;\n      background-image: linear-gradient(45deg, #e6e6ee 25%, transparent 25%),\n        linear-gradient(-45deg, #e6e6ee 25%, transparent 25%),\n        linear-gradient(45deg, transparent 75%, #e6e6ee 75%),\n        linear-gradient(-45deg, transparent 75%, #e6e6ee 75%);\n      background-size: 16px 16px;\n      background-position: 0 0, 0 8px, 8px -8px, -8px 0;\n    }\n\n    .preview-inner {\n      flex-shrink: 0;\n      margin: auto;\n    }\n  }\n\n  .settings {\n    margin-top: 32px;\n  }\n\n  /* A narrow preview (a phone-wide comment sheet) on the left with the settings beside it,\n     as in the other generators; it stays in view while the settings scroll. A wide one\n     (YouTube) keeps the settings underneath, and so does every preview on a small screen. */\n  @media (min-width: 1025px) {\n    &.side-by-side {\n      display: flex;\n      align-items: flex-start;\n      gap: 24px;\n\n      .preview-box {\n        position: sticky;\n        top: 24px;\n        flex: none;\n        padding: 24px 16px;\n      }\n\n      .settings {\n        flex: 1;\n        min-width: 0;\n        margin-top: 0;\n      }\n    }\n  }\n\n  /* The groups of settings as folding sections (the Section of math-sim/ui). */\n  ",
        "\n  .section-body > :last-child {\n    margin-bottom: 0;\n  }\n  /* A box between two sections (Write with AI) takes the sections' own spacing. */\n  .settings-sections > :not(.section) {\n    margin-top: 0;\n    margin-bottom: 0;\n  }\n\n  .settings-group {\n    margin-bottom: 32px;\n\n    h3 {\n      margin-bottom: 16px;\n      font-size: 18px;\n      color: ",
        ";\n    }\n\n    .note {\n      margin: -4px 0 16px;\n      font-size: 14px;\n      color: ",
        ";\n    }\n  }\n\n  .field-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n    gap: 16px;\n    margin-bottom: 16px;\n  }\n\n  .checkbox-row {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 12px 28px;\n  }\n\n  .comment-card {\n    margin-bottom: 16px;\n    padding: 16px;\n    border: 1px solid ",
        ";\n    border-radius: 8px;\n    background-color: ",
        ";\n\n    &.reply {\n      margin-left: 40px;\n      border-left: 3px solid ", ";\n      ",
        "\n    }\n\n    .comment-text {\n      height: 100px;\n      margin-bottom: 16px;\n    }\n  }\n\n  .comment-card-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 16px;\n\n    .comment-card-title {\n      font-size: 14px;\n      font-weight: 700;\n      color: ",
        ";\n      text-transform: uppercase;\n      letter-spacing: 0.5px;\n    }\n\n    .comment-card-actions {\n      display: flex;\n      gap: 8px;\n    }\n\n    button {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 36px;\n      height: 36px;\n      border-radius: 6px;\n      border: 1px solid ",
        ";\n      background: none;\n      color: ",
        ";\n      font-size: 18px;\n      cursor: pointer;\n\n      &:hover:not(:disabled) {\n        background-color: ",
        ";\n      }\n\n      &:disabled {\n        opacity: 0.35;\n        cursor: default;\n      }\n\n      &.remove:hover {\n        color: #e74c3c;\n      }\n    }\n  }\n\n  .add-buttons {\n    display: flex;\n    gap: 12px;\n\n    button {\n      flex: 1;\n      padding: 10px;\n      border-radius: 8px;\n      border: 2px dashed ",
        ";\n      background: none;\n      color: ",
        ";\n      font-size: 14px;\n      font-weight: 600;\n      cursor: pointer;\n\n      &:hover {\n        background-color: ",
        ";\n      }\n    }\n  }\n"]);
      return h = function() {
        return e
      },
        e
    }
    var m = a.default.nav.withConfig({
      componentId: "sc-b16602cb-0"
    })(b(), (function(e) {
      return e.theme.colors.background3
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.border, .7)
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.font, .16)
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.font, .16)
    }), l.BC.phone(c()), (function(e) {
      return e.theme.colors.font2
    }), l.BC.phone(u()), l.BC.supermini(d()), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.background2, .55)
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.blue, .5)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.font, .12)
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.border, .6)
    })),
      x = a.default.div.withConfig({
        componentId: "sc-b16602cb-1"
      })(h(), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.background2
      }), s.EZ, i.s, (function(e) {
        return e.theme.colors.text
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return (0, o.m4)(e.theme.colors.blue, .4)
      }), l.BC.phone(p()), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, o.m4)(e.theme.colors.border, .5)
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, o.m4)(e.theme.colors.border, .3)
      }))
  },
  463836: function(e, n, t) {
    t.d(n, {
      m: function() {
        return u
      },
      s: function() {
        return c
      }
    });
    var r = t(307297),
      o = t(135360),
      a = t(68777),
      i = t(496887);
    function s() {
      var e = (0, r.Z)(["\n  .settings-sections {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n  }\n  .section {\n    border: 1px solid ",
        ";\n    border-radius: 10px;\n    background: ",
        ";\n    transition: box-shadow 0.2s;\n    &.open {\n      box-shadow: 0 2px 10px ",
        ";\n    }\n  }\n  .section-head {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    width: 100%;\n    min-height: 52px;\n    padding: 8px 14px 8px 10px;\n    border: 0;\n    background: none;\n    text-align: left;\n    color: ",
        ";\n    cursor: pointer;\n    border-radius: 10px;\n    ",
        "\n    .section-icon {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      flex: none;\n      width: 32px;\n      height: 32px;\n      border-radius: 8px;\n      background: ",
        ";\n      color: ",
        ";\n      font-size: 18px;\n    }\n    .section-title {\n      flex: none;\n      font-size: 14px;\n      font-weight: 700;\n    }\n    .section-summary {\n      flex: 1;\n      min-width: 0;\n      overflow: hidden;\n      white-space: nowrap;\n      text-overflow: ellipsis;\n      color: ",
        ";\n      font-size: 13px;\n    }\n    .section-chevron {\n      flex: none;\n      margin-left: auto;\n      color: ",
        ";\n      font-size: 22px;\n      transition: transform 0.2s;\n    }\n    &:hover .section-title {\n      color: ",
        ";\n    }\n  }\n  .section.open .section-chevron {\n    transform: rotate(180deg);\n  }\n  .section-body {\n    padding: 6px 14px 14px;\n  }\n  /* A small heading inside a section, over a list such as a group's members. */\n  .section-label {\n    margin: 4px 0 10px;\n    font-size: 13px;\n    font-weight: 600;\n    color: ",
        ";\n  }\n"]);
      return s = function() {
        return e
      },
        e
    }
    function l() {
      var e = (0, r.Z)(["\n  .undo-bar,\n  .start-over-btn {\n    font-size: 14px;\n    color: ",
        ";\n  }\n  .undo-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    margin-bottom: 16px;\n    padding: 10px 16px;\n    border: 1px solid ",
        ";\n    border-radius: 8px;\n    font-weight: 400;\n    button {\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      gap: 4px;\n      padding: 4px 8px;\n      border: none;\n      border-radius: 6px;\n      background: none;\n      font-size: 14px;\n      color: ",
        ";\n      &:hover {\n        background-color: ",
        ";\n      }\n    }\n  }\n  .start-over-btn {\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    padding: 6px 10px;\n    border: 1px solid ",
        ";\n    border-radius: 6px;\n    background: none;\n    font-weight: 600;\n    &:hover {\n      background-color: ",
        ";\n    }\n  }\n"]);
      return l = function() {
        return e
      },
        e
    }
    var c = (0, a.css)(s(), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.colors.background2
    }), (function(e) {
      return (0, o.m4)(e.theme.colors.font, .05)
    }), (function(e) {
      return e.theme.colors.font
    }), i.bP, (function(e) {
      return e.theme.colors.background3
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.font2
    })),
      u = (0, a.css)(l(), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return (0, o.m4)(e.theme.colors.border, .5)
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return (0, o.m4)(e.theme.colors.border, .5)
      }))
  },
  506512: function(e, n, t) {
    t.d(n, {
      w: function() {
        return i
      }
    });
    var r = t(785893),
      o = t(670825),
      a = t(239396),
      i = function() {
        return (0, r.jsx)("div", {
          className: "skeleton",
          "aria-hidden": "true",
          children: [62, 84, 48].map((function(e) {
            return (0, r.jsxs)("div", {
              className: "skeleton-row",
              children: [(0, r.jsx)("span", {
                className: "skeleton-avatar"
              }), (0, r.jsxs)("span", {
                className: "skeleton-lines",
                children: [(0, r.jsx)("span", {
                  style: {
                    width: "22%"
                  }
                }), (0, r.jsx)("span", {
                  style: {
                    width: "".concat(e, "%")
                  }
                })]
              })]
            }, e)
          }))
        })
      };
    n.Z = function() {
      return o.L2 ? null : (0, r.jsxs)(a.Zo, {
        "aria-hidden": "true",
        children: [(0, r.jsx)("div", {
          className: "heading-space"
        }), (0, r.jsxs)(a.kx, {
          children: [(0, r.jsx)("div", {
            className: "box-space"
          }), (0, r.jsx)(i, {})]
        })]
      })
    }
  },
  239396: function(e, n, t) {
    t.d(n, {
      IJ: function() {
        return k
      },
      IT: function() {
        return y
      },
      Zo: function() {
        return C
      },
      kx: function() {
        return j
      }
    });
    var r = t(307297),
      o = t(68777),
      a = t(280146),
      i = t(779558),
      s = t(496887);
    function l() {
      var e = (0, r.Z)(["\n  ",
        "\n  margin: 32px 0;\n  .comments-head {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    h2 {\n      margin: 0;\n    }\n  }\n  .count {\n    padding: 2px 10px;\n    border-radius: 12px;\n    background: ",
        ";\n    font-size: 13px;\n    font-weight: 700;\n    line-height: 1.4;\n    color: ", ";\n  }\n"]);
      return l = function() {
        return e
      },
        e
    }
    function c() {
      var e = (0, r.Z)(["\n    padding: 16px 16px 14px;\n  "]);
      return c = function() {
        return e
      },
        e
    }
    function u() {
      var e = (0, r.Z)(["\n      gap: 12px;\n    "]);
      return u = function() {
        return e
      },
        e
    }
    function d() {
      var e = (0, r.Z)(["\n      margin-left: 52px;\n    "]);
      return d = function() {
        return e
      },
        e
    }
    function b() {
      var e = (0, r.Z)(["\n      padding-left: 0;\n    "]);
      return b = function() {
        return e
      },
        e
    }
    function p() {
      var e = (0, r.Z)(["\n      display: none;\n    "]);
      return p = function() {
        return e
      },
        e
    }
    function h() {
      var e = (0, r.Z)(["\n  width: 100%;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid ", ";\n  background: ",
        ";\n  ", "\n  .composer {\n    display: flex;\n    align-items: flex-start;\n    gap: 14px;\n    ",
        "\n  }\n  .avatar {\n    margin-top: 3px;\n    background: ",
        ";\n  }\n  .field {\n    flex: 1;\n    min-width: 0;\n    border: 1px solid ",
        ";\n    border-radius: 14px;\n    background: ",
        ";\n    transition: border-color 0.15s, box-shadow 0.15s;\n    &:focus-within {\n      border-color: ",
        ";\n      box-shadow: 0 0 0 4px ", ";\n    }\n  }\n  &.error .field {\n    border-color: ",
        ";\n  }\n  textarea {\n    display: block;\n    width: 100%;\n    /* One line until it is opened: 24 px of text and 10 px above and below. */\n    height: 44px;\n    padding: 10px 14px;\n    border: 0;\n    outline: none;\n    border-radius: 14px;\n    background: transparent;\n    font-family: inherit;\n    /* 16 px: anything smaller makes iOS zoom the page on focus. */\n    font-size: 16px;\n    line-height: 24px;\n    color: ",
        ";\n    resize: none;\n    &::placeholder {\n      color: ",
        ";\n    }\n  }\n  /* Closed, the box is one line: a long question is cut short, not wrapped out of sight. */\n  &:not(.open) textarea {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    &::placeholder {\n      overflow: hidden;\n      white-space: nowrap;\n      text-overflow: ellipsis;\n    }\n  }\n  .field-foot {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n    padding: 4px 8px 8px 14px;\n  }\n  .field-buttons {\n    display: flex;\n    gap: 8px;\n  }\n  .counter {\n    font-size: 12px;\n    font-variant-numeric: tabular-nums;\n    color: ",
        ";\n    &.near {\n      font-weight: 700;\n      color: ",
        ";\n    }\n  }\n  .field-error {\n    margin: 6px 0 0 54px;\n    font-size: 13px;\n    color: ", ";\n    ",
        "\n  }\n  .prompts {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    height: 32px;\n    margin-top: 12px;\n    padding-left: 54px;\n    overflow-x: auto;\n    scrollbar-width: none;\n    &::-webkit-scrollbar {\n      display: none;\n    }\n    ",
        "\n  }\n  .prompt {\n    flex: 0 0 auto;\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    height: 32px;\n    padding: 0 12px;\n    border: 1px solid ",
        ";\n    border-radius: 16px;\n    background: ",
        ";\n    font-family: inherit;\n    font-size: 13px;\n    font-weight: 600;\n    color: ",
        ";\n    white-space: nowrap;\n    cursor: pointer;\n    transition: border-color 0.15s, color 0.15s, background 0.15s;\n    i {\n      font-size: 16px;\n    }\n    &:hover {\n      border-color: ",
        ";\n      color: ", ";\n    }\n    &.active {\n      border-color: ", ";\n      background: ",
        ";\n      color: ", ";\n    }\n    &:focus-visible {\n      outline: 2px solid ",
        ";\n      outline-offset: 2px;\n    }\n  }\n  .sign-in {\n    flex: 0 0 auto;\n    display: inline-flex;\n    align-items: center;\n    gap: 5px;\n    margin-left: auto;\n    padding-left: 8px;\n    font-size: 13px;\n    color: ",
        ";\n    white-space: nowrap;\n    i {\n      font-size: 15px;\n    }\n    /* On a phone the row of prompts scrolls sideways, and a tap on the box says the same. */\n    ",
        "\n  }\n"]);
      return h = function() {
        return e
      },
        e
    }
    function m() {
      var e = (0, r.Z)(["\n      gap: 12px;\n      padding: 0 16px;\n    "]);
      return m = function() {
        return e
      },
        e
    }
    function x() {
      var e = (0, r.Z)(["\n  margin-top: 16px;\n  overflow: hidden;\n  border: 1px solid ",
        ";\n  border-radius: 16px;\n  background: ", ";\n  box-shadow: ",
        ";\n  .comment-wrapper + .comment-wrapper {\n    border-top: 1px solid ",
        ";\n  }\n\n  .skeleton-row {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    height: 76px;\n    padding: 0 24px;\n    ",
        "\n    & + .skeleton-row {\n      border-top: 1px solid ",
        ";\n    }\n  }\n  .skeleton-avatar {\n    flex: 0 0 auto;\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    ",
        "\n  }\n  .skeleton-lines {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    span {\n      height: 12px;\n      border-radius: 6px;\n      ",
        "\n    }\n  }\n\n  .no-comment {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    padding: 36px 24px 40px;\n    font-size: 15px;\n    text-align: center;\n    color: ",
        ";\n    b {\n      font-size: 17px;\n      color: ",
        ";\n    }\n  }\n  .no-comment-icon {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 56px;\n    height: 56px;\n    margin-bottom: 10px;\n    border-radius: 50%;\n    background: ",
        ";\n    font-size: 26px;\n    color: ",
        ";\n  }\n  .comment-error {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    justify-content: center;\n    gap: 12px;\n    padding: 32px 24px;\n    font-size: 15px;\n    color: ",
        ";\n  }\n  .more-row {\n    display: flex;\n    justify-content: center;\n    padding: 14px 16px;\n    border-top: 1px solid ",
        ";\n  }\n  .load-more,\n  .retry {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    height: 40px;\n    padding: 0 18px;\n    border: 1px solid ",
        ";\n    border-radius: 20px;\n    background: ",
        ";\n    font-family: inherit;\n    font-size: 14px;\n    font-weight: 600;\n    color: ",
        ";\n    cursor: pointer;\n    transition: border-color 0.15s, color 0.15s;\n    i {\n      font-size: 18px;\n    }\n    &:hover:not(:disabled) {\n      border-color: ",
        ";\n      color: ", ";\n    }\n    &:disabled {\n      cursor: default;\n      color: ",
        ";\n    }\n    &:focus-visible {\n      outline: 2px solid ",
        ";\n      outline-offset: 2px;\n    }\n  }\n  .left {\n    padding: 1px 8px;\n    border-radius: 10px;\n    background: ",
        ";\n    font-size: 12px;\n    color: ", ";\n  }\n"]);
      return x = function() {
        return e
      },
        e
    }
    function f() {
      var e = (0, r.Z)(["\n      height: ", "px;\n    "]);
      return f = function() {
        return e
      },
        e
    }
    function g() {
      var e = (0, r.Z)(["\n      height: ", "px;\n    "]);
      return g = function() {
        return e
      },
        e
    }
    function v() {
      var e = (0, r.Z)(["\n      height: 121px;\n    "]);
      return v = function() {
        return e
      },
        e
    }
    function w() {
      var e = (0, r.Z)(["\n  .heading-space {\n    height: ", "px;\n    ", "\n    ",
        "\n  }\n  .box-space {\n    height: 127px;\n    border-bottom: 1px solid ", ";\n    background: ", ";\n    ",
        "\n  }\n"]);
      return w = function() {
        return e
      },
        e
    }
    var k = o.default.div.withConfig({
      componentId: "sc-1b9737cb-0"
    })(l(), (0, a.SC)(1500), (function(e) {
      return (0, i.m4)(e.theme.colors.blue, .1)
    }), (function(e) {
      return e.theme.colors.blue
    })),
      y = o.default.div.withConfig({
        componentId: "sc-1b9737cb-1"
      })(h(), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.background3, .45)
      }), s.BC.phone(c()), s.BC.phone(u()), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.blue, .6)
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.blue, .1)
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.red, .6)
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.orange
      }), (function(e) {
        return e.theme.colors.red
      }), s.BC.phone(d()), s.BC.phone(b()), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.borderDark
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.blue, .5)
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.blue, .08)
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.font3
      }), s.BC.phone(p())),
      j = o.default.div.withConfig({
        componentId: "sc-1b9737cb-2"
      })(x(), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return e.theme.shadows.short
      }), (function(e) {
        return e.theme.colors.borderLight
      }), s.BC.phone(m()), (function(e) {
        return e.theme.colors.borderLight
      }), a.XI, a.XI, (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.blue, .08)
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.red
      }), (function(e) {
        return e.theme.colors.borderLight
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.font3
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.background3
      }), (function(e) {
        return e.theme.colors.font2
      })),
      C = (0, o.default)(k).withConfig({
        componentId: "sc-1b9737cb-3"
      })(w(), 26.25, s.BC.phone(f(), 23.75), s.BC.mini(g(), 22.5), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return (0, i.m4)(e.theme.colors.background3, .45)
      }), s.BC.phone(v()))
  },
  877650: function(e, n, t) {
    t.d(n, {
      Z: function() {
        return Rn
      }
    });
    var r = t(180342),
      o = t(785893),
      a = t(667294),
      i = t(505152),
      s = t.n(i),
      l = t(741664),
      c = t.n(l),
      u = t(811163),
      d = t(278561),
      b = t(10253),
      p = t(294184),
      h = t.n(p),
      m = t(886810),
      x = JSON.parse('[{"label":"Family tree","tabs":[["family-tree-maker","Family Tree Maker","bx-sitemap"],["family-tree-with-photos","With Photos","bx-photo-album"],["blank-family-tree","Blank Printable","bx-printer"]]},{"label":"Birth charts","tabs":[["birth-chart-calculator","Birth Chart","bx-planet"],["synastry-chart","Synastry","bx-heart"],["composite-chart-calculator","Composite","bx-git-merge"],["astrocartography-map","Astro Map","bx-world"],["relocation-chart","Relocation","bx-target-lock"],["bazi-calculator","BaZi","bx-columns"]]},{"label":"Chinese zodiac","tabs":[["chinese-zodiac-calculator","Calculator","bx-calculator"],["chinese-zodiac-compatibility","Compatibility","bx-heart"],["chinese-zodiac-element-calculator","Element","bx-leaf"],["chinese-zodiac-chart","Year chart","bx-table"],["chinese-zodiac-2027","2027","bx-calendar-star"]]},{"label":"Chinese gender","tabs":[["chinese-gender-calendar","Gender calendar","bx-calendar-heart"],["chinese-gender-chart","Gender chart","bx-grid-alt"],["lunar-age-calculator","Lunar age","bx-moon"]]},{"label":"Family relationships","tabs":[["cousin-chart","Cousin Chart","bx-grid-alt"],["cousin-calculator","Cousin Calculator","bx-calculator"],["family-relationship-calculator","Relationship Calculator","bx-git-repo-forked"]]},{"label":"Vedic astrology","tabs":[["vedic-astrology-calculator","Kundli chart","bx-grid-alt"],["nakshatra-calculator","Nakshatra","bx-moon"],["dasha-calculator","Dasha","bx-time-five"]]},{"label":"Planetary hours","tabs":[["planetary-hours-today","Today","bx-time-five"],["planetary-hours-calculator","Calculator","bx-calendar"]]},{"label":"Undertale and Deltarune text boxes","tabs":[["undertale-text-box-generator","Undertale","bx-message-square-detail"],["deltarune-text-box-generator","Deltarune","bx-heart"]]},{"label":"3D model converters","tabs":[["step-to-stl","STEP to STL","bx-cube"],["3mf-to-stl","3MF to STL","bx-layer"],["obj-to-stl","OBJ to STL","bx-shape-polygon"],["glb-to-stl","GLB to STL","bx-package"],["stl-to-3mf","STL to 3MF","bx-transfer"],["image-to-stl","Image to STL","bx-image"],["lithophane-maker","Lithophane","bx-sun"]]},{"label":"Savings challenges","tabs":[["savings-challenge","Savings Challenge","bx-wallet"],["52-week-savings-challenge","52 Week","bx-calendar-week"],["100-envelope-challenge","100 Envelopes","bx-envelope"]]},{"label":"Military time","tabs":[["military-time-converter","Military Time","bx-time-five"],["zulu-time-converter","Zulu Time","bx-world"],["dtg-converter","DTG","bx-message-square-detail"],["julian-date-converter","Julian Date","bx-calendar"]]},{"label":"Military fitness tests","tabs":[["aft-calculator","Army AFT","bx-body"],["air-force-pt-calculator","Air Force PT","bx-run"],["navy-prt-calculator","Navy PRT","bx-water"],["marine-pft-calculator","Marine PFT","bx-shield"],["army-body-fat-calculator","Army Body Fat","bx-ruler"]]},{"label":"Minecraft coordinates","tabs":[["nether-portal-calculator","Nether Portal","bx-transfer"],["minecraft-chunk-finder","Chunk Finder","bx-grid-alt"],["slime-chunk-finder","Slime Chunks","bx-grid"]]},{"label":"Minecraft art","tabs":[["minecraft-pixel-art-generator","Pixel Art","bx-grid-alt"],["minecraft-map-art-generator","Map Art","bx-map-alt"],["minecraft-pixel-art-heart","Pixel Heart","bx-heart"]]},{"label":"Minecraft text","tabs":[["minecraft-font-generator","Font Generator","bx-font"],["minecraft-title-generator","Title Generator","bx-cube"]]},{"label":"Season simulators","tabs":[["hunger-games-simulator","Hunger Games","bx-target-lock"],["drag-race-simulator","Drag Race","bxs-crown"],["squid-game-simulator","Squid Game","bx-shape-triangle"],["love-island-simulator","Love Island","bxs-heart"],["survivor-simulator","Survivor","bxs-hot"],["big-brother-simulator","Big Brother","bxs-home-heart"],["traitors-simulator","Traitors","bxs-mask"]]},{"label":"Hacker screens","tabs":[["hacker-typer","Hacker typer","bx-code-alt"],["fake-hacker-screen","Hacker screen","bx-desktop"]]},{"label":"Game names","tabs":[["game-name-generator","Any game","bx-joystick"],["free-fire-stylish-name","Free Fire","bxs-hot"],["pubg-stylish-name","PUBG Mobile","bx-target-lock"],["bgmi-stylish-name","BGMI","bx-flag"],["mobile-legends-stylish-name","Mobile Legends","bx-shield-quarter"],["cod-mobile-name-generator","CoD Mobile","bx-crosshair"],["roblox-username-generator","Roblox","bx-cube-alt"],["fortnite-name-generator","Fortnite","bx-building-house"],["valorant-name-generator","Valorant","bx-radar"],["cs2-name-generator","CS2","bx-bomb"]]},{"label":"Stencils","tabs":[["stencil-maker","Stencil Maker","bx-cut"],["letter-stencil-generator","Letter Stencils","bx-font"],["image-to-stencil","Image to Stencil","bx-image"]]},{"label":"Naruto hand signs","tabs":[["naruto-hand-signs","Hand Signs Chart","bx-grid-alt"],["jutsu-hand-signs","Jutsu List","bx-list-ol"]]},{"label":"Robux","tabs":[["robux-to-usd","Robux to USD","bx-dollar-circle"],["roblox-tax-calculator","Tax Calculator","bx-calculator"],["roblox-devex-calculator","DevEx","bx-wallet"]]},{"label":"Roblox clothing","tabs":[["roblox-clothing-template","Outfit","bx-category"],["roblox-shirt-template","Shirt","bx-body"],["roblox-pants-template","Pants","bx-walk"],["roblox-t-shirt-template","T-Shirt","bx-shape-square"],["roblox-clothing-tester","Tester","bx-check-shield"]]},{"label":"Lottery","tabs":[["lottery-simulator","Lottery","bx-shuffle"],["powerball-simulator","Powerball","bx-radio-circle-marked"],["mega-millions-simulator","Mega Millions","bx-dollar-circle"],["euromillions-simulator","EuroMillions","bx-euro"],["lottery-number-generator","Number Generator","bx-hash"]]},{"label":"Basketball","tabs":[["basketball-scoreboard","Scoreboard","bx-tv"],["basketball-shot-clock","Shot Clock","bx-stopwatch"],["basketball-timer","Game Timer","bx-time-five"],["basketball-stat-tracker","Stat Tracker","bx-bar-chart-alt-2"],["basketball-score-sheet","Score Sheet","bx-spreadsheet"],["basketball-shot-chart","Shot Chart","bx-target-lock"]]},{"label":"Padel and tennis","tabs":[["padel-scoreboard","Padel","bx-tv"],["tennis-scoreboard","Tennis","bx-trophy"]]},{"label":"Pickleball","tabs":[["pickleball-scoreboard","Scoreboard","bx-tv"],["pickleball-score-keeper","Score Keeper","bx-list-ul"]]},{"label":"Sticker makers","tabs":[["whatsapp-sticker-maker","WhatsApp","bxl-whatsapp"],["telegram-sticker-maker","Telegram","bxl-telegram"],["discord-sticker-maker","Discord","bxl-discord"],["gif-to-sticker","GIF to Sticker","bx-transfer"]]},{"label":"Bible timeline","tabs":[["bible-timeline","Timeline","bx-book-open"],["kings-of-israel-and-judah-timeline","Kings","bx-crown"],["bible-timeline-chart","Poster","bx-printer"]]},{"label":"Bible games","tabs":[["bible-trivia","Trivia","bx-help-circle"],["books-of-the-bible-quiz","Books Quiz","bx-list-check"],["books-of-the-bible-game","Order Game","bx-library"]]},{"label":"D&D tokens","tabs":[["dnd-token-maker","Token Maker","bx-shield-quarter"],["vtt-token-maker","VTT Tokens","bx-grid-alt"],["roll20-token-maker","Roll20","bx-dice-5"],["dnd-token-borders","Borders","bx-circle"]]},{"label":"Prayer timers","tabs":[["prayer-timer","Prayer Timer","bx-timer"],["lectio-divina-timer","Lectio Divina","bx-book-reader"],["centering-prayer-timer","Centering Prayer","bx-circle"],["hour-of-prayer-timer","Hour of Prayer","bx-time"]]},{"label":"Rosary","tabs":[["online-rosary","Online Rosary","bx-loader-circle"],["rosary-mysteries-today","Mysteries Today","bx-calendar-star"]]},{"label":"Drill & screw sizes","tabs":[["drill-bit-size-chart","Drill Bits","bx-ruler"],["screw-size-chart","Screws","bx-wrench"],["tap-drill-chart","Tap Drills","bx-cog"]]},{"label":"Ring size","tabs":[["ring-sizer","Ring Sizer","bx-target-lock"],["ring-sizer-printable","Printable","bx-printer"],["ring-size-chart","Size Chart","bx-table"],["ring-size-converter","Converter","bx-transfer"],["ring-size-calculator","Calculator","bx-calculator"]]},{"label":"Diamond size","tabs":[["diamond-size-on-finger","On Finger","bx-diamond"],["diamond-size-chart","Size Chart","bx-table"],["carat-to-mm-converter","Carat to MM","bx-right-arrow-alt"],["mm-to-carat","MM to Carat","bx-left-arrow-alt"]]},{"label":"Watch size","tabs":[["watch-size-for-wrist","For My Wrist","bx-ruler"],["watch-size-calculator","Calculator","bx-calculator"],["lug-to-lug-calculator","Lug to Lug","bx-move-vertical"]]},{"label":"Shoe Lacing","tabs":[["shoe-lacing-styles","Lacing Styles","bx-grid-alt"],["how-to-lace-shoes","How to Lace","bx-list-ol"],["shoelace-length-calculator","Length Calculator","bx-calculator"],["shoelace-length-chart","Length Chart","bx-table"],["heel-lock-lacing","Heel Lock","bx-lock-alt"]]},{"label":"Baseball bats","tabs":[["baseball-bat-size-calculator","Calculator","bx-calculator"],["baseball-bat-size-chart","Size Chart","bx-grid-alt"],["youth-baseball-bat-size-chart","By Age","bx-calendar"],["bat-drop-calculator","Bat Drop","bx-ruler"],["fastpitch-bat-size-chart","Fastpitch","bx-baseball"]]},{"label":"Garden planning","tabs":[["vegetable-garden-planner","Garden Planner","bx-grid-alt"],["raised-bed-garden-planner","Raised Bed","bx-grid"],["companion-planting-chart","Companion Chart","bx-table"],["last-frost-date-by-zip-code","Frost Dates","bx-cloud-snow"],["usda-hardiness-zone-map","Zone Map","bx-map-alt"]]},{"label":"Pose tools","tabs":[["pose-maker","Pose Maker","bx-body"],["pose-reference","Pose Reference","bx-images"],["gesture-drawing","Gesture Drawing","bx-timer"]]},{"label":"JSON tools","tabs":[["json-formatter","JSON Formatter","bx-code-curly"],["json-validator","JSON Validator","bx-check-circle"],["json-tree-viewer","JSON Tree Viewer","bx-sitemap"],["json-diff","JSON Diff","bx-git-compare"]]},{"label":"Code formatters","tabs":[["html-formatter","HTML Formatter","bxl-html5"],["css-formatter","CSS Formatter","bxl-css3"],["javascript-formatter","JavaScript Formatter","bxl-javascript"]]},{"label":"Code minifiers","tabs":[["html-minifier","HTML Minifier","bxl-html5"],["css-minifier","CSS Minifier","bxl-css3"],["javascript-minifier","JavaScript Minifier","bxl-javascript"]]},{"label":"Encoders and decoders","tabs":[["base64-encoder-decoder","Base64","bx-code-alt"],["html-encoder-decoder","HTML","bxl-html5"],["url-encoder-decoder","URL","bx-link"],["jwt-encoder-decoder","JWT","bx-key"]],"cross":"JWT is a security tool, but it is decoded with the same steps as the others."},{"label":"Hash generators","tabs":[["md5-encrypt-decrypt","MD5","bx-hash"],["sha1-encrypt-decrypt","SHA-1","bx-hash"],["sha224-encrypt-decrypt","SHA-224","bx-hash"],["sha256-encrypt-decrypt","SHA-256","bx-hash"],["sha384-encrypt-decrypt","SHA-384","bx-hash"],["sha512-encrypt-decrypt","SHA-512","bx-hash"],["sha3-generator","SHA-3","bx-hash"],["bcrypt-generator","Bcrypt","bx-lock-alt"],["ntlm-hash-generator","NTLM","bxl-windows"],["hash-identifier","Identifier","bx-search-alt"]]},{"label":"PDF tools","tabs":[["pdf-editor","Editor","bx-edit"],["pdf-merger","Merger","bx-git-merge"],["pdf-splitter","Splitter","bx-cut"],["pdf-compressor","Compressor","bx-collapse"],["sign-pdf","Sign","bx-pen"],["fill-pdf-form","Fill Form","bx-list-check"],["whiteout-pdf","Whiteout","bx-eraser"],["redact-pdf","Redact","bx-hide"],["add-text-to-pdf","Add Text","bx-text"],["document-scanner","Scanner","bx-scan"]]},{"label":"PDF size limits","tabs":[["compress-pdf-to-50kb","50 KB","bx-collapse"],["compress-pdf-to-100kb","100 KB","bx-collapse"],["compress-pdf-to-200kb","200 KB","bx-collapse"],["compress-pdf-to-500kb","500 KB","bx-collapse"],["jpg-to-pdf-100kb","JPG to PDF","bx-images"]]},{"label":"Comics and ebooks","tabs":[["comic-reader","Reader","bx-book-reader"],["cbz-to-pdf","Converter","bx-transfer"],["pdf-to-epub-converter","PDF to EPUB","bx-book"]]},{"label":"Life simulations","tabs":[["game-of-life-simulator","Game of Life","bx-grid"],["particle-life-simulator","Particle Life","bx-atom"],["falling-sand-simulator","Falling Sand","bx-hourglass"]]},{"label":"Instagram generators","tabs":[["instagram-post-generator","Post","bx-image-alt"],["instagram-feed-generator","Feed","bx-home"],["instagram-story-generator","Story","bx-images"],["instagram-reel-generator","Reel","bx-movie-play"],["instagram-live-generator","Live","bx-broadcast"],["instagram-dm-generator","DM","bx-send"],["instagram-notes-generator","Notes","bx-note"],["instagram-comment-generator","Comment","bx-comment"],["instagram-profile-generator","Profile","bx-user-circle"],["instagram-call-screen-generator","Call","bx-phone-call"]]},{"label":"Instagram utilities","tabs":[["instagram-photo-downloader","Photo Downloader","bx-download"],["instagram-unfollowers","Unfollowers","bx-user-minus"]]},{"label":"TikTok generators","tabs":[["tiktok-post-generator","Video","bx-video"],["tiktok-live-generator","Live","bx-broadcast"],["tiktok-profile-generator","Profile","bx-user-circle"],["tiktok-dm-generator","DM","bx-send"],["tiktok-comment-generator","Comment","bx-comment"]]},{"label":"YouTube tools","tabs":[["youtube-video-page-generator","Video Page","bx-play-circle"],["youtube-shorts-generator","Shorts","bx-mobile"],["youtube-channel-generator","Channel","bx-user-circle"],["youtube-comment-generator","Comment","bx-comment"],["youtube-thumbnail-preview","Thumbnail Preview","bx-image"]]},{"label":"Facebook generators","tabs":[["facebook-post-generator","Post","bx-news"],["facebook-story-generator","Story","bx-images"],["facebook-comment-generator","Comment","bx-comment"],["messenger-chat-generator","Messenger","bxl-messenger"]]},{"label":"WhatsApp generators","tabs":[["whatsapp-chat-generator","Chat","bx-chat"],["whatsapp-status-generator","Status","bx-loader-circle"],["whatsapp-call-screen-generator","Call","bx-phone-call"]]},{"label":"X (Twitter) tools","tabs":[["tweet-generator","Tweet","bxl-twitter"],["twitter-dm-generator","DM","bx-send"],["tweet-to-image-converter","Tweet to Image","bx-image"],["twitter-ad-revenue-generator","Ad Revenue","bx-dollar"]]},{"label":"Snapchat generators","tabs":[["snapchat-chat-generator","Chat","bx-chat"],["snapchat-caption-maker","Caption","bx-text"]]},{"label":"Apple generators","tabs":[["imessage-chat-generator","iMessage","bx-message-rounded"],["facetime-call-screen-generator","FaceTime","bx-phone-call"],["iphone-call-screen-generator","Phone Call","bx-phone"],["iphone-call-history-generator","Call History","bx-history"],["iphone-notes-app-generator","iPhone Notes","bx-notepad"],["fake-notification-generator","Notification","bx-bell"]]},{"label":"Threads, Bluesky, LinkedIn, Reddit and Pinterest posts","tabs":[["threads-post-generator","Threads","bx-at"],["bluesky-post-generator","Bluesky","bx-cloud"],["linkedin-post-generator","LinkedIn","bxl-linkedin"],["reddit-post-generator","Reddit","bxl-reddit"],["pinterest-post-generator","Pinterest","bxl-pinterest"]]},{"label":"Chat generators","tabs":[["fake-chat-generator","Fake Chat","bx-chat"],["telegram-chat-generator","Telegram","bxl-telegram"],["android-text-message-generator","Android SMS","bxl-android"],["teams-chat-generator","Teams","bxl-microsoft-teams"],["chatgpt-conversation-generator","ChatGPT","bx-bot"]]},{"label":"Discord generators","tabs":[["discord-message-generator","Message","bxl-discord"],["discord-dm-generator","DM","bx-send"],["discord-profile-generator","Profile","bx-user-circle"],["discord-call-screen-generator","Call","bx-phone-call"]]},{"label":"Discord text","tabs":[["discord-colored-text-generator","Colored Text","bx-palette"],["discord-timestamp-generator","Timestamp","bx-time-five"]]},{"label":"SpongeBob makers","tabs":[["spongebob-time-card","Time Card","bx-time-five"],["spongebob-font-generator","Font Generator","bx-font"]]},{"label":"Thumbnail grabbers","tabs":[["youtube-thumbnail-grabber","YouTube Thumbnail","bxl-youtube"],["vimeo-thumbnail-grabber","Vimeo Thumbnail","bxl-vimeo"]]},{"label":"Lyrics and album art","tabs":[["lyrics-card-generator","Lyrics Card","bx-music"],["album-cover-maker","Album Cover","bx-album"],["album-chart-maker","Album Chart","bx-grid-alt"]]},{"label":"Audio to video","tabs":[["lyrics-video-maker","Lyrics Video","bx-movie-play"],["music-visualizer","Visualizer","bx-equalizer"],["mp3-to-mp4","MP3 to MP4","bx-video"]]},{"label":"Song effects","tabs":[["slowed-and-reverb-generator","Slowed + Reverb","bx-album"],["nightcore-maker","Nightcore","bx-fast-forward"],["8d-audio-converter","8D Audio","bx-headphone"],["bass-booster-online","Bass Booster","bx-speaker"]]},{"label":"Pitch and tempo","tabs":[["pitch-changer","Pitch Changer","bx-slider-alt"],["key-changer","Key Changer","bx-key"],["audio-speed-changer","Speed Changer","bx-tachometer"],["slow-down-audio","Slow Down","bx-time-five"]]},{"label":"Beat making","tabs":[["drum-machine","Drum Machine","bx-grid-alt"],["beat-maker","Beat Maker","bx-music"]]},{"label":"Tempo & key","tabs":[["bpm-finder","BPM Finder","bx-pulse"],["song-key-finder","Song Key","bx-music"],["tap-tempo","Tap Tempo","bx-time-five"],["camelot-wheel","Camelot Wheel","bx-radio-circle-marked"]]},{"label":"Vocal separation","tabs":[["acapella-extractor","Acapella","bx-microphone"],["vocal-remover-online","Vocal Remover","bx-music"],["stem-splitter","Stem Splitter","bx-slider-alt"]]},{"label":"Audio to MIDI","tabs":[["audio-to-midi","Audio to MIDI","bx-music"],["mp3-to-midi","MP3 to MIDI","bx-file"],["voice-to-midi","Voice to MIDI","bx-microphone"]]},{"label":"MIDI files","tabs":[["midi-to-mp3","MIDI to MP3","bx-music"],["midi-to-wav","MIDI to WAV","bx-file"],["midi-player-online","MIDI Player","bx-play-circle"],["midi-file-viewer","MIDI Viewer","bx-list-ul"]]},{"label":"Engine sounds","tabs":[["engine-sound-simulator","Engines","bx-tachometer"],["f1-engine-sound-simulator","F1","bx-flag"],["exhaust-sound-simulator","Exhaust","bx-wind"],["motorcycle-engine-sound-simulator","Motorcycle","bx-cycling"],["harley-sound-simulator","Harley","bx-bolt-circle"]]},{"label":"Cut and join audio","tabs":[["audio-cutter","Audio Cutter","bx-cut"],["mp3-cutter","MP3 Cutter","bx-file"],["audio-joiner","Audio Joiner","bx-merge"]]},{"label":"Ringtones","tabs":[["iphone-ringtone-maker","Ringtone Maker","bx-music"],["mp3-to-m4r","MP3 to M4R","bx-transfer"],["video-to-ringtone","Video to Ringtone","bx-video"]]},{"label":"Voice and singing","tabs":[["reverse-audio","Reverse Audio","bx-rewind"],["reverse-singing","Reverse Singing","bx-microphone"],["vocal-range-test","Vocal Range","bx-line-chart"]]},{"label":"Ear training","tabs":[["perfect-pitch-test","Perfect Pitch","bx-music"],["tone-deaf-test","Tone Deaf Test","bx-equalizer"],["ear-training","Ear Training","bx-headphone"]]},{"label":"K-pop","tabs":[["line-distribution-maker","Line Distribution","bx-user-voice"],["bias-sorter","Bias Sorter","bx-heart"],["photocard-maker","Photocard","bx-id-card"],["kpop-photobooth","Photobooth","bx-camera"]]},{"label":"Signature tools","tabs":[["signature-generator","Signature Generator","bx-pen"],["photo-to-signature","Photo to Signature","bx-camera"],["scan-signature-online","Scan Signature","bx-scan"],["signature-resizer","Signature Resizer","bx-crop"],["thumb-impression-resize","Thumb Impression","bx-fingerprint"]]},{"label":"Instagram profile pictures","tabs":[["instagram-profile-picture-maker","Instagram PFP","bx-user-circle"],["instagram-highlight-covers","Highlight Covers","bx-star"],["instagram-grid-maker","Instagram Grid","bx-grid"]]},{"label":"Photo collages","tabs":[["photo-dump-maker","Photo Dump","bx-photo-album"],["year-in-review-maker","Year in Review","bx-calendar-star"],["polaroid-maker","Polaroid","bx-image"],["print-polaroid-pictures","Print Polaroids","bx-printer"]]},{"label":"Vision boards","tabs":[["vision-board-maker","Maker","bx-palette"],["vision-board-template","Templates","bx-layout"],["vision-board-wallpaper","Wallpaper","bx-mobile"],["digital-vision-board","Digital","bx-desktop"]]},{"label":"Split-flap boards","tabs":[["split-flap-display","Split-flap display","bx-grid-alt"],["airport-departure-board-generator","Departure board","bxs-plane-take-off"]]},{"label":"Image colours","tabs":[["image-color-picker","Color Picker","bx-target-lock"],["image-color-extractor","Color Extractor","bx-palette"],["image-average-color-finder","Average Color","bx-adjust"]]},{"label":"Image metadata","tabs":[["image-metadata-viewer","Metadata Viewer","bx-info-circle"],["remove-metadata-from-image","Remove Metadata","bx-hide"]]},{"label":"SVG tools","tabs":[["svg-to-png-converter","SVG to PNG","bx-image"],["svg-stroke-to-fill-converter","Stroke to Fill","bx-pen"],["svg-blob-generator","SVG Blob","bx-shape-circle"],["svg-pattern-generator","SVG Pattern","bx-grid-alt"]]},{"label":"Image editing","tabs":[["image-cropper","Image Cropper","bx-crop"],["image-resizer","Image Resizer","bx-expand"],["compress-image-to-kb","Compress to KB","bx-collapse"],["photo-censor","Photo Censor","bx-low-vision"]]},{"label":"Screenshots","tabs":[["screenshot-editor","Screenshot Editor","bx-edit"],["screenshot-stitcher","Screenshot Stitcher","bx-git-merge"]]},{"label":"Image filters","tabs":[["image-filters","Image Filters","bx-slider"],["instagram-filters","Instagram Filters","bxl-instagram"],["10-year-challenge-filter","10 Year Challenge","bx-history"]]},{"label":"Colour converters","tabs":[["hex-to-rgba-converter","HEX to RGBA","bx-palette"],["rgba-to-hex-converter","RGBA to HEX","bx-palette"]]},{"label":"Colour palettes","tabs":[["color-shades-generator","Color Shades","bx-layer"],["color-mixer","Color Mixer","bx-color-fill"],["ai-color-palette-generator","AI Color Palette","bx-bulb"]]},{"label":"CSS components","tabs":[["css-loader-generator","CSS Loader","bx-loader"],["css-checkbox-generator","CSS Checkbox","bx-checkbox-checked"],["css-switch-generator","CSS Switch","bx-toggle-right"]]},{"label":"CSS effects","tabs":[["css-box-shadow-generator","Box Shadow","bx-copy"],["css-border-radius-generator","Border Radius","bx-square-rounded"],["css-glassmorphism-generator","Glassmorphism","bx-window"],["css-gradient-generator","Gradient","bx-color"],["css-clip-path-generator","Clip Path","bx-shape-polygon"],["css-triangle-generator","Triangle","bx-shape-triangle"],["css-background-pattern-generator","Pattern","bx-grid-small"],["css-text-glitch-effect-generator","Text Glitch","bx-text"]]},{"label":"Text tools","tabs":[["case-converter","Case Converter","bx-font-size"],["letter-counter","Letter Counter","bx-calculator"],["multiple-whitespace-remover","Whitespace Remover","bx-eraser"],["lorem-ipsum-generator","Lorem Ipsum","bx-paragraph"],["diff-checker","Diff Checker","bx-git-compare"]]},{"label":"Speed reading","tabs":[["speed-reader","Speed Reader","bx-fast-forward"],["reading-speed-test","Speed Test","bx-timer"],["bionic-reading-converter","Bionic Reading","bx-book-reader"]]},{"label":"Handwriting tools","tabs":[["text-to-handwriting-converter","Handwriting","bx-pen"],["handwriting-to-font-converter","Your Font","bx-font-family"],["scanned-pdf-converter","Scanned PDF","bx-scan"],["graph-paper-generator","Graph Paper","bx-grid-alt"],["handwriting-worksheet-generator","Worksheets","bx-pencil"]],"cross":"Homework handwriting: people move from the handwriting converter to the scanned look (PDF) and the practice paper (Art & Craft), 1,100 times in 90 days."},{"label":"Gift exchange","tabs":[["secret-santa-generator","Secret Santa","bx-gift"],["white-elephant-game","White Elephant","bx-dice-5"]]},{"label":"Santa","tabs":[["call-santa","Call Santa","bx-phone-call"],["letter-from-santa","Letter from Santa","bx-envelope"],["letter-to-santa","Letter to Santa","bx-pencil"],["naughty-or-nice-list-checker","Naughty or Nice","bx-list-check"]]},{"label":"Random pickers","tabs":[["list-randomizer","List Randomizer","bx-shuffle"],["random-group-generator","Random Groups","bx-group"]]},{"label":"Classroom","tabs":[["classroom-screen","Classroom Screen","bx-chalkboard"],["classroom-timer","Classroom Timer","bx-timer"],["seating-chart-maker","Seating Chart","bx-grid-alt"]]},{"label":"Maps","tabs":[["google-maps-timeline-visualizer","Maps Timeline","bx-map-alt"],["visited-countries-map","Visited Countries","bx-world"],["isometric-map-finder","Isometric Map","bx-map"]]},{"label":"Printable calendars","tabs":[["printable-calendar-generator","Printable Calendar","bx-calendar"],["life-in-weeks-calendar","Life in Weeks","bx-grid-small"]]},{"label":"New Year countdown","tabs":[["new-year-countdown","Countdown","bx-party"],["how-many-days-until-new-year","Days Left","bx-calendar-star"],["countdown-timer-obs","OBS Timer","bx-video-recording"]]},{"label":"Timetables","tabs":[["timetable-maker","Timetable Maker","bx-table"],["class-schedule-maker","Class Schedule","bxs-graduation"]]},{"label":"Steam tools","tabs":[["steam-wrapped","Steam Wrapped","bx-bar-chart-alt-2"],["steam-account-value-calculator","Account Value","bx-dollar-circle"],["steam-random-game-picker","Random Game","bx-shuffle"]]},{"label":"Pack and gacha pulls","tabs":[["pack-opening-simulator","Pack Opening","bx-package"],["gacha-simulator","Gacha Pulls","bx-star"]]},{"label":"Typing tests","tabs":[["typing-test","Typing Test","bx-text"],["wpm-test","WPM","bx-tachometer"],["typing-test-1-minute","1 Minute","bx-calendar-check"],["typing-test-5-minutes","5 Minutes","bx-time"],["typing-certificate","Certificate","bx-badge-check"],["typing-practice","Practice","bx-book-open"],["typing-games","Games","bx-joystick"],["code-typing-test","Code","bx-code-alt"]]},{"label":"Emoji Kitchen","tabs":[["emoji-kitchen","Emoji Kitchen","bx-category"],["emoji-mixer","Emoji Mixer","bx-palette"],["emoji-kitchen-game","Game","bx-joystick"]]},{"label":"Game clocks","tabs":[["chess-clock","Chess Clock","bx-timer"],["board-game-timer","Board Game Timer","bx-time-five"]]},{"label":"Party games","tabs":[["imposter-game","Imposter","bx-user-x"],["charades-generator","Charades Generator","bx-shuffle"],["charades-online","Online","bx-world"],["jeopardy-game-maker","Jeopardy","bx-grid"]]},{"label":"Rankings","tabs":[["tier-list-maker","Tier List","bx-list-ol"],["bracket-maker","Bracket","bx-git-branch"]]},{"label":"Mouse sensitivity","tabs":[["sensitivity-converter","Converter","bx-git-compare"],["edpi-calculator","eDPI","bx-bar-chart-alt-2"],["cm-360-calculator","cm/360","bx-radio-circle-marked"]]},{"label":"Word games","tabs":[["word-guess-maker","Word Guess","bx-text"],["word-groups-maker","Word Groups","bx-category"]]},{"label":"Rubik\'s Cube","tabs":[["2x2-rubiks-cube-solver","2\xd72","bx-grid-alt"],["rubiks-cube-solver","3\xd73","bx-cube"],["4x4-rubiks-cube-solver","4\xd74","bx-grid"],["5x5-rubiks-cube-solver","5\xd75","bx-grid-small"],["rubiks-cube-simulator","Simulator","bx-joystick"],["rubiks-cube-timer","Timer","bx-stopwatch"]]},{"label":"Football profiles","tabs":[["football-player-card-maker","Player Card","bx-id-card"],["football-manager-profile-generator","Manager Profile","bx-spreadsheet"],["transfermarkt-profile-generator","Transfer Profile","bx-line-chart"]]},{"label":"Football tactics","tabs":[["football-lineup-builder","Lineup Builder","bx-group"],["football-tactics-board","Tactics Board","bx-move"]]},{"label":"Draws","tabs":[["champions-league-draw-simulator","UEFA Draws","bx-trophy"],["draw-simulator","Draw Simulator","bx-shuffle"]]},{"label":"Monograms","tabs":[["monogram-maker","Monogram Maker","bx-font-family"],["circle-monogram-maker","Circle","bx-circle"],["split-monogram-maker","Split Letter","bx-minus"],["3-letter-monogram","3 Letter","bx-text"]]},{"label":"Jerseys","tabs":[["jersey-maker","Jersey maker","bx-customize"],["football-kit-creator","Football kit","bx-football"],["basketball-jersey-maker","Basketball jersey","bx-basketball"],["jersey-font-generator","Jersey Font","bx-font"],["football-shirt-font-generator","Football Shirt Font","bx-football"]]},{"label":"3D print planning","tabs":[["3d-print-cost-calculator","Cost Calculator","bx-calculator"],["gcode-viewer","G-code Viewer","bx-layer"]]},{"label":"Golf","tabs":[["golf-shot-tracer","Shot Tracer","bx-video"],["stableford-calculator","Stableford","bx-calculator"],["course-handicap-calculator","Course Handicap","bx-slider-alt"]]},{"label":"Darts","tabs":[["darts-scorer","Darts Scorer","bx-target-lock"],["cricket-darts-scorer","Cricket","bx-grid-alt"],["darts-checkout-chart","Checkouts","bx-list-ol"]]},{"label":"Codes","tabs":[["qr-code-scanner","QR Scanner","bx-scan"],["scan-qr-code-from-image","From Image","bx-image"],["qr-code-checker","QR Checker","bx-check-shield"],["wifi-qr-code-scanner","Wi-Fi QR","bx-wifi"],["barcode-scanner","Barcode Scanner","bx-barcode-reader"],["qr-code-generator","QR Generator","bx-qr"],["bulk-qr-code-generator","Bulk QR","bx-grid-alt"],["barcode-generator","Barcode Generator","bx-barcode"]]},{"label":"Pets","tabs":[["cat-translator","Cat Translator","bxs-cat"],["dog-translator","Dog Translator","bxs-dog"],["games-for-cats","Games for Cats","bx-game"]]},{"label":"Dog training","tabs":[["dog-whistle-sound","Dog Whistle","bx-broadcast"],["dog-clicker-sound","Dog Clicker","bx-pointer"]]},{"label":"ASCII art","tabs":[["image-to-ascii-art","Image to ASCII","bx-image"],["video-to-ascii-art","Video to ASCII","bx-movie-play"]]},{"label":"Height comparison","tabs":[["height-comparison","Height Comparison","bx-ruler"],["character-height-comparison","Characters","bx-face"]]},{"label":"Electronic component codes","tabs":[["resistor-color-code","Resistor Colors","bx-palette"],["smd-resistor-code","SMD Resistor","bx-square-rounded"],["capacitor-code","Capacitor","bx-pulse"]]},{"label":"Wheels and tires","tabs":[["tire-size-comparison","Tire Size","bx-ruler"],["wheel-offset-calculator","Wheel Offset","bx-move-horizontal"]]},{"label":"Roof framing","tabs":[["roof-pitch-calculator","Roof Pitch","bx-home"],["rafter-calculator","Rafter","bx-ruler"],["birdsmouth-cut-calculator","Birdsmouth","bx-cut"],["roof-pitch-to-degrees","Pitch to Degrees","bx-table"]]},{"label":"Retro camera filters","own":"views/tools/_shared/retro-camera/tabs.js","tools":["add-date-stamp-to-photo","digicam-filter","disposable-camera-filter","fisheye-filter"]},{"label":"Device tests","own":"views/tools/_shared/hardware/tabs.js","tools":["keyboard-tester","mouse-tester","controller-tester","stick-drift-test","cps-test","reaction-time-test","f1-reaction-test","mic-test","sound-test","webcam-test","dead-pixel-test","refresh-rate-test","ufo-test","fps-test","input-lag-test"],"wide":"One test per device; the component groups the row by device."},{"label":"Craft patterns","own":"views/tools/_shared/craft/tabs.js","tools":["perler-bead-pattern-maker","cross-stitch-pattern-maker","lego-mosaic-maker","pixel-art-converter","paint-by-numbers-generator","string-art-generator"]},{"label":"Achievements","own":"views/tools/_shared/achievement/tabs.js","tools":["achievement-generator","steam-achievement-generator","playstation-trophy-generator","minecraft-achievement-generator"]},{"label":"Screen time","own":"views/tools/_shared/screen-time/components.js","tools":["screen-time-generator","android-screen-time-generator"]},{"label":"Wrapped","own":"views/tools/_shared/chat-wrapped/tabs.js","tools":["instagram-wrapped","snapchat-wrapped","tiktok-wrapped","youtube-wrapped","whatsapp-wrapped","spotify-wrapped","apple-music-wrapped","netflix-wrapped","letterboxd-wrapped","strava-wrapped","github-wrapped","discord-wrapped"],"wide":"The same recap for each app; people look for their own app in the row."},{"label":"Printable puzzles","own":"views/tools/_shared/puzzle/tabs.js","tools":["word-search-generator","maze-generator"]},{"label":"Image effects","own":"views/tools/_shared/image-effects/tabs.js","tools":["halftone-generator","image-dithering","pixel-sorting"]},{"label":"Cut a video into frames or clips","tabs":[["video-to-frames","Video to Frames","bx-images"],["video-splitter","Video Splitter","bx-cut"]]},{"label":"Loop, reverse or boomerang a video","tabs":[["loop-video","Loop Video","bx-repeat"],["reverse-video","Reverse Video","bx-rewind"],["boomerang-video-maker","Boomerang","bx-transfer-alt"]]},{"label":"Live Photo and Motion Photo converters","own":"views/tools/_shared/live-to-video/tabs.js","tools":["live-photo-to-video","live-photo-to-gif","motion-photo-to-video"]},{"label":"Video to Live Photo or Motion Photo","own":"views/tools/_shared/video-clip/editor.js","tools":["video-to-live-photo","video-to-motion-photo"]},{"label":"GIF to Live Photo or Motion Photo","own":"views/tools/_shared/gif-clip/editor.js","tools":["gif-to-live-photo","gif-to-motion-photo"]},{"label":"Dice","own":"views/tools/_shared/dice/pages.js","tools":["dice-roller","dnd-dice-roller","roll-a-d20"]},{"label":"Calm timers","own":"views/tools/_shared/calm/tabs.js","tools":["meditation-timer","breathing-timer"]},{"label":"Name races","own":"views/tools/_shared/race/tabs.js","tools":["spin-the-wheel","horse-race-simulator","duck-race-simulator","claw-machine-name-picker","reindeer-race-simulator","marble-race-generator","country-marble-race"]},{"label":"HAR files","own":"views/tools/_shared/har/tabs.js","tools":["har-viewer","har-sanitizer"]},{"label":"Math simulations","own":"views/tools/_shared/math-sim/ui.js","tools":["pendulum-simulator","double-pendulum-simulator","newtons-cradle-simulator","galton-board-simulator","mandelbrot-zoom"]},{"label":"Gravity simulations","own":"views/tools/_shared/math-sim/ui.js","tools":["gravity-simulator","solar-system-simulator","projectile-motion-simulator"]},{"label":"Prime numbers","own":"views/tools/_shared/math-sim/ui.js","tools":["prime-spiral","sieve-of-eratosthenes","riemann-hypothesis-visualizer"]},{"label":"Drawing machines","own":"views/tools/_shared/math-sim/ui.js","tools":["harmonograph","spirograph"]},{"label":"Bingo cards","own":"views/tools/_shared/bingo/tabs.js","tools":["bingo-card-generator","christmas-bingo-card-generator","goals-bingo-card-maker"]},{"label":"Minecraft shapes","own":"views/tools/_shared/mc-shapes/pages.js","tools":["minecraft-circle-generator","minecraft-sphere-generator","minecraft-dome-generator","minecraft-heart"]},{"label":"Dating profiles","own":"views/tools/_shared/dating-profile/base.js","tools":["tinder-profile-generator","tinder-chat-generator","hinge-profile-generator","bumble-profile-generator"]},{"label":"Game screens","own":"views/tools/_shared/game-meme/tabs.js","tools":["gta-wasted-generator","mission-passed-generator","you-died-generator","wanted-poster-maker","one-piece-wanted-poster-maker"]},{"label":"Twitch chat","own":"views/tools/_shared/twitch-chat/look.js","tools":["twitch-chat-overlay","fake-twitch-chat-generator"]},{"label":"Paper animation","tabs":[["text-match-cut","Text match cut","bx-text"],["torn-paper-effect","Torn paper","bx-cut"],["paper-unfold-animation","Paper unfold","bx-book-open"]]},{"label":"Desktop simulators","tabs":[["windows-11-simulator","Windows 11","bx-desktop"],["windows-xp-simulator","Windows XP","bx-window"],["windows-95-simulator","Windows 95","bx-window-alt"],["macos-simulator-online","macOS","bx-laptop"],["fake-windows-update-screen","Fake update","bx-loader-circle"]]},{"label":"Stairs","tabs":[["stair-calculator","Stair calculator","bx-building-house"],["stair-stringer-calculator","Stringer layout","bx-ruler"]]},{"label":"Paving and walls","tabs":[["paver-calculator","Pavers","bx-grid-alt"],["paver-base-calculator","Base & sand","bx-layer"],["retaining-wall-calculator","Retaining wall","bx-grid-horizontal"]]},{"label":"Fence calculators","tabs":[["fence-calculator","Fence","bx-border-all"],["fence-picket-calculator","Picket spacing","bx-ruler"]]},{"label":"Feet and inches","tabs":[["feet-and-inches-calculator","Feet & Inches","bx-calculator"],["inch-fraction-calculator","Inch Fractions","bx-ruler"]]}]'),
      f = t(880505),
      g = new Map(f.flatMap((function(e) {
        return e.list.map((function(e) {
          return [e.slug, e.title]
        }))
      }))),
      v = x.filter((function(e) {
        return !e.own
      })).map((function(e) {
        return {
          label: e.label,
          tabs: e.tabs.map((function(e) {
            var n = (0, b.Z)(e, 3),
              t = n[0],
              r = n[1];
            return {
              slug: t,
              name: r,
              icon: n[2],
              title: g.get(t) || r
            }
          }))
        }
      })),
      w = new Map(v.flatMap((function(e) {
        return e.tabs.map((function(n) {
          return [n.slug, e]
        }))
      }))),
      k = function(e) {
        var n = e.slug,
          t = (0, a.useRef)(null),
          r = w.get(n);
        return (0, a.useEffect)((function() {
          var e = t.current;
          if (e) {
            var n = function() {
              var n = e.querySelector(".platform-tab.active");
              if (n && !(e.scrollWidth <= e.clientWidth)) {
                var t = n.getBoundingClientRect(),
                  r = e.getBoundingClientRect();
                e.scrollLeft += t.left - r.left - (e.clientWidth - t.width) / 2
              }
            };
            if (n(), "undefined" !== typeof ResizeObserver) {
              var r = new ResizeObserver((function() {
                return n()
              }));
              r.observe(e),
                e.querySelectorAll(".platform-tab").forEach((function(e) {
                  return r.observe(e)
                }));
              var o = function() {
                return r.disconnect()
              },
                a = setTimeout(o, 4e3);
              return e.addEventListener("pointerdown", o, {
                once: !0
              }),
                e.addEventListener("wheel", o, {
                  once: !0,
                  passive: !0
                }),
                function() {
                  clearTimeout(a),
                    o(),
                    e.removeEventListener("pointerdown", o),
                    e.removeEventListener("wheel", o)
                }
            }
          }
        }), [n]),
          r ? (0, o.jsx)(m.o, {
            className: "compact",
            "aria-label": r.label,
            ref: t,
            children: r.tabs.map((function(e) {
              var t = e.slug === n;
              return (0, o.jsx)(c(), {
                href: "/tools/".concat(e.slug),
                children: (0, o.jsxs)("a", {
                  className: h()("platform-tab", {
                    active: t
                  }),
                  title: e.title,
                  "aria-current": t ? "page" : void 0,
                  children: [(0, o.jsx)("i", {
                    className: h()("bx", e.icon),
                    "aria-hidden": "true"
                  }), (0, o.jsx)("span", {
                    children: e.name
                  })]
                })
              }, e.slug)
            }))
          }) : null
      },
      y = t(565161),
      j = t(391381),
      C = t(243626),
      S = t(626042),
      z = t(269396),
      T = t(999534),
      Z = t(792643),
      I = {
        $: "dollar",
        "%": "percent",
        "&": "and",
        "<": "less",
        ">": "greater",
        "|": "or",
        "\xa2": "cent",
        "\xa3": "pound",
        "\xa4": "currency",
        "\xa5": "yen",
        "\xa9": "(c)",
        "\xaa": "a",
        "\xae": "(r)",
        "\xba": "o",
        "\xc0": "A",
        "\xc1": "A",
        "\xc2": "A",
        "\xc3": "A",
        "\xc4": "A",
        "\xc5": "A",
        "\xc6": "AE",
        "\xc7": "C",
        "\xc8": "E",
        "\xc9": "E",
        "\xca": "E",
        "\xcb": "E",
        "\xcc": "I",
        "\xcd": "I",
        "\xce": "I",
        "\xcf": "I",
        "\xd0": "D",
        "\xd1": "N",
        "\xd2": "O",
        "\xd3": "O",
        "\xd4": "O",
        "\xd5": "O",
        "\xd6": "O",
        "\xd8": "O",
        "\xd9": "U",
        "\xda": "U",
        "\xdb": "U",
        "\xdc": "U",
        "\xdd": "Y",
        "\xde": "TH",
        "\xdf": "ss",
        "\xe0": "a",
        "\xe1": "a",
        "\xe2": "a",
        "\xe3": "a",
        "\xe4": "a",
        "\xe5": "a",
        "\xe6": "ae",
        "\xe7": "c",
        "\xe8": "e",
        "\xe9": "e",
        "\xea": "e",
        "\xeb": "e",
        "\xec": "i",
        "\xed": "i",
        "\xee": "i",
        "\xef": "i",
        "\xf0": "d",
        "\xf1": "n",
        "\xf2": "o",
        "\xf3": "o",
        "\xf4": "o",
        "\xf5": "o",
        "\xf6": "o",
        "\xf8": "o",
        "\xf9": "u",
        "\xfa": "u",
        "\xfb": "u",
        "\xfc": "u",
        "\xfd": "y",
        "\xfe": "th",
        "\xff": "y",
        "\u0100": "A",
        "\u0101": "a",
        "\u0102": "A",
        "\u0103": "a",
        "\u0104": "A",
        "\u0105": "a",
        "\u0106": "C",
        "\u0107": "c",
        "\u010c": "C",
        "\u010d": "c",
        "\u010e": "D",
        "\u010f": "d",
        "\u0110": "DJ",
        "\u0111": "dj",
        "\u0112": "E",
        "\u0113": "e",
        "\u0116": "E",
        "\u0117": "e",
        "\u0118": "e",
        "\u0119": "e",
        "\u011a": "E",
        "\u011b": "e",
        "\u011e": "G",
        "\u011f": "g",
        "\u0122": "G",
        "\u0123": "g",
        "\u0128": "I",
        "\u0129": "i",
        "\u012a": "i",
        "\u012b": "i",
        "\u012e": "I",
        "\u012f": "i",
        "\u0130": "I",
        "\u0131": "i",
        "\u0136": "k",
        "\u0137": "k",
        "\u013b": "L",
        "\u013c": "l",
        "\u013d": "L",
        "\u013e": "l",
        "\u0141": "L",
        "\u0142": "l",
        "\u0143": "N",
        "\u0144": "n",
        "\u0145": "N",
        "\u0146": "n",
        "\u0147": "N",
        "\u0148": "n",
        "\u014c": "O",
        "\u014d": "o",
        "\u0150": "O",
        "\u0151": "o",
        "\u0152": "OE",
        "\u0153": "oe",
        "\u0154": "R",
        "\u0155": "r",
        "\u0158": "R",
        "\u0159": "r",
        "\u015a": "S",
        "\u015b": "s",
        "\u015e": "S",
        "\u015f": "s",
        "\u0160": "S",
        "\u0161": "s",
        "\u0162": "T",
        "\u0163": "t",
        "\u0164": "T",
        "\u0165": "t",
        "\u0168": "U",
        "\u0169": "u",
        "\u016a": "u",
        "\u016b": "u",
        "\u016e": "U",
        "\u016f": "u",
        "\u0170": "U",
        "\u0171": "u",
        "\u0172": "U",
        "\u0173": "u",
        "\u0174": "W",
        "\u0175": "w",
        "\u0176": "Y",
        "\u0177": "y",
        "\u0178": "Y",
        "\u0179": "Z",
        "\u017a": "z",
        "\u017b": "Z",
        "\u017c": "z",
        "\u017d": "Z",
        "\u017e": "z",
        "\u018f": "E",
        "\u0192": "f",
        "\u01a0": "O",
        "\u01a1": "o",
        "\u01af": "U",
        "\u01b0": "u",
        "\u01c8": "LJ",
        "\u01c9": "lj",
        "\u01cb": "NJ",
        "\u01cc": "nj",
        "\u0218": "S",
        "\u0219": "s",
        "\u021a": "T",
        "\u021b": "t",
        "\u2013": "-",
        "\u2018": "'",
        "\u2019": "'",
        "\u201c": '\\"',
        "\u201d": '\\"',
        "\u201e": '\\"',
        "\u2020": "+",
        "\u2022": "*",
        "\u2026": "...",
        "\u20ac": "euro",
        "\u2122": "tm"
      },
      M = function(e) {
        return e.normalize().split("").reduce((function(e, n) {
          var t = I[n] || n;
          return "-" === t && (t = " "),
            e + t.replace(/[^\w\s$*_+~.()'"!\-:@]+/g, "")
        }), "").trim().replace(/\s+/g, "-").toLowerCase()
      },
      P = t(307297),
      B = t(68777),
      N = t(779558),
      L = t(496887);
    function D() {
      var e = (0, P.Z)(["\n      display: block;\n    "]);
      return D = function() {
        return e
      },
        e
    }
    function A() {
      var e = (0, P.Z)(["\n      max-width: none;\n    "]);
      return A = function() {
        return e
      },
        e
    }
    function F() {
      var e = (0, P.Z)(["\n      position: static;\n      margin-bottom: 24px;\n    "]);
      return F = function() {
        return e
      },
        e
    }
    function R() {
      var e = (0, P.Z)(["\n        display: flex;\n        gap: 8px;\n        overflow-x: auto;\n        scrollbar-width: none;\n        &::-webkit-scrollbar {\n          display: none;\n        }\n      "]);
      return R = function() {
        return e
      },
        e
    }
    function G() {
      var e = (0, P.Z)(["\n        flex: 0 0 auto;\n      "]);
      return G = function() {
        return e
      },
        e
    }
    function E() {
      var e = (0, P.Z)(["\n        padding: 7px 14px;\n        border: 1px solid ",
        ";\n        border-radius: 18px;\n        white-space: nowrap;\n        &.active {\n          border-color: ",
        ";\n          background: ", ";\n        }\n      "]);
      return E = function() {
        return e
      },
        e
    }
    function _() {
      var e = (0, P.Z)(["\n      margin-bottom: 8px;\n    "]);
      return _ = function() {
        return e
      },
        e
    }
    function q() {
      var e = (0, P.Z)(["\n      display: none;\n    "]);
      return q = function() {
        return e
      },
        e
    }
    function W() {
      var e = (0, P.Z)(["\n        margin-top: 28px;\n        padding-top: 28px;\n      "]);
      return W = function() {
        return e
      },
        e
    }
    function H() {
      var e = (0, P.Z)(["\n      gap: 10px;\n      font-size: 20px;\n    "]);
      return H = function() {
        return e
      },
        e
    }
    function O() {
      var e = (0, P.Z)(["\n        width: 32px;\n        height: 32px;\n        font-size: 18px;\n      "]);
      return O = function() {
        return e
      },
        e
    }
    function V() {
      var e = (0, P.Z)(["\n      font-size: 17px;\n    "]);
      return V = function() {
        return e
      },
        e
    }
    function J() {
      var e = (0, P.Z)(["\n      font-size: 16px;\n    "]);
      return J = function() {
        return e
      },
        e
    }
    function U() {
      var e = (0, P.Z)(["\n  word-break: break-word;\n\n  /* The text in a column a line can be read across, and the list of sections beside it. */\n  &.with-contents {\n    display: grid;\n    grid-template-columns: minmax(0, 1fr) 220px;\n    column-gap: 56px;\n    align-items: start;\n    ",
        "\n    .article {\n      grid-column: 1;\n      grid-row: 1;\n    }\n    .contents {\n      grid-column: 2;\n      grid-row: 1;\n    }\n  }\n  /* With nothing beside it (a page of one section), the column sits in the middle. */\n  &:not(.with-contents) .article {\n    margin: 0 auto;\n  }\n  .article {\n    min-width: 0;\n    max-width: 760px;\n    ",
        "\n  }\n\n  /* ---------- the list of sections ---------- */\n\n  .contents {\n    position: sticky;\n    top: 24px;\n    ",
        "\n    ul {\n      margin: 0;\n      padding: 0;\n      list-style: none;\n      ",
        "\n    }\n    li {\n      margin: 0;\n      padding: 0;\n      &::before {\n        display: none;\n      }\n      ",
        "\n    }\n    a {\n      display: block;\n      padding: 7px 0 7px 14px;\n      border-left: 2px solid ",
        ";\n      font-size: 14px;\n      font-weight: 500;\n      line-height: 1.4;\n      color: ",
        ";\n      transition: color 0.15s, border-color 0.15s;\n      &:hover {\n        color: ",
        ";\n      }\n      &.active {\n        border-left-color: ", ";\n        font-weight: 700;\n        color: ",
        ";\n      }\n      /* On a narrow screen the list is a row of pills that scrolls sideways. */\n      ",
        "\n    }\n  }\n  .contents-title {\n    display: block;\n    margin-bottom: 10px;\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: ",
        ";\n    ",
        "\n  }\n  .to-top {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    margin-top: 16px;\n    padding: 0;\n    border: 0;\n    background: transparent;\n    font-family: inherit;\n    font-size: 13px;\n    font-weight: 600;\n    color: ",
        ";\n    cursor: pointer;\n    transition: color 0.15s;\n    i {\n      font-size: 16px;\n    }\n    &:hover {\n      color: ",
        ";\n    }\n    ",
        "\n  }\n\n  /* ---------- the sections ---------- */\n\n  .section {\n    /* A link to a section stops with a little air above its heading. */\n    scroll-margin-top: 20px;\n    & + .section {\n      margin-top: 36px;\n      padding-top: 36px;\n      border-top: 1px solid ",
        ";\n      ",
        "\n    }\n    > :last-child {\n      margin-bottom: 0;\n    }\n  }\n  h2 {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    margin: 0 0 16px;\n    font-size: 23px;\n    line-height: 1.25;\n    scroll-margin-top: 20px;\n    ",
        "\n    i {\n      flex: 0 0 auto;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 36px;\n      height: 36px;\n      border-radius: 10px;\n      background: ",
        ";\n      font-size: 20px;\n      font-weight: 400;\n      color: ", ";\n      ",
        "\n    }\n  }\n  h3 {\n    margin: 28px 0 10px;\n    font-size: 18px;\n    line-height: 1.3;\n    scroll-margin-top: 20px;\n    ",
        "\n  }\n  p {\n    margin: 0 0 16px;\n    font-size: 16px;\n    line-height: 1.7;\n  }\n  /* The first words under the first heading say what the tool is: a little larger. */\n  .section.what > h2 + p {\n    font-size: 17px;\n    ",
        "\n  }\n\n  a {\n    font-weight: 600;\n    color: ",
        ";\n    text-decoration: underline;\n    text-decoration-color: ",
        ";\n    text-underline-offset: 3px;\n    transition: text-decoration-color 0.15s;\n    &:hover {\n      text-decoration-color: ",
        ";\n    }\n  }\n  .contents a {\n    text-decoration: none;\n  }\n  /* The arrow marks a link that leaves the site, and only that. */\n  .article a[href^='http']:not([href*='10015.io']) {\n    padding-right: 14px;\n    background: url('/assets/general/external-link.svg') no-repeat right 6px / 10px;\n  }\n  b {\n    font-weight: 600;\n  }\n  /* What a line is about, as if gone over with a marker. */\n  strong {\n    font-weight: 700;\n    background: linear-gradient(\n      transparent 62%,\n      ",
        " 62%,\n      ",
        " 94%,\n      transparent 94%\n    );\n  }\n\n  ul,\n  ol {\n    margin: 0 0 16px;\n    padding: 0;\n    list-style: none;\n  }\n  li {\n    position: relative;\n    font-size: 16px;\n    line-height: 1.65;\n    & + li {\n      margin-top: 10px;\n    }\n  }\n  ul li {\n    padding-left: 24px;\n    &::before {\n      content: '';\n      position: absolute;\n      top: 0.62em;\n      left: 6px;\n      width: 7px;\n      height: 7px;\n      border-radius: 50%;\n      background: ",
        ";\n      opacity: 0.55;\n    }\n  }\n  /* Steps: a number in a circle, and a line running down to the next one. */\n  ol {\n    counter-reset: step;\n  }\n  ol li {\n    padding-left: 42px;\n    counter-increment: step;\n    & + li {\n      margin-top: 14px;\n    }\n    &::before {\n      content: counter(step);\n      position: absolute;\n      top: 0;\n      left: 0;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      width: 28px;\n      height: 28px;\n      border-radius: 50%;\n      background: ",
        ";\n      font-size: 13px;\n      font-weight: 700;\n      line-height: 1;\n      color: ",
        ";\n    }\n    &:not(:last-child)::after {\n      content: '';\n      position: absolute;\n      top: 32px;\n      bottom: -10px;\n      left: 13px;\n      width: 2px;\n      border-radius: 1px;\n      background: ",
        ";\n    }\n  }\n\n  .image {\n    margin: 24px 0;\n    img {\n      display: block;\n      max-width: 100%;\n      margin: 0 auto;\n      /* The width and height attributes are there so the space is reserved before the image\n         arrives. Without this, max-width shrinks the width while the height attribute holds,\n         and anything wider than the column is stretched tall. */\n      height: auto;\n      border-radius: 12px;\n      box-shadow: 0 0 0 1px ",
        ",\n        ",
        ";\n    }\n    .alt {\n      margin: 10px auto 0;\n      font-size: 13px;\n      line-height: 1.5;\n      text-align: center;\n      color: ",
        ";\n    }\n  }\n  .table {\n    margin: 20px 0 24px;\n    overflow-x: auto;\n    border: 1px solid ",
        ";\n    border-radius: 12px;\n\n    table {\n      width: 100%;\n      border-collapse: collapse;\n      font-size: 15px;\n      line-height: 1.45;\n    }\n    caption {\n      padding: 12px 16px 0;\n      color: ",
        ";\n      font-size: 13px;\n      text-align: left;\n    }\n    th,\n    td {\n      padding: 10px 16px;\n      border-bottom: 1px solid ",
        ";\n      text-align: left;\n      vertical-align: top;\n    }\n    thead th {\n      color: ",
        ";\n      font-size: 13px;\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    tbody th {\n      color: ",
        ";\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    td {\n      color: ",
        ";\n    }\n    /* Sentences wrap between words, so a long question never squeezes the short answers. */\n    &.sentences {\n      th,\n      td {\n        word-break: normal;\n        overflow-wrap: break-word;\n      }\n      tbody th {\n        white-space: normal;\n      }\n    }\n    tbody tr:last-child th,\n    tbody tr:last-child td {\n      border-bottom: 0;\n    }\n  }\n  .video {\n    max-width: 640px;\n    margin: 24px auto;\n    .video-frame {\n      position: relative;\n      aspect-ratio: 16 / 9;\n      border-radius: 12px;\n      overflow: hidden;\n      background: #000;\n      box-shadow: ",
        ";\n      iframe,\n      .video-poster {\n        position: absolute;\n        inset: 0;\n        width: 100%;\n        height: 100%;\n        border: 0;\n      }\n    }\n    .video-poster {\n      padding: 0;\n      background: #000;\n      cursor: pointer;\n      img {\n        width: 100%;\n        height: 100%;\n        object-fit: cover;\n        transition: filter 0.2s;\n      }\n      .video-play {\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        width: 68px;\n        height: 48px;\n        transform: translate(-50%, -50%);\n        filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));\n        transition: transform 0.2s;\n      }\n      &:hover img {\n        filter: brightness(0.85);\n      }\n      &:hover .video-play {\n        transform: translate(-50%, -50%) scale(1.08);\n      }\n    }\n    .alt {\n      margin: 10px auto 0;\n      font-size: 13px;\n      text-align: center;\n      color: ",
        ";\n    }\n  }\n\n  /* ---------- questions that fold ---------- */\n\n  .questions {\n    display: grid;\n    gap: 10px;\n  }\n  .question {\n    border: 1px solid ",
        ";\n    border-radius: 14px;\n    background: ",
        ";\n    transition: border-color 0.15s, background 0.15s;\n    &[open] {\n      border-color: ",
        ";\n      background: ",
        ";\n    }\n    summary {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 14px 16px 14px 18px;\n      border-radius: 14px;\n      list-style: none;\n      cursor: pointer;\n      &::-webkit-details-marker {\n        display: none;\n      }\n      &:focus-visible {\n        outline: 2px solid ",
        ";\n        outline-offset: 2px;\n      }\n      i {\n        flex: 0 0 auto;\n        font-size: 22px;\n        color: ",
        ";\n        transition: transform 0.2s;\n      }\n    }\n    &[open] summary i {\n      color: ",
        ";\n      transform: rotate(180deg);\n    }\n    h3 {\n      margin: 0;\n      font-size: 16px;\n      line-height: 1.4;\n    }\n    summary:hover h3 {\n      color: ",
        ";\n    }\n    .answer {\n      padding: 0 18px 16px;\n      > :last-child {\n        margin-bottom: 0;\n      }\n    }\n  }\n\n  /* ---------- the usage policy: a note, not a chapter ---------- */\n\n  .section.note {\n    padding: 18px 20px;\n    border: 0;\n    border-radius: 14px;\n    background: ",
        ";\n    h2 {\n      gap: 8px;\n      margin-bottom: 8px;\n      font-size: 15px;\n      letter-spacing: 0;\n      i {\n        width: auto;\n        height: auto;\n        background: none;\n        font-size: 18px;\n      }\n    }\n    p,\n    li {\n      font-size: 14px;\n      line-height: 1.6;\n      color: ",
        ";\n    }\n  }\n"]);
      return U = function() {
        return e
      },
        e
    }
    var K = B.default.div.withConfig({
      componentId: "sc-92b781b7-0"
    })(U(), L.BC.tablet(D()), L.BC.tablet(A()), L.BC.tablet(F()), L.BC.tablet(R()), L.BC.tablet(G()), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), L.BC.tablet(E(), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .5)
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .08)
    })), (function(e) {
      return e.theme.colors.font3
    }), L.BC.tablet(_()), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.blue
    }), L.BC.tablet(q()), (function(e) {
      return e.theme.colors.border
    }), L.BC.phone(W()), L.BC.phone(H()), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .1)
    }), (function(e) {
      return e.theme.colors.blue
    }), L.BC.phone(O()), L.BC.phone(V()), L.BC.phone(J()), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .35)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .16)
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .16)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .1)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .12)
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.shadows.darkMid
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.borderLight
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.colors.font
    }), (function(e) {
      return e.theme.colors.font2
    }), (function(e) {
      return e.theme.shadows.darkShort
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.border
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .35)
    }), (function(e) {
      return (0, N.m4)(e.theme.colors.blue, .03)
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.font3
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.blue
    }), (function(e) {
      return e.theme.colors.background3
    }), (function(e) {
      return e.theme.colors.font2
    })),
      Y = function(e) {
        var n = e.id,
          t = e.title,
          r = e.caption,
          i = (0, a.useState)(!1),
          s = i[0],
          l = i[1];
        return (0, o.jsxs)("figure", {
          className: "video",
          children: [(0, o.jsx)("div", {
            className: "video-frame",
            children: s ? (0, o.jsx)("iframe", {
              src: "https://www.youtube-nocookie.com/embed/".concat(n, "?autoplay=1&rel=0"),
              title: t,
              allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
              allowFullScreen: !0
            }) : (0, o.jsxs)("button", {
              type: "button",
              className: "video-poster",
              onClick: function() {
                return l(!0)
              },
              "aria-label": "Play video: ".concat(t),
              children: [(0, o.jsx)("img", {
                loading: "lazy",
                src: "https://i.ytimg.com/vi/".concat(n, "/hqdefault.jpg"),
                alt: "",
                width: "480",
                height: "360"
              }), (0, o.jsxs)("svg", {
                className: "video-play",
                viewBox: "0 0 68 48",
                "aria-hidden": "true",
                children: [(0, o.jsx)("path", {
                  d: "M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z",
                  fill: "#ff0000"
                }), (0, o.jsx)("path", {
                  d: "M45 24 27 14v20z",
                  fill: "#fff"
                })]
              })]
            })
          }), (0, o.jsx)("figcaption", {
            className: "alt",
            children: r || t
          })]
        })
      },
      Q = /frequently asked questions?|^faqs?$/i,
      X = /usage policy|disclaimer/i,
      $ = {
        what: "bx-info-circle",
        how: "bx-list-ol",
        faq: "bx-help-circle",
        note: "bx-shield-quarter",
        more: "bx-book-open"
      },
      ee = function(e) {
        var n,
          t,
          r = e.item;
        switch (r.type) {
          case "h3":
            return (0, o.jsx)("h3", {
              id: M(r.content),
              children: r.content
            });
          case "p":
            return (0, o.jsx)("p", {
              dangerouslySetInnerHTML: {
                __html: r.content
              }
            });
          case "p_basic":
            return (0, o.jsx)("p", {
              children: r.content
            });
          case "ul":
            return (0, o.jsx)("ul", {
              children: r.content.map((function(e, n) {
                return (0, o.jsx)("li", {
                  dangerouslySetInnerHTML: {
                    __html: e
                  }
                }, n)
              }))
            });
          case "ol":
            return (0, o.jsx)("ol", {
              children: r.content.map((function(e, n) {
                return (0, o.jsx)("li", {
                  dangerouslySetInnerHTML: {
                    __html: e
                  }
                }, n)
              }))
            });
          case "img":
            return (0, o.jsxs)("figure", {
              className: "image",
              children: [(0, o.jsx)("img", (0, S.Z)({
                loading: "lazy",
                src: r.src,
                alt: r.alt || ""
              }, (n = Z[r.src], t = r.width, n ? t ? {
                width: t,
                height: Math.round(n.height * t / n.width)
              } : n : t ? {
                width: t
              } : {}))), r.alt && (0, o.jsx)("figcaption", {
                className: "alt",
                children: r.alt
              })]
            });
          case "youtube":
            return (0, o.jsx)(Y, {
              id: r.id,
              title: r.title,
              caption: r.caption
            });
          case "table":
            return (0, o.jsx)("div", {
              className: h()("table", {
                sentences: r.rows.some((function(e) {
                  return e[0].length > 30
                }))
              }),
              children: (0, o.jsxs)("table", {
                children: [r.caption && (0, o.jsx)("caption", {
                  children: r.caption
                }), (0, o.jsx)("thead", {
                  children: (0, o.jsx)("tr", {
                    children: r.head.map((function(e, n) {
                      return (0, o.jsx)("th", {
                        scope: "col",
                        dangerouslySetInnerHTML: {
                          __html: e
                        }
                      }, n)
                    }))
                  })
                }), (0, o.jsx)("tbody", {
                  children: r.rows.map((function(e, n) {
                    return (0, o.jsx)("tr", {
                      children: e.map((function(e, n) {
                        return 0 === n ? (0, o.jsx)("th", {
                          scope: "row",
                          dangerouslySetInnerHTML: {
                            __html: e
                          }
                        }, n) : (0, o.jsx)("td", {
                          dangerouslySetInnerHTML: {
                            __html: e
                          }
                        }, n)
                      }))
                    }, n)
                  }))
                })]
              })
            });
          default:
            return null
        }
      },
      ne = function(e) {
        var n = e.items,
          t = [],
          r = [];
        return n.forEach((function(e) {
          "h3" === e.type ? r.push({
            question: e,
            answer: []
          }) : r.length ? r[r.length - 1].answer.push(e) : t.push(e)
        })),
          (0, o.jsxs)(o.Fragment, {
            children: [t.map((function(e, n) {
              return (0, o.jsx)(ee, {
                item: e
              }, n)
            })), (0, o.jsx)("div", {
              className: "questions",
              children: r.map((function(e, n) {
                var t = e.question,
                  r = e.answer;
                return (0, o.jsxs)("details", {
                  className: "question",
                  open: 0 === n,
                  children: [(0, o.jsxs)("summary", {
                    children: [(0, o.jsx)("h3", {
                      id: M(t.content),
                      children: t.content
                    }), (0, o.jsx)("i", {
                      className: "bx bx-chevron-down",
                      "aria-hidden": "true"
                    })]
                  }), (0, o.jsx)("div", {
                    className: "answer",
                    children: r.map((function(e, n) {
                      return (0, o.jsx)(ee, {
                        item: e
                      }, n)
                    }))
                  })]
                }, n)
              }))
            })]
          })
      },
      te = function(e) {
        var n,
          t = e.sections,
          r = (0, a.useState)(null === (n = t[0]) || void 0 === n ? void 0 : n.id),
          i = r[0],
          s = r[1];
        (0, a.useEffect)((function() {
          var e = t.map((function(e) {
            return document.getElementById("section-".concat(e.id))
          })).filter(Boolean);
          if (e.length && "undefined" !== typeof IntersectionObserver) {
            var n = new Map,
              r = new IntersectionObserver((function(t) {
                t.forEach((function(e) {
                  return n.set(e.target.id, e.isIntersecting)
                }));
                var r = e.find((function(e) {
                  return n.get(e.id)
                }));
                r && s(r.id.replace("section-", ""))
              }), {
                rootMargin: "-12% 0px -62% 0px"
              });
            return e.forEach((function(e) {
              return r.observe(e)
            })),
              function() {
                return r.disconnect()
              }
          }
        }), [t]);
        return (0, o.jsxs)("nav", {
          className: "contents",
          "aria-label": "On this page",
          children: [(0, o.jsx)("span", {
            className: "contents-title",
            children: "On this page"
          }), (0, o.jsx)("ul", {
            children: t.map((function(e) {
              return (0, o.jsx)("li", {
                children: (0, o.jsx)("a", {
                  href: "#".concat(e.id),
                  className: h()({
                    active: i === e.id
                  }),
                  "aria-current": i === e.id ? "true" : void 0,
                  onClick: function(n) {
                    return function(e, n) {
                      var t,
                        r = document.getElementById(n);
                      if (r) {
                        e.preventDefault();
                        var o = null === (t = window.matchMedia) || void 0 === t ? void 0 : t.call(window,
                          "(prefers-reduced-motion: reduce)").matches;
                        r.scrollIntoView({
                          behavior: o ? "auto" : "smooth",
                          block: "start"
                        }),
                          window.history.replaceState(window.history.state, "", "#".concat(n)),
                          s(n)
                      }
                    }(n, e.id)
                  },
                  children: e.heading
                })
              }, e.id)
            }))
          }), (0, o.jsxs)("button", {
            type: "button",
            className: "to-top",
            onClick: function() {
              var e,
                n,
                t = null === (e = window.matchMedia) || void 0 === e ? void 0 : e.call(window,
                  "(prefers-reduced-motion: reduce)").matches;
              null === (n = document.querySelector("h1")) || void 0 === n || n.scrollIntoView({
                behavior: t ? "auto" : "smooth",
                block: "center"
              })
            },
            children: [(0, o.jsx)("i", {
              className: "bx bx-up-arrow-alt",
              "aria-hidden": "true"
            }), "Back to the tool"]
          })]
        })
      },
      re = function(e) {
        var n = e.data,
          t = e.className,
          r = (0, T.Z)(e, ["data", "className"]),
          i = (0, a.useMemo)((function() {
            var e = [];
            return (n || []).forEach((function(n) {
              var t;
              "h2" === n.type ? e.push({
                id: M(n.content),
                heading: n.content,
                kind: (t = n.content, Q.test(t) ? "faq" : X.test(t) ? "note" : /^how\b/i.test(t) ? "how" : /^what\b/i.test(t) ? "what" : "more"),
                items: []
              }) : (e.length || e.push({
                id: "intro",
                heading: null,
                kind: "more",
                items: []
              }), e[e.length - 1].items.push(n))
            })),
              e
          }), [n]);
        if (!n)
          return null;
        var s = i.filter((function(e) {
          return e.heading
        }));
        return (0, o.jsxs)(K, (0, z.Z)((0, S.Z)({
          className: h()("content", t, {
            "with-contents": s.length > 1
          })
        }, r), {
          children: [s.length > 1 && (0, o.jsx)(te, {
            sections: s
          }), (0, o.jsx)("div", {
            className: "article",
            children: i.map((function(e, n) {
              return (0, o.jsxs)("section", {
                className: h()("section", e.kind),
                id: "section-".concat(e.id),
                children: [e.heading && (0, o.jsxs)("h2", {
                  id: e.id,
                  children: [(0, o.jsx)("i", {
                    className: h()("bx", $[e.kind]),
                    "aria-hidden": "true"
                  }), (0, o.jsx)("span", {
                    children: e.heading
                  })]
                }), "faq" === e.kind ? (0, o.jsx)(ne, {
                  items: e.items
                }) : e.items.map((function(e, n) {
                  return (0, o.jsx)(ee, {
                    item: e
                  }, n)
                }))]
              }, n)
            }))
          })]
        }))
      },
      oe = (0, a.memo)(re),
      ae = t(281194),
      ie = t(929911),
      se = t(579456),
      le = s()((function() {
        return t.e(8966).then(t.bind(t, 608966))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [608966]
          }
        },
        ssr: !1
      }),
      ce = function(e) {
        var n = e.title,
          t = e.slug,
          r = (0, a.useState)(null),
          i = r[0],
          s = r[1];
        return (0, o.jsxs)(se.d, {
          children: [(0, o.jsx)("i", {
            className: "bx bxs-quote-alt-left",
            "aria-hidden": "true"
          }), (0, o.jsxs)("span", {
            children: ["Found it useful?", " ", (0, o.jsx)("button", {
              type: "button",
              onClick: function() {
                return s("html")
              },
              children: "Link to it"
            }), " ", "or", " ", (0, o.jsx)("button", {
              type: "button",
              onClick: function() {
                return s("apa")
              },
              children: "cite it"
            }), "."]
          }), (0, o.jsx)(le, {
            isOpen: Boolean(i),
            toggle: function() {
              return s(null)
            },
            title: n,
            slug: t,
            initialLinkFormat: i || "html"
          })]
        })
      },
      ue = (0, a.memo)(ce),
      de = t(280146),
      be = t(863576),
      pe = t(916232),
      he = t(670825),
      me = t(459780),
      xe = t(846734),
      fe = t(147568),
      ge = t(570655),
      ve = t(409669),
      we = t.n(ve),
      ke = t(4590),
      ye = t(224161),
      je = t(124623),
      Ce = t(786044),
      Se = t(313249),
      ze = t(749314),
      Te = t(95856),
      Ze = t(87864);
    function Ie() {
      var e = (0, P.Z)(["\n    width: 100%;\n    min-width: 360px;\n  "]);
      return Ie = function() {
        return e
      },
        e
    }
    function Me() {
      var e = (0, P.Z)(["\n    min-width: 312px;\n  "]);
      return Me = function() {
        return e
      },
        e
    }
    function Pe() {
      var e = (0, P.Z)(["\n  background: ", ";\n  padding: 24px;\n  border-radius: 8px;\n  width: 500px;\n  ", "\n  ",
        "\n  .title {\n    display: flex;\n    align-items: center;\n    font-size: 24px;\n    i {\n      margin-right: 8px;\n    }\n  }\n  .textarea {\n    height: 200px;\n  }\n"]);
      return Pe = function() {
        return e
      },
        e
    }
    var Be = B.default.div.withConfig({
      componentId: "sc-be657de4-0"
    })(Pe(), (function(e) {
      return e.theme.colors.white
    }), L.BC.phone(Ie()), L.BC.mini(Me())),
      Ne = function(e) {
        var n = e.id,
          t = e.title,
          r = (0, a.useState)(!1),
          i = r[0],
          s = r[1],
          l = (0, a.useState)(!1),
          c = l[0],
          u = l[1],
          b = (0, ze.Z)(),
          p = b.accessToken,
          h = b.hash,
          m = function() {
            return s(!i)
          },
          x = (0, Se.Z)({
            description: ""
          }, {
            description: ["required", {
              validation: function(e) {
                return e.length >= 20
              },
              error: "Description is too short. (Min: 10 characters)"
            }, {
              validation: function(e) {
                return e.length <= 1e3
              },
              error: "Description is too long. (Max: 1000 characters)"
            }]
          }),
          f = x.values,
          g = x.resetValues,
          v = x.getInputProps,
          w = x.validate,
          k = x.setErrorMessages,
          y = function() {
            var e = (0, fe.Z)((function() {
              var e,
                t,
                r,
                o,
                a,
                i,
                s;
              return (0, ge.__generator)(this, (function(l) {
                switch (l.label) {
                  case 0:
                    if (e = w(), t = e.isValidAll, r = e.errors, !t)
                      return k(r),
                        [2];
                    u(!0),
                      l.label = 1;
                  case 1:
                    return l.trys.push([1, 4,, 5]),
                      o = we().post,
                      a = ["/api/bug-reports/create", {
                        toolId: n,
                        description: f.description
                      }],
                      [4, (0, Te.$)({
                        accessToken: p,
                        hash: h
                      })];
                  case 2:
                    return [4, o.apply(we(), a.concat(l.sent()))];
                  case 3:
                    return l.sent(),
                      (0, Ze.x9)("Bug reported successfully. Thanks for your contribution. You can follow the progress of the bug in your profile page."),
                      g(),
                      m(),
                      [3, 5];
                  case 4:
                    return i = l.sent(),
                      401 !== (null === (s = i.response) || void 0 === s ? void 0 : s.status) && (0, Ze._N)("An error occured while reporting the bug. Please try again later."),
                      [3, 5];
                  case 5:
                    return u(!1),
                      [2]
                }
              }))
            }));
            return function() {
              return e.apply(this, arguments)
            }
          }();
        return he.L2 ? null : (0, o.jsxs)(Ce.Z, {
          children: [(0, o.jsx)(ke.Z, {
            variant: "tertiary",
            onClick: m,
            icon: "bx-bug",
            "aria-label": "Bug Report",
            disabled: c,
            children: "Report Bug"
          }), (0, o.jsx)(je.Z, {
            isOpen: i,
            close: m,
            children: (0, o.jsxs)(Be, {
              children: [(0, o.jsxs)("h4", {
                className: "title",
                children: [(0, o.jsx)("i", {
                  className: "bx bx-bug"
                }), "Bug Report"]
              }), (0, o.jsxs)(d.xu, {
                className: "step",
                mt: 3,
                children: [(0, o.jsx)("strong", {
                  children: "Tool: "
                }), t]
              }), (0, o.jsx)(d.xu, {
                className: "step",
                mt: 3,
                children: "Please describe the issue."
              }), (0, o.jsx)(ye.Z, (0, z.Z)((0, S.Z)({
                label: "Description"
              }, v({
                name: "description"
              })), {
                required: !0
              })), (0, o.jsx)(d.kC, {
                justifyContent: "flex-end",
                mt: 5,
                children: (0, o.jsx)(ke.Z, {
                  icon: "bx-send",
                  onClick: y,
                  isLoading: c,
                  children: "Submit"
                })
              })]
            })
          })]
        })
      },
      Le = t(506512),
      De = t(325874),
      Ae = t(661221),
      Fe = function(e) {
        var n,
          t = e.id,
          a = (0, ze.Z)(),
          i = a.accessToken,
          s = a.hash,
          l = (0, b.Z)((0, De.Z)(), 2),
          c = l[0],
          u = c.favs,
          d = c.isFavsUpdating,
          p = l[1],
          m = null === u || void 0 === u || null === (n = u.tools) || void 0 === n ? void 0 : n.includes(t),
          x = function() {
            var e = (0, fe.Z)((function(e) {
              var n,
                t,
                r,
                o,
                a;
              return (0, ge.__generator)(this, (function(l) {
                switch (l.label) {
                  case 0:
                    p((0, Ae.xc)(!0)),
                      l.label = 1;
                  case 1:
                    return l.trys.push([1, 4,, 5]),
                      t = we().put,
                      r = ["/api/favs/update", {
                        hash: (null === u || void 0 === u ? void 0 : u.hash) || null,
                        tools: e
                      }],
                      [4, (0, Te.$)({
                        accessToken: i,
                        hash: s
                      })];
                  case 2:
                    return [4, t.apply(we(), r.concat(l.sent()))];
                  case 3:
                    return n = l.sent(),
                      p((0, Ae.vx)(n.data.favs)),
                      [3, 5];
                  case 4:
                    return o = l.sent(),
                      401 !== (null === (a = o.response) || void 0 === a ? void 0 : a.status) && (0, Ze._N)("An error occured while updating your favorite tools. Please try again later."),
                      [3, 5];
                  case 5:
                    return p((0, Ae.xc)(!1)),
                      [2]
                }
              }))
            }));
            return function(n) {
              return e.apply(this, arguments)
            }
          }();
        return he.L2 ? null : (0, o.jsx)(Ce.Z, {
          children: (0, o.jsx)(ke.Z, {
            variant: m ? "secondary" : "tertiary",
            onClick: function(e) {
              e.preventDefault();
              var n = m ? u.tools.filter((function(e) {
                return e !== t
              })) : (0, r.Z)((null === u || void 0 === u ? void 0 : u.tools) || []).concat([t]);
              x(n)
            },
            icon: h()(m ? "bxs-heart" : "bx-heart"),
            "aria-label": m ? "Added" : "Add to Favs",
            disabled: d,
            children: m ? "Added" : "Add to Favs"
          })
        })
      },
      Re = t(433299),
      Ge = t(988024),
      Ee = t(500631),
      _e = function(e) {
        var n = e.isActive,
          t = e.onToggle,
          r = e.header,
          i = e.expandIcon,
          s = e.children,
          l = (0, a.useState)(n),
          c = l[0],
          u = l[1],
          d = (0, a.useState)(n),
          b = d[0],
          p = d[1];
        (0, a.useEffect)((function() {
          if (n) {
            u(!0);
            var e = requestAnimationFrame((function() {
              return p(!0)
            }));
            return function() {
              return cancelAnimationFrame(e)
            }
          }
          p(!1)
        }), [n]);
        return (0, o.jsxs)("div", {
          className: h()("rc-collapse-item", {
            "rc-collapse-item-active": n
          }),
          children: [(0, o.jsxs)("div", {
            className: "rc-collapse-header",
            "aria-expanded": n,
            role: "tab",
            tabIndex: 0,
            onClick: t,
            onKeyDown: function(e) {
              "Enter" !== e.key && " " !== e.key || (e.preventDefault(), t())
            },
            children: [(0, o.jsx)("div", {
              className: "rc-collapse-expand-icon",
              children: i({
                isActive: n
              })
            }), (0, o.jsx)("span", {
              className: "rc-collapse-header-text",
              children: r
            })]
          }), (c || n) && (0, o.jsx)("div", {
            className: h()("rc-collapse-content", {
              "rc-collapse-content-active": b,
              "rc-collapse-content-inactive": !b
            }),
            role: "tabpanel",
            children: (0, o.jsx)("div", {
              className: "rc-collapse-content-box",
              children: s
            })
          })]
        })
      },
      qe = function(e) {
        var n = e.children;
        return (0, o.jsx)("div", {
          className: "rc-collapse",
          role: "tablist",
          children: n
        })
      };
    function We() {
      var e = (0, P.Z)(["\n    display: none;\n  "]);
      return We = function() {
        return e
      },
        e
    }
    function He() {
      var e = (0, P.Z)(["\n  position: fixed;\n  top: ", "px;\n  bottom: 0;\n  left: 0;\n  width: ",
        "px;\n  max-width: ", "px;\n  background: ", ";\n  border-right: 1px solid ", ";\n  ", "\n"]);
      return He = function() {
        return e
      },
        e
    }
    function Oe() {
      var e = (0, P.Z)(["\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  .menu-title {\n    padding: 16px 24px 12px;\n    margin: 0;\n    color: ",
        ";\n    font-weight: 400;\n    text-transform: uppercase;\n    letter-spacing: 2px;\n    font-size: 12px;\n    background: ",
        ";\n  }\n  .rc-collapse {\n    position: absolute;\n    top: 43px;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    background-color: ",
        ";\n    border-color: ", ";\n    border-top: 1px solid ",
        ";\n    border-left: none;\n    border-right: none;\n    border-radius: 0;\n    overflow-x: hidden;\n    overflow-y: auto;\n    ",
        "\n    .rc-collapse-item {\n      border-color: ",
        ";\n      border-right: none;\n      border-left: none;\n      &:last-child {\n        border-bottom: 1px solid ",
        ";\n      }\n      .rc-collapse-header {\n        display: flex;\n        align-items: center;\n        line-height: 22px;\n        cursor: pointer;\n        padding: 12px 16px;\n        transition: 0.2s;\n        outline: none !important;\n        font-family: ",
        ";\n        font-weight: 500;\n        position: relative;\n        color: ",
        ";\n        font-size: 17px;\n        border-bottom: 1px solid transparent;\n        .rc-collapse-expand-icon {\n          position: absolute;\n          right: 24px;\n          top: 50%;\n          transform: translateY(-50%);\n          line-height: 1;\n          margin-top: 1px;\n          i {\n            font-size: 18px;\n            transition: 0.2s transform;\n            &.active {\n              transform: rotate(180deg);\n            }\n          }\n        }\n      }\n      /* Opens and closes by animating its single grid row between 0fr and 1fr. */\n      .rc-collapse-content {\n        display: grid;\n        grid-template-rows: 1fr;\n        transition: grid-template-rows 0.3s, opacity 0.3s;\n        &.rc-collapse-content-inactive {\n          grid-template-rows: 0fr;\n          opacity: 0;\n        }\n        background-color: ",
        ";\n        box-shadow: inset 0 4px 8px ", ",\n          inset 0 -4px 8px ",
        ";\n        padding: 0;\n        border-radius: 0;\n        .rc-collapse-content-box {\n          min-height: 0;\n          overflow: hidden;\n          margin: 0;\n        }\n      }\n      &.rc-collapse-item-active {\n        .rc-collapse-header {\n          color: ",
        ";\n          font-weight: 600;\n          border-bottom: 1px solid ",
        ";\n        }\n      }\n    }\n  }\n  .category-icon {\n    width: 40px;\n    height: 40px;\n    margin-right: 6px;\n  }\n  .category-tools {\n    position: relative;\n    padding: 8px 0;\n    &:before {\n      content: '';\n      position: absolute;\n      width: 1px;\n      height: 100%;\n      background: ",
        ";\n      left: 35px;\n      top: 0;\n    }\n    .category-tool {\n      position: relative;\n      display: flex;\n      align-items: center;\n      width: 100%;\n      padding: 12px 32px 12px 50px;\n      transition: 0.25s background-color, 0.25s color;\n      cursor: pointer;\n      /* The icon's box is as high as a line of the name, so a larger icon does not make\n         the row higher; its width is set with its height, or the tag's width would squeeze it. */\n      .tool-icon {\n        display: flex;\n        align-items: center;\n        width: 26px;\n        min-width: 26px;\n        height: 22px;\n        margin-right: 8px;\n        img {\n          width: 26px;\n          height: 26px;\n          filter: grayscale(100%);\n          transition: 0.25s;\n        }\n      }\n      .tool-name {\n        white-space: nowrap;\n        font-size: 15px;\n        color: ",
        ";\n      }\n      &:focus,\n      &:hover {\n        background-color: ",
        ";\n        outline: none;\n        .tool-name {\n          color: ",
        ";\n        }\n      }\n      &.active {\n        cursor: default;\n        pointer-events: none;\n        color: ",
        ";\n        outline: none;\n        &:before {\n          content: '';\n          width: 3px;\n          position: absolute;\n          top: 0;\n          left: 34px;\n          bottom: 0;\n          background: ",
        ";\n        }\n        .tool-name {\n          font-weight: 700;\n        }\n        .tool-icon {\n          img {\n            filter: grayscale(0);\n          }\n        }\n      }\n    }\n  }\n  .favorite-tools {\n    .unauthanticated,\n    .no-favorited {\n      display: flex;\n      flex-direction: column;\n      font-size: 15px;\n      padding: 24px;\n      text-align: center;\n      color: ",
        ";\n      i {\n        font-size: 64px;\n        margin-bottom: 12px;\n        color: ",
        ";\n      }\n      .sign-in {\n        font-weight: 700;\n        color: ",
        ";\n        cursor: pointer;\n      }\n    }\n  }\n"]);
      return Oe = function() {
        return e
      },
        e
    }
    var Ve = B.default.aside.withConfig({
      componentId: "sc-ed779c20-0"
    })(He(), (function(e) {
      return e.theme.sizes.headerHeight
    }), (function(e) {
      return e.theme.sizes.sideMenuWidth
    }), (function(e) {
      return e.theme.sizes.sideMenuWidth
    }), (function(e) {
      return e.theme.colors.white
    }), (function(e) {
      return e.theme.colors.border
    }), L.BC.sideMenuBreakpoint(We())),
      Je = B.default.nav.withConfig({
        componentId: "sc-ed779c20-1"
      })(Oe(), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.background3
      }), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .5)
      }), de.EZ, (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return e.theme.default.fontHeading
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.background, .1)
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.border, .25)
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.background3, .4)
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.borderDark
      }), (function(e) {
        return e.theme.colors.blue
      })),
      Ue = function() {
        var e,
          n,
          t = (0, ze.Z)(),
          r = t.status,
          i = t.user,
          s = (0, b.Z)((0, De.Z)(), 2),
          l = s[0],
          p = l.favs,
          m = l.navigatedFav,
          x = s[1],
          g = (0, u.useRouter)(),
          v = g.asPath,
          w = g.push,
          k = new URL(v, "https://10015.io").pathname,
          y = k.slice(7),
          j = null === (e = Ee.Z.find((function(e) {
            return e.slug === y
          }))) || void 0 === e ? void 0 : e.id,
          C = Boolean(m),
          S = null === p || void 0 === p || null === (n = p.tools) || void 0 === n ? void 0 : n.includes(j),
          z = f.find((function(e) {
            return e.list.find((function(e) {
              return k === "/tools/".concat(e.slug)
            }))
          })).title,
          T = (0, a.useState)(C && S ? "Favorite Tools" : z),
          Z = T[0],
          I = T[1];
        (0, a.useEffect)((function() {
          C && S && I("Favorite Tools")
        }), [C, S]),
          (0, a.useEffect)((function() {
            if (!S) {
              var e,
                n = null === (e = f.find((function(e) {
                  return e.title === z
                }))) || void 0 === e ? void 0 : e.list.findIndex((function(e) {
                  return e.slug === y
                }));
              if (n > 5) {
                var t = document.getElementById(y);
                t && t.scrollIntoView()
              } else {
                var r = document.getElementsByClassName("rc-collapse-item-active")[0];
                r && r.scrollIntoView()
              }
            }
          }), [k, S]);
        var M = function(e) {
          return I((function(n) {
            return n === e ? null : e
          }))
        },
          P = (0, a.useCallback)((function(e) {
            var n = e.isActive;
            return (0, o.jsx)("i", {
              className: h()("bx", "bx-chevron-down", {
                active: n
              })
            })
          }), []),
          B = ((null === p || void 0 === p ? void 0 : p.tools) || []).map((function(e) {
            return Ee.Z.find((function(n) {
              return n.id === e
            }))
          })).filter((function(e) {
            return e
          }));
        return (0, o.jsx)(Ve, {
          children: (0, o.jsxs)(Je, {
            "aria-label": "Tool categories",
            children: [(0, o.jsx)("div", {
              className: "menu-title",
              children: "Tool Categories"
            }), (0, o.jsxs)(qe, {
              children: [!he.L2 && (0, o.jsx)(_e, {
                header: (0, o.jsxs)(d.kC, {
                  alignItems: "center",
                  children: [(0, o.jsx)("img", {
                    className: "category-icon",
                    src: "/assets/tools/categories/favorite".concat("Favorite Tools" === Z ? "" : "-dark", ".svg"),
                    alt: "Favorite Tools",
                    width: "24",
                    height: "18"
                  }), "Favorite Tools"]
                }),
                isActive: "Favorite Tools" === Z,
                onToggle: function() {
                  return M("Favorite Tools")
                },
                expandIcon: P,
                children: (0, o.jsx)("div", {
                  className: "favorite-tools",
                  children: function() {
                    switch (r) {
                      case "loading":
                        return (0, o.jsx)(d.kC, {
                          justifyContent: "center",
                          my: 8,
                          children: (0, o.jsx)(Ge.Z, {})
                        });
                      case "authenticated":
                        return 0 === (null === B || void 0 === B ? void 0 : B.length) ? (0, o.jsxs)("div", {
                          className: "no-favorited",
                          children: [(0, o.jsx)("i", {
                            className: "bx bx-bracket"
                          }), (0, o.jsx)("div", {
                            children: "You haven't bookmarked any tool yet."
                          })]
                        }) : (0, o.jsx)("div", {
                          className: "category-tools",
                          children: B.map((function(e) {
                            var n = "/tools/".concat(e.slug);
                            return (0, o.jsxs)("a", {
                              onClick: function() {
                                return function(e) {
                                  x((0, Ae.nj)(e)),
                                    w("/tools/".concat(e))
                                }(e.slug)
                              },
                              className: h()("category-tool", {
                                active: n === k
                              }),
                              children: [(0, o.jsx)("div", {
                                className: "tool-icon",
                                children: (0, o.jsx)("img", {
                                  loading: "lazy",
                                  src: "/assets/tools/list/".concat(e.slug, ".svg"),
                                  alt: e.title,
                                  width: "26",
                                  height: "26"
                                })
                              }), (0, o.jsx)("div", {
                                className: "tool-name",
                                children: e.title
                              })]
                            }, e.id)
                          }))
                        });
                      case "unauthenticated":
                        return (0, o.jsxs)("div", {
                          className: "unauthanticated",
                          children: [(0, o.jsx)("i", {
                            className: "bx bx-lock"
                          }), (0, o.jsxs)("div", {
                            children: [(0, o.jsx)("a", {
                              className: "sign-in",
                              onClick: Re.signIn,
                              children: "Sign in"
                            }), " ", "to see your favorite tools."]
                          })]
                        });
                      default:
                        return null
                    }
                  }()
                })
              }, "Favorite Tools"), f.map((function(e) {
                return (0, o.jsx)(_e, {
                  header: (0, o.jsxs)(d.kC, {
                    alignItems: "center",
                    children: [(0, o.jsx)("img", {
                      className: "category-icon",
                      src: "/assets/tools/categories/".concat(e.slug).concat(Z === e.title ? "" : "-dark", ".svg"),
                      alt: e.title,
                      width: "24",
                      height: "18"
                    }), e.title]
                  }),
                  isActive: Z === e.title,
                  onToggle: function() {
                    return M(e.title)
                  },
                  expandIcon: P,
                  children: (0, o.jsx)("div", {
                    className: "category-tools",
                    children: e.list.map((function(e) {
                      var n = "/tools/".concat(e.slug),
                        t = (0, o.jsxs)("a", {
                          id: e.slug,
                          onClick: i ? function() {
                            !function(e) {
                              x((0, Ae.nj)(null)),
                                w("/tools/".concat(e))
                            }(e.slug)
                          } : void 0,
                          className: h()("category-tool", {
                            active: n === k
                          }),
                          children: [(0, o.jsx)("div", {
                            className: "tool-icon",
                            children: (0, o.jsx)("img", {
                              loading: "lazy",
                              src: "/assets/tools/list/".concat(e.slug, ".svg"),
                              alt: e.title,
                              width: "26",
                              height: "26"
                            })
                          }), (0, o.jsx)("div", {
                            className: "tool-name",
                            children: e.title
                          })]
                        }, e.id);
                      return i ? t : (0, o.jsx)(c(), {
                        href: n,
                        children: t
                      }, e.title)
                    }))
                  })
                }, e.title)
              }))]
            })]
          })
        })
      },
      Ke = (0, a.memo)(Ue);
    function Ye() {
      var e = (0, P.Z)([""]);
      return Ye = function() {
        return e
      },
        e
    }
    function Qe() {
      var e = (0, P.Z)(["\n  display: none;\n  @media ",
        " {\n    display: block;\n    position: fixed;\n    z-index: 1;\n    top: ", "px;\n    right: ",
        "px;\n    html[data-full-view] & {\n      display: none;\n    }\n    .ad-wrapper {\n      margin: 0;\n    }\n    .tool-side {\n      width: ",
        "px;\n    }\n  }\n  @media ", " {\n    .tool-side {\n      width: ", "px;\n    }\n  }\n"]);
      return Qe = function() {
        return e
      },
        e
    }
    function Xe() {
      var e = (0, P.Z)(["\n    left: 0;\n  "]);
      return Xe = function() {
        return e
      },
        e
    }
    function $e() {
      var e = (0, P.Z)(["\n  ", "\n  position: fixed;\n  top: ", "px;\n  left: ",
        "px;\n  bottom: 0;\n  right: 0;\n  overflow-y: auto;\n  ",
        "\n  /* A stage filling the window sits in this scrolling area, and WebKit clips it to it: while\n     one does (lib/hooks/useFullView), the area reaches the top and the left of the window. */\n  html[data-full-view] & {\n    top: 0;\n    left: 0;\n  }\n  .similar-tools-header {\n    h2 {\n      margin: 0;\n    }\n    .similar-tools {\n      display: inline-flex;\n      align-items: center;\n      gap: 4px;\n      height: 38px;\n      padding: 0 8px 0 16px;\n      border: 1px solid ",
        ";\n      border-radius: 19px;\n      background: ",
        ";\n      font-size: 14px;\n      font-weight: 600;\n      color: ",
        ";\n      white-space: nowrap;\n      transition: border-color 0.15s, color 0.15s;\n      i {\n        font-size: 20px;\n        transition: transform 0.15s;\n      }\n      &:hover {\n        border-color: ",
        ";\n        color: ", ";\n        i {\n          transform: translateX(3px);\n        }\n      }\n    }\n  }\n"]);
      return $e = function() {
        return e
      },
        e
    }
    function en() {
      var e = (0, P.Z)(["\n    margin-top: 24px;\n    padding: 32px;\n  "]);
      return en = function() {
        return e
      },
        e
    }
    function nn() {
      var e = (0, P.Z)(["\n    padding: 24px 20px;\n  "]);
      return nn = function() {
        return e
      },
        e
    }
    function tn() {
      var e = (0, P.Z)(["\n  ", "\n  background-color: ",
        ";\n  padding: 40px 44px;\n  margin-top: 40px;\n  border: 1px solid ",
        ";\n  border-radius: 16px;\n  box-shadow: ", ";\n  ", ";\n  ", ";\n"]);
      return tn = function() {
        return e
      },
        e
    }
    function rn() {
      var e = (0, P.Z)(["\n  ", "\n"]);
      return rn = function() {
        return e
      },
        e
    }
    function on() {
      var e = (0, P.Z)(["\n    margin-bottom: 16px;\n  "]);
      return on = function() {
        return e
      },
        e
    }
    function an() {
      var e = (0, P.Z)(["\n      width: 32px;\n      height: 32px;\n      margin: 0 8px 0 -3px;\n    "]);
      return an = function() {
        return e
      },
        e
    }
    function sn() {
      var e = (0, P.Z)(["\n      font-size: 20px;\n    "]);
      return sn = function() {
        return e
      },
        e
    }
    function ln() {
      var e = (0, P.Z)(["\n      font-size: 18px;\n    "]);
      return ln = function() {
        return e
      },
        e
    }
    function cn() {
      var e = (0, P.Z)(["\n      margin-top: 12px;\n    "]);
      return cn = function() {
        return e
      },
        e
    }
    function un() {
      var e = (0, P.Z)(["\n        padding: 0 8px;\n      "]);
      return un = function() {
        return e
      },
        e
    }
    function dn() {
      var e = (0, P.Z)(["\n        padding: 0 6px;\n      "]);
      return dn = function() {
        return e
      },
        e
    }
    function bn() {
      var e = (0, P.Z)(["\n        margin-left: 2px !important;\n      "]);
      return bn = function() {
        return e
      },
        e
    }
    function pn() {
      var e = (0, P.Z)(["\n  position: relative;\n  margin-bottom: 24px;\n  ",
        ";\n  /* The tool's icon. Its width is set with its height: the tag's own width would otherwise\n     stand beside a smaller height and squeeze the square drawing. An icon is drawn inside a\n     margin of its canvas (48 of 512), so it is pulled left by that much to stand on the\n     page's left edge with the text under it. */\n  img {\n    flex: 0 0 auto;\n    width: 38px;\n    height: 38px;\n    margin: 0 10px 0 -4px;\n    ",
        ";\n  }\n  h1 {\n    font-size: 26px;\n    margin: 0;\n    padding-right: 16px;\n    ", "\n    ",
        "\n    a {\n      color: ",
        ";\n    }\n  }\n  /* The page's actions: Share as a soft pill in the site's blue, and two quiet round icon\n     buttons beside it, so they sit next to the title without a box around them. */\n  .actions {\n    flex: 0 0 auto;\n    align-items: center;\n    gap: 6px;\n    ",
        "\n    .action .button {\n      height: 36px;\n      border: 0;\n      box-shadow: none;\n      transition: background-color 0.15s, color 0.15s;\n    }\n    .share .button {\n      border-radius: 18px;\n      background-color: ",
        ";\n      color: ",
        ";\n      .button-content {\n        padding: 0 16px 0 14px;\n        font-size: 14px;\n        font-weight: 600;\n      }\n      .button-icon {\n        font-size: 17px;\n        color: ",
        ";\n      }\n      &:hover,\n      &:focus-visible {\n        background-color: ",
        ";\n      }\n    }\n    .icon-only .button {\n      width: 36px;\n      min-width: 36px;\n      border-radius: 50%;\n      background-color: transparent;\n      color: ",
        ";\n      .button-content {\n        justify-content: center;\n        padding: 0;\n      }\n      .button-text {\n        display: none;\n      }\n      .button-icon {\n        margin: 0;\n        font-size: 20px;\n        color: inherit;\n      }\n      &:hover,\n      &:focus-visible {\n        background-color: ",
        ";\n        color: ",
        ";\n      }\n      /* A saved tool: the heart filled, in red. */\n      &.secondary {\n        color: ",
        ";\n        background-color: transparent;\n      }\n    }\n  }\n  .button {\n    height: 32px;\n    border-radius: 16px;\n    .button-content {\n      font-size: 13px;\n      padding: 0 12px;\n      ",
        ";\n      ", ";\n    }\n    .button-text {\n      ", ";\n    }\n  }\n"]);
      return pn = function() {
        return e
      },
        e
    }
    function hn() {
      var e = (0, P.Z)(["\n    font-size: 14px;\n    line-height: 1.55;\n  "]);
      return hn = function() {
        return e
      },
        e
    }
    function mn() {
      var e = (0, P.Z)(["\n  margin: -8px 0 24px;\n  font-size: 16px;\n  line-height: 1.6;\n  color: ", ";\n  ", ";\n"]);
      return mn = function() {
        return e
      },
        e
    }
    var xn = B.default.div.withConfig({
      componentId: "sc-3da21bfc-0"
    })(Ye()),
      fn = 160,
      gn = 300,
      vn = 40,
      wn = 32,
      kn = 740,
      yn = function(e, n) {
        return function(e) {
          return e.sideMenuWidth + e.containerWidth
        }(e) + n + vn
      },
      jn = function(e, n) {
        return "(min-width: ".concat(e, "px)").concat(n ? " and (max-width: ".concat(n - 1, "px)") : "",
          " and (min-height: ").concat(kn, "px)")
      },
      Cn = B.default.aside.withConfig({
        componentId: "sc-3da21bfc-1"
      })(Qe(), (function(e) {
        return jn(yn(e.theme.sizes, fn))
      }), (function(e) {
        return e.theme.sizes.headerHeight + wn
      }), vn, fn, (function(e) {
        return jn(yn(e.theme.sizes, gn))
      }), gn),
      Sn = B.default.div.withConfig({
        componentId: "sc-3da21bfc-2"
      })($e(), (function(e) {
        var n = e.theme.sizes,
          t = function(e) {
            return ".container { margin-left: max(0px, calc((100% - ".concat(n.containerWidth, "px - ").concat(e + vn,
              "px) / 2)); margin-right: auto; }")
          };
        return "\n      @media ".concat(jn(yn(n, fn), yn(n, gn)), " {\n        ").concat(t(fn),
          "\n      }\n      @media ").concat(jn(yn(n, gn)), " {\n        ").concat(t(gn), "\n      }\n    ")
      }), (function(e) {
        return e.theme.sizes.headerHeight
      }), (function(e) {
        return e.theme.sizes.sideMenuWidth
      }), L.BC.sideMenuBreakpoint(Xe()), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.colors.white
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.blue
      })),
      zn = B.default.div.withConfig({
        componentId: "sc-3da21bfc-3"
      })(tn(), (0, de.SC)(5e3), (function(e) {
        return e.theme.colors.background2
      }), (function(e) {
        return e.theme.colors.border
      }), (function(e) {
        return e.theme.shadows.short
      }), L.BC.tablet(en()), L.BC.phone(nn())),
      Tn = B.default.div.withConfig({
        componentId: "sc-3da21bfc-4"
      })(rn(), (0, de.SC)(1200)),
      Zn = (0, B.default)(d.kC).withConfig({
        componentId: "sc-3da21bfc-5"
      })(pn(), L.BC.phone(on()), L.BC.phone(an()), L.BC.mini(sn()), L.BC.supermini(ln()), (function(e) {
        return e.theme.colors.font
      }), L.BC.phone(cn()), (function(e) {
        return e.theme.colors.tag
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return e.theme.colors.blue
      }), (function(e) {
        return (0, N.m4)(e.theme.colors.blue, .14)
      }), (function(e) {
        return e.theme.colors.font2
      }), (function(e) {
        return e.theme.colors.background3
      }), (function(e) {
        return e.theme.colors.font
      }), (function(e) {
        return e.theme.colors.red
      }), L.BC.tablet(un()), L.BC.mini(dn()), L.BC.mini(bn())),
      In = B.default.p.withConfig({
        componentId: "sc-3da21bfc-6"
      })(mn(), (function(e) {
        return (0, N.m4)(e.theme.colors.font, .75)
      }), L.BC.phone(hn())),
      Mn = s()((function() {
        return Promise.resolve().then(t.bind(t, 224380))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [224380]
          }
        },
        ssr: !1
      }),
      Pn = s()((function() {
        return Promise.all([t.e(73192), t.e(23939)]).then(t.bind(t, 271177))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [271177]
          }
        },
        ssr: !1,
        loading: function() {
          return (0, o.jsx)(Le.Z, {})
        }
      }),
      Bn = s()((function() {
        return t.e(16624).then(t.bind(t, 716624))
      }), {
        loadableGenerated: {
          webpack: function() {
            return [716624]
          }
        },
        ssr: !1
      }),
      Nn = [4, 0],
      Ln = [1, .5, 1 / 3],
      Dn = [4, 5],
      An = (0, a.memo)((function(e) {
        var n = e.title,
          t = e.slug,
          r = e.tool;
        return (0, o.jsxs)(Zn, {
          flexDirection: ["column", "row"],
          alignItems: ["flex-start", "center"],
          justifyContent: "space-between",
          children: [(0, o.jsxs)(d.kC, {
            alignItems: "center",
            children: [r && (0, o.jsx)("img", {
              src: "/assets/tools/list/".concat(r.slug, ".svg"),
              alt: n,
              width: "38",
              height: "38"
            }), (0, o.jsx)(de.kI, {
              children: (0, o.jsx)(c(), {
                href: "/tools/".concat(t),
                children: (0, o.jsx)("a", {
                  title: n,
                  children: n
                })
              })
            })]
          }), (0, o.jsxs)(d.kC, {
            className: "actions",
            mt: Nn,
            role: "group",
            "aria-label": "Tool actions",
            children: [(0, o.jsx)("div", {
              className: "action share",
              children: (0, o.jsx)(ie.Z, {
                title: n,
                slug: t
              })
            }), !he.L2 && (0, o.jsxs)(o.Fragment, {
              children: [(0, o.jsx)("div", {
                className: "action icon-only",
                title: "Save to your favourites",
                children: (0, o.jsx)(Fe, {
                  id: r.id
                })
              }), (0, o.jsx)("div", {
                className: "action icon-only",
                title: "Report a problem",
                children: (0, o.jsx)(Ne, {
                  id: r.id,
                  title: n
                })
              })]
            })]
          })]
        })
      })),
      Fn = (0, a.memo)((function(e) {
        var n = e.similarTools,
          t = e.category;
        return (0, o.jsxs)(Tn, {
          children: [(0, o.jsx)(Mn, {
            title: "Did this tool save you some time?",
            placement: "tool"
          }), n.length > 0 && (0, o.jsxs)(d.xu, {
            mt: 7,
            children: [(0, o.jsxs)(d.kC, {
              className: "similar-tools-header",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 4,
              children: [(0, o.jsx)("h2", {
                children: "Similar ".concat(t.title)
              }), (0, o.jsx)(c(), {
                href: "/".concat(t.slug),
                children: (0, o.jsxs)("a", {
                  className: "similar-tools",
                  title: t.title,
                  children: ["See all", (0, o.jsx)("i", {
                    className: "bx bx-chevron-right"
                  })]
                })
              })]
            }), (0, o.jsx)(d.kC, {
              flexWrap: "wrap",
              justifyContent: "center",
              mx: -3,
              children: n.map((function(e) {
                return (0, o.jsx)(d.xu, {
                  width: Ln,
                  px: 3,
                  mb: Dn,
                  children: (0, o.jsx)(be.Z, {
                    item: e
                  }, e.slug)
                }, e.slug)
              }))
            })]
          }), (0, o.jsx)(Bn, {})]
        })
      })),
      Rn = function(e) {
        var n = e.title,
          t = e.metaTitle,
          i = e.slug,
          s = e.description,
          l = e.summary,
          c = e.content,
          d = e.children,
          b = e.extra,
          p = "".concat("https://10015.io", "/tools/").concat(i),
          h = (0, u.useRouter)(),
          m = f.find((function(e) {
            return e.list.findIndex((function(e) {
              return e.slug === i
            })) > -1
          })),
          x = m.list.find((function(e) {
            return e.slug === i
          })),
          g = (0, a.useMemo)((function() {
            return (0, xe.bS)(c)
          }), [c]),
          v = (0, a.useContext)(pe.Z),
          w = (null === v || void 0 === v ? void 0 : v.similarTools) || [];
        return (0, a.useEffect)((function() {
          var e = function(e) {
            var n,
              t,
              o = null === (t = (n = e.target).closest) || void 0 === t ? void 0 : t.call(n, "a.platform-tab");
            if (o && !o.classList.contains("active")) {
              var a = o.closest("nav"),
                s = a ? (0, r.Z)(a.querySelectorAll("a.platform-tab")) : [o],
                l = (o.getAttribute("href") || "").split("/").pop().split(/[?#]/)[0];
              (0, me.L9)("tool_tab_click", {
                tab_family: (null === a || void 0 === a ? void 0 : a.getAttribute("aria-label")) || "",
                from_tool: i,
                to_tool: l,
                tab_position: s.indexOf(o) + 1,
                tab_count: s.length
              })
            }
          };
          return document.addEventListener("click", e, !0),
            function() {
              return document.removeEventListener("click", e, !0)
            }
        }), [i]),
          (0, o.jsxs)(y.Z, {
            meta: {
              title: t || n,
              description: s,
              url: p,
              ogImage: "".concat("https://10015.io", "/assets/tools/og-image/").concat(i, ".jpg")
            },
            showFooter: !1,
            children: [(0, o.jsx)(ae.Z, {
              id: "tool-web-application",
              data: (0, xe.LQ)({
                name: n,
                url: p,
                description: s,
                applicationCategory: null === m || void 0 === m ? void 0 : m.title,
                dateModified: (null === v || void 0 === v ? void 0 : v.dateModified) || void 0
              })
            }), g.length > 0 && (0, o.jsx)(ae.Z, {
              id: "tool-faq",
              data: (0, xe.Nu)(g)
            }), m && (0, o.jsx)(ae.Z, {
              id: "tool-breadcrumb",
              data: (0, xe.wg)([{
                name: "Home",
                url: "/"
              }, {
                name: m.title,
                url: "/".concat(m.slug)
              }, {
                name: n,
                url: "/tools/".concat(i)
              }])
            }), (0, o.jsxs)(xn, {
              children: [(0, o.jsx)(Ke, {}), (0, o.jsxs)(Sn, {
                children: [(0, o.jsxs)(de.Rq, {
                  relative: !0,
                  children: [(0, o.jsx)(An, {
                    title: n,
                    slug: i,
                    tool: x
                  }), (0, o.jsx)(In, {
                    children: l || s
                  }), (0, o.jsx)(C.Z, {
                    className: "tool-top",
                    slot: "3599617514",
                    currentPath: h.asPath
                  }), (0, o.jsx)(k, {
                    slug: i
                  }), d, (0, o.jsx)(ue, {
                    title: n,
                    slug: i
                  }), (0, o.jsx)(C.Z, {
                    className: "tool-bottom",
                    slot: "3188376360",
                    currentPath: h.asPath
                  }), b || null, (0, o.jsx)(Pn, {
                    tool: x
                  }), (0, o.jsx)(zn, {
                    children: (0, o.jsx)(oe, {
                      data: c
                    })
                  }), (0, o.jsx)(Fn, {
                    similarTools: w,
                    category: m
                  })]
                }), (0, o.jsx)(j.Z, {})]
              }), (0, o.jsx)(Cn, {
                children: (0, o.jsx)(C.Z, {
                  className: "tool-side",
                  slot: "6227600109",
                  currentPath: h.asPath
                })
              })]
            })]
          })
      }
  }
}]);