import { lazy } from "react";
import HeroShrinkSignedCardModel from "@/components/sections/hero/HeroShrinkSignedCardModel";
import FeaturesModelFlightJetex from "@/components/sections/features/FeaturesModelFlightJetex";
import GallerySidewaysColourRun from "@/components/sections/gallery/GallerySidewaysColourRun";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactVisitSlab from "@/components/sections/contact/ContactVisitSlab";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDrawMedia from "@/components/loaders/LoaderMonogramDrawMedia";

const Custom3d = lazy(() => import("@/components/custom/Custom3d").then((m) => ({ default: m.Custom3d })));

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDrawMedia
        label="Shotsbyeli"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCardModel" data-webild-section-id="HeroShrinkSignedCardModel-1" data-section="hero" data-scene>
        <HeroShrinkSignedCardModel
          layout="split"
          className="lg:py-[clamp(5rem,10svh,6rem)]"
          introDelay={2.6}
          eyebrow="Portraits, families and events"
          title="Shotsbyeli"
          serifTitle="Editorial portrait photography"
          primaryButton={{
            text: "Send an inquiry",
            href: "#contact-visit-slab"
          }}
          secondaryButton={{
            text: "View portfolio",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/arrangement-professional-photographer-equipment_23-2149033397.jpg"
          imageAlt="professional photographer equipment arrangement"
          marquee={[
            "For others, a portrait is a pose",
            "For us, it is a story worth keeping"
          ]}
          ariaLabel="Introduction"
          media="model"
          modelNode={<Custom3d />}
        />
      </div>

      <div id="flight" data-webild-section="FeaturesModelFlightJetex" data-webild-section-id="FeaturesModelFlightJetex-1" data-section="flight">
        <FeaturesModelFlightJetex
          ariaLabel="Shotsbyeli moments and storytelling"
          items={[
            {
              side: "right",
              label: "The moment",
              title: "Capture",
              serif: "your moment",
              description: "Relaxed direction and natural timing preserve the real emotion, movement, and quiet details that make the day yours.",
              note: "Honest, unforced frames",
              pose: {
                ry: -45,
                rx: 6,
                scale: 0.88
              }
            },
            {
              label: "Your story",
              title: "Tell your",
              serif: "story",
              description: "Still frames and motion come together so you can relive how everything truly felt, long after the day has passed.",
              note: "One photo or video at a time",
              pose: {
                ry: -135,
                rx: 10,
                scale: 0.88
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GallerySidewaysColourRun" data-webild-section-id="GallerySidewaysColourRun-1" data-section="gallery" data-scene data-gallery>
        <GallerySidewaysColourRun
          statement="500+ sessions, natural light, honest frames in every season."
          statementEmphasis={[
            "natural",
            "honest"
          ]}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693219130-qw24ybmp.jpg",
              imageAlt: "Beautiful stylish couple posing on the beach",
              caption: "2023 · Coastal wedding union",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693304895-6c68xu6r.jpg",
              imageAlt: "Pink tulips and beauty",
              caption: "2023 · Editorial studio portrait",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798694476322-d5rtg0rx.jpg",
              imageAlt: "Autumn path through the misty woods",
              caption: "2024 · Autumn family forest walk",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693988888-h9m3uyzg.jpg",
              imageAlt: "Medium shot woman reading on armchair",
              caption: "2024 · Quiet home reading corner",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798694379809-2sxso9uj.jpg",
              imageAlt: "Set up of a studio shoot",
              caption: "2024 · Studio headshot session",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693924015-fi4kbm1d.jpg",
              imageAlt: "Ramadan lantern with warm candlelight glow in dark night setting",
              caption: "2025 · Evening group celebration",
              orientation: "landscape"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693384336-ytz8p6o9.png",
              imageAlt: "Top view grey paint wallpaper",
              caption: "2025 · Monochrome portrait study",
              orientation: "portrait"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3ODv60DyaAw4I4VTR3FFDmnWuX5/uploaded-1798693942332-1bm7c8oc.jpg",
              imageAlt: "Vibrant wildflowers bloom in tranquil meadow sunset generated by AI",
              caption: "2025 · Garden meadow portrait",
              orientation: "landscape"
            }
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="From inquiry to"
          serifTitle="final gallery"
          items={[
            {
              title: "Inquire",
              description: "We talk through your ideas, location, and timeline."
            },
            {
              title: "Shoot",
              description: "A relaxed session built around your pace and comfort."
            },
            {
              title: "Deliver",
              description: "Careful retouching and color grading, shared as a private gallery."
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Session"
          serifTitle="pricing"
          items={[
            {
              name: "Mini",
              price: "$350",
              period: "per session",
              description: "Great for headshots or a quick portrait update.",
              features: [
                "30-min session",
                "10 retouched images",
                "Online gallery"
              ],
              cta: {
                text: "Inquire now",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Full",
              price: "$750",
              period: "per session",
              description: "Built for lifestyle shoots and family sessions.",
              features: [
                "90-min session",
                "30 retouched images",
                "Private online gallery",
                "Full printing rights"
              ],
              featured: true,
              badge: "Most popular",
              cta: {
                text: "Inquire now",
                href: "#contact-visit-slab"
              }
            },
            {
              name: "Event",
              price: "$1,200",
              period: "per day",
              description: "Full coverage for events and long celebrations.",
              features: [
                "Full day coverage",
                "All edited photos",
                "Custom prints bundle",
                "Fast turnaround"
              ],
              cta: {
                text: "Inquire now",
                href: "#contact-visit-slab"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Shotsbyeli"
          heavyTitle="What"
          serifTitle="clients say"
          items={[
            {
              quote: "My new headshots felt completely unforced. Quiet direction and soft window light brought out expressions I actually recognize.",
              name: "Abigail Price",
              role: "Actor, Independent",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-young-woman-posing_23-2149412673.jpg",
              imageAlt: "Medium shot young woman posing"
            },
            {
              quote: "Every founder portrait had a calm editorial tone that gave our brand launch pages an instant visual anchor.",
              name: "Nathan Carter",
              role: "Founder, Bloom Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-with-bright-smile_23-2148563438.jpg",
              imageAlt: "Close-up man with bright smile"
            },
            {
              quote: "Our toddler never sits still, yet Shotsbyeli turned a breezy afternoon in the woods into our favorite framed portraits.",
              name: "Katie Barnes",
              role: "Family session client",
              imageSrc: "https://img.b2bpic.net/free-photo/cute-little-sisters-playing-spring-park_1157-32045.jpg",
              imageAlt: "Cute little sisters playing  in a spring park"
            },
            {
              quote: "Clean framing, calm pacing, and true skin tones. Our final portrait gallery was ready to print with zero fuss.",
              name: "Tyler Coleman",
              role: "Creative Director, Vogue Group",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-young-man-posing-chair_23-2149518282.jpg",
              imageAlt: "Side view young man posing on chair"
            },
            {
              quote: "Those monochrome studio portraits captured the exact mood of my EP before a single track was even released.",
              name: "Priya Bennett",
              role: "Musician, Sound Waves",
              imageSrc: "https://img.b2bpic.net/free-photo/black-white-view-person-playing-electric-guitar_23-2151406232.jpg",
              imageAlt: "Black and white view of person playing electric guitar"
            },
            {
              quote: "I usually freeze on camera, yet minutes into our golden hour session I forgot the lens was there.",
              name: "Leah Brooks",
              role: "Outdoor portrait client",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-cute-smiling-blond-teenager-model-with-no-makeup-summer-hipster-white-dress-running-street-sunglasses-turn-around_158538-12766.jpg",
              imageAlt: "Beautiful cute smiling blond teenager model with no makeup in summer hipster white dress running on the street in sunglasses. Turn around"
            },
            {
              quote: "We asked for candid evening coverage and received an album full of quiet glances, real laughter, and crisp low-light detail.",
              name: "Connor Morales",
              role: "Event host & client",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-man-sitting-with-newspaper-coffee-shop_1170-2060.jpg",
              imageAlt: "Smiling man sitting with a newspaper in coffee shop"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Before you"
          titleSerif="book"
          description="Quick answers on turnaround, props, prints, and travel."
          linkText="Send an inquiry"
          items={[
            {
              title: "What is the turnaround time?",
              description: "You will receive your edited gallery within 2 weeks of the shoot date."
            },
            {
              title: "Can I bring my own props?",
              description: "Yes. Bringing personal items is a great way to make the photos feel like you."
            },
            {
              title: "Are prints included?",
              description: "Packages include digital files, and fine-art prints are available on request."
            },
            {
              title: "Do you travel?",
              description: "Yes, I travel for shoots. Send a message with your location and we can plan it."
            }
          ]}
          linkHref="#contact-visit-slab"
        />
      </div>

      <div id="contact-visit-slab" data-webild-section="ContactVisitSlab" data-webild-section-id="ContactVisitSlab-1" data-section="contact-visit-slab">
        <ContactVisitSlab
          title="Send an"
          serifTitle="inquiry"
          openTitle="Request a date"
          findLabel="Location"
          callLabel="Call"
          writeLabel="Email"
          imageAlt="Couple outdoors posing with camera"
          nameLabel="Full name"
          emailLabel="Email address"
          dayLabel="Preferred day"
          timeLabel="Preferred time"
          messageLabel="Dates and session vision"
          submitText="Send an inquiry"
          sentText="Received. We will confirm soon."
          sendingText="Sending..."
          errorText="Not sent, please try again."
          imageSrc="https://img.b2bpic.net/free-photo/couple-outdoors-posing-with-camera_23-2148704501.jpg"
          address=""
          phone=""
          email=""
          hours={[]}
          askTime
        />
      </div>
    </>
  );
}
