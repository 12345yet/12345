"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[63576], {
  786044: function(n, t, e) {
    e.d(t, {
      Z: function() {
        return d
      }
    });
    var o = e(10253),
      r = e(785893),
      i = e(325874),
      a = e(749314),
      s = e(661221),
      c = e(307297);
    function l() {
      var n = (0, c.Z)(["\n  cursor: pointer;\n  * {\n    pointer-events: none;\n  }\n"]);
      return l = function() {
        return n
      },
        n
    }
    var u = e(68777).default.div.withConfig({
      componentId: "sc-5f228f40-0"
    })(l()),
      d = function(n) {
        var t = n.children,
          e = (0, a.Z)().user,
          c = (0, o.Z)((0, i.Z)(), 2)[1];
        return e ? t : (0, r.jsx)(u, {
          className: "protector",
          onClickCapture: function(n) {
            n.preventDefault(),
              n.stopPropagation(),
              c((0, s.My)(!0))
          },
          children: t
        })
      }
  },
  863576: function(n, t, e) {
    e.d(t, {
      Z: function() {
        return B
      }
    });
    var o = e(147568),
      r = e(10253),
      i = e(180342),
      a = e(570655),
      s = e(785893),
      c = e(667294),
      l = e(741664),
      u = e.n(l),
      d = e(409669),
      h = e.n(d),
      p = e(294184),
      f = e.n(p),
      m = e(325874),
      x = e(322711),
      v = function() {
        return (0, c.useContext)(x.Z)
      },
      b = e(749314),
      g = e(661221),
      w = e(670825),
      k = e(95856),
      y = e(87864),
      j = e(786044),
      Z = e(307297),
      N = e(68777),
      C = e(779558),
      z = e(496887);
    function _() {
      var n = (0, Z.Z)(["\n      top: 8px;\n      right: 6px;\n    "]);
      return _ = function() {
        return n
      },
        n
    }
    function T() {
      var n = (0, Z.Z)(["\n  position: relative;\n  width: 100%;\n  height: 100%;\n\n  /* The heart, in the card's top corner. Signed out it sits in a wrapper that opens the\n     sign-in instead; either way it is in the same place. */\n  .protector,\n  .tool-bookmark.logged-in {\n    position: absolute;\n    top: 14px;\n    right: 14px;\n    z-index: 2;\n    ",
        "\n  }\n  .tool-bookmark {\n    position: relative;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    width: 40px;\n    height: 40px;\n    padding: 0;\n    border: 0;\n    border-radius: 50%;\n    background: transparent;\n    color: ",
        ";\n    cursor: pointer;\n    transition: color 0.15s, background 0.15s, transform 0.15s;\n    i {\n      font-size: 22px;\n    }\n    /* Kept in the markup for older styles that looked for it; the button itself now grows. */\n    .circle {\n      display: none;\n    }\n    .notice {\n      position: absolute;\n      top: 50%;\n      right: calc(100% + 6px);\n      padding: 6px 10px;\n      border-radius: 8px;\n      background: ",
        ";\n      font-size: 12px;\n      font-weight: 600;\n      line-height: 1.2;\n      color: ",
        ";\n      white-space: nowrap;\n      opacity: 0;\n      pointer-events: none;\n      transform: translate(4px, -50%);\n      transition: opacity 0.15s, transform 0.15s;\n    }\n    &:hover,\n    &:focus-visible {\n      background: ",
        ";\n      color: ", ";\n    }\n    &:focus-visible {\n      outline: 2px solid ",
        ";\n      outline-offset: 1px;\n    }\n    &:active {\n      transform: scale(0.9);\n    }\n    &.fav {\n      color: ",
        ";\n    }\n    &:disabled {\n      cursor: progress;\n    }\n    @media (hover: hover) {\n      &:hover .notice {\n        opacity: 1;\n        transform: translate(0, -50%);\n      }\n    }\n  }\n  /* Signed out, the pointer meets the wrapper and not the button: the same answer from it. */\n  .protector:hover .tool-bookmark {\n    background: ",
        ";\n    color: ",
        ";\n  }\n  @media (hover: hover) {\n    .protector:hover .notice {\n      opacity: 1;\n      transform: translate(0, -50%);\n    }\n  }\n"]);
      return T = function() {
        return n
      },
        n
    }
    function A() {
      var n = (0, Z.Z)(["\n    flex-direction: row;\n    align-items: flex-start;\n    gap: 14px;\n    padding: 16px 52px 16px 16px;\n    border-radius: 14px;\n    &:hover {\n      transform: none;\n    }\n    .tool-icon {\n      width: 40px;\n      max-width: 40px;\n      height: 40px;\n      object-position: center;\n    }\n    .tool-text {\n      flex: 1;\n      min-width: 0;\n      margin-top: 0;\n    }\n    .tool-name {\n      font-size: 16px;\n    }\n    .tool-description {\n      -webkit-line-clamp: 2;\n      margin-top: 3px;\n      font-size: 14px;\n      line-height: 1.45;\n    }\n    .tool-open {\n      display: none;\n    }\n  "]);
      return A = function() {
        return n
      },
        n
    }
    function P() {
      var n = (0, Z.Z)(["\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  width: 100%;\n  height: 100%;\n  padding: 24px;\n  border: 1px solid ",
        ";\n  border-radius: 16px;\n  background: ", ";\n  box-shadow: ", ";\n  color: ",
        ";\n  cursor: pointer;\n  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;\n  &:hover {\n    border-color: ",
        ";\n    box-shadow: 0 10px 24px ",
        ";\n    transform: translateY(-3px);\n  }\n  &:active {\n    transform: translateY(-1px);\n  }\n  &:focus-visible {\n    outline: 3px solid ",
        ";\n    outline-offset: 2px;\n  }\n\n  .tool-icon {\n    flex: 0 0 auto;\n    width: auto;\n    max-width: 60px;\n    height: 44px;\n    object-fit: contain;\n    object-position: left center;\n    transition: transform 0.2s;\n  }\n  &:hover .tool-icon {\n    transform: scale(1.06);\n  }\n  .tool-text {\n    width: 100%;\n    margin-top: 18px;\n  }\n  .tool-name {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    font-family: ",
        ";\n    font-size: 17px;\n    font-weight: 700;\n    /* A name on two lines reads as one name: the lines sit close. */\n    line-height: 1.3;\n    letter-spacing: -0.2px;\n  }\n  .tool-description {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 3;\n    margin-top: 6px;\n    font-size: 15px;\n    line-height: 1.5;\n    color: ",
        ";\n  }\n  .tool-open {\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    /* Pushed to the foot, so the cards of a row end on the same line. */\n    margin-top: auto;\n    padding-top: 18px;\n    font-size: 14px;\n    font-weight: 600;\n    color: ",
        ";\n    i {\n      font-size: 18px;\n      transition: transform 0.2s;\n    }\n  }\n  &:hover .tool-open i {\n    transform: translateX(4px);\n  }\n\n  /* On a phone the cards are one to a row and there are hundreds of them: each lies flat,\n     the icon beside the words, at about half the height. */\n  ",
        "\n"]);
      return P = function() {
        return n
      },
        n
    }
    var S = N.default.div.withConfig({
      componentId: "sc-76500e7d-0"
    })(T(), z.BC.phone(_()), (function(n) {
      return n.theme.colors.borderDark
    }), (function(n) {
      return n.theme.colors.font
    }), (function(n) {
      return n.theme.colors.white
    }), (function(n) {
      return (0, C.m4)(n.theme.colors.blue, .1)
    }), (function(n) {
      return n.theme.colors.blue
    }), (function(n) {
      return n.theme.colors.blue
    }), (function(n) {
      return n.theme.colors.blue
    }), (function(n) {
      return (0, C.m4)(n.theme.colors.blue, .1)
    }), (function(n) {
      return n.theme.colors.blue
    })),
      D = N.default.a.withConfig({
        componentId: "sc-76500e7d-1"
      })(P(), (function(n) {
        return n.theme.colors.border
      }), (function(n) {
        return n.theme.colors.background2
      }), (function(n) {
        return n.theme.shadows.short
      }), (function(n) {
        return n.theme.colors.font
      }), (function(n) {
        return (0, C.m4)(n.theme.colors.blue, .45)
      }), (function(n) {
        return (0, C.m4)(n.theme.colors.blue, .12)
      }), (function(n) {
        return (0, C.m4)(n.theme.colors.blue, .5)
      }), (function(n) {
        return n.theme.default.fontHeading
      }), (function(n) {
        return n.theme.colors.font2
      }), (function(n) {
        return n.theme.colors.blue
      }), z.BC.phone(A())),
      M = function(n) {
        var t,
          e = n.id,
          c = n.slug,
          l = n.title,
          u = (0, b.Z)(),
          d = u.user,
          p = u.accessToken,
          x = u.hash,
          v = (0, r.Z)((0, m.Z)(), 2),
          w = v[0],
          Z = w.favs,
          N = w.isFavsUpdating,
          C = v[1],
          z = null === Z || void 0 === Z || null === (t = Z.tools) || void 0 === t ? void 0 : t.includes(e),
          _ = function() {
            var n = (0, o.Z)((function(n) {
              var t,
                e,
                o,
                r,
                i;
              return (0, a.__generator)(this, (function(a) {
                switch (a.label) {
                  case 0:
                    C((0, g.xc)(!0)),
                      a.label = 1;
                  case 1:
                    return a.trys.push([1, 4,, 5]),
                      e = h().put,
                      o = ["/api/favs/update", {
                        hash: null === Z || void 0 === Z ? void 0 : Z.hash,
                        tools: n
                      }],
                      [4, (0, k.$)({
                        accessToken: p,
                        hash: x
                      })];
                  case 2:
                    return [4, e.apply(h(), o.concat(a.sent()))];
                  case 3:
                    return t = a.sent(),
                      C((0, g.vx)(t.data.favs)),
                      [3, 5];
                  case 4:
                    return r = a.sent(),
                      401 !== (null === (i = r.response) || void 0 === i ? void 0 : i.status) && (0, y._N)("An error occured while updating your favorite tools. Please try again later."),
                      [3, 5];
                  case 5:
                    return C((0, g.xc)(!1)),
                      [2]
                }
              }))
            }));
            return function(t) {
              return n.apply(this, arguments)
            }
          }();
        return (0, s.jsx)(j.Z, {
          children: (0, s.jsxs)("button", {
            id: "bookmark-".concat(c),
            className: f()("tool-bookmark", {
              "logged-in": d,
              fav: z
            }),
            type: "button",
            onClick: function(n) {
              n.preventDefault(),
                n.stopPropagation();
              var t = z ? Z.tools.filter((function(n) {
                return n !== e
              })) : (0, i.Z)((null === Z || void 0 === Z ? void 0 : Z.tools) || []).concat([e]);
              _(t)
            },
            disabled: N,
            "aria-label": z ? "Remove ".concat(l, " from favorites") : "Add ".concat(l, " to favorites"),
            "aria-pressed": Boolean(z),
            children: [(0, s.jsx)("div", {
              className: "notice",
              children: z ? "Remove from favorites" : "Add to favorites"
            }), (0, s.jsx)("i", {
              className: f()("bx", z ? "bxs-heart" : "bx-heart")
            }), (0, s.jsx)("div", {
              className: "circle"
            })]
          })
        })
      },
      X = function(n) {
        var t = n.item,
          e = v(),
          o = e.dispatch,
          r = e.getState;
        return (0, s.jsxs)(S, {
          children: [(0, s.jsx)(u(), {
            href: "/tools/".concat(t.slug),
            passHref: !0,
            children: (0, s.jsxs)(D, {
              className: "tool",
              title: "Online ".concat(t.title),
              onClick: function() {
                var n,
                  e,
                  i = null === (n = r().favs) || void 0 === n || null === (e = n.tools) || void 0 === e ? void 0 : e.includes(t.id);
                o((0, g.nj)(i ? t.slug : null))
              },
              children: [(0, s.jsx)("img", {
                loading: "lazy",
                className: "tool-icon",
                src: "/assets/tools/list/".concat(t.slug, ".svg"),
                width: "44",
                height: "44",
                alt: t.title
              }, t.slug), (0, s.jsxs)("div", {
                className: "tool-text",
                children: [(0, s.jsx)("div", {
                  className: "tool-name",
                  children: t.title
                }), (0, s.jsx)("div", {
                  className: "tool-description",
                  children: t.description
                })]
              }), (0, s.jsxs)("div", {
                className: "tool-open",
                children: ["Open tool", (0, s.jsx)("i", {
                  className: "bx bx-right-arrow-alt"
                })]
              })]
            })
          }), !w.L2 && (0, s.jsx)(M, {
            id: t.id,
            slug: t.slug,
            title: t.title
          })]
        })
      },
      B = (0, c.memo)(X)
  },
  891872: function(n, t, e) {
    e.d(t, {
      b: function() {
        return o
      },
      c: function() {
        return r
      }
    });
    var o = function(n) {
      var t = atob("MTAwMTUuaW8="),
        e = (new Date).toString(),
        o = atob("RmF0aWggVGVsaXM="),
        r = "".concat(t, "\u2022").concat(e);
      return {
        headers: {
          t: n.encrypt(r, o).toString()
        }
      }
    },
      r = function(n, t) {
        var e = t.accessToken,
          r = t.hash;
        return {
          headers: {
            t: o(n).headers.t,
            "X-Access-Token": e,
            "X-Hash": r
          }
        }
      }
  },
  95856: function(n, t, e) {
    e.d(t, {
      $: function() {
        return l
      },
      q: function() {
        return c
      }
    });
    var o = e(147568),
      r = e(570655),
      i = e(891872),
      a = null,
      s = function() {
        return a || (a = Promise.all([e.e(9450), e.e(53751), e.e(32412)]).then(e.t.bind(e, 740452, 23)).then((function(n) {
          return n.default
        }))),
          a
      },
      c = function() {
        var n = (0, o.Z)((function() {
          return (0, r.__generator)(this, (function(n) {
            switch (n.label) {
              case 0:
                return [4, s()];
              case 1:
                return [2, i.b.apply(void 0, [n.sent()])]
            }
          }))
        }));
        return function() {
          return n.apply(this, arguments)
        }
      }(),
      l = function() {
        var n = (0, o.Z)((function(n) {
          var t,
            e;
          return (0, r.__generator)(this, (function(o) {
            switch (o.label) {
              case 0:
                return t = n.accessToken,
                  e = n.hash,
                  [4, s()];
              case 1:
                return [2, i.c.apply(void 0, [o.sent(), {
                  accessToken: t,
                  hash: e
                }])]
            }
          }))
        }));
        return function(t) {
          return n.apply(this, arguments)
        }
      }()
  }
}]);