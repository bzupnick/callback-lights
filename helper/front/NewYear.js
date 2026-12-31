.pragma library
.import "Draw.js" as D

// The greetings of 1 January, in the front screen's dots. Each is a picture of 30 x 40 cells at the time t, in
// seconds since it came; only the cells that changed since the last picture are drawn, as this runs in the
// phone's home screen.

var KINDS = ["fireworks", "glasses", "confetti", "fireplace", "cat", "house", "cocoa"]
var FIVE = ["#18c418", "#f5c000", "#ff8a1f", "#ff5040", "#5ab9ff"], DARK = "#1b1b1b"
var SNOW = "#eef4ff", WOOD = "#a8703c", CREAM = "#ffe9c4", GOLD = "#f5b800", GINGER = "#ff9a3c", WARMLY = "#ffb648"

// ---------- the cells ----------
var cells = [], power = [], last = [], blank = [], none = []
for (var z = 0; z < 1200; z++) { blank.push(z >= 30 && z < 1170 ? DARK : ""); none.push(0) }

function part(c, i) { return parseInt(c.substr(1 + i * 2, 2), 16) }
function mix(a, b, k) {
    var o = "#"
    for (var i = 0; i < 3; i++) { var v = Math.round(part(a, i) + (part(b, i) - part(a, i)) * Math.max(0, Math.min(1, k))); o += (v < 16 ? "0" : "") + v.toString(16) }
    return o
}
// A colour at a strength from 0 to 1, in sixteen steps: each is put together once only
var shades = {}
function shade(color, k) {
    var s = shades[color] || (shades[color] = []), i = k >= 1 ? 16 : k <= 0 ? 0 : Math.round(k * 16)
    return s[i] || (s[i] = mix(DARK, color, i / 16))
}
// Light: of two on one cell the stronger stays
function put(c, r, color, k) {
    c = Math.round(c); r = Math.round(r)
    if (c < 0 || c > 29 || r < 1 || r > 38 || k <= 0.04) return
    var i = r * 30 + c
    if (power[i] >= k) return
    power[i] = k
    cells[i] = shade(color, k)
}
// Over whatever is there already
function set(c, r, color, k) {
    c = Math.round(c); r = Math.round(r)
    if (c < 0 || c > 29 || r < 1 || r > 38) return
    var i = r * 30 + c
    power[i] = k === undefined ? 1 : k
    cells[i] = shade(color, power[i])
}
function clear(c, r) { if (c >= 0 && c < 30 && r > 0 && r < 39) { power[r * 30 + c] = 0; cells[r * 30 + c] = DARK } }
function rows(picture, c, r, ink) {
    for (var j = 0; j < picture.length; j++) for (var k = 0; k < picture[j].length; k++) { var i = ink[picture[j].charAt(k)]; if (i) set(c + k, r + j, i) }
}
function digits(font, s, c, r, color) {
    for (var i = 0; i < s.length; i++) {
        var g = font[s.charAt(i)]
        for (var j = 0; j < g.length; j++) for (var k = 0; k < g[j].length; k++) if (g[j].charAt(k) === "#") set(c + k, r + j, color)
        c += g[0].length + 1
    }
}
function digitsMid(font, s, r, color) { digits(font, s, Math.round(15 - D.wide(font, s) / 2), r, color) }

function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
function wave(t, n) { return (Math.sin(t * 7.3 + n * 1.3) + Math.sin(t * 11.7 + n * 2.9) + Math.sin(t * 4.1 + n * 0.7)) / 3 }
function candle(c, r, t) { set(c, r, CREAM, 0.9); set(c, r + 1, CREAM, 0.8); set(c, r - 1, wave(t, c) > 0.1 ? "#ffd040" : "#ff9a2c"); if (wave(t, c + 5) > -0.25) set(c, r - 2, "#ff8a1f", 0.75) }

// ---------- fireworks: rockets in the colours of the five lights, the year is lit up by each ----------
var SHOTS = [[0.0, 8, 8, 4], [1.5, 21, 7, 1], [2.9, 14, 10, 3], [4.3, 6, 7, 0], [5.0, 23, 9, 2], [6.5, 15, 7, 4], [6.9, 5, 11, 1], [7.3, 25, 10, 3]]
function fireworks(t, year) {
    var lit = 0, by = D.WHITE
    t = t % 10.4
    SHOTS.forEach(function(s, n) {
        var a = t - s[0], color = FIVE[s[3]], up = 0.6
        if (a < 0 || a > 2.9) return
        if (a < up) {
            for (var q = 0; q < 5; q++) { var b = Math.max(0, a - q * 0.05) / up; put(s[1] + (1 - b) * (15 - s[1]) * 0.25, 38 - (38 - s[2]) * (1 - (1 - b) * (1 - b)), q ? D.WARM : D.WHITE, 1 - q * 0.2) }
            return
        }
        a -= up
        if (a < 0.45) { lit = 1 - a / 0.45; by = color }
        for (var ring = 0; ring < 2; ring++)
            for (var i = 0, many = ring ? 7 : 14; i < many; i++) {
                var ang = (i + ring * 0.5 + n * 0.3) / many * 2 * Math.PI, x = Math.cos(ang), y = Math.sin(ang), fade = Math.min(1, 1.45 - a / 1.6)
                if (a > 1.2 && rnd(i * 7 + ring * 31 + n + Math.floor(t * 9)) < 0.45) fade *= 0.25
                for (var tail = 0; tail < 4; tail++) {
                    var e = a - tail * 0.09
                    if (e < 0) continue
                    var far = (ring ? 4 : 8) * (1 - Math.exp(-2.6 * e))
                    put(s[1] + x * far, s[2] + y * far + 1.3 * e * e, a < 0.18 ? D.WHITE : color, fade * (1 - tail * 0.27))
                }
            }
    })
    digitsMid(D.BIG, year, 18, lit > 0.06 ? mix(D.WHITE, by, Math.round(lit * 6) / 7) : D.WHITE)
}

// ---------- two glasses meet, bubbles go up ----------
var HALF = [3.6, 3.6, 3.6, 3.6, 3.5, 3.4, 3.2, 2.9, 2.4, 1.6]          // half as wide as the bowl is, from the rim down; then the stem
var GLASS = []                                                        // [column, row, is it wine]
for (var j = 0; j < 17; j++) {
    var mid = 4.2 + (16 - j) * 0.24, c
    if (j < HALF.length) {
        var l = Math.round(mid - HALF[j]), r = Math.round(mid + HALF[j])
        for (c = l; c <= r; c++) if (c === l || c === r || j === HALF.length - 1) GLASS.push([c, j, false]); else if (j > 2) GLASS.push([c, j, true])
    } else if (j < 16) { GLASS.push([Math.round(mid - 0.5), j, false]); GLASS.push([Math.round(mid + 0.5), j, false]) }
    else for (c = 1; c < 8; c++) GLASS.push([c, j, false])
}
function glasses(t, year) {
    var T = t % 5, top = 7, apart = Math.round(T < 0.55 ? 5 * (1 - (T / 0.55) * (T / 0.55)) : T < 0.75 ? 1.4 * Math.sin((T - 0.55) / 0.2 * Math.PI) : 0), beat = Math.floor(t * 5)
    GLASS.forEach(function(d) {
        for (var g = 0; g < 2; g++) {
            var fizz = d[2] && rnd(d[0] * 5 + g * 50 + (d[1] + beat) * 13) < 0.13, c = d[0] + 3 - apart
            set(g ? 29 - c : c, top + d[1], !d[2] ? "#cfe4f2" : fizz ? D.WHITE : GOLD, !d[2] ? 0.95 : fizz ? 1 : 0.95 - (d[1] - 3) * 0.05)
        }
    })
    var a = T - 0.55                                                    // the sparks as they touch
    if (a > 0 && a < 1.3) for (var i = 0; i < 9; i++) {
        var ang = Math.PI * (1.08 + i * 0.105), far = 1.5 + 7 * (1 - Math.exp(-4 * a))
        for (var q = 0; q < 2; q++) put(14.5 + Math.cos(ang) * (far - q) * 1.25, 6 + Math.sin(ang) * (far - q) * 0.75, q ? D.YELLOW : D.WHITE, (1 - a / 1.3) * (1 - q * 0.4))
    }
    for (var b = 0; b < 12; b++) {
        var life = (t * (0.35 + rnd(b) * 0.25) + rnd(b + 40)) % 1, x = b % 2 ? 8 + rnd(b + 80) * 4 : 18 + rnd(b + 80) * 4
        put(x + Math.sin(life * 9 + b) * 1.2, top - life * 7, GOLD, (1 - life) * 0.75)
    }
    digitsMid(D.SMALL, year, 26, D.WHITE)
}

// ---------- the year turns over, then confetti ----------
function confetti(t, year) {
    t = t % 12
    var at = 1.1, takes = 0.7, k = Math.max(0, Math.min(1, (t - at) / takes)), up = Math.round((k * k * (3 - 2 * k)) * 14), a = t - at - takes, top = 25
    if (a > -0.1) for (var i = 0; i < 70; i++) {
        var y = (a + 0.1 - rnd(i) * 2.4) * (8 + rnd(i + 50) * 5), x = rnd(i + 100) * 30 + Math.sin(y * 0.5 + i) * 1.5
        if (y >= 0) put(x, 1 + y % 44, FIVE[i % 5], Math.floor(t * 6 + i) % 3 ? 0.9 : 0.35)
    }
    // it falls behind the words, a dot away from them
    wordsOf().forEach(function(l) { l.near.forEach(function(p) { clear(p[0], p[1]) }) })
    for (var r = inBig() ? top : 8; r < top + 12; r++) for (var c = r < 19 ? 4 : 0; c < (r < 19 ? 26 : 30); c++) if (r < 19 || r >= top) clear(c, r)
    wordsOf().forEach(function(l) { l.cells.forEach(function(p) { set(p[0], p[1], l.color) }) })
    var before = String(Number(year) - 1), on = a > 0 ? D.WHITE : "#c8c8c8", left = 1
    for (var d = 0; d < 4; d++, left += 7) {
        if (before.charAt(d) === year.charAt(d)) { digits(D.BIG, year.charAt(d), left, top, on); continue }
        ;[[before, -up], [year, 14 - up]].forEach(function(w) {
            var g = D.BIG[w[0].charAt(d)], color = w[0] === year ? (a > 0 && a < 0.5 ? D.YELLOW : D.WHITE) : on
            for (var j = 0; j < 12; j++) if (j + w[1] >= 0 && j + w[1] < 12) for (var c = 0; c < 6; c++) if (g[j].charAt(c) === "#") set(left + c, top + j + w[1], color)
        })
    }
}
// In big dots, where the language has words short enough for that; else they stand above the year in small letters
var laid = {}
function wordsOf() {
    if (!inBig()) return []
    if (!laid.en) laid.en = [["HAPPY", 3, D.YELLOW], ["NEW", 10, D.CORAL], ["YEAR", 17, D.BLUE]].map(function(l) {
        var w = D.word(l[0]), left = Math.floor((30 - w.width) / 2), all = w.cells.map(function(c) { return [left + c[0], l[1] + c[1]] }), near = []
        all.forEach(function(p) { for (var y = -1; y < 2; y++) for (var x = -1; x < 2; x++) near.push([p[0] + x, p[1] + y]) })
        return { cells: all, near: near, color: l[2] }
    })
    return laid.en
}
function inBig() { return D.tr("NEW YEAR") === "NEW YEAR" }

// ---------- the fire burns, the year stands on the mantelpiece between two candles ----------
var SOCK = ["www.", "rrr.", "rrr.", "rrrr", ".rrr"], KCOS = SOCK.map(function(x) { return x.split("").reverse().join("") })
function fireplaceStill() {
    for (var r = 10; r < 28; r++) for (var c = 2; c < 28; c++)
        if (!(c > 7 && c < 22 && r > 12) && r % 3 && (c + (Math.floor(r / 3) % 2) * 2) % 4) set(c, r, "#a84a32", c > 5 && c < 24 ? 0.78 : 0.62)
    for (c = 1; c < 29; c++) { set(c, 8, "#c88a4c"); set(c, 9, "#8a5628"); set(c, 28, "#8a5628") }
    rows(SOCK, 3, 10, { w: "#ffffff", r: "#ff4038" })
    rows(KCOS, 23, 10, { w: "#ffffff", r: "#2fbf4a" })
}
function fireplace(t, year) {
    var warm = 0.75 + 0.25 * wave(t * 0.7, 3), c, r
    for (r = 13; r < 28; r++) for (c = 8; c < 22; c++) set(c, r, "#8a2a10", 0.10 + 0.22 * warm * (r - 12) / 15)
    for (c = 9; c < 21; c++) {
        var off = Math.abs(c - 14.5), high = Math.max(1, 12 - off * 1.7 + 3.4 * wave(t, c * 1.7))
        for (var j = 0; j < high; j++) { var q = j / high; set(c, 25 - j, q < 0.34 - off * 0.05 ? "#fff0b0" : q < 0.62 - off * 0.05 ? "#ffc820" : q < 0.86 ? "#ff8a1f" : "#e0401c") }
    }
    for (var i = 0; i < 4; i++) { var up = (t * (0.4 + rnd(i) * 0.3) + rnd(i + 9)) % 1; if (up > 0.45) put(12 + rnd(i + Math.floor(t * 0.5 + rnd(i + 9))) * 6, 25 - up * 12, "#ffb040", (1 - up) * 1.6) }
    for (c = 9; c < 21; c++) { set(c, 26, c % 5 === 1 ? "#d89a60" : "#8a5628"); if (c > 9 && c < 20) set(c, 27, c % 5 === 3 ? "#d89a60" : "#6e4420") }
    candle(2, 6, t); candle(27, 6, t + 3)
    digitsMid(D.SMALL, year, 3, CREAM)
}

// ---------- the cat looks at the fireworks from the warm side of the window ----------
var BODY = ["...#####...", "..#######..", ".#--###--#.", ".#########.", "#--#####--#", "###########", "#--#####--#", "###########", "####---####"]
var HEAD = [".#.....#.", ".##...##.", "#########", "###-#-###", "###-#-###", "#########", ".#######."]
var FAR = [[0.3, 9, 6, 1], [2.4, 21, 7, 4], [4.6, 8, 8, 3], [6.6, 22, 5, 0], [8.3, 7, 6, 2]]
var ROOFS = [2, 3, 3, 1, 2, 4, 4, 2, 2, 3, 3, 3, 2, 4, 4, 1, 3, 3, 2, 2, 3, 1]
function catStill() { for (var r = 2; r < 21; r++) for (var c = 4; c < 26; c++) set(c, r, "#2a4488", 0.42) }
function catFrame() {
    var c, r
    ROOFS.forEach(function(h, i) { for (var j = 0; j < h; j++) { var lamp = (i * 5 + j * 3) % 7 === 0; set(4 + i, 20 - j, lamp ? "#ffd040" : "#0c1226", lamp ? 0.8 : 1) } })
    for (r = 2; r < 21; r++) { set(4, r, "#e8d2ac", 0.85); set(25, r, "#e8d2ac", 0.85); set(15, r, "#e8d2ac", 0.6) }
    for (r = 2; r < 21; r++) for (c = 0; c < (r < 5 ? 7 : r < 8 ? 5 : r < 12 ? 4 : 3); c++) { set(c, r, "#d83a3a", c % 2 ? 0.55 : 0.9); set(29 - c, r, "#d83a3a", c % 2 ? 0.55 : 0.9) }
    for (c = 0; c < 30; c++) { set(c, 1, "#c88a4c"); set(c, 21, "#e8d2ac"); set(c, 22, "#a8703c", 0.8) }
}
// Its shape with a dark edge, so that the night does not touch it
function around(shape, c, r) { for (var j = 0; j < shape.length; j++) for (var k = 0; k < shape[j].length; k++) if (shape[j].charAt(k) !== "." && r + j < 21) for (var x = -1; x < 2; x++) set(c + k + x, r + j, "#000000") }
function cat(t, year) {
    t = t % 11
    var turn = 0, ink = { "#": GINGER, "-": "#94400c" }
    for (var i = 0; i < 7; i++) set(5 + rnd(i + 3) * 20, 2 + rnd(i + 20) * 6, "#ffffff", 0.3 + 0.25 * Math.sin(t * 1.5 + i * 2))
    FAR.forEach(function(s, n) {
        var a = t - s[0]
        if (a < 0 || a > 2.1) return
        turn = s[1] < 15 ? -1 : 1
        if (a < 0.5) { set(s[1], 17 - (17 - s[2]) * a / 0.5, D.WARM, 0.9); return }
        a -= 0.5
        for (var ring = 1; ring < 3; ring++) for (var i = 0; i < 6 * ring; i++) {
            var g = (i + n * 0.4) / (6 * ring) * 2 * Math.PI, far = ring * 2.2 * (1 - Math.exp(-3 * a)), x = s[1] + Math.cos(g) * far, y = s[2] + Math.sin(g) * far + 0.7 * a * a
            if (y > 1.5 && x > 3.5 && x < 25.5) set(x, y, FIVE[s[3]], Math.max(0.12, 1.05 - a / 1.6))
        }
    })
    catFrame()
    around(BODY, 9, 12); around(HEAD, 10 + turn, 5)
    rows(BODY, 9, 12, ink); rows(HEAD, 10 + turn, 5, ink)
    var flick = Math.sin(t * 2.2) > 0.2 ? 1 : 0
    ;[[20, 20], [21, 20], [22, 20], [23, 20 - flick], [24 - flick, 19 - flick]].forEach(function(p, i) { set(p[0], p[1], i === 4 ? "#ffe0b8" : GINGER) })
    candle(6, 19, t)
    digitsMid(D.SMALL, year, 25, D.WHITE)
}

// ---------- a house in the snow, smoke from the chimney, a tree with the five colours ----------
var HOUSE = ["............ss.", "......s.....cc.", ".....sss....cc.", "....ssrss...cc.", "...ssrrrss..cc.", "..ssrrrrrss.cc.", ".ssrrrrrrrsscc.", "ssrrrrrrrrrss..", "..wwwwwwwww....", "..wyyywwddw....", "..wyyywwddw....", "..wyyywwddw....", "..wwwwwwddw...."]
var TREE = ["....Y....", "....g....", "...ggg...", "..ggggg..", "...ggg...", "..ggggg..", ".ggggggg.", "..ggggg..", ".ggggggg.", "ggggggggg", "....t...."]
var BULBS = [[4, 2], [3, 3], [5, 5], [3, 6], [6, 6], [2, 8], [4, 8], [7, 9], [1, 9], [5, 9]]
var CRESCENT = ["..mm.", ".mm..", ".mm..", ".mmm.", "..mmm"]
var WINDOW = ["#c89a30", "#dcab38", "#f0bc3e", "#ffd040"]
function house(t, year) {
    var c, i, lamp = WINDOW[Math.max(0, Math.min(3, Math.floor(2.6 + 2 * wave(t * 0.6, 1))))]
    for (i = 0; i < 9; i++) put(rnd(i + 60) * 20, 1 + rnd(i + 70) * 7, "#ffffff", 0.35 + 0.3 * Math.sin(t * 1.7 + i * 2.3))
    rows(CRESCENT, 23, 2, { m: "#ffe08a" })
    for (i = 0; i < 6; i++) { var up = (t * 0.16 + i / 6) % 1; for (var w = 0; w < (up > 0.4 ? 2 : 1); w++) put(13.4 + up * 4 + Math.sin(up * 7 + t * 0.5) * 0.9 + w, 7.5 - up * 7, "#c8c8d0", 0.75 * (1 - up)) }
    for (i = 0; i < 20; i++) { var y = (t * (2 + rnd(i) * 1.6) + rnd(i + 30) * 24) % 24; put((rnd(i + 90) * 30 + Math.sin(y * 0.45 + i) * 1.4 + 30) % 30, y, SNOW, 0.55 + rnd(i) * 0.4) }
    rows(HOUSE, 1, 10, { s: SNOW, r: "#8a4030", w: WOOD, c: "#a84a32", d: "#4a2a18", y: lamp })
    set(9, 21, "#ffd040", 0.9)
    rows(TREE, 19, 12, { Y: Math.sin(t * 3) > -0.3 ? "#ffe04a" : "#a08020", g: "#1c7a34", t: "#7a4a24" })
    BULBS.forEach(function(b, n) { set(19 + b[0], 12 + b[1], FIVE[n % 5], 0.45 + 0.55 * Math.max(0, Math.sin(t * 2.2 + n * 2.1))) })
    for (c = 0; c < 30; c++) {
        var near = c > 3 && c < 8                                       // the light of the window
        set(c, 23, near ? "#f7e09a" : SNOW); set(c, 24, near ? "#c5c5a7" : "#a8bce0", 0.75)
        if (c > 25 || c === 0 || c === 17 || c === 18) set(c, 22, SNOW)
    }
    for (i = 0; i < 5; i++) { var z = (t * 4 + rnd(i + 200) * 23) % 23; set((rnd(i + 210) * 30 + Math.sin(z * 0.4 + i) * 1.6 + 30) % 30, z, "#ffffff") }       // a few flakes in front
    digitsMid(D.SMALL, year, 26, D.WHITE)
}

// ---------- a cup of cocoa under a string of lights, the year comes out of its steam ----------
var CUP = ["cccccccccccc....", "RRRRRRRRRRRR....", "RRRRRRRRRRRRRR..", "RRRRwRwRRRRR.RR.", "RRRwwwwwRRRR..R.", "RRRwwwwwRRRR..R.", "RRRRwwwRRRRR.RR.", "RRRRRwRRRRRRRR..", "RRRRRRRRRRRR....", ".RRRRRRRRRR.....", "..RRRRRRRR......"]
function cocoa(t, year) {
    t = t % 12
    var c, r, i, come = Math.max(0, Math.min(1, (t - 0.8) / 1.8)), top = 16, left = 8
    for (c = 0; c < 30; c++) {
        var hang = 1 + Math.round(2.4 * Math.sin((c % 15) / 15 * Math.PI))
        set(c, hang, "#3c7a48", 0.6)
        if (c % 3 === 1) set(c, hang + 1, FIVE[Math.floor(c / 3) % 5], 0.4 + 0.6 * Math.max(0, Math.sin(t * 1.8 + c * 1.9)))
    }
    for (i = 0; i < 3; i++) for (r = 6; r < top - 1; r++)
        put(left + 2 + i * 3.7 + Math.sin(r * 0.75 + t * 1.9 + i * 1.7) * (0.5 + (top - r) * 0.13), r, "#e8e8f0", 0.62 * (1 - (top - 1 - r) / 12) * (0.75 + 0.25 * Math.sin(r * 1.1 + t * 3 + i * 2)))
    var wd = D.wide(D.SMALL, year), x = Math.round(15 - wd / 2)
    if (come > 0.7) for (r = 7; r < 12; r++) for (c = x - 1; c <= x + wd; c++) clear(c, r)
    for (var n = 0; n < year.length; n++) {                             // the digits swim into their places
        var g = D.SMALL[year.charAt(n)]
        for (var j = 0; j < 5; j++) for (var q = 0; q < g[j].length; q++)
            if (g[j].charAt(q) === "#") set(x + q + Math.sin(t * 4 + j * 1.3 + n) * 2.5 * (1 - come), 7 + j + 2.5 * (1 - come), D.WHITE, come * come)
        x += g[0].length + 1
    }
    rows(CUP, left, top, { c: "#7a4526", R: "#e83a3a", w: "#ffffff" })
    var bob = Math.sin(t * 1.6) > 0 ? 1 : 0
    ;[[2, 0], [3, 0], [6, 1], [7, 1], [9, 0]].forEach(function(m) { set(left + m[0], top - (m[1] === bob ? 1 : 0), "#fff4e6") })
    for (c = 5; c < 22; c++) set(c, top + 11, "#e8e8f0", 0.8)
    for (c = 0; c < 30; c++) set(c, top + 12, WOOD, 0.8)
}

// ---------- the page ----------
// How it moves, where the words stand (their first line, in pixels) and their colour, and what of it never changes
var PAGES = {
    fireworks: { draw: fireworks, y: 129, step: 15, ink: D.YELLOW },
    glasses: { draw: glasses, y: 131, step: 14, ink: GOLD },
    confetti: { draw: confetti, y: 40, step: 24, ink: D.YELLOW, still: null },
    fireplace: { draw: fireplace, y: 129, step: 14, ink: WARMLY, still: fireplaceStill },
    cat: { draw: cat, y: 128, step: 14, ink: GINGER, still: catStill },
    house: { draw: house, y: 131, step: 14, ink: "#9ccfff" },
    cocoa: { draw: cocoa, y: 130, step: 14, ink: WARMLY }
}
function known(kind) { return PAGES[kind] ? kind : KINDS[0] }

var bases = {}
function base(kind) {
    if (!bases[kind]) {
        cells = blank.slice(); power = none.slice()
        if (PAGES[kind].still) PAGES[kind].still()
        bases[kind] = [cells, power]
    }
    cells = bases[kind][0].slice()
    power = bases[kind][1].slice()
}
// fresh: nothing of the last picture is there any more
function paint(ctx, kind, t, year, fresh) {
    var p = PAGES[known(kind)], lines = p.draw === confetti && inBig() ? [] : [D.tr("HAPPY"), D.tr("NEW YEAR")], from = Math.floor((p.y - 10) / 4), to = Math.ceil((p.y + p.step + 19) / 4), touched = fresh
    base(known(kind))
    p.draw(t, String(year))
    if (fresh) { ctx.fillStyle = "#000000"; ctx.fillRect(0, 0, 128, 160) }
    for (var i = 30; i < 1170; i++) {
        if (!fresh && cells[i] === last[i]) continue
        ctx.fillStyle = cells[i]
        var r = Math.floor(i / 30)
        ctx.fillRect(4 + (i - r * 30) * 4, 1 + r * 4, 3, 3)
        if (r >= from && r <= to) touched = true
    }
    last = cells
    if (!touched) return
    lines.forEach(function(s, n) {
        var w = D.word(s), high = p.draw !== confetti && w.cells.some(function(c) { return c[1] < 0 })      // marks over the letters need room of their own
        D.fineOn(ctx, w, Math.floor((64 - w.width) / 2), !high ? p.y + n * p.step : n ? 149 : Math.min(p.y + 1, 132), p.ink)
    })
}
