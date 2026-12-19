
// ============================================
// SUPER CRIA 0.13.0
// VISUAL UPDATE - COMUNIDADE
// ============================================

(function () {

    function comunidadeAtiva013() {
        return level === 1;
    }

    // ========================================
    // NOVAS CASAS
    // ========================================

    const casaAnterior013 = artHouse;

    artHouse = function (x, y, w, h, seed, distant) {

        if (!comunidadeAtiva013()) {
            return casaAnterior013(...arguments);
        }

        const cores = distant
            ? ["#a7b4ac", "#bdb29f", "#a4b6bf", "#c2aca0"]
            : ["#d59b68", "#c97558", "#e3c68a",
               "#7faeaa", "#b39bb9", "#b8b4a5"];

        const cor = cores[
            Math.floor(artRandom(seed) * cores.length)
        ];

        x = Math.round(x);
        y = Math.round(y);

        // Parede e profundidade

        rect(x + 5, y + 4, w, h, "#536965");
        rect(x, y, w, h, cor);

        rect(x, y, 4, h, "#ffffff30");
        rect(x + w - 8, y, 8, h, "#00000025");

        // Textura da fachada

        if (!distant) {

            for (let r = 0; r < h - 8; r += 10) {

                for (let c = 0; c < w - 12; c += 18) {

                    if (artRandom(seed + r * 31 + c) > .65) {

                        rect(x + c, y + r,
                            12, 2, "#ffffff20");

                        rect(x + c, y + r + 7,
                            12, 1, "#00000015");
                    }
                }
            }
        }

        // Laje ou telhado

        if (artRandom(seed + 42) > .55) {

            rect(x - 4, y - 9, w + 8, 10, "#8d5140");
            rect(x - 4, y - 9, w + 8, 3, "#c58b62");

            for (let i = 0; i < w; i += 8) {
                rect(x + i, y - 6, 2, 6, "#754739");
            }

        } else {

            rect(x - 4, y - 7, w + 8, 8, "#777e79");
            rect(x - 4, y - 7, w + 8, 3, "#d7c9ad");
        }

        rect(x, y + 1, w, 4, "#00000020");

        // Janelas detalhadas

        const quantidade = w > 65 ? 2 : 1;

        for (let j = 0; j < quantidade; j++) {

            const wx = x + 8 + j * 30;
            const wy = y + 13;

            rect(wx - 2, wy - 2, 23, 25, "#625d51");
            rect(wx, wy, 19, 21, "#e3dbc4");
            rect(wx + 2, wy + 2, 15, 17, "#36515e");

            rect(wx + 3, wy + 3, 6, 8, "#81adb9");
            rect(wx + 9, wy + 2, 2, 17, "#cbd4cd");
            rect(wx + 2, wy + 10, 15, 2, "#cbd4cd");

            rect(wx - 3, wy + 22, 25, 3, "#8b8272");
        }

        // Porta

        if (h > 65) {

            const px = x + w - 25;
            const py = y + h - 32;

            rect(px - 2, py - 2, 21, 34, "#62584c");
            rect(px, py, 17, 32, "#80674f");
            rect(px + 2, py + 2, 3, 28, "#aa8969");
            rect(px + 12, py + 17, 3, 3, "#e4c37b");
        }

        // Caixa d'agua

        if (artRandom(seed + 10) > .40) {

            const tx = x + w - 29;

            rect(tx + 3, y - 28, 23, 22, "#294f70");
            rect(tx + 5, y - 26, 19, 18, "#477f9f");
            rect(tx + 6, y - 25, 4, 16, "#85b4c7");

            rect(tx + 3, y - 19, 23, 2, "#315d7c");
            rect(tx + 3, y - 12, 23, 2, "#315d7c");

            rect(tx, y - 31, 29, 5, "#294f70");
            rect(tx + 2, y - 31, 25, 2, "#75a3bb");
        }

        // Antenas

        if (artRandom(seed + 21) > .65) {

            rect(x + 12, y - 31, 2, 25, "#5e6968");
            rect(x + 2, y - 28, 22, 2, "#68716d");
            rect(x + 6, y - 22, 14, 2, "#68716d");
        }

        // Pequenos vasos nas janelas

        if (!distant && artRandom(seed + 80) > .65) {

            rect(x + 9, y + 33, 9, 5, "#ad6747");
            rect(x + 12, y + 26, 3, 8, "#426d49");
            rect(x + 7, y + 26, 6, 4, "#668a51");
            rect(x + 14, y + 23, 6, 5, "#537d46");
        }
    };

    // ========================================
    // MONTANHAS COM LUZ E PROFUNDIDADE
    // ========================================

    const montanhaAnterior013 = artMountain;

    artMountain = function (x, y, w, h, color) {

        montanhaAnterior013(...arguments);

        if (!comunidadeAtiva013()) return;

        artPolygon([
            [x, y],
            [x + w * .12, y - h * .35],
            [x + w * .25, y - h * .72],
            [x + w * .38, y - h],
            [x + w * .32, y - h * .52],
            [x + w * .18, y - h * .20]
        ], "#ffffff16");

        artPolygon([
            [x + w * .38, y - h],
            [x + w * .50, y - h * .92],
            [x + w * .68, y - h * .58],
            [x + w * .85, y - h * .40],
            [x + w, y],
            [x + w * .58, y],
            [x + w * .48, y - h * .40]
        ], "#163f3818");
    };

    // ========================================
    // PLATAFORMAS E CHAO
    // ========================================

    const plataformaAnterior013 = drawPlatform;

    drawPlatform = function (p) {

        if (!comunidadeAtiva013()) {
            return plataformaAnterior013(p);
        }

        if (p.x + p.w < camera - 50 ||
            p.x > camera + W + 50) return;

        if (p.type === "ground") {

            // Base de pedra

            rect(p.x, p.y, p.w, p.h, "#514e49");

            const inicio = Math.max(
                0,
                Math.floor((camera - p.x) / 32) - 2
            );

            const fim = Math.min(
                Math.ceil(p.w / 32),
                inicio + Math.ceil(W / 32) + 5
            );

            ctx.save();

            ctx.beginPath();
            ctx.rect(p.x, p.y, p.w, p.h);
            ctx.clip();

            for (let r = 0; r < 5; r++) {

                for (let i = inicio; i < fim; i++) {

                    const bx = p.x + i * 32 + (r % 2) * 16;
                    const by = p.y + 18 + r * 17;

                    const cor = artRandom(bx + r * 19) > .5
                        ? "#8f8171"
                        : "#7c7266";

                    rect(bx, by, 29, 14, cor);
                    rect(bx, by, 29, 2, "#aa9b86");
                    rect(bx, by + 12, 29, 2, "#62594f");
                }
            }

            ctx.restore();

            // Borda da calcada

            rect(p.x, p.y, p.w, 5, "#e6dbc2");
            rect(p.x, p.y + 5, p.w, 8, "#c4b69e");
            rect(p.x, p.y + 13, p.w, 5, "#867b6b");

            return;
        }

        if (p.type === "brick") {

            rect(p.x, p.y, p.w, p.h, "#774a38");

            ctx.save();
            ctx.beginPath();
            ctx.rect(p.x, p.y, p.w, p.h);
            ctx.clip();

            for (let r = 0; r < Math.ceil(p.h / 12); r++) {

                for (let i = -1; i < p.w / 24; i++) {

                    const bx = p.x + i * 24 + (r % 2) * 12;
                    const by = p.y + r * 12;

                    rect(bx + 1, by + 1, 22, 10,
                        "#b97750");

                    rect(bx + 1, by + 1, 22, 2,
                        "#d9a274");

                    rect(bx + 1, by + 9, 22, 2,
                        "#925b40");
                }
            }

            ctx.restore();

            rect(p.x, p.y, p.w, 3, "#e3bc8b");

            return;
        }

        // Preserva todos os blocos especiais

        plataformaAnterior013(p);
    };

    // ========================================
    // ITENS E MOEDAS
    // ========================================

    const itemAnterior013 = drawItem;

    drawItem = function (item) {

        if (!comunidadeAtiva013()) {
            return itemAnterior013(item);
        }

        if (item.collected) return;

        if (item.x < camera - 40 ||
            item.x > camera + W + 40) return;

        const x = item.x;
        const y = item.y + Math.sin(frame / 12 + x) * 3;

        if (item.type === "coin") {

            const largura = 4 + Math.abs(
                Math.cos(frame / 14 + x * .01)
            ) * 7;

            ctx.save();

            ctx.translate(x + 12, y + 12);

            ctx.fillStyle = "#9b681d";
            ctx.beginPath();
            ctx.ellipse(1, 1, largura, 12,
                0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#ffd34f";
            ctx.beginPath();
            ctx.ellipse(0, 0, largura, 10,
                0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#ffec9b";
            ctx.beginPath();
            ctx.ellipse(-1, -1, largura * .65, 8,
                0, 0, Math.PI * 2);
            ctx.fill();

            if (largura > 7) {

                ctx.font = "bold 12px monospace";
                ctx.textAlign = "center";
                ctx.fillStyle = "#a57421";
                ctx.fillText("$", 0, 4);
            }

            ctx.restore();

            return;
        }

        if (item.type === "globo") {

            rect(x + 2, y + 1, 22, 24, "#a89b79");
            rect(x, y, 24, 24, "#fff0c7");

            rect(x, y, 24, 5, "#c94838");
            rect(x, y + 19, 24, 5, "#318653");

            rect(x + 2, y + 5, 2, 14, "#ffffff80");
            rect(x + 21, y + 5, 3, 14, "#00000015");

            circle(x + 12, y + 12, 5, "#d4aa60");
            circle(x + 12, y + 12, 2, "#fff0c7");

            text("GLOBO", x + 1, y + 10, 7, "#a23c2e");

            return;
        }

        if (item.type === "mate") {

            artPolygon([
                [x + 3, y + 4],
                [x + 23, y + 4],
                [x + 20, y + 25],
                [x + 7, y + 25]
            ], "#955323");

            artPolygon([
                [x + 5, y + 6],
                [x + 21, y + 6],
                [x + 18, y + 23],
                [x + 9, y + 23]
            ], "#c88b42");

            rect(x + 7, y + 7, 3, 13, "#eac07a");
            rect(x + 2, y + 2, 22, 5, "#eee8d6");

            rect(x + 16, y - 6, 3, 10, "#f5f0dc");
            rect(x + 16, y - 6, 7, 3, "#f5f0dc");

            text("MATE", x + 5, y + 17, 7, "#fff1d4");

            return;
        }

        // Preserva os demais poderes

        itemAnterior013(item);
    };

    console.log("SUPER CRIA 0.13.0 - VISUAL UPDATE ATIVO");

})();
