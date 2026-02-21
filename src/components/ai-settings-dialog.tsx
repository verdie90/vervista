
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
import { useUser, useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { Loader2 } from "lucide-react";

interface AiSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiSettingsDialog({ open, onOpenChange }: AiSettingsDialogProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const [provider, setProvider] = React.useState("gemini");
  const [apiKey, setApiKey] = React.useState("");
  const [isSaving, setIsSaving] = React.useState(false);

  // Memoize the user document reference
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);

  // Subscribe to the user profile document
  const { data: profile, isLoading } = useDoc(userDocRef);

  // Sync local state when profile data loads
  React.useEffect(() => {
    if (profile) {
      if (profile.aiProvider) setProvider(profile.aiProvider);
      if (profile.aiApiKey) setApiKey(profile.aiApiKey);
    }
  }, [profile]);

  const handleSave = () => {
    if (!userDocRef) return;

    setIsSaving(true);
    
    // Update the document in Firestore
    updateDocumentNonBlocking(userDocRef, {
      aiProvider: provider,
      aiApiKey: apiKey,
    });

    toast({
      title: t('success'),
      description: `AI settings for ${provider.toUpperCase()} have been saved to your profile.`,
    });
    
    setIsSaving(false);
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
        
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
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
        )}
        
        <DialogFooter>
          <Button onClick={handleSave} className="w-full" disabled={isLoading || isSaving}>
            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
