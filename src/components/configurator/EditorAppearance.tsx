"use client";

import { WidgetConfig } from "@/types";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

interface Props {
  config: WidgetConfig;
  update: (updates: Partial<WidgetConfig>) => void;
}

const COLOR_PALETTES = [
  { id: "ocean", name: "Ocean", accent: "#3b82f6", bg: "#ebf2ff" },
  { id: "midnight", name: "Midnight", accent: "#8b5cf6", bg: "#1e1b4b" },
  { id: "emerald", name: "Emerald", accent: "#10b981", bg: "#ecfdf5" },
  { id: "sunset", name: "Sunset", accent: "#f59e0b", bg: "#fff7ed" },
  { id: "silver", name: "Silver", accent: "#64748b", bg: "#f8fafc" },
];

export function EditorAppearance({ config, update }: Props) {
  const handlePaletteSelect = (palette: typeof COLOR_PALETTES[0]) => {
    update({
      colorPalette: palette.id as WidgetConfig["colorPalette"],
      accentColor: palette.accent,
      backgroundColor: palette.bg
    });
  };

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Color Palette</h3>
        <div className="grid grid-cols-3 gap-2">
           <button
             onClick={() => update({ colorPalette: "custom" })}
             className={`text-[10px] px-2 py-2 border rounded-md transition-all ${
               config.colorPalette === "custom"
                 ? "bg-primary text-primary-foreground border-primary"
                 : "hover:bg-accent bg-background"
             }`}
           >
             Custom
           </button>
           {COLOR_PALETTES.map((p) => (
             <button
               key={p.id}
               onClick={() => handlePaletteSelect(p)}
               className={`text-[10px] px-2 py-2 border rounded-md transition-all flex items-center gap-2 ${
                 config.colorPalette === p.id
                   ? "bg-primary text-primary-foreground border-primary"
                   : "hover:bg-accent bg-background"
               }`}
             >
               <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.accent }} />
               {p.name}
             </button>
           ))}
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="accentColor">Accent Color</Label>
            <div className="flex gap-2">
              <Input
                id="accentColor"
                type="color"
                value={config.accentColor}
                onChange={(e) => update({ accentColor: e.target.value, colorPalette: "custom" })}
                className="w-10 p-1 h-9 cursor-pointer border-none"
              />
              <Input
                type="text"
                value={config.accentColor}
                onChange={(e) => update({ accentColor: e.target.value, colorPalette: "custom" })}
                className="flex-1 font-mono uppercase text-[10px]"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="backgroundColor">Background</Label>
            <div className="flex gap-2">
              <Input
                id="backgroundColor"
                type="color"
                value={config.backgroundColor}
                onChange={(e) => update({ backgroundColor: e.target.value, colorPalette: "custom" })}
                className="w-10 p-1 h-9 cursor-pointer border-none"
              />
              <Input
                type="text"
                value={config.backgroundColor}
                onChange={(e) => update({ backgroundColor: e.target.value, colorPalette: "custom" })}
                className="flex-1 font-mono uppercase text-[10px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Corner Styles</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Border Radius</Label>
            <div className="grid grid-cols-4 gap-2">
               {[
                 { label: "None", value: "ROUND_NONE" },
                 { label: "4px", value: "ROUND_FOUR" },
                 { label: "8px", value: "ROUND_EIGHT" },
                 { label: "12px", value: "ROUND_TWELVE" },
                 { label: "16px", value: "ROUND_SIXTEEN" },
                 { label: "24px", value: "ROUND_TWENTYFOUR" },
                 { label: "Full", value: "ROUND_FULL" }
               ].map((opt) => (
                 <button
                   key={opt.value}
                   onClick={() => update({ borderRadius: opt.value as WidgetConfig["borderRadius"] })}
                   className={`text-[10px] px-1 py-2 border rounded-md transition-all ${
                     config.borderRadius === opt.value
                       ? "bg-primary text-primary-foreground border-primary"
                       : "hover:bg-accent bg-background"
                   }`}
                 >
                   {opt.label}
                 </button>
               ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Unique Shape</Label>
            <div className="grid grid-cols-2 gap-2">
               {[
                 { label: "Standard", value: "standard" },
                 { label: "Leaf", value: "leaf" },
                 { label: "Pill", value: "pill" },
                 { label: "Asymmetric", value: "asymmetric" }
               ].map((opt) => (
                 <button
                   key={opt.value}
                   onClick={() => update({ shape: opt.value as WidgetConfig["shape"] })}
                   className={`text-[11px] px-3 py-2 border rounded-md transition-all ${
                     config.shape === opt.value
                       ? "bg-primary text-primary-foreground border-primary"
                       : "hover:bg-accent bg-background"
                   }`}
                 >
                   {opt.label}
                 </button>
               ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Glassmorphism</h3>   
        <div className="space-y-4 p-4 border rounded-xl bg-muted/20">
          <div className="flex items-center justify-between">
            <Label htmlFor="glass-enabled">Enable Glass Effect</Label>
            <Switch
              id="glass-enabled"
              checked={config.glassmorphism.enabled}
              onCheckedChange={(val) => update({ glassmorphism: { ...config.glassmorphism, enabled: val } })}   
            />
          </div>

          <div className={`space-y-6 pt-2 ${!config.glassmorphism.enabled && "opacity-40 pointer-events-none"}`}>
            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-medium">
                <Label>Surface Opacity</Label>
                <span className="text-muted-foreground">{Math.round(config.glassmorphism.opacity * 100)}%</span>
              </div>
              <Slider
                value={[config.glassmorphism.opacity * 100]}
                min={0}
                max={100}
                step={1}
                onValueChange={(val) => update({ glassmorphism: { ...config.glassmorphism, opacity: val[0] / 100 } })}
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-[11px] font-medium">
                <Label>Backdrop Blur</Label>
                <span className="text-muted-foreground">{config.glassmorphism.blur}px</span>
              </div>
              <Slider
                value={[config.glassmorphism.blur]}
                min={0}
                max={20}
                step={1}
                onValueChange={(val) => update({ glassmorphism: { ...config.glassmorphism, blur: val[0] } })}   
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Effects & Typography</h3>
        <div className="grid gap-6">
          <div className="space-y-2">
            <Label>Shadow & Glow</Label>
            <div className="grid grid-cols-2 gap-2">
               {[
                 { label: "None", value: "none" },
                 { label: "Soft", value: "soft" },
                 { label: "Hard", value: "hard" },
                 { label: "Neon Glow", value: "glow" }
               ].map((opt) => (
                 <button
                   key={opt.value}
                   onClick={() => update({ effects: { ...config.effects, shadow: opt.value as WidgetConfig["effects"]["shadow"] } })}
                   className={`text-[11px] px-3 py-2 border rounded-md transition-all ${
                     config.effects.shadow === opt.value
                       ? "bg-primary text-primary-foreground border-primary"
                       : "hover:bg-accent bg-background"
                   }`}
                 >
                   {opt.label}
                 </button>
               ))}
            </div>
          </div>

          {config.effects.shadow === "glow" && (
            <div className="space-y-3 px-4 py-3 border rounded-lg bg-muted/10 animate-in fade-in slide-in-from-top-2">
              <div className="flex justify-between text-[11px] font-medium">
                <Label>Glow Intensity</Label>
                <span className="text-muted-foreground">{Math.round(config.effects.glowIntensity * 100)}%</span>
              </div>
              <Slider
                value={[config.effects.glowIntensity * 100]}
                min={0}
                max={100}
                step={1}
                onValueChange={(val) => update({ effects: { ...config.effects, glowIntensity: val[0] / 100 } })}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label>Font Family</Label>
            <div className="flex gap-2">
               {[
                 { label: "Sans", value: "Geist Sans" },
                 { label: "Mono", value: "Geist Mono" },
                 { label: "Inter", value: "Inter" }
               ].map((opt) => (
                 <button
                   key={opt.value}
                   onClick={() => update({ typography: { ...config.typography, fontFamily: opt.value as WidgetConfig["typography"]["fontFamily"] } })}
                   className={`flex-1 text-[11px] px-3 py-2 border rounded-md transition-all ${
                     config.typography.fontFamily === opt.value
                       ? "bg-primary text-primary-foreground border-primary"
                       : "hover:bg-accent bg-background"
                   }`}
                 >
                   {opt.label}
                 </button>
               ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">Placement</h3>       
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => update({ position: "bottom-left" })}
            className={`text-[11px] px-3 py-2 border rounded-md transition-all ${
              config.position === "bottom-left"
                ? "bg-primary text-primary-foreground border-primary"
                : "hover:bg-accent bg-background"
            }`}
          >
            Bottom Left
          </button>
          <button
            onClick={() => update({ position: "bottom-right" })}
            className={`text-[11px] px-3 py-2 border rounded-md transition-all ${
              config.position === "bottom-right"
                ? "bg-primary text-primary-foreground border-primary"
                : "hover:bg-accent bg-background"
            }`}
          >
            Bottom Right
          </button>
        </div>
      </section>
    </div>
  );
}
