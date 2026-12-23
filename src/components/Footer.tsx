import { Button } from "@/components/ui/button";
import { Github, MessageCircle, Play, Package } from "lucide-react";
import dcLogo from "@/assets/dc-logo-dark.png";
import { useAnalyticsAstro } from "@/hooks/useAnalyticsAstro";
import { trackDownloadRedirect } from '@/lib/analytics/tracking';
import { INSTALL_HREF } from '../../astro-src/data/navigation';

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  /** Fired alongside the standard navigation_clicked event */
  onClickExtra?: () => void;
};

type FooterColumn = {
  heading: string;
  links: FooterLink[];
};

const Footer = () => {
  const { trackCustomEvent } = useAnalyticsAstro();
  const currentYear = new Date().getFullYear();
  const hubSpotScriptUrl = 'https://js-eu1.hs-scripts.com/146727725.js';

  // Mirrors the top-nav IA (see astro-src/data/navigation.ts).
  const columns: FooterColumn[] = [
    {
      heading: 'Product',
      links: [
        { label: 'Install', href: INSTALL_HREF },
        { label: 'MCP Server', href: '/mcp/' },
        { label: 'Context Commander', href: '/context-commander/' },
        { label: 'Manage devices', href: 'https://mcp.desktopcommander.app/', external: true },
        { label: 'Status', href: 'https://status.desktopcommander.app/', external: true },
        { label: 'Prompt Library', href: '/library/prompts/' },
        { label: 'Pricing', href: '/pricing/' },
      ],
    },
    // The "Use Cases" column is temporarily hidden while those pages are
    // reworked for the MCP-first positioning. The pages stay live.
    {
      heading: 'Resources',
      links: [
        { label: 'Help center', href: '/help/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'AI value comparison', href: '/best-value-ai/' },
        { label: 'Discord', href: 'https://discord.gg/UHDxhz49AT', external: true },
        {
          label: 'GitHub',
          href: 'https://github.com/wonderwhy-er/DesktopCommanderMCP',
          external: true,
        },
        { label: 'Careers', href: '/careers/' },
      ],
    },
  ];

  const handleLinkClick = (link: FooterLink, column: FooterColumn) => {
    link.onClickExtra?.();
    trackCustomEvent('navigation_clicked', {
      button_text: link.label,
      button_location: 'footer',
      link_type: link.external ? 'external' : 'internal',
      section: column.heading.toLowerCase().replace(/\s+/g, '-'),
      destination: link.href,
    });
  };

  // Kept for when the footer chat button comes back (see the note in the JSX).
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const openHubSpotChat = () => {
    if (typeof window === 'undefined') {
      return;
    }

    trackCustomEvent('support_chat_opened', {
      button_location: 'footer',
      provider: 'hubspot',
    });

    const hubspotWindow = window as any;
    const openWidget = () => {
      const widget = hubspotWindow.HubSpotConversations?.widget;

      if (!widget) {
        return;
      }

      const status = widget.status?.();
      if (status?.loaded) {
        widget.open?.();
        return;
      }

      widget.load?.({ widgetOpen: true });
    };

    hubspotWindow.hsConversationsSettings = {
      ...(hubspotWindow.hsConversationsSettings || {}),
      loadImmediately: false,
    };

    if (hubspotWindow.HubSpotConversations) {
      openWidget();
      return;
    }

    hubspotWindow.hsConversationsOnReady = [
      ...(hubspotWindow.hsConversationsOnReady || []),
      openWidget,
    ];

    if (document.getElementById('hs-script-loader')) {
      return;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.id = 'hs-script-loader';
    script.async = true;
    script.defer = true;
    script.src = hubSpotScriptUrl;
    document.body.appendChild(script);
  };

  return (
    <footer className="border-t border-dc-border bg-dc-surface/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">
        {/* Brand beside the link columns, so the right half is not left empty */}
        <div className="grid gap-10 md:gap-12 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <img src={dcLogo.src} alt="Desktop Commander" className="h-8 w-8" loading="lazy" />
            <h3 className="text-xl font-bold text-foreground">Desktop Commander</h3>
          </div>
          <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
            AI that executes. Read files, run commands, and automate workflows — all in natural language.
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/wonderwhy-er/DesktopCommanderMCP" target="_blank" rel="noopener noreferrer" title="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://discord.gg/UHDxhz49AT" target="_blank" rel="noopener noreferrer" title="Discord">
                <MessageCircle className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.youtube.com/@EduardsRuzga" target="_blank" rel="noopener noreferrer" title="YouTube">
                <Play className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://x.com/desktopcommandr" target="_blank" rel="noopener noreferrer" title="X (Twitter)">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.npmjs.com/package/@wonderwhy-er/desktop-commander" target="_blank" rel="noopener noreferrer" title="NPM">
                <Package className="h-5 w-5" />
              </a>
            </Button>
          </div>
          {/* "Chat with us" (HubSpot) is hidden for now. The handler below still
              exists, so restoring it is a matter of putting this button back. */}
        </div>

        {/* Link columns, sitting in the right half of the footer grid */}
        <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:col-start-7">
          {columns.map((column) => (
            <div key={column.heading}>
              <h4 className="font-semibold text-foreground mb-4">{column.heading}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-muted-foreground hover:text-primary transition-smooth text-sm"
                      onClick={() => handleLinkClick(link, column)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        </div>

        <div className="border-t border-dc-border mt-8 md:mt-12 pt-6 md:pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Desktop Commander.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <a
              href="https://status.desktopcommander.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth"
              onClick={() =>
                trackCustomEvent('navigation_clicked', {
                  button_text: 'Status',
                  button_location: 'footer',
                  link_type: 'external',
                  section: 'footer-bottom',
                  destination: 'https://status.desktopcommander.app/',
                })
              }
            >
              Status
            </a>
            <a
              href="https://legal.desktopcommander.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth"
            >
              Terms
            </a>
            <a
              href="https://legal.desktopcommander.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth"
            >
              Privacy
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (typeof window !== 'undefined' && (window as any).Cookiebot) {
                  (window as any).Cookiebot.renew();
                }
              }}
              className="hover:text-primary transition-smooth"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
