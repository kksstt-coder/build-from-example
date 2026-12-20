import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  Gem,
  Gift,
  Headset,
  Lock,
  ShieldCheck,
  Star,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

import heroArt from "@/assets/growth-coins.jpg.asset.json";
import diamondArt from "@/assets/plan-diamond.jpg.asset.json";
import goldArt from "@/assets/plan-gold.jpg.asset.json";
import royalArt from "@/assets/plan-royal.jpg.asset.json";
import giftArt from "@/assets/reward-gift.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GoldVault Exchange — Your Financial Growth Partner" },
      {
        name: "description",
        content:
          "GoldVault Exchange: portfolio overview and investment plans. Invest smart today, for a better tomorrow.",
      },
      { property: "og:title", content: "GoldVault Exchange — Your Financial Growth Partner" },
      {
        property: "og:description",
        content: "Invest smart today, for a better tomorrow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Plan = {
  name: string;
  dailyReturn: string;
  duration: string;
  minInvestment: string;
  image: string;
  tone: "gold" | "electric";
  popular?: boolean;
};

const plans: Plan[] = [
  {
    name: "Royal Plan",
    dailyReturn: "2.0%",
    duration: "30 Days",
    minInvestment: "$50",
    image: royalArt.url,
    tone: "gold",
    popular: true,
  },
  {
    name: "Diamond Plan",
    dailyReturn: "1.8%",
    duration: "45 Days",
    minInvestment: "$100",
    image: diamondArt.url,
    tone: "electric",
  },
  {
    name: "Gold Plan",
    dailyReturn: "1.5%",
    duration: "60 Days",
    minInvestment: "$200",
    image: goldArt.url,
    tone: "gold",
  },
];

const features: { icon: LucideIcon; label: string }[] = [
  { icon: Zap, label: "Instant Activation" },
  { icon: Lock, label: "Top-Level Security" },
  { icon: Headset, label: "24/7 Support" },
  { icon: Gift, label: "Exclusive Rewards" },
];

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="page-backdrop min-h-dvh">
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-3 py-3 max-sm:min-h-dvh sm:gap-5 sm:px-6 sm:pt-4 sm:pb-8">
          <Hero />
          <Portfolio />
          <Plans />
          <WhyChoose />
        </main>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="panel-gold relative flex overflow-hidden rounded-3xl max-sm:flex-[2]">
      <img
        src={heroArt.url}
        alt="Gold coins, a rising chart and a growing seedling"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/35 to-transparent" />
      <div className="relative flex w-full flex-col justify-center px-4 py-2 sm:min-h-[300px] sm:px-9 sm:py-6">
        <h1 className="text-[17px] leading-[1.15] font-semibold tracking-tight sm:text-4xl">
          Your Financial
          <span className="text-gold-gradient block font-extrabold">Growth Partner</span>
        </h1>
        <p className="mt-0.5 text-[10px] leading-tight text-foreground/90 sm:mt-3 sm:text-lg sm:leading-snug">
          Invest smart today,
          <br />
          for a better tomorrow.
        </p>
        <button
          type="button"
          className="btn-gold mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-transform hover:scale-[1.03] sm:mt-6 sm:px-7 sm:py-3 sm:text-base"
        >
          Start Investing
          <ChevronRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={2.5} />
        </button>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="panel-gold rounded-3xl px-3 py-2 sm:px-7 sm:py-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex min-w-0 items-center gap-2 text-[13px] font-semibold sm:text-xl">
          <BarChart3 className="h-4 w-4 shrink-0 text-gold sm:h-7 sm:w-7" strokeWidth={3} />
          <span className="truncate">Portfolio Overview</span>
        </h2>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-secondary/70 px-2.5 py-1 text-[10px] font-medium text-gold sm:px-4 sm:py-2 sm:text-sm"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>
      </div>

      <div className="mt-1.5 grid grid-cols-3 divide-x divide-border sm:mt-5">
        <div className="pr-2 sm:pr-5">
          <p className="text-[10px] text-muted-foreground sm:text-sm">Total Investment</p>
          <p className="text-[15px] leading-tight font-bold tracking-tight sm:mt-0.5 sm:text-3xl sm:leading-9">$1,250.00</p>
          <div className="flex items-end justify-between gap-1 sm:mt-0.5">
            <Change value="+12.5%" />
            <svg viewBox="0 0 60 30" className="h-4 w-9 text-success sm:h-8 sm:w-16" aria-hidden="true">
              <path
                d="M0 28 10 20l7 4 9-10 7 5 9-11 6 4 12-11v29H0z"
                fill="currentColor"
                fillOpacity="0.3"
              />
              <path
                d="M0 28 10 20l7 4 9-10 7 5 9-11 6 4 12-11"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
        <div className="px-2 sm:px-5">
          <p className="text-[10px] text-muted-foreground sm:text-sm">Total Earnings</p>
          <p className="text-[15px] leading-tight font-bold tracking-tight text-success sm:mt-0.5 sm:text-3xl sm:leading-9">
            +$125.00
          </p>
          <Change value="+10.0%" />
        </div>
        <div className="flex flex-col justify-center pl-2 sm:pl-5">
          <p className="flex items-center gap-1 text-[10px] whitespace-nowrap text-foreground/90 sm:gap-2 sm:text-sm">
            <Wallet className="h-3 w-3 shrink-0 text-electric-bright sm:h-5 sm:w-5" />
            Available Balance
          </p>
          <p className="text-[15px] leading-tight font-bold tracking-tight text-gold sm:mt-0.5 sm:text-3xl sm:leading-9">
            $1,375.00
          </p>
        </div>
      </div>
    </section>
  );
}

function Change({ value }: { value: string }) {
  return (
    <p className="flex items-center gap-0.5 text-[10px] font-medium text-success sm:mt-0.5 sm:text-sm">
      <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
      {value}
    </p>
  );
}

function Plans() {
  return (
    <section className="flex flex-col gap-2 max-sm:flex-[3] sm:mt-2 sm:gap-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Gem className="h-7 w-7 shrink-0 text-gold sm:h-11 sm:w-11" strokeWidth={1.75} />
          <div className="min-w-0">
            <h2 className="truncate text-[13px] leading-tight font-semibold sm:text-xl">Investment Plans</h2>
            <p className="truncate text-[9px] leading-tight text-foreground/85 sm:text-sm">
              Choose the plan that fits your goals.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center rounded-full border border-foreground/60 text-[10px] font-medium sm:text-sm">
          <button type="button" className="btn-gold rounded-full px-2.5 py-1 font-semibold sm:px-5 sm:py-2">
            Popular
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 px-2 py-1 sm:px-4 sm:py-2"
          >
            All Plans
            <ArrowRight className="h-3.5 w-3.5 text-gold sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>

      {plans.map((plan) => (
        <PlanCard key={plan.name} plan={plan} />
      ))}
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const panel = plan.tone === "gold" ? "panel-gold" : "panel-electric";
  return (
    <article
      className={`${panel} relative grid grid-cols-[27%_minmax(0,1fr)_auto] items-stretch overflow-hidden rounded-2xl max-sm:flex-1 sm:rounded-3xl`}
    >
      <div className="relative min-h-[68px] sm:min-h-[170px]">
        <img
          src={plan.image}
          alt={plan.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {plan.popular ? (
          <span className="btn-gold absolute top-0 left-0 flex items-center gap-1 rounded-br-2xl px-2 py-1 text-[9px] font-semibold whitespace-nowrap sm:px-3 sm:py-1.5 sm:text-xs">
            <Star className="h-2.5 w-2.5 fill-current sm:h-3.5 sm:w-3.5" />
            Most Popular
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-col justify-center px-3 py-1 sm:px-6 sm:py-4">
        <h3 className="truncate text-[13px] leading-tight font-semibold sm:text-xl">{plan.name}</h3>
        <div className="flex items-baseline gap-1.5 sm:block">
          <p className="text-[10px] leading-tight text-foreground/85 sm:text-sm">Daily Return</p>
          <p className="text-sm leading-tight font-bold text-gold sm:text-2xl">{plan.dailyReturn}</p>
        </div>
        <div className="mt-0.5 grid grid-cols-2 divide-x divide-border border-t border-border pt-0.5 sm:mt-2 sm:pt-2">
          <div className="pr-1.5">
            <p className="text-[9px] leading-tight text-muted-foreground sm:text-xs">Duration</p>
            <p className="text-[11px] leading-tight font-medium whitespace-nowrap sm:text-base">{plan.duration}</p>
          </div>
          <div className="pl-1.5 sm:pl-3">
            <p className="text-[9px] leading-tight tracking-tighter whitespace-nowrap text-muted-foreground sm:text-xs sm:tracking-normal">
              Min. Investment
            </p>
            <p className="text-[11px] leading-tight font-semibold text-gold sm:text-base">{plan.minInvestment}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center border-l border-border px-2 sm:px-5">
        <button
          type="button"
          aria-label={`Invest now in ${plan.name}`}
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-transform hover:scale-[1.04] sm:px-6 sm:py-3 sm:text-base ${
            plan.popular ? "btn-gold" : "border border-gold text-gold"
          }`}
        >
          Invest Now
          <ChevronRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" strokeWidth={2.5} />
        </button>
      </div>
    </article>
  );
}

function WhyChoose() {
  return (
    <section className="panel-gold relative overflow-hidden rounded-3xl">
      <img
        src={giftArt.url}
        alt=""
        loading="lazy"
        className="absolute inset-y-0 right-0 h-full w-3/5 object-cover object-[78%_center]"
      />
      <div className="absolute inset-0 bg-linear-to-r from-card via-card/70 via-55% to-transparent" />
      <div className="relative px-3 py-2 sm:px-7 sm:py-5">
        <h2 className="flex items-center gap-1.5 text-[11px] font-semibold text-gold sm:gap-2 sm:text-lg">
          <ShieldCheck className="h-4 w-4 shrink-0 sm:h-6 sm:w-6" />
          Why Choose GoldVault Exchange?
        </h2>
        <ul className="mt-1.5 grid w-[68%] grid-cols-4 divide-x divide-border sm:mt-4 sm:w-[62%]">
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-0.5 px-1 text-center sm:gap-1">
              <Icon className="h-3.5 w-3.5 text-gold sm:h-6 sm:w-6" />
              <span className="text-[9px] leading-tight sm:text-xs">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
