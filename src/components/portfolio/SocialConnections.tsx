import { useState } from 'react';
import { Github, Linkedin, Globe, Link2, Check, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface SocialLink {
  platform: 'github' | 'linkedin' | 'website' | 'other';
  url: string;
  connected: boolean;
}

interface SocialConnectionsProps {
  onLinksChange?: (links: SocialLink[]) => void;
}

const platformConfig = {
  github: { icon: Github, label: 'GitHub', placeholder: 'https://github.com/username', color: 'text-foreground' },
  linkedin: { icon: Linkedin, label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username', color: 'text-[#0A66C2]' },
  website: { icon: Globe, label: 'Portfolio', placeholder: 'https://yourportfolio.com', color: 'text-primary' },
  other: { icon: Link2, label: 'Other Link', placeholder: 'https://...', color: 'text-muted-foreground' },
};

export function SocialConnections({ onLinksChange }: SocialConnectionsProps) {
  const [links, setLinks] = useState<SocialLink[]>([
    { platform: 'github', url: '', connected: false },
    { platform: 'linkedin', url: '', connected: false },
    { platform: 'website', url: '', connected: false },
  ]);
  const [editingPlatform, setEditingPlatform] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');

  const handleConnect = (platform: string) => {
    const link = links.find(l => l.platform === platform);
    if (link?.url) {
      setEditingPlatform(platform);
      setInputValue(link.url);
    } else {
      setEditingPlatform(platform);
      setInputValue('');
    }
  };

  const handleSave = (platform: string) => {
    const newLinks = links.map(l => 
      l.platform === platform 
        ? { ...l, url: inputValue, connected: !!inputValue } 
        : l
    );
    setLinks(newLinks);
    setEditingPlatform(null);
    setInputValue('');
    onLinksChange?.(newLinks);
  };

  const handleDisconnect = (platform: string) => {
    const newLinks = links.map(l => 
      l.platform === platform 
        ? { ...l, url: '', connected: false } 
        : l
    );
    setLinks(newLinks);
    onLinksChange?.(newLinks);
  };

  return (
    <div className="glass-card p-6">
      <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
        <Link2 className="h-5 w-5 text-primary" />
        Connect Your Profiles
      </h3>
      
      <div className="space-y-3">
        {links.map((link) => {
          const config = platformConfig[link.platform];
          const Icon = config.icon;
          const isEditing = editingPlatform === link.platform;

          return (
            <div key={link.platform} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <div className={cn("p-2 rounded-lg bg-background", config.color)}>
                <Icon className="h-5 w-5" />
              </div>
              
              <div className="flex-1 min-w-0">
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="url"
                      placeholder={config.placeholder}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="flex-1 bg-background"
                    />
                    <Button size="sm" onClick={() => handleSave(link.platform)} className="bg-gradient-hero text-white">
                      Save
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditingPlatform(null)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{config.label}</p>
                      {link.connected && link.url && (
                        <a 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-muted-foreground hover:text-primary truncate flex items-center gap-1"
                        >
                          {link.url.replace(/^https?:\/\//, '').slice(0, 30)}...
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {link.connected ? (
                        <>
                          <span className="flex items-center gap-1 text-xs text-success">
                            <Check className="h-3 w-3" /> Connected
                          </span>
                          <Button size="sm" variant="ghost" onClick={() => handleConnect(link.platform)}>
                            Edit
                          </Button>
                          <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDisconnect(link.platform)}>
                            Remove
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => handleConnect(link.platform)}>
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
