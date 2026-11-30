import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Carousel, Slide } from "@/components/case-carousel";

const img = "/images/cases/universalx";

const toc = [
  { id: "context", label: "Context" },
  { id: "problem", label: "The problem we set out to solve" },
  { id: "positioning", label: "Positioning" },
  {
    id: "channels",
    label: "Channels and campaigns",
    children: [
      { id: "campaign-jackpot", label: "01 · Promotions: Giveaways and Universal Jackpot" },
      { id: "campaign-diamonds", label: "02 · Loyalty: Diamonds" },
      { id: "campaign-trenches", label: "03 · Cashback: Getting the trenches paid" },
      { id: "campaign-cabals", label: "04 · Referral: Cabals" },
      { id: "campaign-chains", label: "05 · Partnerships: Every chain, a campaign" },
      { id: "campaign-bnb-week", label: "06 · Promotions: BNB Week" },
      { id: "campaign-launchpads", label: "07 · Partnerships: Launchpads inside the terminal" },
      { id: "campaign-kols", label: "08 · Affiliates: KOLs and high-volume traders" },
    ],
  },
  { id: "launching", label: "Launching and iterating" },
  { id: "results", label: "Results" },
] as const;

function Band({
  children,
  tone = "paper",
}: {
  children: ReactNode;
  tone?: "paper" | "surface" | "invert";
}) {
  const cls =
    tone === "invert"
      ? "scroll-mt-24 bg-invert py-16 text-invert-fg sm:py-24"
      : tone === "surface"
        ? "scroll-mt-24 bg-surface py-16 text-fg sm:py-24"
        : "scroll-mt-24 bg-bg py-16 text-fg sm:py-24";
  return <section className={cls}>{children}</section>;
}

function Chapter({
  id,
  n,
  title,
  children,
  invert = false,
}: {
  id: string;
  n: string;
  title: string;
  children?: ReactNode;
  invert?: boolean;
}) {
  return (
    <div
      id={id}
      className={
        invert
          ? "mx-auto max-w-3xl scroll-mt-28 px-5 sm:px-6"
          : "mx-auto max-w-2xl scroll-mt-28 px-5 sm:px-6"
      }
    >
      <p
        className={
          invert
            ? "text-sm font-medium tracking-[0.16em] uppercase opacity-90"
            : "text-sm font-medium tracking-[0.16em] text-fg uppercase"
        }
      >
        {n}
      </p>
      <h2 className="mt-3 font-display text-4xl leading-[1.15] sm:text-5xl">
        {title}
      </h2>
      {children ? (
        invert ? (
          <div className="mt-10 max-w-2xl">{children}</div>
        ) : (
          <div className="mt-10">{children}</div>
        )
      ) : null}
    </div>
  );
}

function Subhead({
  children,
  className = "mt-14",
  id,
  invert = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  invert?: boolean;
}) {
  return (
    <h3
      id={id}
      className={`scroll-mt-28 text-sm font-medium tracking-[0.16em] uppercase ${invert ? "opacity-90" : "text-fg"} ${className}`.trim()}
    >
      {children}
    </h3>
  );
}

function ArticleHead({
  href,
  kicker,
  title,
  dek,
  thumb,
  thumbAlt,
  tone = "paper",
}: {
  href: string;
  kicker: string;
  title: string;
  dek: string;
  thumb: string;
  thumbAlt: string;
  tone?: "paper" | "invert";
}) {
  const onPaper = tone === "paper";
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5"
    >
      <img
        src={thumb}
        alt={thumbAlt}
        className="aspect-[16/9] w-full shrink-0 object-cover sm:h-[4.75rem] sm:w-36 sm:aspect-auto"
      />
      <div className="min-w-0">
        <p
          className={
            onPaper
              ? "text-sm font-medium tracking-[0.16em] text-fg uppercase"
              : "text-sm font-medium tracking-[0.16em] uppercase opacity-90"
          }
        >
          {kicker}
        </p>
        <h3 className="mt-1 font-display text-xl leading-snug group-hover:underline sm:text-2xl">
          {title}
        </h3>
        <p
          className={
            onPaper
              ? "mt-1.5 text-base leading-relaxed text-muted"
              : "mt-1.5 text-base leading-relaxed opacity-80"
          }
        >
          {dek}
        </p>
      </div>
    </a>
  );
}

function Pull({
  children,
  tone = "invert",
}: {
  children: ReactNode;
  tone?: "invert" | "on-invert";
}) {
  if (tone === "on-invert") {
    return (
      <aside className="mx-auto mt-14 flex max-w-xl items-center border border-white/20 px-8 py-12 sm:min-h-[16rem] sm:px-12 sm:py-16">
        <p className="font-display text-2xl leading-[1.25] sm:text-3xl">
          {children}
        </p>
      </aside>
    );
  }
  return (
    <aside className="mx-auto mt-14 flex max-w-xl items-center bg-invert px-8 py-12 text-invert-fg sm:min-h-[16rem] sm:px-12 sm:py-16">
      <p className="font-display text-2xl leading-[1.25] sm:text-3xl">
        {children}
      </p>
    </aside>
  );
}

function Campaign({
  id,
  n,
  title,
  tone = "paper",
  children,
}: {
  id: string;
  n: string;
  title: string;
  tone?: "paper" | "surface";
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={
        tone === "surface"
          ? "scroll-mt-28 bg-surface py-14 sm:py-20"
          : "scroll-mt-28 bg-bg py-14 sm:py-20"
      }
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-6">
        <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
          {n}
        </p>
        <h3 className="mt-3 font-display text-2xl leading-snug sm:text-3xl">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function Figure({
  src,
  alt,
  caption,
  wide = false,
  invert = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  invert?: boolean;
}) {
  return (
    <figure
      className={
        wide
          ? "mx-auto mt-12 max-w-3xl px-5 sm:px-6"
          : "mt-12"
      }
    >
      <img src={src} alt={alt} className="w-full" />
      {caption ? (
        <figcaption
          className={
            invert
              ? "mt-3 text-base leading-relaxed opacity-70"
              : "mt-3 text-base leading-relaxed text-muted"
          }
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Pair({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
      <Carousel>{children}</Carousel>
    </div>
  );
}

function Glance({ rows }: { rows: [string, string][] }) {
  const wide = new Set(["Mine", "Results"]);
  return (
    <div className="mx-auto mt-8 max-w-2xl border border-rule bg-surface px-5 py-5 sm:px-6">
      <p className="text-[11px] font-medium tracking-[0.16em] text-fg uppercase">
        At a glance
      </p>
      <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className={wide.has(k) ? "sm:col-span-2" : undefined}>
            <dt className="text-[11px] font-medium tracking-[0.16em] text-fg uppercase">
              {k}
            </dt>
            <dd className="mt-1 text-sm leading-snug text-fg">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function UniversalXCase() {
  return (
    <div className="pb-24">
      <Glance
        rows={[
          ["Role", "Senior Product Marketing Manager, Particle Network"],
          ["Period", "2025–2026"],
          [
            "Mine",
            "GTM, positioning, and branding; growth program design; main UX writer of the platform; messaging for 150+ KOLs; partnerships with chains and launchpads.",
          ],
          [
            "Results",
            "$1B+ cumulative volume · $8M average annual revenue · Top 10 among spot trading platforms",
          ],
        ]}
      />
      <nav
        aria-label="Contents"
        className="mx-auto mt-10 max-w-3xl border-y border-rule px-5 py-6 sm:px-6"
      >
        <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
          Contents
        </p>
        <ol className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-base">
          {toc.map((item, i) => (
            <li
              key={item.id}
              className={"children" in item && item.children ? "basis-full" : undefined}
            >
              <a href={`#${item.id}`} className="min-h-11 hover:underline">
                <span className="text-muted">
                  {String(i + 1).padStart(2, "0")}{" "}
                </span>
                {item.label}
              </a>
              {"children" in item && item.children ? (
                <ol className="mt-2 ml-8 flex flex-col gap-1.5 text-base">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <a
                        href={`#${child.id}`}
                        className="min-h-11 hover:underline"
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          ))}
        </ol>
      </nav>

      <Band>
        <Chapter id="context" n="01" title="Context">
          <Subhead>Where we started</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We had a sentence: one account, one balance, any chain. It came
            with a name, a map, and a coalition.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            By the end of 2024, chain abstraction was a category with our
            definition on it. Sixty-plus networks had signed on to the Chain
            Abstraction Coalition. We had raised $25M to build it. And
            1.6 million Pioneer users had already tried Universal Accounts
            on testnet.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              It still lived in decks and blog posts. If chain abstraction
              was as real as we said, we should be the first to put money
              through it.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The category work is the other case. This one is what we shipped
            on top of it.
          </p>
        </Chapter>

        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="/brands/chain-abstraction"
            kicker="Case study · Chain Abstraction"
            title="Chain abstraction: Crafting a dominating narrative"
            dek="How we crafted a narrative that dominated Web3 infra conversations in 2024-2025."
            thumb="/images/chain-abstraction.jpg"
            thumbAlt="Chain abstraction case study"
          />
        </div>

        <div className="mx-auto mt-14 max-w-2xl px-5 sm:px-6">
          <Subhead className="mt-0">Where the market was</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Meanwhile, the market had already decided what onchain activity
            was for: memecoins.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Launchpads like pump.fun and Moonshot, and their copies on every
            chain, let anyone create a token, give it a pool, and get it
            trading in minutes. In 2024, memecoins grew from $20B to $140B in
            market cap, with up to 60,000 new tokens created every day.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The action jumped from Solana to Base to BNB Chain to Avalanche
            and back, sometimes in the same week. To keep up, traders kept a
            wallet per ecosystem, a balance per chain, and a terminal per
            tribe. Every rotation meant a bridge. By the time you bridged,
            the token had already run.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              In the trenches, fragmentation stopped being an abstract
              problem.
              It cost you the trade.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            That made trading the ideal place to start. It was the most-used
            thing in Web3, and the place where the pain of a thousand chains
            was felt by the minute. A product there could prove the
            technology in front of the most demanding users there are, and
            generate revenue while doing it.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/late-into-the-memecoin-supercycle-web3s-shifting-value-scale-in-2025/"
            kicker="Article · February 2025"
            title="Late into the memecoin supercycle"
            dek="Web3’s shifting value scale in 2025."
            thumb={`${img}/context-memecoin-supercycle.png`}
            thumbAlt="Late into the memecoin supercycle"
          />
        </div>
        <Figure
          wide
          src={`${img}/context-memecoin-supercycle.png`}
          alt="Memecoin supercycle chart"
        />
        <Figure
          wide
          src={`${img}/context-launchpad-revenue.png`}
          alt="Pump.fun and Moonshot daily revenue"
          caption="Pump.fun’s (and, dwarfed, Moonshot’s) daily revenue. That big spike? Say hi to $TRUMP."
        />

        <Pull>
          If chain abstraction is so revolutionary, why aren’t we the first
          to trust it with real money?
        </Pull>
      </Band>

      <Band tone="invert">
        <Chapter invert id="problem" n="02" title="The problem we set out to solve" />
        <Pull tone="on-invert">
          Traders were chasing tokens across chains, with a wallet for each
          one. We wanted every token in one place.
        </Pull>
        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            Picture the average memecoin trader at the end of 2024. A
            MetaMask. A Solana wallet. A CEX account used as a bridge. Three
            or more DEXs and terminals, each tied to one chain. Five apps
            open to make one trade.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            We gave the alternative a name: the ChAD, the chain-abstracted
            degen. One account, one app, all trades.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Universal Accounts already removed the bridge, the extra gas
            tokens and the scattered balance. The problem was making people
            feel it. An SDK would take quarters to show up in other teams’
            apps. Traders could feel it the same day.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            So we turned the sentence into a product people could open and
            trade with that same day. It would let the market feel the
            technology, bring us users, and give us a business.
          </p>

          <Subhead invert>Our goals</Subhead>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              Turn chain abstraction into a product people could open and
              trade with on day one.
            </li>
            <li>
              Solve the multi-wallet, multi-platform problem: tokens from
              every chain in one place, bought from one balance.
            </li>
            <li>
              Make the market feel the technology, and acquire users who
              would stay.
            </li>
            <li>Turn volume into fees, and fees into a business.</li>
            <li>
              Battle-test Universal Accounts with real money before opening
              them to every other team through the SDK.
            </li>
          </ul>

          <div className="mt-10 flex items-center gap-5 border border-rule bg-surface p-5 sm:p-6">
            <img
              src="/images/portrait.jpg"
              alt="Carlos Cano"
              className="h-20 w-20 shrink-0 rounded-full object-cover object-[center_20%]"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                My role
              </p>
              <p className="mt-2 text-lg leading-relaxed text-fg">
                Senior Product Marketing Manager at Particle Network. I
                owned UniversalX’s GTM, positioning and branding, and
                collaborated actively in designing its growth programs. I
                was the platform’s main UX writer. I managed a network of
                150+ KOLs and supervised the messaging they used, and
                closing partnerships was a core focus of my scope. I also
                built and owned the onchain attribution systems, set
                UniversalX’s conversion rates, and built the funnels for
                Particle Network and UniversalX.
              </p>
            </div>
          </div>
          </div>
        </div>
      </Band>

      <Band>
        <Chapter id="positioning" n="03" title="Positioning">
          <Subhead>The bet</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We did not try to be every dApp. Finance is still the thing
            people actually do onchain. Trading is the hardest room: speed,
            fees, tribes, terminals that already own the habit. If the
            account could survive there, it could survive anywhere.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              Standing out would be easy. Getting traders to stay would be
              the hard part, so we set out to matter to the people who trade
              instead of being useful in theory to everyone.
            </strong>
          </p>
          <Subhead>The message</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We led with what the trader gets:
          </p>
        </Chapter>

        <p className="mx-auto mt-16 max-w-2xl px-5 font-display text-3xl leading-[1.2] sm:px-6 sm:text-4xl">
          <strong>
            <em>Trade any token. On any chain. Never bridge again.</em>
          </strong>
        </p>

        <div className="mx-auto mt-12 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Three rules came out of it, and they held for every release that
            followed:
          </p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                01
              </p>
              <p className="mt-2 font-display text-xl">
                Lead with the outcome
              </p>
              <p className="mt-2 text-base leading-relaxed">
                Users remember “trade any token, on any chain,” not
                “intent-centric, chain-agnostic trading.” The technology
                stays under the hood.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                02
              </p>
              <p className="mt-2 font-display text-xl">
                Compare against what they know
              </p>
              <p className="mt-2 text-base leading-relaxed">
                “UniversalX is like a CEX but onchain.” No, it’s better. The
                benchmark was the centralized exchange, because nothing
                onchain came close.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                03
              </p>
              <p className="mt-2 font-display text-xl">
                Show features when they matter
              </p>
              <p className="mt-2 text-base leading-relaxed">
                Advanced options appear only when the trader can use them
                right away. Nobody wants a lesson before a trade.
              </p>
            </li>
          </ol>
          <p className="mt-10 text-lg leading-relaxed">
            The ChAD carried the message: a trader who did not care which
            chain a token lived on, and who had already bought while everyone
            else was still bridging.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The audience was retail traders, so the voice was theirs.
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/launch.png`}
            alt="Welcome to UniversalX"
            caption="Welcome to UniversalX."
            frame="chart"
          />
          <Slide
            src={`${img}/howto-1.png`}
            alt="Buy flow on mobile"
            caption="Buy flow on mobile."
            frame="chart"
          />
        </Pair>
      </Band>

      <Band tone="invert">
        <Chapter invert id="channels" n="04" title="Channels and campaigns">
          <Subhead invert>What worked</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We had to give people a reason to trade here. Traders do not
            switch terminals for a better architecture. They switch for
            speed, for money, and for the people they trade with. Every
            campaign paid in at least one of the three.
          </p>
          <p className="mt-6 text-lg leading-relaxed">
            We went where traders already were:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>
              X, in a voice built for the trenches. We posted like traders,
              not like a protocol.
            </li>
            <li>
              Telegram, where trading groups and Cabals live, plus a
              Telegram Mini App to trade from there.
            </li>
            <li>
              KOLs and high-volume traders.
            </li>
            <li>
              The chains and launchpads themselves, as co-marketing
              partners.
            </li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed">
            <strong>
              Every integration was a campaign, and every campaign had a
              chain, a launchpad, or a trader on the other side.
            </strong>
          </p>
          <p className="mt-10 text-lg leading-relaxed">
            The programs, at a glance:
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-base leading-relaxed">
              <thead>
                <tr className="border-b border-white/20 text-sm font-medium tracking-[0.16em] uppercase">
                  <th className="py-3 pr-4 font-medium">Program</th>
                  <th className="py-3 pr-4 font-medium">Mechanic</th>
                  <th className="py-3 font-medium">Proof point</th>
                </tr>
              </thead>
              <tbody className="align-top">
                {[
                  [
                    "Promotions",
                    "Universal Jackpot: trade, tweet, or invite friends to mint tickets for onchain raffles. Six rounds, several co-run with chains.",
                    "$30K+ given out by Jackpot IV.",
                  ],
                  [
                    "Loyalty",
                    "Diamonds: seasons of points for trading and referrals, with Boosters for community OGs.",
                    "10M Diamonds in Season 0, pointing our whole past community at the terminal.",
                  ],
                  [
                    "Cashback",
                    "Cash rewards on every trade, double or triple what competitors paid.",
                    "Up to 30% cash rewards on Moonshot launches.",
                  ],
                  [
                    "Referral",
                    "Cabals: friend groups competing on combined volume and PnL.",
                    "A $10K prize pool in round one, then public Cabals with their own Telegram groups.",
                  ],
                  [
                    "Partnerships",
                    "Every new chain launched as a co-marketing campaign.",
                    "10+ chains, from Base and BNB Chain to HyperEVM, Mantle, and Monad.",
                  ],
                  [
                    "Promotions",
                    "BNB Week: extra cash, zero gas, and a $10K jackpot.",
                    "A 6× spike in daily volume.",
                  ],
                  [
                    "Partnerships",
                    "Launchpads integrated into the terminal.",
                    "23+ launchpads across 6 chains.",
                  ],
                  [
                    "Affiliates",
                    "150+ KOLs and trading groups, with custom cashback and referral deals.",
                    "Every KOL link tracked onchain with our own attribution tool.",
                  ],
                ].map(([prog, mech, proof], i) => (
                  <tr key={`${prog}-${i}`} className="border-b border-white/10">
                    <th className="py-3 pr-4 font-medium">{prog}</th>
                    <td className="py-3 pr-4">{mech}</td>
                    <td className="py-3">{proof}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Chapter>
      </Band>

      <Campaign
        id="campaign-jackpot"
        n="01"
        title="Promotions: Giveaways and Universal Jackpot"
        tone="paper"
      >
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            We opened with the oldest move in the trenches: giving things
            away, onchain.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Three weeks after launch, UniversalX-Mas: four days, four
            memecoins, $2,000 in giveaways per day. After V2, Red Packets
            came back, and then Universal Jackpot: a week-long trading
            marathon where trading, tweeting and inviting friends minted
            tickets for a $10K prize, drawn with an onchain raffle.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Jackpot ran six rounds between January and May 2025, and each
            round doubled as a partner campaign. Jackpot III went to BNB
            Chain traders, with every BNB gas fee sponsored. Jackpot IV went
            gas-free for Base. Jackpot VI rewarded trading across UniversalX
            and MYX, one of the first apps to integrate Universal Accounts.
            By Jackpot IV, we had already given out more than $30K. In
            April, a Galxe quest paid $4,000 to 200 traders for a $10+ trade
            on any chain.
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/campaign-xmas.jpg`}
            alt="UniversalX-Mas"
            caption="UniversalX-Mas, December 24-27."
            frame="chart"
          />
          <Slide
            src={`${img}/campaign-jackpot-1.jpg`}
            alt="Universal Jackpot"
            caption="Universal Jackpot. $10K to one trader."
            frame="chart"
          />
          <Slide
            src={`${img}/campaign-jackpot-3.jpg`}
            alt="Jackpot III"
            caption="Jackpot III, for BNB Chain traders."
            frame="chart"
          />
          <Slide
            src={`${img}/campaign-jackpot-6.jpg`}
            alt="Jackpot VI"
            caption="Jackpot VI, across UniversalX and MYX."
            frame="chart"
          />
        </Pair>
      </Campaign>

      <Campaign id="campaign-diamonds" n="02" title="Loyalty: Diamonds" tone="surface">
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Particle had years of community behind it: The People’s
            Launchpad, Particle Pioneer, the Capybara NFTs. Diamonds pointed
            all of it at one place: the terminal.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Diamonds launched in March 2025 as one umbrella for our past and
            present community, and as the way to earn a share of the $PARTI
            airdrop. Season 0 put 10 million Diamonds on the table for a few
            weeks. They went to active traders, to referrers (one Diamond
            for every four a friend earned), and, through Boosters, to
            community OGs. Traders who were with us before Diamonds got an
            OG Booster and retroactive Diamonds for their early trades.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Season 1 arrived in June with V3: multipliers back for OGs, new
            bonuses, and Diamond earnings visible in real time, so every
            trade showed what it was worth.
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/campaign-diamonds-s0.png`}
            alt="Diamonds, Season 0"
            caption="Diamonds, Season 0."
            frame="chart"
          />
          <Slide
            src={`${img}/campaign-diamonds-s1.jpg`}
            alt="Welcome to Season 1"
            caption="Welcome to Season 1."
            frame="chart"
          />
        </Pair>
        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/time-to-trade-on-universalx-introducing-parti-diamonds/"
            kicker="Campaign · March 2025"
            title="Time to trade on UniversalX: Introducing Diamonds"
            dek="Past community, one umbrella. Pioneer, the Launchpad, Capybaras."
            thumb={`${img}/og-diamonds.png`}
            thumbAlt="Time to trade on UniversalX: Introducing Diamonds"
          />
        </div>
      </Campaign>

      <Campaign
        id="campaign-trenches"
        n="03"
        title="Cashback: Getting the trenches paid"
        tone="paper"
      >
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            When we asked traders what they liked about other platforms, the
            number one answer was speed, or the fact that a certain other
            platform paid them to trade. V3 answered both.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              A pay-you-to-trade engine. If we have to wage a cash rewards
              war, so be it.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            We set out to pay double what they paid, in some cases triple,
            with more for the most active traders on every trade. Launch
            partners got their own boosts, like up to 30% cash rewards on
            Moonshot launches. In July, we got the trenches “extra paid”:
            more cash, plus yap points for traders who posted about
            UniversalX.
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/v3-1.png`}
            alt="V3 campaign"
            caption="V3 campaign."
            frame="chart"
          />
          <Slide
            src={`${img}/v3-3.jpg`}
            alt="Cash rewards"
            caption="Cash rewards."
            frame="chart"
          />
        </Pair>
        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/universalx-v3/"
            kicker="Campaign · June 2025"
            title="UniversalX V3"
            dek="Diamonds. Cash for trading. Cabals."
            thumb={`${img}/og-v3.png`}
            thumbAlt="UniversalX V3"
          />
        </div>
      </Campaign>

      <Campaign id="campaign-cabals" n="04" title="Referral: Cabals" tone="surface">
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Trading as a team sport. Cabals let a group of friends trade
            together: the group’s combined volume and PnL push the whole
            Cabal up a weekly leaderboard, with higher trading rewards and a
            share of a weekly prize pool.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            Round one started on 2 July 2025 with a $10K prize pool, led by
            trader-run groups. The winning Cabal took home $10K plus an
            extra 5% on all of its cash rewards. On 14 July we opened public
            Cabals, each with its own Telegram group, so new traders could
            join the OGs. Midway, a Vietnamese Cabal member flipped $800
            into $25K.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              Cabals turned referrals into status. Inviting your friends was
              how your group won.
            </strong>
          </p>
        </div>
        <Figure
          wide
          src={`${img}/v3-4.jpg`}
          alt="Cabals"
          caption="Cabals."
        />
        <Pair>
          <Slide
            src={`${img}/campaign-cabals-leaderboard.jpg`}
            alt="Cabals leaderboard"
            caption="Round one, clawing up the leaderboard."
            frame="chart"
          />
          <Slide
            src={`${img}/campaign-cabals-winner.jpg`}
            alt="Cabals winner"
            caption="Round one’s winner: $10K and 5% extra on cash rewards."
            frame="chart"
          />
        </Pair>
      </Campaign>

      <Campaign
        id="campaign-chains"
        n="05"
        title="Partnerships: Every chain, a campaign"
        tone="paper"
      >
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Each new chain was a launch with a partner that wanted it to
            succeed. The chain brought its community and its co-marketing;
            we brought a way to buy its tokens with anything, from anywhere.
          </p>
        </div>
        <div className="mx-auto mt-8 max-w-3xl overflow-x-auto px-5 sm:px-6">
          <table className="w-full text-left text-base leading-relaxed">
            <thead>
              <tr className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                <th className="py-2 pr-4 font-medium">Chain</th>
                <th className="py-2 pr-4 font-medium">When</th>
                <th className="py-2 font-medium">The hook</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Base",
                  "Dec 2024 · Mar 2025",
                  "One of the first ecosystems we brought chain abstraction to. Later, gasless trading on Base and Jackpot IV.",
                ],
                [
                  "Optimism · Arbitrum",
                  "Dec 2024",
                  "Early deployments, framed around the Superchain and onboarding anyone into Arbitrum.",
                ],
                [
                  "Avalanche",
                  "Dec 2024",
                  "COQ, Avalanche’s largest memecoin, tradeable with tokens from any chain.",
                ],
                [
                  "Conflux",
                  "Dec 2024",
                  "ConfiPump added a native UniversalX button.",
                ],
                [
                  "BNB Chain",
                  "Feb 2025 onward",
                  "BNB Chain’s Red Envelope Carnival, all BNB gas sponsored, Jackpot III, and later BNB Week.",
                ],
                [
                  "HyperEVM",
                  "Jun 2025",
                  "Every HyperEVM token, tradeable instantly, even with SOL.",
                ],
                [
                  "xStocks",
                  "Jul 2025",
                  "Tokenized stocks, bought with tokens from any chain. Traders from 15+ ecosystems got tokenized equities for the first time.",
                ],
                [
                  "X Layer · Plasma",
                  "Q3 2025",
                  "New chains for both UniversalX and Universal Accounts.",
                ],
                [
                  "Mantle",
                  "Oct 2025",
                  "Live alongside Printr, with MNT usable for trading.",
                ],
                [
                  "Monad",
                  "Nov 2025",
                  "Buy Monad tokens with SOL, BNB or ETH from any chain, with pools on Uniswap and others.",
                ],
              ].map(([chain, when, hook]) => (
                <tr key={chain} className="border-t border-rule align-top">
                  <td className="py-3 pr-4 font-medium">{chain}</td>
                  <td className="py-3 pr-4 text-muted">{when}</td>
                  <td className="py-3">{hook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Mantle, Plasma and Monad launched with the chains’ own support
            behind them.
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/chain-bnb-red-envelope.jpg`}
            alt="BNB Chain Red Envelope Carnival"
            caption="BNB Chain’s Red Envelope Carnival."
            frame="chart"
          />
          <Slide
            src={`${img}/chain-hyperevm.jpg`}
            alt="HyperEVM, now live"
            caption="HyperEVM, now live."
            frame="chart"
          />
          <Slide
            src={`${img}/chain-xstocks.jpg`}
            alt="xStocks, now live"
            caption="xStocks, now live."
            frame="chart"
          />
          <Slide
            src={`${img}/chain-xlayer.jpg`}
            alt="X Layer, now live"
            caption="X Layer, now live."
            frame="chart"
          />
          <Slide
            src={`${img}/chain-mantle.jpg`}
            alt="Mantle, now live"
            caption="Mantle, now live."
            frame="chart"
          />
          <Slide
            src={`${img}/chain-monad.jpg`}
            alt="Monad, now live"
            caption="Monad, now live."
            frame="chart"
          />
        </Pair>
      </Campaign>

      <Campaign id="campaign-bnb-week" n="06" title="Promotions: BNB Week" tone="surface">
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            <strong>BNB szn is here. Don’t fade it this time.</strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            On 26 September 2025 we kicked off BNB Week: extra cash rewards,
            zero gas fees on every BNB token, and a $10K jackpot, drawn on 8
            October. BNB memecoin activity, driven by the campaign, led to a
            6× spike in UniversalX’s daily volume.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            It showed what the product was for: when a trench opens on
            another chain, you are already there. We extended BNB Week into
            Q4, with zero gas and jackpots, alongside the build-up to Pro.
          </p>
        </div>
        <Figure
          wide
          src={`${img}/campaign-bnb-week.jpg`}
          alt="BNB Week"
          caption="BNB Week. Extra cash, zero gas, a $10K jackpot."
        />
        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/particle-network-recap-q3-2025/"
            kicker="Recap · October 2025"
            title="Particle Network Recap: Q3, 2025"
            dek="UniversalX’s “BNB Week” drives 6× volume growth."
            thumb={`${img}/campaign-bnb-week.jpg`}
            thumbAlt="Particle Network Recap: Q3, 2025"
          />
        </div>
      </Campaign>

      <Campaign
        id="campaign-launchpads"
        n="07"
        title="Partnerships: Launchpads inside the terminal"
        tone="paper"
      >
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Memecoins are born on launchpads. If a terminal didn’t have the
            launch, the trader went somewhere else. So launchpads became
            partners, and their tokens came inside the terminal.
          </p>
        </div>
        <div className="mx-auto mt-8 max-w-3xl overflow-x-auto px-5 sm:px-6">
          <table className="w-full text-left text-base leading-relaxed">
            <tbody>
              {[
                [
                  "Dec 2024",
                  "ConfiPump (Conflux) and pump.news add native UniversalX buttons: buy any trending token with assets from any chain.",
                ],
                [
                  "Feb 2025",
                  "four.meme tokens like TST, tradeable from any chain as BNB’s trenches heat up.",
                ],
                [
                  "Jun 2025",
                  "Moonshot Create’s pre-bonded tokens go live on UniversalX, with up to 30% cash rewards.",
                ],
                [
                  "Jul 2025",
                  "pump.fun’s own token, tradeable with tokens from any chain.",
                ],
                [
                  "Oct 2025",
                  "Printr goes live with Mantle. The Trenches tab shows pre-bonded and bonded launches from dozens of launchpads across Solana, BNB Chain, Base, Mantle and more.",
                ],
                [
                  "Nov 2025",
                  "More launchpads, and pump.fun livestream support.",
                ],
                [
                  "Dec 2025",
                  "Launches from 23+ launchpads across 6 chains, auto-translated (for example, Chinese tokens).",
                ],
              ].map(([when, hook]) => (
                <tr key={when} className="border-t border-rule align-top">
                  <td className="py-3 pr-6 text-sm font-medium tracking-[0.16em] text-fg uppercase whitespace-nowrap">
                    {when}
                  </td>
                  <td className="py-3">{hook}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            <strong>
              A single-chain terminal shows you one trench. UniversalX
              showed all of them, and let you buy with whatever you held.
            </strong>
          </p>
        </div>
        <Pair>
          <Slide
            src={`${img}/launchpad-pumpnews.jpg`}
            alt="pump.news with a UniversalX button"
            caption="pump.news, with a UniversalX button."
            frame="chart"
          />
          <Slide
            src={`${img}/launchpad-moonshot.jpg`}
            alt="Moonshot Create, now live"
            caption="Moonshot Create, now live."
            frame="chart"
          />
        </Pair>
      </Campaign>

      <Campaign
        id="campaign-kols"
        n="08"
        title="Affiliates: KOLs and high-volume traders"
        tone="surface"
      >
        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Traders follow traders. The most effective channel was never our
            own account. It was the people whose calls the trenches already
            followed, and the ones who moved the most volume.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            So we worked with them directly, as a campaign of its own:
          </p>
          <ol className="mt-8 space-y-8">
            {[
              [
                "01",
                "A feedback loop first",
                "We worked closely with dozens of high-volume traders across Western and Eastern markets. What they asked for became the roadmap: charts in V2, speed and cash in V3, trackers and a new data engine in Pro.",
              ],
              [
                "02",
                "KOLs and trading groups as distribution",
                "150+ KOLs, plus trading groups and individual traders. Their messaging was supervised to match the product, and they got exclusive onboarding deals: custom cashback and referral structures.",
              ],
              [
                "03",
                "Group leaders as Cabal captains",
                "Trader-run groups recruited their own members and competed on volume and PnL. Their leaderboard positions became our content.",
              ],
              [
                "04",
                "Built for Asia, too",
                "Vietnamese traders were among our loudest communities. Chinese-language launches were auto-translated, and Pro tracked calls from WeChat groups.",
              ],
              [
                "05",
                "Traders’ results as content",
                "A 24-hour gains contest with $25K on the table, Cabal flips, winners on the timeline, and yap points for posting. The proof came from the users.",
              ],
              [
                "06",
                "In person",
                "The Degen Grand Prix, a karting side event for traders during Token2049 Singapore.",
              ],
              [
                "07",
                "The product spoke their language",
                "Tracking for KOL wallets, X accounts and insiders, and call tracking from thousands of Telegram and WeChat groups.",
              ],
            ].map(([n, title, dek]) => (
              <li key={n}>
                <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                  {n}
                </p>
                <p className="mt-2 font-display text-xl">{title}</p>
                <p className="mt-2 text-base leading-relaxed">{dek}</p>
              </li>
            ))}
          </ol>
          <Subhead className="mt-14">How we measured it</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We coded our own tool so that every KOL link doubled as onchain
            attribution: each link was tied to the accounts it brought in,
            and to everything those accounts did onchain. We could see which
            KOLs and groups brought traders who actually traded, not just
            clicks, and we used that data to set UniversalX’s conversion
            rates and build its funnels.
          </p>
        </div>
      </Campaign>

      <Band tone="invert">
        <Chapter invert id="launching" n="05" title="Launching and iterating" />
        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed">
              We launched simple on purpose, then let the traders tell us what
              the desk needed. Four releases in fifteen months, each one built
              on what the last one heard.
            </p>
            <Subhead invert>The launch · V1</Subhead>
            <p className="mt-5 text-lg leading-relaxed">
              3 December 2024. UniversalX: the first chain-agnostic trading
              platform. 100% non-custodial. Any token, any chain, no bridge.
              You hit Buy. The rest is the product’s problem.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            tone="invert"
            href="https://blog.particle.network/universalx/"
            kicker="Launch · December 2024"
            title="Welcome to UniversalX"
            dek="The first chain-agnostic, 100% non-custodial trading platform."
            thumb={`${img}/og-launch.png`}
            thumbAlt="Welcome to UniversalX"
          />
        </div>
        <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            Deposit from twelve EVMs and Solana. One balance. Send to any
            chain. Pay gas in whatever you hold. Buy with a card if you have
            to. MEV protection on. Desktop, Android, Telegram.
          </p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                01
              </p>
              <p className="mt-2 font-display text-xl">The account</p>
              <p className="mt-2 text-base leading-relaxed">
                One Universal Account. Sign in. The chain is not a setting.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                02
              </p>
              <p className="mt-2 font-display text-xl">The trade</p>
              <p className="mt-2 text-base leading-relaxed">
                Any token, any chain. Assets on Solana buy a token on
                Arbitrum. You hit Buy.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                03
              </p>
              <p className="mt-2 font-display text-xl">The gas</p>
              <p className="mt-2 text-base leading-relaxed">
                Pay in whatever you hold. The destination gas token is ours
                to fetch.
              </p>
            </li>
          </ol>
          <p className="mt-8 text-lg leading-relaxed">
            Two weeks later, the iOS app went live in the US and Canada, and
            in 100+ countries two days after that.
          </p>

          <Subhead invert>The desk · V2</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Day zero was simple on purpose. High-volume traders said they
            could spot a token and could not read it. So V2, six weeks
            later: charts, radar, a desk that still did not ask you to pick
            a chain. We did not turn into a CEX clone. We gave traders the
            tools they already expected, without asking them to think about
            chains.
          </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            tone="invert"
            href="https://blog.particle.network/universalx-v2/"
            kicker="Product · January 2025"
            title="UniversalX V2"
            dek="Trade like a pro. Never bridge again. The simple buy button kept. The desk got charts."
            thumb={`${img}/og-v2.png`}
            thumbAlt="UniversalX V2"
          />
        </div>
        <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            Real-time charts. Token discovery. Portfolio. Radar. Still one
            balance.
          </p>
          </div>
        </div>
        <Figure
          invert
          wide
          src={`${img}/ui-v2-1.png`}
          alt="V2 trading interface"
          caption="V2 trading interface."
        />
        <Pair>
          <Slide
            src={`${img}/ui-v2-3.png`}
            alt="Charts"
            caption="Charts."
            frame="chart"
          />
          <Slide
            src={`${img}/radar-feed.png`}
            alt="Radar"
            caption="Radar."
            frame="chart"
          />
          <Slide
            src={`${img}/ui-v2-5.png`}
            alt="Token discovery"
            caption="Token discovery."
            frame="chart"
          />
          <Slide
            src={`${img}/ui-v2-7.png`}
            alt="Portfolio"
            caption="Portfolio."
            frame="chart"
          />
        </Pair>
        <Figure
          invert
          wide
          src={`${img}/radar.png`}
          alt="Radar: New, Blooming, Thriving"
          caption="Radar: New, Blooming, Thriving."
        />

        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <Subhead invert className="mt-0">Getting the trenches paid · V3</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            June 2025. By then the trenches had told us two things: be
            faster, and pay us. V3 did both, and gave traders a reason to
            bring their friends.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              Cash rewards for every trade, Diamonds Season 1, and Cabals
              (all in Channels and campaigns).
            </li>
            <li>
              Speed: optimized transaction building and node response times,
              no manual signing for social-login and newly generated
              wallets, and an optional fee to go faster.
            </li>
            <li>
              Around V3, in about six weeks: advanced limit orders (limit,
              TP/SL, TWAPs), price alerts, a new mobile experience, instant
              trades, mnemonic and private key wallets, and 1-second Solana
              trades.
            </li>
          </ul>

          <Subhead invert>Toward Pro</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Development for Pro started in early Q3 2025, rebuilding
            UniversalX from V3’s feedback: a new data engine, a new
            interface, an “Alpha” feature and onchain tracking. While it was
            built, the terminal kept shipping every month:
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              October: the Trenches tab, a real-time wallet tracker, and X
              and Telegram trackers for spotting runners.
            </li>
            <li>
              November: faster charts and execution, a UI overhaul based on
              trader feedback, token risk detection, linked X accounts, and
              pump.fun livestreams.
            </li>
            <li>
              December: tracking for KOL wallets and insiders, custom
              themes, and auto-translated launches from 23+ launchpads
              across 6 chains.
            </li>
          </ul>
          </div>
        </div>
        <Figure
          invert
          wide
          src={`${img}/pro-updates.png`}
          alt="UniversalX’s updates, in a single picture"
          caption="UniversalX’s updates, in a single picture."
        />

        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <Subhead invert className="mt-0">Pro</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            26 February 2026. UniversalX Pro: trade on any chain using SOL
            or stablecoins, with no bridging. Call tracking from thousands
            of Telegram and WeChat groups. Multi-wallet trading, including
            cross-chain trades. Native iOS and Android apps, synced with
            web.
          </p>
          </div>
        </div>
        <Pair>
          <Slide
            src={`${img}/pro-teaser.jpg`}
            alt="UniversalX is going Pro"
            caption="UniversalX is going Pro."
            frame="chart"
          />
          <Slide
            src={`${img}/pro-vs-others.jpg`}
            alt="UniversalX vs. the others"
            caption="UniversalX vs. the others."
            frame="chart"
          />
        </Pair>
        <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            In July 2026 came a rebuild from the ground up: faster fills,
            zero-latency charts, quicker token data, and a workspace traders
            could lay out their own way.
          </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            tone="invert"
            href="https://blog.particle.network/the-new-universalx-is-live-and-free/"
            kicker="Product · July 2026"
            title="The new UniversalX is live"
            dek="Faster, smoother, and better than ever. One balance, any chain, no bridging."
            thumb={`${img}/og-new-universalx.jpg`}
            thumbAlt="The new UniversalX is live"
          />
        </div>

        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <div className="max-w-2xl">
          <Subhead invert className="mt-0">How we iterated</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Every release started as a complaint from a trader. Degens said
            V1 made tokens easy to spot and hard to read: V2 brought charts.
            They said other platforms were faster and paid them to trade: V3
            brought speed and cash. They asked to see what the smart money
            and the group chats were doing: Pro brought the trackers.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              Feedback came in through the traders, the groups and the KOLs
              we worked with. It went out as the next release, and the next
              campaign announced it.
            </strong>
          </p>
          </div>
        </div>
      </Band>

      <Band>
        <Chapter id="results" n="06" title="Results">
          <Subhead>The lesson</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Chain abstraction made us different on day one, but being
            different is cheap. What kept people was knowing exactly who we
            were for: traders who did not want to bridge or pick a gas
            token, and just wanted the token.
          </p>
          <Subhead>The speed</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We launched in December and had a professional terminal by
            January. The app started charging fees early and never stopped,
            so volume turned straight into revenue. Cumulative volume passed
            $670M by August 2025, and kept climbing past $1B.
          </p>
        </Chapter>
      </Band>

      <div className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
            The product
          </p>
        </div>
        <div className="mx-auto mt-6 grid max-w-3xl gap-10 px-5 sm:grid-cols-2 sm:px-6">
          {[
            ["$8M", "Average annual revenue. About 1% a trade."],
            ["$1B+", "Cumulative volume through the app."],
            [
              "$5.9M",
              "Average daily volume, Q1 2025. +15,154% quarter on quarter.",
            ],
            ["Top 10", "Among spot trading platforms."],
          ].map(([n, d]) => (
            <div key={n}>
              <p className="font-display text-4xl sm:text-5xl">{n}</p>
              <p className="mt-2 text-base leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
            The pace
          </p>
        </div>
        <div className="mx-auto mt-6 grid max-w-3xl gap-10 px-5 sm:grid-cols-2 sm:px-6">
          {[
            [
              "6 wks",
              "Launch to V2. The buy button stayed, and the desk got charts.",
            ],
            ["19.3k", "Daily trades, Q1 2025."],
            [
              "6×",
              "Spike in daily volume during BNB Week, September 2025.",
            ],
            ["23+", "Launchpads across 6 chains, inside one terminal."],
          ].map(([n, d]) => (
            <div key={n}>
              <p className="font-display text-4xl sm:text-5xl">{n}</p>
              <p className="mt-2 text-base leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <Band>
        <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <Subhead className="mt-0">Three lessons</Subhead>
          <div className="mt-8">
            <ArticleHead
              href="https://blog.particle.network/universalx-2/"
              kicker="Lessons · July 2025"
              title="Lessons from a chain-agnostic app"
              dek="Standing out is easy. Making it stick is the work."
              thumb={`${img}/og-lessons.png`}
              thumbAlt="Lessons from a chain-agnostic app"
            />
          </div>
        </div>
        <ol className="mx-auto mt-10 grid max-w-3xl gap-8 px-5 sm:grid-cols-3 sm:px-6">
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                01
              </p>
              <p className="mt-2 font-display text-xl">Different on day one</p>
              <p className="mt-2 text-base leading-relaxed">
                Shipping chain-agnostic already set us apart. Use that
                instead of hiding it.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                02
              </p>
              <p className="mt-2 font-display text-xl">Know who stays</p>
              <p className="mt-2 text-base leading-relaxed">
                Marketing gets easier when you stand out. Retention does
                not. Research who actually trades.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
                03
              </p>
              <p className="mt-2 font-display text-xl">Play the strength</p>
              <p className="mt-2 text-base leading-relaxed">
                We already knew onboarding, accounts, community. We pointed
                all of it at trading.
              </p>
            </li>
        </ol>

        <div className="mx-auto mt-16 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            <strong>
              The category gave us a sentence. The terminal made it a
              business.
            </strong>
          </p>
          <p className="mt-8 font-display text-3xl leading-[1.2] sm:text-4xl">
            Trade any token. On any chain.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-xl px-5 sm:px-6">
          <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
            Previous
          </p>
          <Link
            to="/brands/$slug"
            params={{ slug: "chain-abstraction" }}
            className="group mt-6 block"
          >
            <div className="aspect-[3/2] overflow-hidden bg-surface">
              <img
                src="/images/chain-abstraction.jpg"
                alt="Chain abstraction case study"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 text-sm font-medium tracking-[0.16em] text-fg uppercase">
              Case study · B2B
            </p>
            <h3 className="mt-1 font-display text-2xl group-hover:underline">
              Chain Abstraction
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              How we crafted a narrative that dominated Web3 infra
              conversations in 2024-2025.
            </p>
          </Link>
        </div>
      </Band>
    </div>
  );
}
