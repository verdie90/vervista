
"use client";

import * as React from "react";
import { useLanguage } from "@/components/language-context";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface AiSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiSettingsDialog({ open, onOpenChange }: AiSettingsDialogProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [provider, setProvider] = React.useState("gemini");
  const [apiKey, setApiKey] = React.useState("");

  // Load initial values from localStorage if available
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const savedProvider = localStorage.getItem("ai_provider");
      const savedKey = localStorage.getItem("ai_api_key");
      if (savedProvider) setProvider(savedProvider);
      if (savedKey) setApiKey(savedKey);
    }
  }, [open]);

  const handleSave = () => {
    localStorage.setItem("ai_provider", provider);
    localStorage.setItem("ai_api_key", apiKey);
    
    toast({
      title: t('success'),
      description: `${provider.toUpperCase()} API key has been stored locally.`,
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('aiPlatform')}</DialogTitle>
          <DialogDescription>
            {t('aiSettingsDesc')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="provider">{t('selectAi')}</Label>
            <Select value={provider} onValueChange={setProvider}>
              <SelectTrigger id="provider">
                <SelectValue placeholder="Select provider" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gemini">Google Gemini</SelectItem>
                <SelectItem value="gpt">OpenAI ChatGPT</SelectItem>
                <SelectItem value="grok">xAI Grok</SelectItem>
                <SelectItem value="deepseek">DeepSeek</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="api-key">{t('apiKey')}</Label>
            <Input
              id="api-key"
              type="password"
              placeholder="Enter your API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave} className="w-full">
            {t('save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
