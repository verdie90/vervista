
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
import { useToast } from "@/hooks/use-toast";
import { useUser, useAuth, useFirestore, updateDocumentNonBlocking } from "@/firebase";
import { updateProfile } from "firebase/auth";
import { sendPasswordReset } from "@/firebase/auth-service";
import { doc } from "firebase/firestore";
import { Loader2, Mail, User } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface ProfileSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileSettingsDialog({ open, onOpenChange }: ProfileSettingsDialogProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();

  const [displayName, setDisplayName] = React.useState(user?.displayName || "");
  const [isSaving, setIsSaving] = React.useState(false);
  const [isResetting, setIsResetting] = React.useState(false);

  React.useEffect(() => {
    if (user?.displayName) {
      setDisplayName(user.displayName);
    }
  }, [user]);

  const handleUpdateProfile = async () => {
    if (!user || !firestore) return;

    setIsSaving(true);
    try {
      // 1. Update Firebase Auth Profile
      await updateProfile(user, { displayName });

      // 2. Update Firestore User Document
      const userDocRef = doc(firestore, "users", user.uid);
      updateDocumentNonBlocking(userDocRef, {
        displayName: displayName,
      });

      toast({
        title: t('success'),
        description: t('profileUpdated'),
      });
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update profile.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendResetEmail = async () => {
    if (!user?.email) return;

    setIsResetting(true);
    try {
      await sendPasswordReset(auth, user.email);
      toast({
        title: t('success'),
        description: t('resetEmailSent'),
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: t('resetEmailError'),
      });
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t('profileSettings')}</DialogTitle>
          <DialogDescription>
            {t('profileSettingsDesc')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">{t('displayName')}</Label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="name"
                  placeholder="John Doe"
                  className="pl-9"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">{t('emailAddress')}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  className="pl-9"
                  value={user?.email || ""}
                  disabled
                />
              </div>
              <p className="text-[10px] text-muted-foreground italic">Email cannot be changed directly.</p>
            </div>
            <Button onClick={handleUpdateProfile} className="w-full" disabled={isSaving}>
              {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('updateProfile')}
            </Button>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="text-sm font-medium">{t('resetPassword')}</h4>
            <p className="text-xs text-muted-foreground">
              {t('resetPasswordDesc')}
            </p>
            <Button 
              variant="outline" 
              onClick={handleSendResetEmail} 
              className="w-full" 
              disabled={isResetting || !user?.email}
            >
              {isResetting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('sendResetEmail')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
