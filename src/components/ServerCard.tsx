import { Server, Wrench, CheckCircle, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ServerInfo } from "@/lib/api";

interface ServerCardProps {
  server: ServerInfo;
  onDelete?: (name: string) => void;
}

export function ServerCard({ server, onDelete }: ServerCardProps) {
  return (
    <Card className="hover-glow border-border bg-card transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center mb-3">
              <Server className="h-6 w-6 text-white" />
            </div>
            <Badge variant="secondary" className="text-xs">
              {server.type}
            </Badge>
          </div>

          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => onDelete(server.name)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
        <CardTitle className="text-lg">{server.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-success">
          <CheckCircle className="h-3 w-3" />
          <span>{server.status}</span>
        </div>
        {server.description && (
          <p className="text-sm text-muted-foreground">{server.description}</p>
        )}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Wrench className="h-4 w-4" />
          <span>{server.tools_count} tools available</span>
        </div>
      </CardContent>
    </Card>
  );
}
