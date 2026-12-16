(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[8591], {
  102237: function(e, t, n) {
    (window.__NEXT_P = window.__NEXT_P || []).push(["/tools/engine-sound-simulator", function() {
      return n(908329)
    }])
  },
  908329: function(e, t, n) {
    "use strict";
    n.r(t),
      n.d(t, {
        __N_SSG: function() {
          return w
        },
        default: function() {
          return b
        }
      });
    var o = n(626042),
      a = n(269396),
      r = n(785893),
      s = n(877650),
      i = n(667294),
      h = n(909283),
      l = n(567895),
      u = n(380001),
      d = n(261108),
      p = n(513096),
      c = n(365729),
      g = {
        file: "engine-sound",
        title: function(e) {
          return (0, u.mW)(e).name
        }
      },
      m = function() {
        var e = (0, p.ZP)({
          engines: u.ZP,
          defaults: {
            engine: "v8"
          }
        }),
          t = e.engine,
          n = (0, i.useMemo)((function() {
            return u.ZP.filter((function(e) {
              return e.id !== t.id
            })).map((function(e) {
              return {
                value: e.id,
                label: e.name,
                cfg: e
              }
            }))
          }), [t.id]);
        return (0, r.jsxs)(d.i, {
          children: [(0, r.jsx)(h.A, {
            sim: e
          }), (0, r.jsx)(h.R8, {}), (0, r.jsx)(h.YR, {
            sim: e
          }), (0, r.jsxs)("div", {
            className: "es-extras",
            children: [(0, r.jsx)(l.zt, {
              sim: e
            }), (0, r.jsx)(l.$x, {
              sim: e
            })]
          }), (0, r.jsx)(l.XJ, {
            sim: e,
            aLabel: t.name,
            aCfg: t,
            choices: n,
            defaultB: "v12" === t.id ? "v8" : "v12",
            title: "Compare two engines"
          }, t.id), (0, r.jsxs)("div", {
            className: "es-tray",
            children: [(0, r.jsxs)("div", {
              className: "es-settings",
              children: [(0, r.jsx)(c.Z, {
                name: "volume",
                label: "Volume",
                unit: "%",
                min: 0,
                max: 100,
                value: e.volume,
                onChange: function(t) {
                  return e.setVolume(t.target.value)
                }
              }), (0, r.jsx)(c.Z, {
                name: "bass",
                label: "Bass",
                unit: " dB",
                min: -6,
                max: 9,
                value: e.bass,
                onChange: function(t) {
                  return e.setBass(t.target.value)
                }
              })]
            }), (0, r.jsx)(l.KN, {
              sim: e,
              names: g
            })]
          })]
        })
      },
      f = "Engine Sound Simulator",
      y = {
        title: f,
        metaTitle: "Engine Sound Simulator Online: Rev a V8, V12, W16, Rotary and More",
        slug: "engine-sound-simulator",
        description: "Free engine sound simulator online: rev 17 engines from a muscle V8 to a W16, rotary or diesel. Launch control, anti-lag, a 0\u2013100 timer, A/B comparison, and your rev as MP3, WAV, ringtone or loop.",
        summary: "Hold the pedal to rev 17 engines with real firing orders, time 0\u2013100, compare two and save MP3 or WAV.",
        content: [{
          type: "h2",
          content: "What is ".concat(f, "?")
        }, {
          type: "p",
          content: "".concat(f,
            " is a free <strong>online engine simulator</strong> that makes the sound of a running engine in your browser. Hold the gas pedal, on a phone, with the mouse or with the W key, and the engine revs at once. Let go and it falls back to idle with pops and crackle from the exhaust. Seventeen engines are one tap away: a cross-plane muscle V8, a flat-plane V8, a raspy V6, a V10, a V12 and a quad-turbo W16; a turbo inline-3, a high-rev inline-4, a turbo inline-5, a turbo inline-6 and a twin-turbo JDM-style straight-6; a turbo boxer-4, a flat-6, a twin-rotor and a three-rotor rotary; a V-twin motorcycle and a turbo diesel truck.")
        }, {
          type: "p",
          content: "Each engine fires its cylinders in its <strong>real firing order</strong>, so the V8 burbles, the V12 wails, the boxer rumbles and the rotary buzzes. A tachometer, shift lights and the live firing frequency show what you hear. You can rev in neutral or drive through the gears, switch on launch control, anti-lag or a supercharger, time your 0\u2013100 km/h and quarter mile, and play two engines one after the other to compare them. Record your rev and download it as MP3 or WAV, cut to a ringtone or a seamless loop. There is nothing to install, no account and no ads on the tool."
        }, {
          type: "img",
          src: "/assets/tools/pages/engine-sound-simulator/engine-sound-simulator.jpg",
          alt: "Engine sound simulator online revving a V10 at 6,920 rpm in third gear: tachometer needle climbing, shift lights on, firing frequency 577 Hz and the gas pedal held down"
        }, {
          type: "h2",
          content: "How to use the engine sound simulator"
        }, {
          type: "ol",
          content: ["<strong>Hold the gas pedal.</strong> The first press starts the engine and revs it; the longer you hold, the higher it revs, up to the rev limiter. Where you press sets the throttle: the top of the pedal floors it, halfway up gives about 60%, and the pad fills up to the throttle you give, with the percentage under it. Part throttle holds a steady rpm, so you can listen to one engine speed. On a computer, hold <strong>W</strong>, the up arrow or Space.",
            "<strong>Let go</strong> to hear it fall back to idle. Lift at high revs and unburnt fuel pops in the exhaust; a quick tap gives a throttle blip.",
            "<strong>Pick another engine</strong> from the cards under the dashboard, press 1 to 0 for the first ten, or step through all of them with [ and ]. You can switch while the engine is running, even on the move: the new engine takes the gear of its own gearbox that fits the road speed. With the engine off, a tap on a card starts it with the starter motor. Each card draws its engine: the angle of the banks, the cylinders and the crankpins, and the pistons move while it runs.",
            "<strong>Drive</strong>: choose Auto to pull away and let the gearbox shift by itself, or Manual to shift with the gear lever next to the pedals: tap + to shift up and \u2212 to shift down (E and Q). Hold the brake pedal or S to slow down.",
            "<strong>Add effects</strong> under the engines: launch control, anti-lag, a supercharger, straight-cut gears or an engine brake, and pops Off, On or Loud.",
            "<strong>Time a run or compare</strong>: in Auto or Manual, stop and floor it to time 0\u2013100 km/h and the quarter mile, or press Do a run for me. Compare two engines plays the same rev on both and draws their revs.",
            "<strong>Record</strong>: press Record (or R), rev the engine, press Stop, then cut it, play it back and download it as MP3 or WAV. <strong>Copy link</strong> shares the engine, effects and settings."]
        }, {
          type: "h2",
          content: "The 17 engines and why each sounds different"
        }, {
          type: "p",
          content: "An engine's sound is mostly its exhaust: a train of pressure pulses, one each time a cylinder opens its exhaust valve. How many pulses come per second, and how evenly they are spaced on each side of the engine, decide what you hear."
        }, {
          type: "table",
          head: ["Engine", "Firing", "Redline", "What you hear"],
          rows: [["Muscle V8 (cross-plane)", "1-8-4-3-6-5-7-2", "6,500 rpm",
            "Uneven pulses on each bank: the deep, lumpy V8 burble"], ["Flat-plane V8", "1-5-3-7-4-8-2-6", "9,000 rpm",
              "Each bank fires evenly like an inline-4: a high scream"], ["Raspy V6 (60\xb0)", "Every 120\xb0",
                "7,400 rpm", "Even pulses on two short banks: a hard rasp"], ["V10", "Every 72\xb0", "8,700 rpm",
                  "A hard, metallic howl"], ["V12", "Every 60\xb0", "8,500 rpm", "The smoothest, highest-pitched wail"],
            ["Quad-turbo W16", "Every 45\xb0", "6,700 rpm",
              "Sixteen cylinders on one crank: a deep, smooth roar and a gale of boost"], ["Turbo inline-3",
                "1-2-3, every 240\xb0", "6,500 rpm", "An off-beat thrum, like half a straight six"], ["Turbo inline-6",
                  "1-5-3-6-2-4", "7,000 rpm", "Silky straight six, turbo whistle and flutter"], ["High-rev inline-4",
                    "1-3-4-2", "8,500 rpm", "A rasp with a hard intake bark at the top"], ["Turbo inline-5",
                      "1-2-4-5-3, every 144\xb0", "7,000 rpm", "The warbling five-cylinder of rally cars"], ["JDM twin-turbo straight-6",
                        "1-5-3-6-2-4", "7,800 rpm", "The tuner-era Japanese six: metallic, two big turbos, loud flutter"],
            ["Turbo boxer-4", "1-3-2-4, unequal headers", "7,000 rpm", "The off-beat boxer rumble"], ["Flat-6",
              "1-6-2-4-3-5", "9,000 rpm", "The metallic wail of a sports car at high revs"], ["Twin-rotor rotary",
                "2 pulses per shaft turn", "9,000 rpm", "Brap-brap idle and a buzzing howl"], ["Three-rotor rotary",
                  "3 pulses per shaft turn", "9,000 rpm", "A smoother, sawing race-car howl"], ["V-twin motorcycle",
                    "315\xb0 and 405\xb0 gaps", "5,800 rpm", "The potato-potato beat of a cruiser"], ["Turbo diesel truck",
                      "1-5-3-6-2-4", "3,200 rpm", "Low grumble, injector clatter, spooling turbo"]]
        }, {
          type: "p",
          content: "The <strong>V8 engine sound</strong> people know from American muscle cars comes from the cross-plane crankshaft. The engine as a whole fires every 90\xb0, but each bank of four cylinders fires at uneven gaps, and each bank has its own exhaust pipe. The flat-plane V8 of Italian supercars has the same cylinder count, yet each bank fires every 180\xb0, so it sounds like two inline-4s and screams instead of burbling. The engine cards show why: the cross-plane crank has four crankpins at 90\xb0 to each other, the flat-plane crank only two, 180\xb0 apart. Hear both one after the other with keys 1 and 2, or press Play A then B under Compare two engines."
        }, {
          type: "p",
          content: "Cylinder count sets the pitch, the firing gaps set the rhythm. The inline-5 fires every 144\xb0, between the even beat of a four and the smooth hum of a six, which gives it its warble. The inline-3 fires every 240\xb0 and thrums like half a straight six. The W16 joins two narrow V8s on one crank and fires every 45\xb0, so at the same rpm it is twice as busy as a V8 and sounds like a deep, smooth roar. The three-rotor rotary adds a third pulse to each shaft turn and turns the two-rotor brap into a sawing howl."
        }, {
          type: "h2",
          content: "How the engine sound is made"
        }, {
          type: "p",
          content: "The simulator is an <strong>engine sound generator</strong> built from the physics of the exhaust, not from recordings. Every cylinder sends out a pressure pulse at its own crank angle. The pulse travels down its header runner, meets the other cylinders of its bank in the collector, and then rings in the exhaust pipe, which adds its resonance. The muffler softens the highs and the tailpipe gives the final tone. Combustion changes a little from one cycle to the next, which gives the idle its lope. The intake roars with the throttle, a turbo whistles as boost builds, and a diesel knocks on every firing."
        }, {
          type: "p",
          content: "The pitch you hear is the <strong>firing frequency</strong>: rpm \xf7 60 \xd7 cylinders \xf7 2 for a four-stroke engine. A V8 at 6,000 rpm fires 6,000 \xf7 60 \xd7 4 = 400 times a second (400 Hz); an inline-4 at 3,000 rpm fires at 100 Hz; a V12 at 8,000 rpm at 800 Hz. A rotary fires once per rotor per turn of the shaft, so a twin-rotor at 9,000 rpm also gives 300 Hz. The dashboard shows this number live under Firing."
        }, {
          type: "p",
          content: "Behind the sound runs a small engine model: torque, friction, engine braking, an idle controller, a clutch, a six- or seven-speed gearbox and the car's mass, drag and brakes. This is why the revs climb in about a second in neutral, slower in a high gear, and drop when the gearbox shifts up, and why the exhaust gets louder and harder as the revs and the load rise."
        }, {
          type: "h2",
          content: "Rev mode, automatic and manual gearbox"
        }, {
          type: "ul",
          content: ["<strong>Rev</strong> (the default) keeps the gearbox in neutral, like revving a parked car. It is the quickest way to hear an engine from idle to the limiter.",
            "<strong>Auto</strong> pulls away in first gear and shifts up by itself: early with a light foot, near the redline at full throttle. It shifts down when you slow down or press the pedal hard, one gear at a time under braking, and it only shifts up while you are on the gas. Coasting off both pedals, it steps down a gear as the revs fall, as a sporty automatic does, so the engine is ready to pull when you press the gas again.",
            "<strong>Manual</strong> leaves the gears to you. A sequential gear lever appears next to the pedals: tap + or press E to shift up, tap \u2212 or press Q to shift down. Its knob shows the gear. Downshifts blip the throttle to match the revs, as a good driver would, and like a real sequential box it refuses a downshift that would throw the engine past its rev limiter. The clutch works by itself: stop in any gear and the engine idles, press the gas and it pulls away, from higher revs the further you press."]
        }, {
          type: "p",
          content: "The speed shows in km/h or mph: pick one with the km/h and mph switch at the bottom right of the dashboard. The page remembers your choice. In Auto and Manual a brake pedal appears next to the gas, and the S key works as the brake."
        }, {
          type: "h2",
          content: "Pops, crackle, the rev limiter and turbo flutter"
        }, {
          type: "p",
          content: "Lift off the gas at high revs and the injectors stop, but the exhaust is still hot: leftover fuel burns in the pipe and pops. The harder you revved, the more it crackles. The <strong>rev limiter</strong> cuts the spark when the engine hits its limit, so it bounces off the limiter with a rapid brap-brap-brap, and the shift lights flash. An upshift at full throttle sounds as in a real car: the throttle shuts, the note fades to a hollow whoosh as the revs drop to the next gear, and swells back as the clutch bites and the manifold fills again; a hot sports exhaust may burble once or twice in between. The turbo engines whistle as boost builds and blow off on a sharp lift or a hard shift. Set Pops and crackle to Off for a clean sound, or to Loud for a crackle tune."
        }, {
          type: "h2",
          content: "Launch control, anti-lag, supercharger and other effects"
        }, {
          type: "ul",
          content: ["<strong>Launch control</strong> (a two-step limiter): in Rev it holds the revs at about half the redline and bangs. Driving, stop, hold the brake and floor the gas: the revs hold, then let go of the brake to launch.",
            "<strong>Anti-lag</strong>, for turbo engines: off the throttle the engine keeps burning fuel in the exhaust, so the turbo stays spooled and the exhaust fires a string of bangs, the rally-car sound.",
            "<strong>Supercharger</strong>, for engines without a turbo: a belt-driven blower adds power and the whine that rises with the revs.",
            "<strong>Straight-cut gears</strong>: a race gearbox whine that rises with road speed.",
            "<strong>Engine brake</strong>, for the diesel: the jake brake barks when you lift and slows the truck much faster."]
        }, {
          type: "h2",
          content: "0\u2013100 km/h and quarter-mile timer"
        }, {
          type: "p",
          content: "Switch to Auto or Manual and come to a stop: the timer arms itself. Floor the gas and it times <strong>0\u201360 mph, 0\u2013100 km/h, 0\u2013200 km/h and the quarter mile</strong> (402 m) with the trap speed, until you brake. Do a run for me makes a full-throttle run from a stop, with launch control if it is on. Copy result copies the times with a link, so a friend can try to beat them with the same engine. The muscle V8 does 0\u2013100 km/h in about 5.1 seconds (4.5 with launch control) and the quarter mile in about 13; the times are those of the simulated car, so treat them as a game, not as a test of a real model."
        }, {
          type: "h2",
          content: "Compare two engines"
        }, {
          type: "p",
          content: "Compare two engines plays the same short script on both: a blip, a full rev and the lift-off, first with the engine you are on (A), then with the one you pick (B). It draws both rev traces on one chart, so you see which revs faster and drops quicker, and you hear the two sounds back to back with nothing else changed."
        }, {
          type: "h2",
          content: "Record your rev and download it as MP3, WAV, ringtone or loop"
        }, {
          type: "p",
          content: "Press <strong>Record</strong>, rev, shift or drive, and press Stop. The recording is up to one minute of stereo sound at your device's sample rate (usually 48 kHz). Cut it with Start and Length, or pick <strong>Ringtone 30 s</strong> or <strong>Loop 4 s</strong>: a seamless loop fades its last quarter second into its start, so it repeats in a game or a video edit without a click. Save it as a 192 kbps MP3 or a 16-bit WAV. Play it back on the page, then download it to use in a video edit, a game prototype, a presentation or as a <strong>fake engine sound</strong> for a prank. It is recorded straight from the simulator, before the volume slider, so it stays clean however loud your speakers are. Nothing is uploaded: the sound is made and recorded in your browser."
        }, {
          type: "h2",
          content: "Keyboard shortcuts"
        }, {
          type: "table",
          head: ["Key", "Action"],
          rows: [["W, up arrow or Space (hold)", "Gas"], ["S or down arrow (hold)", "Brake"], ["E or right arrow",
            "Shift up"], ["Q or left arrow", "Shift down"], ["1 to 0", "Choose one of the first ten engines"], ["[ and ]",
              "Previous or next engine"], ["I", "Start or stop the engine"], ["R", "Start or stop recording"]]
        }, {
          type: "h2",
          content: "Limits"
        }, {
          type: "p",
          content: "The sounds are synthesised from each engine's layout and firing order. They are close to the real thing in rhythm and character, but they are not recordings of a specific car model, and the simulator does not model bore, stroke or cam timing. It is made for hearing, playing and recording engines, not for engineering. For the best sound, use headphones or a speaker with some bass; small phone speakers lose the low burble of a V8 or a diesel."
        }, {
          type: "h2",
          content: "FAQ"
        }, {
          type: "h3",
          content: "Is the engine sound simulator free?"
        }, {
          type: "p",
          content: "Yes. All 17 engines, the effects, the timer, recording and MP3 or WAV download are free, with no sign-up, no watermark and no limit on how often you use it."
        }, {
          type: "h3",
          content: "Does it work on a phone?"
        }, {
          type: "p",
          content: "Yes. Hold the gas pedal with your thumb; the brake works the same way. On an iPhone, the first tap turns on the sound. If you hear nothing, check the volume, and the silent switch on older iOS versions."
        }, {
          type: "h3",
          content: "Which engine sounds best?"
        }, {
          type: "p",
          content: "It is a matter of taste. The muscle V8 is the classic burble, the V10 and V12 sound like race and super cars at high revs, and the rotary and boxer are the most distinctive. Try revving each to the limiter and lifting off."
        }, {
          type: "h3",
          content: "Why does a V8 sound different from a V12?"
        }, {
          type: "p",
          content: "A V12 fires twice as often as a 4-cylinder and 1.5 times as often as a V8 at the same rpm, and its pulses are evenly spaced, so its sound is higher and smoother. A cross-plane V8's pulses are uneven on each bank, which gives the lumpy burble."
        }, {
          type: "h3",
          content: "How do I rev the engine to the limiter?"
        }, {
          type: "p",
          content: "Keep holding the gas pedal in Rev mode. The engine climbs to its limit in about a second and bounces off the limiter until you let go."
        }, {
          type: "h3",
          content: "Can I use the recorded engine sound in my video or game?"
        }, {
          type: "p",
          content: "Yes. The sound is generated by the simulator, not taken from a recording of a real car, so you can use your WAV files in your own videos, games and projects."
        }, {
          type: "h3",
          content: "Can I share my engine with a friend?"
        }, {
          type: "p",
          content: "Press Copy link. The link opens the simulator with the same engine, gearbox mode, effects, bass and pops setting."
        }, {
          type: "h3",
          content: "Can I make an engine ringtone?"
        }, {
          type: "p",
          content: "Yes. Record a rev, pick Ringtone 30 s, move Start to the part you like and download the MP3. Copy it to your phone and choose it as a ringtone or notification sound."
        }, {
          type: "h3",
          content: "What does anti-lag do?"
        }, {
          type: "p",
          content: "On a turbo engine, anti-lag keeps fuel burning in the exhaust when you lift, so the turbo keeps spinning and boost is there the moment you press again. It is what makes rally cars bang and pop between corners. Turn it on with a turbo engine, rev and lift."
        }, {
          type: "h3",
          content: "Is there a Formula 1, exhaust or motorcycle version?"
        }, {
          type: "p",
          content: 'Yes. The <a href="/tools/f1-engine-sound-simulator">F1 Engine Sound Simulator</a> has six Formula 1 eras, from the 1980s turbos to the 2026 engine, with paddle shifts and a trackside pass. The <a href="/tools/exhaust-sound-simulator">Exhaust Sound Simulator</a> puts a stock exhaust, a cat-back, a resonator or muffler delete or a straight pipe on the same engines. For bikes, the <a href="/tools/motorcycle-engine-sound-simulator">Motorcycle Engine Sound Simulator</a> has superbikes, twins, a single and a 2-stroke with a quick-shifter, and the <a href="/tools/harley-sound-simulator">Harley Sound Simulator</a> has five big V-twins with their potato-potato idle.'
        }]
      },
      w = !0,
      b = function() {
        return (0, r.jsx)(s.Z, (0, a.Z)((0, o.Z)({}, y), {
          children: (0, r.jsx)(m, {})
        }))
      }
  }
}, function(e) {
  e.O(0, [81454, 9669, 35360, 60576, 87484, 32984, 65161, 63576, 4139, 98404, 77650, 75504, 49774, 92888, 40179], (function() {
    return t = 102237,
      e(e.s = t);
    var t
  }));
  var t = e.O();
  _N_E = t
}]);