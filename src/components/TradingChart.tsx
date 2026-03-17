"use client";

import { useEffect, useRef, useState } from "react";
import { createChart, ColorType, CrosshairMode, type IChartApi, type Time } from "lightweight-charts";
import { Button } from "@/components/ui/button";
import { generateCandleData } from "@/lib/mock-data";

const timeframes = [
  { label: "1m", value: 1 },
  { label: "5m", value: 5 },
  { label: "15m", value: 15 },
  { label: "1h", value: 60 },
  { label: "4h", value: 240 },
  { label: "1D", value: 1440 },
];

interface TradingChartProps {
  symbol?: string;
  pairSymbol?: string;
}

export function TradingChart({ symbol = "WETH", pairSymbol = "USDC" }: TradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState("15m");
  const [chartData] = useState(() => generateCandleData());

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "#0f1114" },
        textColor: "#9ca3af",
      },
      grid: {
        vertLines: { color: "#1f2937" },
        horzLines: { color: "#1f2937" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: "#2dd4bf",
          width: 1,
          style: 2,
          labelBackgroundColor: "#2dd4bf",
        },
        horzLine: {
          color: "#2dd4bf",
          width: 1,
          style: 2,
          labelBackgroundColor: "#2dd4bf",
        },
      },
      rightPriceScale: {
        borderColor: "#1f2937",
        scaleMargins: {
          top: 0.1,
          bottom: 0.2,
        },
      },
      timeScale: {
        borderColor: "#1f2937",
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        vertTouchDrag: false,
      },
    });

    chartRef.current = chart;

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderUpColor: "#22c55e",
      borderDownColor: "#ef4444",
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    const candleData = chartData.map((d) => ({
      time: d.time as Time,
      open: d.open,
      high: d.high,
      low: d.low,
      close: d.close,
    }));

    candleSeries.setData(candleData);

    const volumeSeries = chart.addHistogramSeries({
      color: "#2dd4bf",
      priceFormat: {
        type: "volume",
      },
      priceScaleId: "",
    });

    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.8,
        bottom: 0,
      },
    });

    const volumeData = chartData.map((d) => ({
      time: d.time as Time,
      value: d.volume,
      color: d.close >= d.open ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)",
    }));

    volumeSeries.setData(volumeData);

    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [chartData]);

  return (
    <div className="bg-card rounded-lg border border-border/50 overflow-hidden">
      {/* Chart Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">{symbol}/{pairSymbol}</span>
            <span className="text-xs text-muted-foreground">15 apespace.io</span>
          </div>

          <div className="flex items-center gap-1">
            {timeframes.map((tf) => (
              <Button
                key={tf.label}
                variant={selectedTimeframe === tf.label ? "default" : "ghost"}
                size="sm"
                className={`h-7 px-2 text-xs ${
                  selectedTimeframe === tf.label
                    ? "bg-primary/20 text-primary hover:bg-primary/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setSelectedTimeframe(tf.label)}
              >
                {tf.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">O:</span>
          <span className="text-foreground">3,245.67</span>
          <span className="text-muted-foreground">H:</span>
          <span className="text-foreground">3,256.12</span>
          <span className="text-muted-foreground">L:</span>
          <span className="text-foreground">3,234.89</span>
          <span className="text-muted-foreground">C:</span>
          <span className="text-green-500">3,248.45</span>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartContainerRef} className="w-full h-[400px]" />

      {/* TradingView Attribution */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border/50 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 36 28" className="w-5 h-4" fill="currentColor">
            <path d="M14 22H7V6h7v16zM22 6h-7v16h7V6zM29 6h-7v16h7V6z"/>
          </svg>
          <span>Powered by TradingView</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Volume SMA 9: <span className="text-cyan-400">847.2K</span></span>
        </div>
      </div>
    </div>
  );
}
