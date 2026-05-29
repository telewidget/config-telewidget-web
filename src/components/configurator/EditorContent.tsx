"use client";

import { WidgetConfig } from "@/types";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  config: WidgetConfig;
  update: (updates: Partial<WidgetConfig>) => void;
}

export function EditorContent({ config, update }: Props) {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Header</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Widget Title</Label>
            <Input 
              id="title" 
              value={config.title} 
              onChange={(e) => update({ title: e.target.value })}
              placeholder="e.g., Support Desk"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Messaging</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="welcome">Welcome Message (Popup)</Label>
            <Textarea 
              id="welcome" 
              value={config.welcomeMessage} 
              onChange={(e) => update({ welcomeMessage: e.target.value })}
              placeholder="What should the greeting popup say?"
              className="min-h-[100px]"
            />
            <p className="text-[10px] text-muted-foreground">This appears as a floating bubble after a short delay.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">API & Infrastructure</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="apiUrl">API Base URL</Label>
            <Input 
              id="apiUrl" 
              value={config.apiBaseUrl} 
              onChange={(e) => update({ apiBaseUrl: e.target.value })}
              placeholder="http://localhost:3001"
            />
            <p className="text-[10px] text-muted-foreground">The address of your TeleWidget Express backend.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
