import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface LessonDownloadButtonProps {
  videoPath: string;
  title: string;
}

function downloadFileName(videoPath: string, title: string) {
  const extension = videoPath.match(/\.([a-z0-9]{1,5})$/i)?.[1] || "mp4";
  const safeTitle = title.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "").trim().slice(0, 120) || "videoaula";
  return `${safeTitle}.${extension}`;
}

export default function LessonDownloadButton({ videoPath, title }: LessonDownloadButtonProps) {
  const { isAdmin } = useAuth();
  const { toast } = useToast();
  const [downloading, setDownloading] = useState(false);

  if (!isAdmin) return null;

  const downloadLesson = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const fileName = downloadFileName(videoPath, title);
      const { data, error } = await supabase.storage
        .from("lesson-media")
        .createSignedUrl(videoPath, 60, { download: fileName });

      if (error || !data?.signedUrl) {
        throw error || new Error("Não foi possível gerar o link de download.");
      }

      const anchor = document.createElement("a");
      anchor.href = data.signedUrl;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } catch (error) {
      toast({
        title: "Não foi possível baixar a videoaula",
        description: error instanceof Error ? error.message : "Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Button variant="outline" size="sm" onClick={downloadLesson} disabled={downloading}>
      {downloading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Download className="w-4 h-4 mr-1" />}
      {downloading ? "Preparando download..." : "Baixar videoaula"}
    </Button>
  );
}
