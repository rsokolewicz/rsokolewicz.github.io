// ── ISIN → Yahoo Finance symbol map ──────────────────────────────────────────
const SYMBOL_MAP = {
    "IE00B3XXRP09": "VUSA.L",
    "NL0010273215": "ASML.AS",
    "IE00BMC38736": "SMH.L",
    "US4592001014": "IBM",
    "US88160R1014": "TSLA",
    "US67066G1040": "NVDA",
    "US5949181045": "MSFT",
    "US46120E6023": "ISRG",
    "US0231351067": "AMZN",
    "US0079031078": "AMD",
    "NL0009272749": "TDT.AS",
    "US75734B1008": "RDDT",
    "IE00BGV5VN51": "XAIX.L",
    "US74766W1080": "QUBT",
    "US26740W1099": "QBTS",
    "US76655K1034": "RGTI",
    "US46222L1089": "IONQ",
};

// ── Dutch → English header map ────────────────────────────────────────────────
const DUTCH_MAP = {
    "Datum": "Date",
    "Tijd": "Time",
    "Product": "Product",
    "ISIN": "ISIN",
    "Beurs": "Reference",
    "Uitvoeringsplaa": "Venue",
    "Aantal": "Quantity",
    "Koers": "Price",
    "Lokale waarde": "Local value",
    "Waarde": "Value",
    "Wisselkoers": "Exchange rate",
    "Transactiekosten en/of": "Transaction and/or third",
    "Totaal": "Total",
    "Order ID": "Order ID",
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function cleanNumeric(val) {
    if (val === undefined || val === null || val === "") return 0.0;
    return parseFloat(String(val).replace(",", ".")) || 0.0;
}

function convertDate(dateStr) {
    if (!dateStr) return "";
    const m = String(dateStr).match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!m) return "";
    return `${m[3]}/${m[2]}/${m[1]}`;
}

function getSymbol(isin) {
    return SYMBOL_MAP[isin] || isin;
}

function txType(qty) {
    // Yahoo's current Portfolio no longer accepts negative Quantity values
    // (confirmed via help.yahoo.com/kb/finance-app-for-ios/understand-negative-lots...):
    // sells must be positive Quantity + Transaction Type "Sell", and Yahoo's
    // docs consistently use title case ("Sell", "Sell Short") — all-caps
    // "SELL" was silently ignored and imported as an extra Buy.
    if (qty > 0) return "Buy";
    if (qty < 0) return "Sell";
    return "";
}

// ── CSV parser (handles quoted fields) ───────────────────────────────────────
function parseCSV(text) {
    const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    const rows = [];
    for (const line of lines) {
        if (line.trim() === "") continue;
        const fields = [];
        let cur = "", inQuote = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                if (inQuote && line[i + 1] === '"') { cur += '"'; i++; }
                else inQuote = !inQuote;
            } else if (ch === "," && !inQuote) {
                fields.push(cur.trim()); cur = "";
            } else {
                cur += ch;
            }
        }
        fields.push(cur.trim());
        rows.push(fields);
    }
    if (rows.length === 0) return [];
    const headers = rows[0];
    const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    return rows.slice(1).map(r => {
        const obj = {};
        headers.forEach((h, i) => { obj[h] = r[i] ?? ""; });

        // Some DEGIRO exports have jagged rows: an extra blank field is
        // sometimes inserted right before Order ID, shifting the real UUID
        // into an unlabeled trailing column instead of lining up with the
        // "Order ID" header. Detect this per-row (it isn't consistent across
        // rows in the same file) by shape, not position.
        if (!UUID_RE.test(obj["Order ID"])) {
            const shifted = r[headers.length];
            if (shifted && UUID_RE.test(shifted)) obj["Order ID"] = shifted;
        }

        return obj;
    });
}

function standardizeHeaders(rows) {
    if (rows.length === 0) return rows;
    const hasDutch = Object.keys(rows[0]).some(k => DUTCH_MAP[k]);
    if (!hasDutch) return rows;
    return rows.map(row => {
        const out = {};
        for (const [k, v] of Object.entries(row)) {
            out[DUTCH_MAP[k] ?? k] = v;
        }
        return out;
    });
}

// ── CSV serialiser ────────────────────────────────────────────────────────────
function toCSV(headers, rows) {
    const escape = v => {
        const s = String(v ?? "");
        return s.includes(",") || s.includes('"') || s.includes("\n")
            ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [headers.map(escape).join(",")];
    for (const row of rows) lines.push(headers.map(h => escape(row[h] ?? "")).join(","));
    return lines.join("\n");
}

// ── Log helper ────────────────────────────────────────────────────────────────
const logEl = document.getElementById("log");
const logCard = document.getElementById("logCard");

function log(msg, cls = "info") {
    logCard.classList.remove("hidden");
    const span = document.createElement("span");
    span.className = cls;
    span.textContent = msg + "\n";
    logEl.appendChild(span);
}

// ── File management ───────────────────────────────────────────────────────────
let files = [];

function refreshFileList() {
    const list = document.getElementById("fileList");
    list.innerHTML = "";
    files.forEach((f, i) => {
        const item = document.createElement("div");
        item.className = "file-item";
        item.innerHTML = `<span>${f.name} <small style="color:#555">(${(f.size/1024).toFixed(1)} KB)</small></span>`;
        const btn = document.createElement("button");
        btn.className = "remove";
        btn.textContent = "✕";
        btn.onclick = () => { files.splice(i, 1); refreshFileList(); };
        item.appendChild(btn);
        list.appendChild(item);
    });
    document.getElementById("runBtn").disabled = files.length < 1;
}

function addFiles(newFiles) {
    for (const f of newFiles) {
        if (!files.find(x => x.name === f.name)) files.push(f);
    }
    refreshFileList();
}

const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");

dropZone.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => { addFiles(fileInput.files); fileInput.value = ""; });
dropZone.addEventListener("dragover", e => { e.preventDefault(); dropZone.classList.add("dragover"); });
dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    addFiles(e.dataTransfer.files);
});

// ── Main conversion ───────────────────────────────────────────────────────────
document.getElementById("runBtn").addEventListener("click", async () => {
    logEl.innerHTML = "";
    log("=== Transaction Merge and Convert ===\n", "head");

    let allRows = [];

    for (let i = 0; i < files.length; i++) {
        const f = files[i];
        log(`Reading file ${i + 1}: ${f.name}`);
        const text = await f.text();
        let rows = parseCSV(text);
        const isDutch = Object.keys(rows[0] || {}).some(k => DUTCH_MAP[k]);
        log(`  → ${rows.length} records — ${isDutch ? "Dutch headers, standardising" : "English headers"}`);
        rows = standardizeHeaders(rows);
        allRows.push(...rows);
    }

    log(files.length === 1
        ? `\nConverting ${allRows.length} total records`
        : `\nMerging ${files.length} files — ${allRows.length} total records`);

    // De-duplicate rows that represent the same trade appearing in more than
    // one uploaded file (e.g. an older export and a newer, overlapping export
    // of the same DEGIRO account both being dropped in together).
    //
    // DEGIRO doesn't always have an Order ID assigned yet for very recent
    // trades — an older export can show a trade with a blank Order ID that a
    // later export of the *same* account shows with a real one. Those are
    // still safe to match by Date+Time+ISIN+Venue+Quantity+Price, since two
    // real trades colliding on that exact fingerprint is effectively
    // impossible.
    //
    // The one case that fingerprint alone gets wrong is DEGIRO's automatic
    // corporate-action rows (stock splits, venue reclassifications), which
    // are generic: blank Order ID, Time "00:00", blank Venue. Two *different*
    // accounts can each undergo the same split on the same day and produce
    // an identical-looking row — those are genuinely separate transactions,
    // not duplicates, so this shape is deliberately excluded from dedup.
    const isAdjustmentRow = r =>
        !(r["Order ID"] ?? "").trim() &&
        (r["Time"] ?? "").trim() === "00:00" &&
        !(r["Venue"] ?? "").trim();

    const seenKeys = new Set();
    const beforeDedup = allRows.length;
    allRows = allRows.filter(r => {
        if (isAdjustmentRow(r)) return true;
        // "Total EUR" is included so that two distinct fills of the same
        // order at the same date/time/price (one with a fee, one without —
        // a real DEGIRO pattern, not an export artifact) aren't collapsed
        // into one, while a true re-exported duplicate — which always
        // carries an identical total — still matches and gets removed.
        const key = ["Date", "Time", "ISIN", "Venue", "Quantity", "Price", "Total EUR"]
            .map(f => (r[f] ?? "").trim()).join("|");
        if (seenKeys.has(key)) return false;
        seenKeys.add(key);
        return true;
    });
    const dupCount = beforeDedup - allRows.length;
    if (dupCount > 0) {
        log(`Removed ${dupCount} duplicate row(s) found in more than one uploaded file`, "info");
    }

    const noOrderIdRows = allRows.filter(r => !(r["Order ID"] ?? "").trim() && (r["Date"] ?? "").trim());
    if (noOrderIdRows.length > 0) {
        log(`${noOrderIdRows.length} row(s) with no Order ID (DEGIRO automatic adjustments — venue reclassifications, stock splits) will be kept as BUY/SELL rows:`, "info");
        for (const r of noOrderIdRows) {
            log(`  - ${r["Date"]} ${r["Product"] || ""} qty=${r["Quantity"] || ""}`, "info");
        }
    }

    log("Converting to Yahoo Finance format...\n");

    const OUTPUT_HEADERS = [
        "Symbol", "Current Price", "Date", "Time", "Change", "Open",
        "High", "Low", "Volume", "Trade Date", "Purchase Price",
        "Quantity", "Commission", "High Limit", "Low Limit", "Comment",
        "Transaction Type",
    ];

    let converted = allRows.map(row => {
        const qty = cleanNumeric(row["Quantity"]);
        const price = cleanNumeric(row["Price"]);
        const commission = cleanNumeric(row["Transaction and/or third"]);
        const date = convertDate(row["Date"]);
        const tradeDate = date.replace(/\//g, "");

        return {
            "Symbol": getSymbol(row["ISIN"] ?? ""),
            "Current Price": price.toFixed(4),
            "Date": date,
            "Time": row["Time"] ?? "",
            "Change": "",
            "Open": "",
            "High": "",
            "Low": "",
            "Volume": "",
            "Trade Date": tradeDate,
            "Purchase Price": price.toFixed(4),
            // Yahoo's current Portfolio rejects negative Quantity outright
            // (its own import review flagged every such row as needing
            // correction) — its docs say sells must use a positive Quantity
            // together with Transaction Type "Sell". The earlier all-caps
            // "SELL" value was accepted by the upload but silently treated
            // as a Buy; see txType() for the case-sensitivity fix.
            "Quantity": Math.abs(qty).toFixed(1),
            "Commission": Math.abs(commission).toFixed(2),
            "High Limit": "",
            "Low Limit": "",
            "Comment": row["Product"] ?? "",
            "Transaction Type": txType(qty),
        };
    });

    // Filter out zero-quantity rows and empty symbols
    converted = converted.filter(r => r["Quantity"] !== "0.0" && r["Symbol"] !== "");

    // Sort by date ascending (oldest first), so Yahoo sees each BUY before any
    // later SELL that depends on it when validating running share position
    converted.sort((a, b) => a["Date"].localeCompare(b["Date"]));

    if (converted.length === 0) {
        log("✕ No valid transactions found after filtering.", "err");
        return;
    }

    const minDate = converted[converted.length - 1]["Date"];
    const maxDate = converted[0]["Date"];

    log(`✓ Conversion complete!`, "ok");
    log(`  Transactions: ${converted.length}`, "ok");
    log(`  Date range:   ${minDate} → ${maxDate}`, "ok");
    log("\nDownloading CSV...", "info");

    const csv = toCSV(OUTPUT_HEADERS, converted);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Transactions_merged_yahoo_finance.csv";
    a.click();
    URL.revokeObjectURL(url);
});
