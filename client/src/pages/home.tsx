import { useState } from "react";
import { SiSteam } from "react-icons/si";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

type Currency = "USD" | "EUR" | "TRY";
type Tab = "komisyon" | "karloss";
type Platform = "steam" | "csfloat";

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  TRY: "₺",
};

const CURRENCY_LABELS: Record<Currency, string> = {
  USD: "Dolar ($)",
  EUR: "Euro (€)",
  TRY: "Türk Lirası (₺)",
};

function formatNumber(value: number): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function CSTradeuXLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#64b4ff" />
          <stop offset="100%" stopColor="#ff8c00" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="7" fill="#080808" />
      <path d="M5 12.5 H18.5 V9.5 L27 16 L18.5 22.5 V19.5 H5 Z" fill="url(#logoGrad)" />
    </svg>
  );
}

function CSFloatLogo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cfGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffb347" />
          <stop offset="100%" stopColor="#e06500" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#cfGrad2)" />
      <path
        d="M65 34 C65 34 58 28 46 28 C34 28 24 37 24 50 C24 63 34 72 46 72 C55 72 62 67 65 61"
        stroke="white"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="55" y1="48" x2="76" y2="48" stroke="white" strokeWidth="8" strokeLinecap="round" />
      <line x1="55" y1="60" x2="76" y2="60" stroke="white" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function inputStyle(accentColor: string) {
  return {
    width: "100%",
    boxSizing: "border-box" as const,
    background: "rgba(0,0,0,0.3)",
    border: `1px solid ${accentColor}33`,
    borderRadius: "10px",
    padding: "14px 16px 14px 40px",
    fontSize: "22px",
    fontWeight: 700,
    color: "#f0f0f0",
    outline: "none",
    fontFamily: "inherit",
    transition: "border-color 0.2s",
  };
}

function SteamPanel({ currency }: { currency: Currency }) {
  const [input, setInput] = useState("");
  const symbol = CURRENCY_SYMBOLS[currency];
  const price = parseFloat(input.replace(",", ".")) || 0;
  const net = price > 0 ? price / 1.15 : 0;
  const commission = price > 0 ? price - net : 0;
  const hasValue = price > 0;

  return (
    <div
      data-testid="panel-steam"
      style={{
        flex: 1,
        background: "linear-gradient(145deg, #0d1b2a 0%, #1b2838 60%, #1a3a5c 100%)",
        border: "1px solid #2a4a6b",
        borderRadius: "16px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
        boxShadow: "0 8px 32px rgba(0,120,255,0.12)",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: "rgba(100,180,255,0.1)", border: "1px solid rgba(100,180,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <SiSteam size={26} color="#64b4ff" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#e8f4ff", letterSpacing: "-0.3px" }}>Steam Pazarı</h2>
          <p style={{ margin: 0, fontSize: "12px", color: "#6a9ec0", marginTop: "2px" }}>Topluluk Pazarı</p>
        </div>
        <div style={{ background: "rgba(100,180,255,0.12)", border: "1px solid rgba(100,180,255,0.25)", borderRadius: "20px", padding: "4px 12px", fontSize: "12px", fontWeight: 700, color: "#64b4ff", flexShrink: 0 }}>
          %15 Komisyon
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "11px", fontWeight: 600, color: "#6a9ec0", textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>Satış Fiyatı</label>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "18px", fontWeight: 700, color: "#64b4ff", pointerEvents: "none" as const, userSelect: "none" as const }}>{symbol}</span>
          <input
            data-testid="input-steam-price"
            type="number" min="0" step="any"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="0.00"
            style={inputStyle("#64b4ff")}
            onFocus={(e) => { e.target.style.borderColor = "rgba(100,180,255,0.65)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(100,180,255,0.2)"; }}
          />
        </div>
        <p style={{ margin: 0, fontSize: "11px", color: "#4a7a9a" }}>Formül: Giriş Fiyatı ÷ 1.15</p>
      </div>

      <div style={{ borderTop: "1px solid rgba(100,180,255,0.1)", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div data-testid="text-steam-commission" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.22)", borderRadius: "10px", padding: "13px 16px", border: "1px solid rgba(255,80,80,0.1)" }}>
          <span style={{ fontSize: "13px", color: "#7a9ab8", fontWeight: 500 }}>Komisyon Tutarı</span>
          <span style={{ fontSize: "17px", fontWeight: 800, color: hasValue ? "#ff6b6b" : "#3a5a70" }}>-{symbol}{hasValue ? formatNumber(commission) : "0.00"}</span>
        </div>
        <div data-testid="text-steam-net" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(100,180,255,0.07)", borderRadius: "10px", padding: "15px 16px", border: "1px solid rgba(100,180,255,0.18)" }}>
          <div>
            <p style={{ margin: 0, fontSize: "13px", color: "#7a9ab8", fontWeight: 500 }}>Net Kazanç</p>
            <p style={{ margin: 0, fontSize: "10px", color: "#4a7a9a", marginTop: "2px" }}>Eline Geçecek</p>
          </div>
          <span style={{ fontSize: "24px", fontWeight: 800, color: hasValue ? "#64b4ff" : "#3a5a70" }}>{symbol}{hasValue ? formatNumber(net) : "0.00"}</span>
        </div>
      </div>

      {hasValue && (
        <div style={{ background: "rgba(100,180,255,0.05)", borderRadius: "8px", padding: "10px 14px", border: "1px solid rgba(100,180,255,0.1)" }}>
          <p style={{ margin: 0, fontSize: "12px", color: "#6a9ec0", textAlign: "center" as const }}>
            {symbol}{formatNumber(price)} üzerinden <span style={{ color: "#ff6b6b", fontWeight: 700 }}>%{((commission / price) * 100).toFixed(1)}</span> ({symbol}{formatNumber(commission)}) Steam'e gitti
          </p>
        </div>
      )}
    </div>
  );
}

function CSFloatPanel({ currency }: { currency: Currency }) {
  const [input, setInput] = useState("");
  const symbol = CURRENCY_SYMBOLS[currency];
  const price = parseFloat(input.replace(",", ".")) || 0;
  const net = price > 0 ? price * 0.98 : 0;
  const commission = price > 0 ? price - net : 0;
  const hasValue = price > 0;

  return (
    <div
      data-testid="panel-csfloat"
      style={{
        flex: 1,
        background: "linear-gradient(145deg, #1a0d00 0%, #2a1500 60%, #3d1f00 100%)",
        border: "1px solid #5a3200",
        borderRadius: "16px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
        boxShadow: "0 8px 32px rgba(255,140,0,0.10)",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: "rgba(255,140,0,0.12)", border: "1px solid rgba(255,140,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <CSFloatLogo size={30} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#fff4e6", letterSpacing: "-0.3px" }}>CSFloat Pazarı</h2>
          <p style={{ margin: 0, fontSize: "12px", color: "#c07a30", marginTop: "2px" }}>P2P Skin Marketplace</p>
        </div>
        <div style={{ background: "rgba(255,140,0,0.12)", border: "1px solid rgba(255,140,0,0.25)", borderRadius: "20px", padding: "4px 12px", fontSize: "12px", fontWeight: 700, color: "#ff8c00", flexShrink: 0 }}>
          %2 Komisyon
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "11px", fontWeight: 600, color: "#c07a30", textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>Satış Fiyatı</label>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "18px", fontWeight: 700, color: "#ff8c00", pointerEvents: "none" as const, userSelect: "none" as const }}>{symbol}</span>
          <input
            data-testid="input-csfloat-price"
            type="number" min="0" step="any"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="0.00"
            style={inputStyle("#ff8c00")}
            onFocus={(e) => { e.target.style.borderColor = "rgba(255,140,0,0.65)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(255,140,0,0.2)"; }}
          />
        </div>
        <p style={{ margin: 0, fontSize: "11px", color: "#7a5020" }}>Formül: Giriş Fiyatı × 0.98</p>
      </div>

      <div style={{ borderTop: "1px solid rgba(255,140,0,0.1)", paddingTop: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div data-testid="text-csfloat-commission" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.22)", borderRadius: "10px", padding: "13px 16px", border: "1px solid rgba(255,80,80,0.1)" }}>
          <span style={{ fontSize: "13px", color: "#b07040", fontWeight: 500 }}>Komisyon Tutarı</span>
          <span style={{ fontSize: "17px", fontWeight: 800, color: hasValue ? "#ff6b6b" : "#4a2500" }}>-{symbol}{hasValue ? formatNumber(commission) : "0.00"}</span>
        </div>
        <div data-testid="text-csfloat-net" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,140,0,0.07)", borderRadius: "10px", padding: "15px 16px", border: "1px solid rgba(255,140,0,0.18)" }}>
          <div>
            <p style={{ margin: 0, fontSize: "13px", color: "#b07040", fontWeight: 500 }}>Net Kazanç</p>
            <p style={{ margin: 0, fontSize: "10px", color: "#7a5020", marginTop: "2px" }}>Eline Geçecek</p>
          </div>
          <span style={{ fontSize: "24px", fontWeight: 800, color: hasValue ? "#ff8c00" : "#4a2500" }}>{symbol}{hasValue ? formatNumber(net) : "0.00"}</span>
        </div>
      </div>

      {hasValue && (
        <div style={{ background: "rgba(255,140,0,0.05)", borderRadius: "8px", padding: "10px 14px", border: "1px solid rgba(255,140,0,0.1)" }}>
          <p style={{ margin: 0, fontSize: "12px", color: "#c07a30", textAlign: "center" as const }}>
            {symbol}{formatNumber(price)} üzerinden <span style={{ color: "#ff6b6b", fontWeight: 700 }}>%{((commission / price) * 100).toFixed(1)}</span> ({symbol}{formatNumber(commission)}) CSFloat'a gitti
          </p>
        </div>
      )}
    </div>
  );
}

function PlatformButton({ value, selected, onChange, label, icon }: { value: Platform; selected: Platform; onChange: (v: Platform) => void; label: string; icon: React.ReactNode }) {
  const isSelected = value === selected;
  return (
    <button
      onClick={() => onChange(value)}
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "10px 16px",
        borderRadius: "9px",
        border: isSelected
          ? value === "steam" ? "1px solid rgba(100,180,255,0.4)" : "1px solid rgba(255,140,0,0.4)"
          : "1px solid rgba(255,255,255,0.08)",
        background: isSelected
          ? value === "steam" ? "rgba(100,180,255,0.12)" : "rgba(255,140,0,0.12)"
          : "rgba(255,255,255,0.03)",
        color: isSelected
          ? value === "steam" ? "#64b4ff" : "#ff8c00"
          : "rgba(255,255,255,0.4)",
        fontFamily: "inherit",
        fontSize: "13px",
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.16s ease",
        outline: "none",
      }}
    >
      {icon}
      {label}
    </button>
  );
}

function ProfitLossCalculator({ currency }: { currency: Currency }) {
  const [buyPrice, setBuyPrice] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [platform, setPlatform] = useState<Platform>("steam");

  const symbol = CURRENCY_SYMBOLS[currency];
  const buy = parseFloat(buyPrice.replace(",", ".")) || 0;
  const sell = parseFloat(sellPrice.replace(",", ".")) || 0;

  const netSell = sell > 0
    ? platform === "steam" ? sell / 1.15 : sell * 0.98
    : 0;
  const commission = sell > 0 ? sell - netSell : 0;
  const profitLoss = buy > 0 && sell > 0 ? netSell - buy : 0;
  const roi = buy > 0 && sell > 0 ? ((profitLoss / buy) * 100) : 0;
  const isProfit = profitLoss > 0;
  const isLoss = profitLoss < 0;
  const hasValues = buy > 0 && sell > 0;

  const profitColor = isProfit ? "#4ade80" : isLoss ? "#ff6b6b" : "#9ca3af";
  const profitBg = isProfit ? "rgba(74,222,128,0.07)" : isLoss ? "rgba(255,107,107,0.07)" : "rgba(255,255,255,0.04)";
  const profitBorder = isProfit ? "rgba(74,222,128,0.2)" : isLoss ? "rgba(255,107,107,0.2)" : "rgba(255,255,255,0.08)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "16px",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <label style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>Satış Platformu</label>
          <div style={{ display: "flex", gap: "8px" }}>
            <PlatformButton value="steam" selected={platform} onChange={setPlatform} label="Steam (%15)" icon={<SiSteam size={16} />} />
            <PlatformButton value="csfloat" selected={platform} onChange={setPlatform} label="CSFloat (%2)" icon={<CSFloatLogo size={18} />} />
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" as const }}>
          <div style={{ flex: 1, minWidth: "140px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>Alış Fiyatı</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", fontWeight: 700, color: "rgba(255,255,255,0.35)", pointerEvents: "none" as const }}>{symbol}</span>
              <input
                data-testid="input-buy-price"
                type="number" min="0" step="any"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                placeholder="0.00"
                style={{ ...inputStyle("rgba(255,255,255,0.3)"), fontSize: "18px", padding: "12px 14px 12px 36px" }}
                onFocus={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.4)"; }}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; }}
              />
            </div>
            <p style={{ margin: 0, fontSize: "10px", color: "rgba(255,255,255,0.25)" }}>Ödediğiniz fiyat</p>
          </div>

          <div style={{ flex: 1, minWidth: "140px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <label style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.4)", textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>Satış Fiyatı</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", fontWeight: 700, color: "rgba(255,255,255,0.35)", pointerEvents: "none" as const }}>{symbol}</span>
              <input
                data-testid="input-sell-price"
                type="number" min="0" step="any"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
                placeholder="0.00"
                style={{ ...inputStyle("rgba(255,255,255,0.3)"), fontSize: "18px", padding: "12px 14px 12px 36px" }}
                onFocus={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.4)"; }}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.12)"; }}
              />
            </div>
            <p style={{ margin: 0, fontSize: "10px", color: "rgba(255,255,255,0.25)" }}>Listelediğiniz fiyat</p>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" as const }}>
          <div style={{ flex: 1, minWidth: "130px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px" }}>
            <p style={{ margin: "0 0 6px", fontSize: "11px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase" as const, letterSpacing: "0.6px", fontWeight: 600 }}>Platform Komisyonu</p>
            <p data-testid="text-pl-commission" style={{ margin: 0, fontSize: "20px", fontWeight: 800, color: hasValues ? "#ff6b6b" : "rgba(255,255,255,0.2)" }}>
              -{symbol}{hasValues ? formatNumber(commission) : "0.00"}
            </p>
          </div>
          <div style={{ flex: 1, minWidth: "130px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px" }}>
            <p style={{ margin: "0 0 6px", fontSize: "11px", color: "rgba(255,255,255,0.35)", textTransform: "uppercase" as const, letterSpacing: "0.6px", fontWeight: 600 }}>Satıştan Net</p>
            <p data-testid="text-pl-net-sell" style={{ margin: 0, fontSize: "20px", fontWeight: 800, color: hasValues ? "#e2e8f0" : "rgba(255,255,255,0.2)" }}>
              {symbol}{hasValues ? formatNumber(netSell) : "0.00"}
            </p>
          </div>
        </div>

        <div
          data-testid="card-profit-loss"
          style={{
            background: profitBg,
            border: `1px solid ${profitBorder}`,
            borderRadius: "14px",
            padding: "20px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              {isProfit ? <TrendingUp size={18} color="#4ade80" /> : isLoss ? <TrendingDown size={18} color="#ff6b6b" /> : <Minus size={18} color="#9ca3af" />}
              <span style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.45)", textTransform: "uppercase" as const, letterSpacing: "0.6px" }}>
                {isProfit ? "Kâr" : isLoss ? "Zarar" : "Kâr / Zarar"}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "10px", color: "rgba(255,255,255,0.25)" }}>
              {hasValues ? `Alış: ${symbol}${formatNumber(buy)} → Net Satış: ${symbol}${formatNumber(netSell)}` : "Alış ve satış fiyatlarını girin"}
            </p>
          </div>
          <div style={{ textAlign: "right" as const, flexShrink: 0 }}>
            <p data-testid="text-profit-loss-amount" style={{ margin: 0, fontSize: "28px", fontWeight: 900, color: hasValues ? profitColor : "rgba(255,255,255,0.15)", letterSpacing: "-0.5px" }}>
              {hasValues ? `${isProfit ? "+" : ""}${symbol}${formatNumber(profitLoss)}` : `${symbol}0.00`}
            </p>
            {hasValues && (
              <p style={{ margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: profitColor }}>
                {isProfit ? "+" : ""}{roi.toFixed(2)}% Getiri
              </p>
            )}
          </div>
        </div>
      </div>

      {hasValues && (
        <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "10px", padding: "14px 18px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { label: "Alış Fiyatı", value: `-${symbol}${formatNumber(buy)}`, color: "#ff6b6b" },
              { label: `${platform === "steam" ? "Steam" : "CSFloat"} Komisyonu`, value: `-${symbol}${formatNumber(commission)}`, color: "#ff6b6b" },
              { label: "Net Satış Geliri", value: `+${symbol}${formatNumber(netSell)}`, color: "#64b4ff" },
              { label: "Net Kâr/Zarar", value: `${isProfit ? "+" : ""}${symbol}${formatNumber(profitLoss)}`, color: profitColor },
            ].map((row) => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>{row.label}</span>
                <span style={{ fontSize: "13px", fontWeight: 700, color: row.color }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [tab, setTab] = useState<Tab>("komisyon");

  return (
    <div style={{ minHeight: "100vh", background: "#000000", fontFamily: "'Inter', 'Roboto', -apple-system, sans-serif", display: "flex", flexDirection: "column" }}>
      <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        input[type=number] { -moz-appearance: textfield; }
        @media (max-width: 700px) {
          .panels-row { flex-direction: column !important; }
          .header-inner { padding: 0 16px !important; }
          .main-content { padding: 20px 16px 48px !important; }
          .currency-btn { padding: 7px 10px !important; font-size: 11px !important; }
          .tab-btn { padding: 9px 14px !important; font-size: 12px !important; }
        }
      `}</style>

      <header style={{ background: "rgba(0,0,0,0.9)", borderBottom: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 50 }}>
        <div className="header-inner" style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px", height: "58px", display: "flex", alignItems: "center", gap: "10px" }}>
          <CSTradeuXLogo size={30} />
          <div style={{ display: "flex", alignItems: "baseline", gap: "0px" }}>
            <span style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.5px" }}>CSTradeu</span>
            <span style={{ fontSize: "18px", fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #64b4ff, #ff8c00)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>X</span>
          </div>
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.28)", fontWeight: 500, marginLeft: "4px", paddingLeft: "10px", borderLeft: "1px solid rgba(255,255,255,0.1)" }}>
            CS2 Trading Araçları
          </span>
        </div>
      </header>

      <main className="main-content" style={{ flex: 1, maxWidth: "960px", width: "100%", margin: "0 auto", padding: "36px 24px 60px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>

        <div style={{ display: "flex", gap: "6px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "5px" }}>
          {([
            { key: "komisyon", label: "Komisyon Hesaplayıcı" },
            { key: "karloss", label: "Alış/Satış Kâr & Zarar" },
          ] as { key: Tab; label: string }[]).map(({ key, label }) => (
            <button
              key={key}
              className="tab-btn"
              data-testid={`tab-${key}`}
              onClick={() => setTab(key)}
              style={{
                flex: 1,
                padding: "10px 18px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: 600,
                transition: "all 0.16s ease",
                background: tab === key ? "rgba(255,255,255,0.1)" : "transparent",
                color: tab === key ? "#ffffff" : "rgba(255,255,255,0.38)",
                outline: "none",
                boxShadow: tab === key ? "0 1px 4px rgba(0,0,0,0.4)" : "none",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "12px", padding: "5px", gap: "3px" }}>
            {(Object.keys(CURRENCY_LABELS) as Currency[]).map((cur) => (
              <button
                key={cur}
                className="currency-btn"
                data-testid={`button-currency-${cur}`}
                onClick={() => setCurrency(cur)}
                style={{
                  padding: "7px 16px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "13px",
                  fontWeight: 600,
                  transition: "all 0.16s ease",
                  background: currency === cur ? "rgba(255,255,255,0.11)" : "transparent",
                  color: currency === cur ? "#ffffff" : "rgba(255,255,255,0.38)",
                  outline: "none",
                }}
              >
                {CURRENCY_LABELS[cur]}
              </button>
            ))}
          </div>
        </div>

        {tab === "komisyon" && (
          <>
            <div style={{ textAlign: "center" }}>
              <h1 style={{ margin: "0 0 8px", fontSize: "clamp(20px, 4vw, 32px)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.6px" }}>Platform Komisyon Karşılaştırması</h1>
              <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.35)" }}>Steam ve CSFloat arasındaki komisyon farklarını anında hesaplayın</p>
            </div>
            <div className="panels-row" style={{ display: "flex", gap: "18px", alignItems: "stretch" }}>
              <SteamPanel currency={currency} />
              <CSFloatPanel currency={currency} />
            </div>
            <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "10px", padding: "13px 18px", display: "flex", flexWrap: "wrap" as const, gap: "6px", justifyContent: "center", alignItems: "center" }}>
              {["Steam: Fiyat ÷ 1.15 = Net Kazanç", "•", "CSFloat: Fiyat × 0.98 = Net Kazanç", "•", "Sonuçlar anlık hesaplanır"].map((t, i) => (
                <span key={i} style={{ fontSize: "11.5px", color: t === "•" ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.28)" }}>{t}</span>
              ))}
            </div>
          </>
        )}

        {tab === "karloss" && (
          <>
            <div style={{ textAlign: "center" }}>
              <h1 style={{ margin: "0 0 8px", fontSize: "clamp(20px, 4vw, 32px)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.6px" }}>Alış / Satış Kâr & Zarar</h1>
              <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.35)" }}>Skin alışveriş işlemlerinizdeki net kâr veya zararı hesaplayın</p>
            </div>
            <ProfitLossCalculator currency={currency} />
          </>
        )}
      </main>
    </div>
  );
}
