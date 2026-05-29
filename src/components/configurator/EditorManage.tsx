"use client";

import { WidgetConfig } from "@/types";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

interface Props {
  configs: WidgetConfig[];
  activeId: string;
  onSelect: (id: string) => void;
  onCreate: (name: string) => void;
  onDelete: (id: string) => void;
}

export function EditorManage({ configs, activeId, onSelect, onCreate, onDelete }: Props) {
  const [newName, setNewName] = useState("");

  const handleCreate = () => {
    if (!newName.trim()) return;
    onCreate(newName);
    setNewName("");
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Input 
          placeholder="New config name..." 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
        />
        <Button onClick={handleCreate} size="icon"><Plus className="h-4 w-4" /></Button>
      </div>

      <div className="space-y-3">
        {configs.map((c) => (
          <div 
            key={c.id} 
            className={`group p-4 border rounded-xl flex items-center justify-between transition-all cursor-pointer ${
              activeId === c.id ? "border-primary bg-primary/5 shadow-sm" : "bg-background hover:bg-accent"
            }`}
            onClick={() => onSelect(c.id)}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              {activeId === c.id && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
              <div className="overflow-hidden">
                <p className="text-sm font-semibold truncate">{c.name}</p>
                <p className="text-[10px] text-muted-foreground">Updated: {new Date(c.updatedAt).toLocaleDateString()}</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="opacity-0 group-hover:opacity-100 h-8 w-8 text-destructive hover:bg-destructive/10 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                if (configs.length > 1) onDelete(c.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
