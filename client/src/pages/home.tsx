import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrendingDown, DollarSign, BarChart2, ArrowRight, Info } from "lucide-react";
import { SiSteam } from "react-icons/si";

interface PlatformResult {
  name: string;
  commissionRate: string;
  commissionAmount: number;
  netEarning: number;
  color: string;
  accentColor: string;
  description: string;
}

function calculateSteam(buyerPrice: number): { commission: number; net: number } {
  const net = buyerPrice / 1.15;
  const commission = buyerPrice - net;
  return { commission, net };
}

function calculateCSFloat(salePrice: number): { commission: number; net: number } {
  const commission = salePrice * 0.02;
  const net = salePrice - commission;
  return { commission, net };
}

function formatTL(value: number): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " TL";
}

export default function Home() {
  const [inputValue, setInputValue] = useState("1000");

  const rawPrice = parseFloat(inputValue.replace(",", ".")) || 0;
  const isValid = rawPrice > 0;

  const steam = calculateSteam(rawPrice);
  const csfloat = calculateCSFloat(rawPrice);

  const steamResult: PlatformResult = {
    name: "Steam Topluluk Pazarı",
    commissionRate: "%15",
    commissionAmount: steam.commission,
    netEarning: steam.net,
    color: "from-blue-500/20 to-blue-900/10",
    accentColor: "text-blue-400",
    description: "Alıcı fiyatı üzerinden %15 komisyon",
  };

  const csfloatResult: PlatformResult = {
    name: "CSFloat Pazarı",
    commissionRate: "%2",
    commissionAmount: csfloat.commission,
    netEarning: csfloat.net,
    color: "from-orange-500/20 to-orange-900/10",
    accentColor: "text-orange-400",
    description: "Satış fiyatı üzerinden %2 sabit komisyon",
  };

  const savings = csfloat.net - steam.net;
  const savingsPercent = rawPrice > 0 ? ((savings / rawPrice) * 100).toFixed(2) : "0.00";

  const handleInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^[\d]*[,.]?[\d]*$/.test(val)) {
      setInputValue(val);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-3xl flex flex-col gap-8">

        <div className="text-center flex flex-col gap-3">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary/20 border border-primary/30 flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Komisyon Hesaplayıcı
            </h1>
          </div>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Steam Topluluk Pazarı ve CSFloat arasındaki komisyon farklarını karşılaştırın
          </p>
        </div>

        <Card className="border border-card-border bg-card shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              Satış Fiyatı (TL)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Input
                data-testid="input-sale-price"
                value={inputValue}
                onChange={handleInput}
                placeholder="1000"
                className="text-2xl font-bold h-14 pr-16 bg-secondary border-input text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-primary"
                inputMode="decimal"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium text-lg pointer-events-none">
                TL
              </span>
            </div>
            {!isValid && inputValue !== "" && (
              <p className="text-destructive text-xs mt-2">Lütfen geçerli bir tutar giriniz.</p>
            )}
          </CardContent>
        </Card>

        {isValid && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[steamResult, csfloatResult].map((platform) => (
                <Card
                  key={platform.name}
                  className="border border-card-border bg-card shadow-md overflow-hidden"
                  data-testid={`card-platform-${platform.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} pointer-events-none opacity-60`} />
                  <CardHeader className="relative pb-2 flex flex-row items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {platform.name.startsWith("Steam") ? (
                          <SiSteam className={`w-5 h-5 ${platform.accentColor}`} />
                        ) : (
                          <TrendingDown className={`w-5 h-5 ${platform.accentColor}`} />
                        )}
                        <span className="font-semibold text-foreground text-sm">{platform.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{platform.description}</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className={`shrink-0 text-xs font-bold ${platform.accentColor} bg-card border border-card-border`}
                      data-testid={`badge-commission-rate-${platform.name}`}
                    >
                      {platform.commissionRate}
                    </Badge>
                  </CardHeader>
                  <CardContent className="relative pt-3 flex flex-col gap-3">
                    <Separator className="bg-border/50" />
                    <div className="flex flex-col gap-2">
                      <div
                        className="flex items-center justify-between"
                        data-testid={`text-commission-${platform.name}`}
                      >
                        <span className="text-sm text-muted-foreground">Kesinti Tutarı</span>
                        <span className="text-sm font-semibold text-destructive">
                          -{formatTL(platform.commissionAmount)}
                        </span>
                      </div>
                      <div
                        className="flex items-center justify-between"
                        data-testid={`text-net-${platform.name}`}
                      >
                        <span className="text-sm text-muted-foreground">Net Kazanç</span>
                        <span className={`text-lg font-bold ${platform.accentColor}`}>
                          {formatTL(platform.netEarning)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border border-card-border bg-card shadow-md" data-testid="card-comparison">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-primary" />
                  Platform Karşılaştırması
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" data-testid="table-comparison">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 pr-4 font-medium text-muted-foreground">Platform</th>
                        <th className="text-right py-2 px-4 font-medium text-muted-foreground">Komisyon Oranı</th>
                        <th className="text-right py-2 px-4 font-medium text-muted-foreground">Kesinti Tutarı</th>
                        <th className="text-right py-2 pl-4 font-medium text-muted-foreground">Net Kazanç</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <SiSteam className="w-4 h-4 text-blue-400" />
                            <span className="text-foreground font-medium">Steam</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Badge variant="secondary" className="text-blue-400 bg-blue-500/10 border-blue-500/20">
                            %15
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-right text-destructive font-medium">
                          -{formatTL(steam.commission)}
                        </td>
                        <td className="py-3 pl-4 text-right text-blue-400 font-bold">
                          {formatTL(steam.net)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <TrendingDown className="w-4 h-4 text-orange-400" />
                            <span className="text-foreground font-medium">CSFloat</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <Badge variant="secondary" className="text-orange-400 bg-orange-500/10 border-orange-500/20">
                            %2
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-right text-destructive font-medium">
                          -{formatTL(csfloat.commission)}
                        </td>
                        <td className="py-3 pl-4 text-right text-orange-400 font-bold">
                          {formatTL(csfloat.net)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <Separator className="my-4 bg-border/50" />

                <div
                  className="flex items-center justify-between p-3 rounded-md bg-secondary border border-card-border"
                  data-testid="text-savings-summary"
                >
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      CSFloat kullanarak <span className="text-foreground font-semibold">Steam'e kıyasla</span> kazandığınız fark
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-0.5 shrink-0">
                    <span className="text-base font-bold text-chart-2">
                      +{formatTL(savings)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      %{savingsPercent} daha fazla
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Girilen Fiyat", value: formatTL(rawPrice), color: "text-foreground" },
                { label: "Steam Komisyonu", value: formatTL(steam.commission), color: "text-destructive" },
                { label: "CSFloat Komisyonu", value: formatTL(csfloat.commission), color: "text-orange-400" },
              ].map((stat) => (
                <Card
                  key={stat.label}
                  className="border border-card-border bg-card"
                  data-testid={`card-stat-${stat.label}`}
                >
                  <CardContent className="pt-4 pb-4">
                    <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                    <p className={`text-sm font-bold ${stat.color} truncate`}>{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {!isValid && inputValue === "" && (
          <Card className="border border-card-border bg-card shadow-md">
            <CardContent className="py-12 text-center">
              <DollarSign className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">
                Hesaplama sonuçlarını görmek için bir fiyat girin
              </p>
            </CardContent>
          </Card>
        )}

        <p className="text-center text-xs text-muted-foreground/50 pb-4">
          Steam: Alıcı fiyatı ÷ 1.15 = Net Kazanç &nbsp;•&nbsp; CSFloat: Satış fiyatı × %98 = Net Kazanç
        </p>
      </div>
    </div>
  );
}
