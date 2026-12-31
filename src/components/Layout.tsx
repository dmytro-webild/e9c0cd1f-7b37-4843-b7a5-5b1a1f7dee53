import { Outlet } from "react-router-dom";
import NavbarMonogramSilverMedia from "@/components/navbars/NavbarMonogramSilverMedia";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <header data-webild-section="Header">
        <NavbarMonogramSilverMedia
          brand="Shotsbyeli"
          navItems={[
            {
              name: "Portfolio",
              href: "#gallery"
            },
            {
              name: "Process",
              href: "#process-two-voice-steps"
            },
            {
              name: "Pricing",
              href: "#pricing-silver-tiers"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-two-voice-accordion"
            }
          ]}
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-slab"
          }}
          contact={[
            {
              label: "Email us",
              href: "#contact-visit-slab"
            },
            {
              label: "Call us",
              href: "#contact-visit-slab"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798691924703-8hiev6w0.png"
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="contour">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Moments worth"
          titleSerif="holding onto."
          imageSrc="https://img.b2bpic.net/free-photo/pretty-tanned-girl-white-summer-blouse-holds-guys-hand-while-he-photographs-her-white-background_197531-26341.jpg"
          imageAlt="Photographer capturing a studio portrait for Shotsbyeli"
          pagesTitle="Pages"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "Portfolio",
              href: "#gallery"
            },
            {
              label: "Pricing",
              href: "#pricing-silver-tiers"
            },
            {
              label: "FAQ",
              href: "#faq-two-voice-accordion"
            }
          ]}
          socialsTitle="Follow Shotsbyeli"
          socials={[
            {
              label: "Instagram",
              href: "https://instagram.com"
            },
            {
              label: "LinkedIn",
              href: "https://linkedin.com"
            }
          ]}
          buttonText="Send an inquiry"
          buttonHref="#contact-visit-slab"
          legal={[
            {
              label: "Privacy policy",
              href: "#"
            },
            {
              label: "Terms of use",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798691924703-8hiev6w0.png"
        />
      </footer>
    </div>
  );
}
