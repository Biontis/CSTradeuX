import { useState } from "react";

type Currency = "USD" | "EUR" | "TRY";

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
        padding: "32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        boxShadow: "0 8px 32px rgba(0,120,255,0.12)",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "10px",
            background: "rgba(100,180,255,0.15)",
            border: "1px solid rgba(100,180,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#64b4ff" strokeWidth="1.5" />
            <path
              d="M12 2C6.48 2 2 6.48 2 12c0 3.69 2.0 6.93 5 8.66L8.5 15a3.5 3.5 0 1 1 5.7-3.4l5.5-2.27C19.07 5.47 15.86 2 12 2z"
              fill="#64b4ff"
              opacity="0.7"
            />
            <circle cx="8.5" cy="15.5" r="2.5" fill="#64b4ff" />
          </svg>
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#e8f4ff", letterSpacing: "-0.3px" }}>
            Steam Pazarı
          </h2>
          <p style={{ margin: 0, fontSize: "12px", color: "#6a9ec0", marginTop: "2px" }}>
            %15 Toplam Komisyon
          </p>
        </div>
        <div
          style={{
            marginLeft: "auto",
            background: "rgba(100,180,255,0.12)",
            border: "1px solid rgba(100,180,255,0.25)",
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "12px",
            fontWeight: 700,
            color: "#64b4ff",
          }}
        >
          %15
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "12px", fontWeight: 600, color: "#6a9ec0", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          Satış Fiyatı
        </label>
        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "18px",
              fontWeight: 700,
              color: "#64b4ff",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {symbol}
          </span>
          <input
            data-testid="input-steam-price"
            type="number"
            min="0"
            step="any"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="0.00"
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(100,180,255,0.25)",
              borderRadius: "10px",
              padding: "14px 16px 14px 42px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#e8f4ff",
              outline: "none",
              fontFamily: "inherit",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.target.style.borderColor = "rgba(100,180,255,0.7)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(100,180,255,0.25)"; }}
          />
        </div>
        <p style={{ margin: 0, fontSize: "11px", color: "#4a7a9a" }}>
          Formül: Giriş Fiyatı ÷ 1.15
        </p>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(100,180,255,0.12)",
          paddingTop: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div
          data-testid="text-steam-commission"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(0,0,0,0.2)",
            borderRadius: "10px",
            padding: "14px 16px",
            border: "1px solid rgba(255,80,80,0.12)",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "11px", color: "#7a9ab8", textTransform: "uppercase", letterSpacing: "0.7px", fontWeight: 600 }}>
              Komisyon Tutarı
            </p>
          </div>
          <span style={{ fontSize: "18px", fontWeight: 800, color: hasValue ? "#ff6b6b" : "#4a6a80" }}>
            -{symbol}{hasValue ? formatNumber(commission) : "0.00"}
          </span>
        </div>

        <div
          data-testid="text-steam-net"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(100,180,255,0.07)",
            borderRadius: "10px",
            padding: "16px 16px",
            border: "1px solid rgba(100,180,255,0.2)",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "11px", color: "#7a9ab8", textTransform: "uppercase", letterSpacing: "0.7px", fontWeight: 600 }}>
              Net Kazanç
            </p>
            <p style={{ margin: 0, fontSize: "10px", color: "#4a7a9a", marginTop: "2px" }}>Eline Geçecek</p>
          </div>
          <span style={{ fontSize: "24px", fontWeight: 800, color: hasValue ? "#64b4ff" : "#4a6a80" }}>
            {symbol}{hasValue ? formatNumber(net) : "0.00"}
          </span>
        </div>
      </div>

      {hasValue && (
        <div
          style={{
            background: "rgba(100,180,255,0.06)",
            borderRadius: "8px",
            padding: "10px 14px",
            border: "1px solid rgba(100,180,255,0.12)",
          }}
        >
          <p style={{ margin: 0, fontSize: "12px", color: "#6a9ec0", textAlign: "center" }}>
            {symbol}{formatNumber(price)} üzerinden{" "}
            <span style={{ color: "#ff6b6b", fontWeight: 700 }}>
              {((commission / price) * 100).toFixed(1)}%
            </span>{" "}
            ({symbol}{formatNumber(commission)}) kesildi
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
        padding: "32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        boxShadow: "0 8px 32px rgba(255,140,0,0.10)",
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "10px",
            background: "rgba(255,140,0,0.15)",
            border: "1px solid rgba(255,140,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L3 7v10l9 5 9-5V7L12 2z"
              fill="none"
              stroke="#ff8c00"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M12 2v20M3 7l9 5 9-5" stroke="#ff8c00" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#fff4e6", letterSpacing: "-0.3px" }}>
            CSFloat Pazarı
          </h2>
          <p style={{ margin: 0, fontSize: "12px", color: "#c07a30", marginTop: "2px" }}>
            %2 Sabit Komisyon
          </p>
        </div>
        <div
          style={{
            marginLeft: "auto",
            background: "rgba(255,140,0,0.12)",
            border: "1px solid rgba(255,140,0,0.25)",
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "12px",
            fontWeight: 700,
            color: "#ff8c00",
          }}
        >
          %2
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "12px", fontWeight: 600, color: "#c07a30", textTransform: "uppercase", letterSpacing: "0.8px" }}>
          Satış Fiyatı
        </label>
        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "18px",
              fontWeight: 700,
              color: "#ff8c00",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {symbol}
          </span>
          <input
            data-testid="input-csfloat-price"
            type="number"
            min="0"
            step="any"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="0.00"
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,140,0,0.25)",
              borderRadius: "10px",
              padding: "14px 16px 14px 42px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#fff4e6",
              outline: "none",
              fontFamily: "inherit",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => { e.target.style.borderColor = "rgba(255,140,0,0.7)"; }}
            onBlur={(e) => { e.target.style.borderColor = "rgba(255,140,0,0.25)"; }}
          />
        </div>
        <p style={{ margin: 0, fontSize: "11px", color: "#7a5020" }}>
          Formül: Giriş Fiyatı × 0.98
        </p>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,140,0,0.12)",
          paddingTop: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div
          data-testid="text-csfloat-commission"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(0,0,0,0.2)",
            borderRadius: "10px",
            padding: "14px 16px",
            border: "1px solid rgba(255,80,80,0.12)",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "11px", color: "#b07040", textTransform: "uppercase", letterSpacing: "0.7px", fontWeight: 600 }}>
              Komisyon Tutarı
            </p>
          </div>
          <span style={{ fontSize: "18px", fontWeight: 800, color: hasValue ? "#ff6b6b" : "#5a3a20" }}>
            -{symbol}{hasValue ? formatNumber(commission) : "0.00"}
          </span>
        </div>

        <div
          data-testid="text-csfloat-net"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(255,140,0,0.07)",
            borderRadius: "10px",
            padding: "16px 16px",
            border: "1px solid rgba(255,140,0,0.2)",
          }}
        >
          <div>
            <p style={{ margin: 0, fontSize: "11px", color: "#b07040", textTransform: "uppercase", letterSpacing: "0.7px", fontWeight: 600 }}>
              Net Kazanç
            </p>
            <p style={{ margin: 0, fontSize: "10px", color: "#7a5020", marginTop: "2px" }}>Eline Geçecek</p>
          </div>
          <span style={{ fontSize: "24px", fontWeight: 800, color: hasValue ? "#ff8c00" : "#5a3a20" }}>
            {symbol}{hasValue ? formatNumber(net) : "0.00"}
          </span>
        </div>
      </div>

      {hasValue && (
        <div
          style={{
            background: "rgba(255,140,0,0.06)",
            borderRadius: "8px",
            padding: "10px 14px",
            border: "1px solid rgba(255,140,0,0.12)",
          }}
        >
          <p style={{ margin: 0, fontSize: "12px", color: "#c07a30", textAlign: "center" }}>
            {symbol}{formatNumber(price)} üzerinden{" "}
            <span style={{ color: "#ff6b6b", fontWeight: 700 }}>
              {((commission / price) * 100).toFixed(1)}%
            </span>{" "}
            ({symbol}{formatNumber(commission)}) kesildi
          </p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000000",
        fontFamily: "'Inter', 'Roboto', -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px 60px",
        boxSizing: "border-box",
      }}
    >
      <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] { -moz-appearance: textfield; }
        @media (max-width: 700px) {
          .panels-row { flex-direction: column !important; }
        }
      `}</style>

      <div style={{ width: "100%", maxWidth: "960px" }}>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "8px 16px",
              marginBottom: "16px",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" fill="#64b4ff" />
            </svg>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
              CS2 Skin Trading
            </span>
          </div>
          <h1
            style={{
              margin: "0 0 10px",
              fontSize: "clamp(24px, 5vw, 38px)",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.8px",
              lineHeight: 1.1,
            }}
          >
            Skin Komisyon Hesaplayıcı
          </h1>
          <p style={{ margin: 0, fontSize: "15px", color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>
            Steam ve CSFloat komisyon farklarını anında karşılaştırın
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "6px",
              gap: "4px",
            }}
          >
            {(Object.keys(CURRENCY_LABELS) as Currency[]).map((cur) => (
              <button
                key={cur}
                data-testid={`button-currency-${cur}`}
                onClick={() => setCurrency(cur)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "13px",
                  fontWeight: 600,
                  transition: "all 0.18s ease",
                  background: currency === cur
                    ? "rgba(255,255,255,0.12)"
                    : "transparent",
                  color: currency === cur
                    ? "#ffffff"
                    : "rgba(255,255,255,0.4)",
                  outline: "none",
                  boxShadow: currency === cur
                    ? "0 1px 4px rgba(0,0,0,0.4)"
                    : "none",
                }}
              >
                {CURRENCY_LABELS[cur]}
              </button>
            ))}
          </div>
        </div>

        <div
          className="panels-row"
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          <SteamPanel currency={currency} />
          <CSFloatPanel currency={currency} />
        </div>

        <div
          style={{
            marginTop: "24px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "12px",
            padding: "16px 20px",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>
            Steam komisyon formülü: Fiyat ÷ 1.15
          </span>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)" }}>•</span>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>
            CSFloat komisyon formülü: Fiyat × 0.98
          </span>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.15)" }}>•</span>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>
            Değerler anlık hesaplanır
          </span>
        </div>
      </div>
    </div>
  );
}
