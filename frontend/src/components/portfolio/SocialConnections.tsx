import { Github, Linkedin, Globe, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SocialConnectionsProps {
  profile: any;
}

export function SocialConnections({
  profile,
}: SocialConnectionsProps) {
  return (
    <div className="glass-card p-6">
      <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
        <Link2 className="h-5 w-5 text-primary" />
        Connect Your Profiles
      </h3>

      <div className="space-y-3">
        {/* GitHub */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-3">
            <Github className="h-5 w-5" />
            <span>GitHub</span>
          </div>

          {profile?.github ? (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm">
                Visit
              </Button>
            </a>
          ) : (
            <Button size="sm" disabled>
              Not Added
            </Button>
          )}
        </div>

        {/* LinkedIn */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-3">
            <Linkedin className="h-5 w-5" />
            <span>LinkedIn</span>
          </div>

          {profile?.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm">
                Visit
              </Button>
            </a>
          ) : (
            <Button size="sm" disabled>
              Not Added
            </Button>
          )}
        </div>

        {/* Portfolio */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5" />
            <span>Portfolio</span>
          </div>

          {profile?.portfolio ? (
            <a
              href={profile.portfolio}
              target="_blank"
              rel="noreferrer"
            >
              <Button size="sm">
                Visit
              </Button>
            </a>
          ) : (
            <Button size="sm" disabled>
              Not Added
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}