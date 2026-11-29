import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Carousel, Slide } from "@/components/case-carousel";

const img = "/images/cases/particle";

const toc = [
  { id: "context", label: "Context" },
  { id: "opportunity", label: "The opportunity" },
  { id: "strategy", label: "The marketing strategy" },
  {
    id: "positioning",
    label: "The positioning",
    children: [
      {
        id: "positioning-problem",
        label: "Step 1 · Defining the problem in public",
      },
      {
        id: "positioning-category",
        label: "Step 2 · Chain abstraction",
      },
      {
        id: "positioning-product",
        label: "Step 3 · Universal Accounts",
      },
    ],
  },
  { id: "channels", label: "Channels and campaigns" },
  { id: "partners", label: "Partners" },
  { id: "launching", label: "Launching" },
  { id: "results", label: "Results" },
  { id: "beyond-the-launch", label: "Beyond the launch: 7702 and RWAs" },
] as const;


const COALITION_MEMBER_IMAGES = new Set([
  "arbitrum",
  "avalanche",
  "berachain",
  "bnb",
  "linea",
  "polygon",
  "base",
  "sei",
  "taiko",
  "botanix",
  "zircuit",
]);

const COALITION_MEMBERS: readonly {
  slug: string;
  name: string;
  desc: string;
  href: string;
}[] = [
  { slug: "arbitrum", name: "Arbitrum", desc: "Ethereum L2", href: "https://arbitrum.io" },
  { slug: "avalanche", name: "Avalanche", desc: "L1 blockchain", href: "https://www.avax.network" },
  { slug: "berachain", name: "Berachain", desc: "L1 blockchain", href: "https://www.berachain.com" },
  { slug: "bnb", name: "BNB Chain", desc: "L1 blockchain", href: "https://www.bnbchain.org" },
  { slug: "linea", name: "Linea", desc: "zkEVM L2", href: "https://linea.build" },
  { slug: "polygon", name: "Polygon", desc: "Ethereum scaling", href: "https://polygon.technology" },
  { slug: "base", name: "Base", desc: "Ethereum L2", href: "https://base.org" },
  { slug: "sei", name: "Sei", desc: "EVM-Cosmos", href: "https://www.sei.io" },
  { slug: "taiko", name: "Taiko", desc: "Based rollup", href: "https://taiko.xyz" },
  { slug: "botanix", name: "Botanix", desc: "Bitcoin L2", href: "https://botanixlabs.xyz" },
  { slug: "zircuit", name: "Zircuit", desc: "Ethereum L2", href: "https://www.zircuit.com" },
  { slug: "kakarot", name: "Kakarot", desc: "zkEVM", href: "https://www.kakarot.org" },
  { slug: "dodochain", name: "DODOchain", desc: "Arbitrum Orbit", href: "https://dodochain.com" },
  { slug: "duckchain", name: "DuckChain", desc: "Arbitrum Orbit", href: "https://duckchain.io" },
  { slug: "merlin", name: "Merlin Chain", desc: "Coalition member", href: "https://merlinchain.io" },
  { slug: "manta", name: "Manta Network", desc: "Coalition member", href: "https://manta.network" },
];

function CoalitionGrid() {
  return (
    <div className="mt-10">
      <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
        Members
      </p>
      <p className="mt-3 max-w-2xl text-base leading-relaxed opacity-80">
        Sixty-plus networks signed on. These are the ones Particle named in
        public, including on the Coalition announcement.
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-4">
        {COALITION_MEMBERS.map((m) => (
          <li key={m.slug} className="bg-invert">
            <a
              href={m.href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center gap-2 px-3 py-5 text-center hover:bg-white/5"
            >
              {COALITION_MEMBER_IMAGES.has(m.slug) ? (
                <img
                  src={`/images/cases/coalition/members/${m.slug}.png`}
                  alt=""
                  className="size-12 rounded-full bg-white object-cover"
                />
              ) : (
                <span className="flex size-12 items-center justify-center rounded-full bg-white text-sm font-medium text-invert">
                  {m.name.charAt(0)}
                </span>
              )}
              <span className="block w-full truncate text-sm font-medium">
                {m.name}
              </span>
              <span className="block w-full truncate text-xs opacity-55">
                {m.desc}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DarkBand({
  children,
  header,
}: {
  children: ReactNode;
  header?: ReactNode;
}) {
  return (
    <section className="mt-14 bg-invert py-16 text-invert-fg sm:py-20">
      {header}
      <div className="mx-auto max-w-3xl px-5 sm:px-6">{children}</div>
    </section>
  );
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
      className={
        invert
          ? "mx-auto max-w-3xl px-5 sm:px-6"
          : "mx-auto max-w-2xl px-5 pt-20 sm:px-6"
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
      <h2
        id={id}
        className="mt-3 scroll-mt-28 font-display text-3xl sm:text-4xl"
      >
        {title}
      </h2>
      {children ? (
        invert ? <div className="max-w-2xl">{children}</div> : children
      ) : null}
    </div>
  );
}


function Subhead({
  children,
  className = "mt-10",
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
  tone = "invert",
}: {
  href: string;
  kicker: string;
  title: string;
  dek: string;
  thumb: string;
  thumbAlt: string;
  tone?: "invert" | "paper";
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
              ? "text-sm font-medium tracking-[0.16em] uppercase text-fg"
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

function Body({
  children,
  tone = "invert",
}: {
  children: ReactNode;
  tone?: "invert" | "paper";
}) {
  return (
    <div
      className={
        tone === "paper"
          ? "mt-8 border-t border-rule pt-8"
          : "mt-8 border-t border-white/15 pt-8"
      }
    >
      {children}
    </div>
  );
}

function Territory() {
  const lanes = [
    {
      label: "Comprehensive",
      items: [
        "NEAR",
        "Polygon AggLayer",
        "Optimism Superchain",
        "Particle Network",
      ],
    },
    {
      label: "Orchestration",
      items: ["Agoric", "Socket", "Skip"],
    },
    {
      label: "Foundational",
      items: ["LayerZero", "Hyperlane", "Axelar", "ZetaChain"],
    },
  ];
  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {lanes.map((lane) => (
        <div key={lane.label}>
          <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
            {lane.label}
          </p>
          <ul className="mt-3 space-y-1.5">
            {lane.items.map((item) => (
              <li key={item} className="font-display text-lg leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Echo({
  href,
  who,
  handle,
  text,
}: {
  href: string;
  who: string;
  handle: string;
  text: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="block border-t border-rule pt-5"
    >
      <p className="font-display text-2xl leading-snug sm:text-3xl">“{text}”</p>
      <p className="mt-3 text-base text-muted">
        {who} · {handle}
      </p>
    </a>
  );
}

function Glance({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mx-auto mt-10 max-w-2xl border border-rule bg-surface px-5 py-8 sm:px-6">
      <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
        At a glance
      </p>
      <dl className="mt-6 space-y-5">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
              {k}
            </dt>
            <dd className="mt-1.5 text-lg leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ChainAbstractionCase() {
  return (
    <div className="pb-24">
      <Glance
        rows={[
          ["Role", "Senior Product Marketing Manager, Particle Network"],
          ["Campaign Period", "2024–2026"],
          ["Team", "Led a team of six across BD and DevRel"],
          [
            "Mine",
            "Brand, content, partnerships, GTM, and the chain abstraction narrative, from the category definition to the creative system, plus enablement for fundraising. Later, Particle’s RWA positioning and the partnerships behind it, and the 7702 Collective, which I led.",
          ],
          [
            "Results",
            "$25M raised · $15B processed through Universal Accounts · 250 integration commitments · 1.6M Pioneer users",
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

      <section className="scroll-mt-24">
        <Chapter id="context" n="01" title="Context">
          <Subhead>Where we started</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            From day one, Particle Network did one thing: try to make Web3 as
            friendly as an app.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The first product was in-app wallets, launching alongside{" "}
            <a
              href="https://www.privy.io/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Privy
            </a>
            ,{" "}
            <a
              href="https://web3auth.io/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Web3Auth
            </a>
            , and others. Then came building Smart Accounts into it.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            A person could go into a dApp, start using it the way they open
            Gmail, create a wallet instantly, and deposit assets. The tools
            let them forget about seed phrases, the network’s gas token,
            extensions, and getting a lecture every time they opened a dApp.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              By January 2024, Particle reported almost 900 live projects
              using this infrastructure, and 17 million users.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            This was, of course, before Web3 decided to complicate everything
            again.
          </p>
        </Chapter>

        <figure className="mx-auto mt-12 max-w-sm px-5 sm:px-6">
          <img
            src={`${img}/waas-login.png`}
            alt="Particle Wallet-as-a-Service: log in with email, Google, Apple, or a wallet"
            className="w-full"
          />
          <figcaption className="mt-3 text-base leading-relaxed text-muted">
            Wallet-as-a-Service. An account inside an app, just like in
            FinTech. Believe it or not, this was revolutionary in 2023.
          </figcaption>
        </figure>

        <div className="mx-auto mt-10 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            <strong>
              However, we at Particle had bigger ambitions, and knew that the
              panorama was changing quickly.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              As such, the winner in crypto’s UX category was far from
              determined.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              A couple of teams were already trying to apply
              interoperability in a generalized way. Nobody was taking the
              opportunity to name the category.
            </strong>
          </p>
        </div>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="opportunity" n="02" title="The opportunity" />

        <aside className="mx-auto mt-12 flex max-w-xl items-center bg-invert px-8 py-12 text-invert-fg sm:min-h-[22rem] sm:px-12 sm:py-16">
          <p className="font-display text-2xl italic leading-snug sm:text-3xl">
            We had solved onboarding. The problem now was that every user base
            was disconnected.
          </p>
        </aside>

        <div className="mx-auto mt-10 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            Right around 2024, Web3 collectively decided to make every app as
            difficult to use as possible.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            From 2023 into 2024, new chains were shipping pretty much daily.
            L2s, appchains, Bitcoin L2s, modular frameworks, each with their
            own hype cycle and airdrop. For users, this meant more buttons,
            new gas tokens, an excess of bridges, and bigger problems tracking
            their money.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              For us, it meant something more important: We were in a unique
              position to use our existing infrastructure, technical knowledge,
              and brand to solve a growing Web3 problem in a way no one could.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            <strong>
              We could realize Particle’s vision across the entire ecosystem, at
              massive scale.
            </strong>
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            However, if we were going to do this, we had to make a transition:
            re-position our entire brand, raise funds, build the solutions so
            that users could stop suffering from fragmentation behind the
            scenes, and gain notoriety along the way.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            It was an extremely complicated operation. But the opportunity was
            too big to pass on.
          </p>

          <Subhead className="mt-14">Our goals</Subhead>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed text-fg">
            <li>
              Craft a product that solved Web3’s fragmentation problem using
              our experience and knowledge of wallet infrastructure and
              account abstraction.
            </li>
            <li>
              Reverse-engineer a B2B2C marketing strategy to reposition and
              rebrand the company, gaining notoriety for solving fragmentation
              along the way.
            </li>
            <li>
              Raise the necessary funds to build this product.
            </li>
            <li>
              Build the product so our existing customer base could be ported
              in, and new adopters could quickly start using it.
            </li>
            <li>
              Develop the necessary financial and technical adjacent
              infrastructure along the way.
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
                Senior Product Marketing Manager at Particle Network. I owned
                brand, content, GTM, and the chain abstraction narrative,
                including enablement for fundraising and partnerships. I was in
                every operation, leading the narrative and acting as a bridge
                across functions. Later, I led Particle’s RWA positioning and
                the partnerships that came out of it, and ran the 7702
                Collective end to end.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="strategy" n="03" title="The marketing strategy">
          <p className="mt-5 text-lg leading-relaxed">
            How we would carry out our goals from the marketing side, building
            towards a product, an ecosystem, a fundraise, and everything in
            between.
          </p>
          <ol className="mt-8 grid gap-3">
            {[
              {
                n: "01",
                title: "Define the problem in public",
                dek: "Raise awareness. Name the fragmentation, quantify its impact, and give the industry something it could not ignore.",
              },
              {
                n: "02",
                title: "Create the category",
                dek: "Carve out a niche that we could champion. Name this category openly and publicly, so the industry had a name for the destination and anyone could join it as a movement.",
              },
              {
                n: "03",
                title: "Position our product",
                dek: "Define the product and specify how we would transition from the wallet and account abstraction infrastructure we already had. Our existing user base and the ecosystem at large had to love it.",
              },
              {
                n: "04",
                title: "Build an ecosystem",
                dek: "Be the tide that lifted all boats. Build alliances, create shared spaces, and be featured in every conversation.",
              },
              {
                n: "05",
                title: "Create the hype",
                dek: "Use our own resources to pour fuel on every conversation around the problem, the solution, and our movement.",
              },
              {
                n: "06",
                title: "Go where the attention was, with tailored marketing",
                dek: "Retail users, application builders, and institutions each have their own pipelines, incentives, and need different marketing funnels.",
              },
              {
                n: "07",
                title: "Take an MVP to market",
                dek: "Let a community form around an early solution, drive initial usage, learn from real-world use cases, and let our partner ecosystem drive real users into us.",
              },
              {
                n: "08",
                title: "Enable our closers and support",
                dek: "The narrative and the solution needed to be ready for leadership to close investors and BD to confirm integrations.",
              },
              {
                n: "09",
                title: "Apply the lessons we learned along the way",
                dek: "What we learn in public, in conversations, and in the MVP, we feed back into the work before the final push.",
              },
              {
                n: "10",
                title: "Launch our solution to market",
                dek: "Take full advantage of the momentum we built to put our product in people’s hands.",
              },
              {
                n: "11",
                title: "Become our own ecosystem",
                dek: "The chapters that followed. Build revenue, find product-market fit, and enter new markets.",
              },
            ].map((step) => (
              <li
                key={step.n}
                className="flex gap-5 border border-rule bg-surface px-5 py-4"
              >
                <span className="font-display text-2xl text-muted">
                  {step.n}
                </span>
                <div>
                  <p className="font-display text-xl leading-snug">
                    <strong>{step.title}</strong>
                  </p>
                  {step.dek ? (
                    <p className="mt-1 text-base leading-relaxed text-fg">
                      {step.dek}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Chapter>
      </section>

      <section className="scroll-mt-24">
        <DarkBand
          header={
            <Chapter
              invert
              id="positioning"
              n="04"
              title="The positioning"
            />
          }
        >
        <p
          id="positioning-problem"
          className="mt-12 scroll-mt-28 text-sm font-medium tracking-[0.16em] uppercase opacity-90"
        >
          Step 1 · Defining the problem in public
        </p>
        <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
          We began by openly defining the problem and ringing the alarm.
        </p>
        <div className="mt-10">
          <ArticleHead
            href="https://blog.particle.network/quantifying-the-impact-of-chain-abstraction-exposing-web3s-inefficiencies/"
            kicker="Report · June 2024"
            title="State of Web3 fragmentation"
            dek="Addressing Web3’s biggest problem, and its solution."
            thumb={`${img}/frag-hero.jpg`}
            thumbAlt="Web3 Fragmentation Report"
          />
        </div>
        <Body>
          <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
            Key findings
          </p>
          <ol className="mt-8 grid gap-12 sm:grid-cols-2">
            <li>
              <p className="font-display text-5xl tracking-tight sm:text-6xl">
                8.29M
              </p>
              <p className="mt-4 text-base leading-relaxed opacity-80">
                Daily active users in all of Web3. Actively incentivized to
                fragment away. Somehow expected to use 1000+ chains.
              </p>
            </li>
            <li>
              <p className="font-display text-5xl tracking-tight sm:text-6xl">
                $11B
              </p>
              <p className="mt-4 text-base leading-relaxed opacity-80">
                Peak quarterly VC into crypto, Q1 2022. Most of it turned into
                incentives to lock users’ capital. Unsustainable.
              </p>
            </li>
            <li>
              <p className="font-display text-5xl tracking-tight sm:text-6xl">
                $144M+
              </p>
              <p className="mt-4 text-base leading-relaxed opacity-80">
                Daily bridge volume. About 1/35 of DeFi. Unanimously hated UX.
              </p>
            </li>
            <li>
              <p className="font-display text-5xl tracking-tight sm:text-6xl">
                75%+
              </p>
              <p className="mt-4 text-base leading-relaxed opacity-80">
                TVL on most chains sat in the top ten dApps. Ethereum: 85%+.
                New chains copied; 0 innovation, almost 0 profits.
              </p>
            </li>
          </ol>
          <p className="mt-14 max-w-2xl text-lg leading-relaxed sm:text-xl">
            DeFi TVL was roughly one-twentieth of a $2.1T industry. The
            (zero-sum) game was forcing users to lock into an ecosystem and
            never leave.
          </p>
          <div className="mt-12">
            <Carousel>
              <Slide
                frame="chart"
                src={`${img}/frag-chart-bridge.png`}
                alt="Daily volume of DEXs, CEXs, and bridges"
                caption="More chains, but flat volume across all of them. This is what “siloed” looks like."
              />
              <Slide
                frame="chart"
                src={`${img}/frag-chart-vc.png`}
                alt="TVL concentration in top DeFi protocols"
                caption="Web3 activity was growing linearly. Chains were growing exponentially."
              />
              <Slide
                frame="chart"
                src={`${img}/frag-image-2.png`}
                alt="Average daily transactions on popular chains"
                caption="Most of chains’ raised capital was actively being used to silo users."
              />
              <Slide
                frame="chart"
                src={`${img}/frag-bridge-dau-v2.png`}
                alt="Bridge daily active users by bridge, 2021 to 2024"
                caption="Bridge volume was at ATHs. An inconvenient UX forced users to constantly be seeking incentives across chains."
              />
            </Carousel>
          </div>
          <p className="mt-14 max-w-2xl text-lg leading-relaxed sm:text-xl">
            Crypto needed a way to reconcile 1000 chains with the way people
            really wanted to experience Web3: As an extension of the Internet
            they already know.
          </p>
        </Body>
        </DarkBand>

        <div className="mx-auto mt-14 max-w-2xl px-5 sm:px-6">
          <Subhead id="positioning-category" className="mt-0">
            Step 2 · Branding the solution: Chain abstraction
          </Subhead>
          <Subhead>The name</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Once the problem had a name, the destination needed one too, so
            we published a formal definition. We could have called it
            “omnichain smart accounts,” but that is a spec, and “our L1”
            would have been a sales pitch. “Chain abstraction” described the
            outcome, and it was broad enough for other solutions to see
            themselves in it. We made the category bigger than our own stack
            on purpose.
          </p>

          <div className="mt-10">
            <ArticleHead
              href="https://blog.particle.network/what-is-chain-abstraction-a-formal-definition/"
              kicker="Article · June 2024"
              title="What is chain abstraction?"
              dek="A formal definition of chain abstraction."
              thumb={`${img}/definition.jpg`}
              thumbAlt="What is chain abstraction?"
              tone="paper"
            />
            <Body tone="paper">
              <p className="font-display text-2xl leading-[1.25] text-fg sm:text-3xl">
                Chain abstraction: a user experience exempt from the manual
                processes required to interact with multiple chains.
              </p>
              <figure className="mt-10">
                <img
                  src={`${img}/paradigms-evolution.png`}
                  alt="Blockchain Paradigms: Evolution. Monolithic, modular, abstracted."
                  className="w-full"
                />
                <figcaption className="mt-3 text-base leading-relaxed text-muted">
                  Blockchain Paradigms: Evolution. Monolithic, modular,
                  abstracted.
                </figcaption>
              </figure>
            </Body>
          </div>

          <Subhead>The edges</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Next, we set the edges of the category. We split it into three
            levels (blockchain, account, and application) and claimed the
            account level on purpose, because that is where our wallet
            infrastructure already lived, right next to the user’s balance
            and signature.
          </p>

          <div className="mt-10">
            <ArticleHead
              href="https://blog.particle.network/chain-abstraction-levels-user-experience/"
              kicker="Article · May 2024"
              title="The limits and the core"
              dek="Blockchain-level, account-level, application-level."
              thumb={`${img}/levels-hero.jpg`}
              thumbAlt="Multi-level chain abstraction"
              tone="paper"
            />
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
            <figure>
              <img
                src={`${img}/levels.png`}
                alt="Three levels of chain abstraction: blockchain, account, application"
                className="w-full"
              />
              <figcaption className="mt-3 text-base leading-relaxed text-muted">
                Blockchain-level, account-level, application-level.
              </figcaption>
            </figure>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <figure>
                <img
                  src={`${img}/entering.jpg`}
                  alt="BTC Connect: entering Bitcoin"
                  className="w-full"
                />
                <figcaption className="mt-3 text-base leading-relaxed text-muted">
                  Our takes on crypto’s abstracted future.
                </figcaption>
              </figure>
              <figure>
                <img
                  src={`${img}/intents.jpg`}
                  alt="Intent-centric architecture"
                  className="w-full"
                />
                <figcaption className="mt-3 text-base leading-relaxed text-muted">
                  Intent-centric architecture in theory vs in practice.
                </figcaption>
              </figure>
              <figure className="sm:col-span-2">
                <img
                  src={`${img}/levels-tweet.jpg`}
                  alt="The levels article, in the feed"
                  className="mx-auto max-w-md"
                />
                <figcaption className="mt-3 text-base leading-relaxed text-muted">
                  The levels article.
                </figcaption>
              </figure>
            </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            We knew what our product needed to do to be a true solution:
          </p>
          <p className="mt-5 text-lg leading-relaxed">
            <strong>
              Leverage our existing positioning, partner network, and
              technology. The category was built in a way we could win.
            </strong>
          </p>
          <p className="mt-10 text-lg leading-relaxed">
            What followed was the product: a solution we could actually ship.
          </p>
        </div>

        <div className="mt-14 bg-invert py-16 text-invert-fg sm:py-20">
        <Subhead
          id="positioning-product"
          invert
          className="mx-auto mt-0 max-w-3xl px-5 text-left sm:px-6"
        >
          Step 3 · Universal Accounts
        </Subhead>
        <p className="mt-12 px-3 text-center text-sm font-medium tracking-[0.2em] uppercase opacity-90">
          Enter Universal Accounts
        </p>
        <p className="mt-5 px-3 text-center font-display text-[clamp(1.05rem,4.1vw,3.35rem)] italic font-bold leading-none tracking-tight whitespace-nowrap">
          One account. One balance. Any chain.
        </p>
        <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/universal-accounts/"
            kicker="Product · 2024"
            title="Universal Accounts"
            dek="One account, one balance, any chain. Account-level chain abstraction."
            thumb={`${img}/ua-hero.png`}
            thumbAlt="One account, 1000 chains"
          />
          <Body>
          <p className="text-lg leading-relaxed">
            The solution we built was the Universal Account: a smart account
            that sits across chains. One address. Assets sit wherever they
            actually are, but the user can treat them as one balance. You don’t
            pick a network, do not bridge, do not hold gas tokens for every
            chain. Accounts were linked to a Web2-generated one, building upon
            our existing successful product.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The UX was exactly what the user wants: What do they see? Their
            money, that’s what they care about!
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            For builders, the setup was modular, so they could better adapt it
            to their needs:
          </p>

          <ol className="mt-10 grid gap-10 sm:grid-cols-3">
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                01
              </p>
              <p className="mt-2 font-display text-xl">Universal Accounts</p>
              <p className="mt-2 text-base leading-relaxed opacity-80">
                The user-facing layer, fully customizable so every project
                could make it theirs: different connection methods,
                white-label branding, customizable info displays.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                02
              </p>
              <p className="mt-2 font-display text-xl">Universal Liquidity</p>
              <p className="mt-2 text-base leading-relaxed opacity-80">
                The underlying engine. Interconnected ERC-4337 addresses on
                every chain that matters, with us deploying more on a bespoke
                basis. Accessible without permission, so you could take it and
                run with your own user-facing solution if you wanted.
              </p>
            </li>
            <li>
              <p className="text-sm font-medium tracking-[0.16em] uppercase opacity-90">
                03
              </p>
              <p className="mt-2 font-display text-xl">Universal Gas</p>
              <p className="mt-2 text-base leading-relaxed opacity-80">
                Users pay the fee in whatever they hold, and we fetch the
                destination’s gas token.
              </p>
            </li>
          </ol>

          <figure className="mx-auto mt-10 max-w-lg">
            <img
              src={`${img}/ua-composition.png`}
              alt="How Universal Accounts work: account, liquidity, gas"
              className="w-full"
            />
            <figcaption className="mt-3 text-base leading-relaxed opacity-70">
              Account, liquidity, and gas.
            </figcaption>
          </figure>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <figure>
              <img
                src={`${img}/ua-balance.png`}
                alt="Unified balance across chains"
                className="w-full"
              />
              <figcaption className="mt-3 text-base leading-relaxed opacity-70">
                One balance.
              </figcaption>
            </figure>
            <figure>
              <img
                src={`${img}/ua-liquidity.png`}
                alt="Universal Liquidity"
                className="w-full"
              />
              <figcaption className="mt-3 text-base leading-relaxed opacity-70">
                Universal Liquidity.
              </figcaption>
            </figure>
            <figure>
              <img
                src={`${img}/ua-gas.png`}
                alt="Universal Gas"
                className="w-full"
              />
              <figcaption className="mt-3 text-base leading-relaxed opacity-70">
                Gas, in any token.
              </figcaption>
            </figure>
          </div>
          <figure className="mx-auto mt-8 max-w-[10.5rem]">
            <img
              src={`${img}/ua-ui.jpeg`}
              alt="Universal Account interface: tokens across chains, one balance"
              className="w-full"
            />
            <figcaption className="mt-3 text-base leading-relaxed opacity-70">
              Tokens on different chains. One balance.
            </figcaption>
          </figure>
        </Body>
        </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl px-5 sm:px-6">
          <Subhead className="mt-0">The creative</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            I owned the creative system behind the narrative: the names, the
            visual concepts, and the voice. I didn’t design the graphics
            directly, but I conceptualized every one of them.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              <strong>A naming system.</strong> Universal Accounts, Universal
              Liquidity, and Universal Gas: one family, so the product
              explained itself and every new piece had an obvious place to go.
            </li>
            <li>
              <strong>A visual language.</strong> Diagrams that made an
              abstract category concrete: the evolution from monolithic to
              modular to abstracted, the levels of chain abstraction, and one
              balance across many chains.
            </li>
            <li>
              <strong>A voice.</strong> We led with the outcome (one account,
              one balance, any chain) and left the specs for the docs.
            </li>
          </ul>
        </div>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="channels" n="05" title="Channels and campaigns">
          <Subhead>What worked</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Our main channels were informed by what is common in Web3:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>Discord</li>
            <li>Telegram</li>
            <li>And above all, X.</li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed">
            We deliberately ignored:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>Press releases.</li>
            <li>Paid advertising on sites.</li>
            <li>
              Social networks focused on price conversations. We could only
              shine wherever users were relatively technical.
            </li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed">We bet on:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
            <li>
              Strong research, either our own or contributing to others’,
              that could be echoed elsewhere.
            </li>
            <li>Excellent organic content.</li>
            <li>SEO and GEO.</li>
            <li>
              Building strong relationships with existing infrastructure
              users.
            </li>
            <li>
              Creating a powerful network with other projects within our
              sphere.
            </li>
            <li>
              Engagement campaigns aimed directly at our users, that we could
              incentivize through our partner network.
            </li>
            <li>
              KOLs (key opinion leaders) who helped amplify our message.
            </li>
            <li>Building a strong newsletter.</li>
            <li>
              Being present in every conversation happening at the time, at
              in-person events and in X Spaces.
            </li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed">
            This worked in part because of the specific moment. Web3 changes
            fast, so you have to test a lot, and ride the trends.
          </p>
          <Subhead>Three audiences, three funnels</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            The same story had to reach three very different rooms, each with
            its own pipeline and incentives.
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              <strong>Users.</strong> Particle Pioneer let people send, swap,
              hold a unified balance, and pay gas in any token while the
              network was still on testnet. By go-live, it had 1.6 million
              users. UniversalX later gave them a product to put real money
              into.
            </li>
            <li>
              <strong>Builders.</strong> The formal definition, the landscape
              map, all the research published around chain abstraction, the
              Chain Abstraction Coalition, and the co-testnets gave other
              teams a category to stand in, and a reason to integrate
              Universal Accounts.
            </li>
            <li>
              <strong>Investors and partners.</strong> The narrative, the
              research, and the traction fed the materials leadership and BD
              took into every meeting: white papers, one-pagers, decks, and
              demos.
            </li>
          </ul>
        </Chapter>

        <div className="mx-auto mt-14 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            The campaigns were only as strong as the work we could put in
            front of people. That started with the content strategy.
          </p>
          <Subhead>01 · Content & Research</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Content carried most of the strategy. We defined the problem in
            public, named the category, positioned the product, built the
            ecosystem, and created the hype through research and writing that
            the industry could use and repeat.
          </p>
          <Subhead>The arc</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Our chain abstraction content from 2024 to 2026 followed the same
            strategy:
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              Mid-2024: the fragmentation report and the formal definition.
              We named the problem and the destination so the category had a
              shape.
            </li>
            <li>
              Late 2024: the levels piece, the landscape map, and the
              Coalition announcement. Research that showed who could stand in
              the category and how the movement was forming.
            </li>
            <li>
              2025: Universal Accounts, UniversalX, the $PARTI token, and the
              year-in-review pieces. Content that moved from category to
              product to results.
            </li>
            <li>
              2026: the continued roadmap (Universal Deposit SDK, Agent
              Accounts, 7702) and the second fragmentation report. The
              narrative kept expanding as the product shipped.
            </li>
          </ul>
          <p className="mt-5 text-lg leading-relaxed">
            Every piece was written to be reused in decks, partner meetings,
            the feed, and the materials that closed the raise and the
            integrations.
          </p>

          <Subhead>02 · Amplification</Subhead>
          <Subhead>Events and rooms</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We wanted to be in every relevant room of the period. We spoke
            on stages, joined panels, co-hosted side events, and partnered
            with the organizers of the major gatherings for chain
            abstraction. Whenever the industry talked about fragmentation or
            the next step in UX, we were there, putting Universal Accounts
            in the conversation.
          </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
            <Carousel>
              <Slide
                src={`${img}/ethseoul.jpg`}
                alt="Particle at ETH Seoul"
                caption="ETH Seoul · Hong Kong · April 2024"
              />
              <Slide
                src={`${img}/abstract-summit.jpg`}
                alt="Abstract Summit"
                caption="Abstract Summit · TOKEN2049"
              />
              <Slide
                src={`${img}/abstract-coffee.jpg`}
                alt="Abstract Coffee"
                caption="Abstract Coffee · pay from any chain"
              />
              <Slide
                src={`${img}/cha-panel.jpg`}
                alt="Chain-abstracted future panel"
                caption="Chain-abstracted future panel"
              />
            </Carousel>
          </div>
          <div className="mx-auto max-w-2xl px-5 sm:px-6">
          <Subhead>03 · MVP / testnet</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            Pioneer was the MVP. It put Universal Accounts in people’s hands
            while the network was still on testnet, so they could send, swap,
            hold a unified balance, and pay gas in any token, and it showed
            us what actually worked.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The co-testnets with Coalition members let us see the product in
            different ecosystems and get real feedback before mainnet. Every
            wave taught us something about the UX, the messaging, and what
            builders and users needed next.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            By the time we were ready to go live, Particle Pioneer had 1.6
            million users and more than 200 million Universal Account
            transactions on testnet. It proved the concept, showed us the
            gaps, and gave the campaigns real numbers to point to.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src={`${img}/cotestnet1.jpg`}
                alt="Particle Pioneer co-testnet"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="mt-2 text-base text-muted">
                Pioneer · co-testnet
              </figcaption>
            </figure>
            <figure>
              <img
                src={`${img}/cotestnet2.jpg`}
                alt="Pioneer testnet, in use"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="mt-2 text-base text-muted">
                Pioneer · testnet
              </figcaption>
            </figure>
          </div>

          <Subhead>04 · Enablement: same story, every room</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            The narrative and the solution had to be ready for BD to confirm
            integrations and for leadership to close investors, not only for
            the feed. Every room got the same story: the problem, the
            destination, Universal Accounts as the product, and the Coalition
            as proof the category was bigger than us.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            We turned it into a full kit:
          </p>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              <strong>White papers.</strong> The Particle Network white paper
              laid out the vision, the stack, and Universal Accounts: one
              account, one balance, any chain.
            </li>
            <li>
              <strong>One-pagers.</strong> Short briefs, like the one for the
              Universal Accounts and UniversalX release, gave partners, KOLs,
              and press the key features, the user flow, and how to talk
              about them.
            </li>
            <li>
              <strong>Decks.</strong> The same narrative, packaged for
              investors and for integration partners.
            </li>
            <li>
              <strong>Demos.</strong> Pioneer, the co-testnets, and early
              UniversalX flows, like OpenSea becoming one more chain in the
              same account, showed a unified balance working instead of
              describing it.
            </li>
          </ul>
          <p className="mt-6 text-lg leading-relaxed">
            It worked in both rooms: 250 dApps committed to integrate
            Universal Accounts, and the same story was behind the $25M raise.
          </p>
          <div className="mt-10">
            <ArticleHead
              href="https://whitepaper.particle.network/"
              kicker="White paper"
              title="Particle Network white paper"
              dek="Powering chain abstraction through Universal Accounts."
              thumb={`${img}/wp-have-vs-want.jpg`}
              thumbAlt="The Web3 you have vs. the Web3 you want"
              tone="paper"
            />
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <figure className="sm:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={`${img}/wp-have-vs-want.jpg`}
                  alt="The Web3 you have vs. the Web3 you want"
                  className="w-full"
                />
                <img
                  src={`${img}/wp-dilemma-scalability.jpg`}
                  alt="The dilemma of scalability"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-muted">
                From the white paper: the Web3 you have vs. the Web3 you
                want, and the dilemma of scalability.
              </figcaption>
            </figure>
            <figure className="sm:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={`${img}/wp-chain-abstraction-defined.png`}
                  alt="Chain abstraction, defined"
                  className="w-full"
                />
                <img
                  src={`${img}/wp-universal-account.png`}
                  alt="The Universal Account"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-muted">
                Chain abstraction, defined, and the Universal Account.
              </figcaption>
            </figure>
          </div>
          <div className="mt-14">
            <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
              Investor deck · May 2024
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl">
              The modular L1 powering chain abstraction
            </h3>
            <figure className="mt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={`${img}/deck-dilemma-multichain.jpg`}
                  alt="The dilemma of multichain Web3"
                  className="w-full"
                />
                <img
                  src={`${img}/deck-where-abstraction.jpg`}
                  alt="Where chain abstraction sits"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-muted">
                From the deck: the dilemma of multichain Web3, and where
                chain abstraction sits.
              </figcaption>
            </figure>
            <figure className="mt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <img
                  src={`${img}/deck-position-hub.jpg`}
                  alt="Our position as the chain abstraction hub"
                  className="w-full"
                />
                <img
                  src={`${img}/deck-partner-network.jpg`}
                  alt="The partner network behind it"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-3 text-base leading-relaxed text-muted">
                Our position as the chain abstraction hub, and the partner
                network behind it.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 mt-14 bg-invert py-16 text-invert-fg sm:py-20">
        <Chapter invert id="partners" n="06" title="Partners">
          <Subhead invert>The coalition</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            We did not treat chain abstraction as something any one
            organization could own. It was a user experience, and it could
            only be achieved through collaboration: L1s and L2s, each with
            its own vision, committed to a better experience for developers
            and users.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The Chain Abstraction Coalition was that collaboration.
            Sixty-plus networks signed on. By joining, those ecosystems put
            their name on the same problem and the same destination: a Web3
            that was not fragmented by default.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The first work of the Coalition was Co-Testnets: integrations of
            Universal Accounts on Particle Pioneer, so people in those
            ecosystems could send, swap, and hold a unified balance, and pay
            gas in any token, while the network was still on testnet. Four
            waves of Co-Testnets reached 11 Coalition members, including
            Arbitrum, Base, Berachain, and Taiko.
          </p>
        </Chapter>

        <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/many-blockchains-one-mission-introducing-the-chain-abstraction-coalition/"
            kicker="Ecosystem · 2024"
            title="The Chain Abstraction Coalition"
            dek="An ecosystem initiative. Sixty-plus networks."
            thumb={`${img}/coalition.png`}
            thumbAlt="Introducing the Chain Abstraction Coalition"
          />
          <CoalitionGrid />

          <div className="mt-16 border-t border-white/15 pt-16">
            <Subhead invert className="mt-0">The map</Subhead>
            <div className="mt-8">
            <ArticleHead
              href="https://blog.particle.network/chain-abstraction-landscape-report/"
              kicker="Article · April 2024"
              title="Mapping the territory"
              dek="A map of projects working on chain abstraction."
              thumb={`${img}/landscape.jpg`}
              thumbAlt="Navigating the chain abstraction landscape"
            />
            </div>
            <Body>
              <p className="mb-8 text-lg leading-relaxed">
                Who was in which lane.
              </p>
              <Territory />
              <figure className="mt-10">
                <img
                  src={`${img}/landscape-map.png`}
                  alt="Chain abstraction landscape: comprehensive, orchestration, and foundational approaches"
                  className="w-full"
                />
                <figcaption className="mt-3 text-base leading-relaxed opacity-70">
                  Comprehensive, orchestration, and foundational approaches.
                </figcaption>
              </figure>
            </Body>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="launching" n="07" title="Launching">
          <p className="mt-5 text-lg leading-relaxed">
            Pioneer was the rehearsal. The launch put Universal Accounts on
            mainnet, inside a trading app, where people could finally use
            them with real money. It brought in our first real volume and
            revenue, and it put the category we had named into production.
          </p>
          <Subhead>Early Access</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            On 9 September 2024 we published “Universal Accounts Are Going
            Live.” The mainnet release would come in two stages: Early Access
            and Public Beta. Pioneer became the waitlist for go-live. Early
            Access would put a mainnet implementation of Universal Accounts,
            Universal Liquidity, and Universal Gas live across Ethereum, BNB
            Chain, Arbitrum, Optimism, and Base: one address, a unified
            balance, send, receive, and convert, and gas paid in whatever the
            user already held.
          </p>
          <div className="mt-10">
            <ArticleHead
              href="https://blog.particle.network/universal-accounts-are-going-live/"
              kicker="Article · September 2024"
              title="Universal Accounts Are Going Live"
              dek="The mainnet release, in two stages: Early Access and Public Beta."
              thumb={`${img}/ua-going-live.png`}
              thumbAlt="Universal Accounts Are Going Live"
              tone="paper"
            />
          </div>

          <Subhead>Universal Accounts on mainnet</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            On 3 December 2024 we debuted Universal Accounts on mainnet
            through UniversalX, the first chain-agnostic, non-custodial
            trading platform: deposit from 12 EVM chains and Solana, trade
            with a unified balance, pay gas in any token, no bridge. “With
            UniversalX’s release, the world will get to experience Universal
            Accounts for the first time.” The Universal SDK would follow, so
            other teams could integrate the same accounts.
          </p>
          <div className="mt-10">
            <ArticleHead
              href="https://blog.particle.network/universalx/"
              kicker="Article · December 2024"
              title="UniversalX: The First Chain-Agnostic Trading Platform"
              dek="Universal Accounts on mainnet, via the first chain-abstracted app."
              thumb={`${img}/universalx-launch.png`}
              thumbAlt="UniversalX: The First Chain-Agnostic Trading Platform"
              tone="paper"
            />
            <Body tone="paper">
              <p className="text-lg leading-relaxed">
                One account. One balance. Any chain. Now, on mainnet.
              </p>
            </Body>
          </div>

          <Subhead>$PARTI</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            On 25 March 2025 we launched $PARTI, the economic layer behind
            Universal Accounts. It is the gas token of the Particle Chain and
            the coordination engine for Universal Accounts, and it gave the
            community that had been with us since Pioneer a way to own a
            piece of the system.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            The token went live through an exclusive Token Generation Event
            on Binance Wallet, run on BNB Chain with PancakeSwap, and the
            sale was more than 160x oversubscribed. Particle was also the
            13th project in Binance’s HODLer Airdrops program, and our own
            airdrop put 9% of the supply in the hands of the people who had
            already used the product. The same day, $PARTI listed on
            Binance, OKX, and Gate, so the narrative we had spent a year
            building finally had a market behind it.
          </p>
        </Chapter>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="results" n="08" title="Results">
          <Subhead>The results</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            <strong>
              The narrative moved capital. Other teams raised on chain
              abstraction, analysts put it on their lists for the year ahead,
              and we used it in public for our own $25M raise.
            </strong>
          </p>
        </Chapter>

        <div className="mx-auto mt-12 grid max-w-3xl gap-12 px-5 sm:grid-cols-2 sm:px-6">
          <div>
            <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
              Particle
            </p>
            <ul className="mt-6 space-y-8 border-t border-rule pt-8">
              <li>
                <p className="font-display text-5xl tracking-tight">$25M</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Raised to unify all chains. Alibaba Group, Binance Labs,
                  Avalanche, Spartan, and others.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">$15B</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Volume processed through Universal Accounts.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">110,900</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Universal Accounts, Q1 2025. +557.6% quarter on quarter.
                  Messari.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">250</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Integration commitments from dApps. 60+ Coalition
                  networks.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">1.6M</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Pioneer users on testnet. 200M+ Universal Account
                  transactions.
                </p>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
              The industry
            </p>
            <ul className="mt-6 space-y-8 border-t border-rule pt-8">
              <li>
                <p className="font-display text-5xl tracking-tight">$2.3B+</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Raised across the chain abstraction and interop map by early
                  2025. Seventy-two projects.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">80+</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Projects on the Chain Abstraction Hub. A year earlier the
                  term barely had a definition.
                </p>
              </li>
              <li>
                <p className="font-display text-5xl tracking-tight">$35B+</p>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  Cumulative FDV of live tokens in that map.
                </p>
              </li>
            </ul>
          </div>
        </div>

      <div className="mx-auto mt-16 max-w-2xl px-5 sm:px-6">
        <Subhead className="mt-0">The echo</Subhead>
        <p className="mt-5 text-lg leading-relaxed">
          The real test was whether other people would use the term. Polygon
          described AggLayer as a kind of chain abstraction, NEAR’s Illia
          Polosukhin called it the next frontier for Web3, and Messari put
          it on its list of trends to watch in 2025. Teams such as Mono,
          Tria, OneBalance, Arcana, and Okto started shipping under the same
          promise: one account, one balance, any chain.
        </p>
        <p className="mt-5 text-lg leading-relaxed">
          Polygon on the AggLayer, NEAR and Illia Polosukhin, Arcana, and
          Messari’s Crypto Theses 2025 treated chain abstraction as a
          category, not a Particle product. Teams such as Mono, Tria,
          OneBalance, Arcana, and Okto started shipping under the same
          phrasing: one account, one balance, any chain.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl px-5 sm:px-6">
        <Echo
          href="https://polygon.technology/blog/clearing-up-agglayer-misconceptions"
          who="Polygon"
          handle="AggLayer"
          text="This is an important kind of chain abstraction: users won’t need to know what chain they’re on."
        />
        <Echo
          href="https://pages.near.org/blog/why-chain-abstraction-is-the-next-frontier-for-web3/"
          who="NEAR"
          handle="Illia Polosukhin"
          text="Chain abstraction is the next frontier for web3."
        />
        <Echo
          href="https://x.com/ArcanaNetwork/status/1926978355049513180"
          who="Arcana"
          handle="Unified Balance"
          text="Assets across chains. One balance, one experience."
        />
        <Echo
          href="https://messari.io/report/the-crypto-theses-2025"
          who="Messari"
          handle="Crypto Theses 2025"
          text="Chain abstraction is shaping up to be one of the biggest trends to watch in the coming year."
        />
      </div>

      <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-6">
        <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
          Elsewhere
        </p>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          The same line, used by other teams.
        </p>
        <div className="mt-6">
          <Carousel>
            <Slide
              src={`${img}/mono-phrase.jpg`}
              alt="Mono Protocol: one account, one balance, any chain"
              caption="Mono Protocol · one account, one balance, any chain"
            />
            <Slide
              src={`${img}/echo-tria.jpg`}
              alt="Tria: one app, one balance"
              caption="Tria · one app, one balance"
            />
            <Slide
              src={`${img}/echo-onebalance.jpg`}
              alt="OneBalance: a single spendable balance"
              caption="OneBalance"
            />
            <Slide
              src={`${img}/echo-arcana.jpg`}
              alt="Arcana: unified balance, one experience"
              caption="Arcana · one balance, one experience"
            />
            <Slide
              src={`${img}/echo-okto.png`}
              alt="Okto: one wallet interface across ecosystems"
              caption="Okto · one wallet, 30+ ecosystems"
            />
          </Carousel>
        </div>
      </div>

        <div className="mx-auto mt-16 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            <strong>
              We named the destination and shipped the account that made the
              definition real. What that account became in the market is the
              next case.
            </strong>
          </p>
          <p className="mt-8 font-display text-2xl font-bold">
            One account. One balance. Any chain.
          </p>
          <p className="mt-8 text-base leading-relaxed">
            <strong>
              Also:{" "}
            <Link
              to="/c/$slug"
              params={{ slug: "technical" }}
              className="underline underline-offset-4 hover:text-fg"
            >
              Particle docs
            </Link>
            , the{" "}
            <Link
              to="/audience/$slug"
              params={{ slug: "institutional" }}
              className="underline underline-offset-4 hover:text-fg"
            >
              7702 Collective
            </Link>
            , and{" "}
            <Link
              to="/studio"
              className="underline underline-offset-4 hover:text-fg"
            >
              Real-World Value
            </Link>
            .
            </strong>
          </p>
        </div>
      </section>

      <section className="scroll-mt-24">
        <Chapter id="beyond-the-launch" n="09" title="Beyond the launch: 7702 and RWAs">
          <p className="mt-5 text-lg leading-relaxed">
            After mainnet, the narrative kept growing in two directions:
            real-world assets, and the wallets people already had, through
            EIP-7702.
          </p>
        </Chapter>

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-10 px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/is-chain-abstraction-relevant-in-2025/"
            kicker="Article · June 2025"
            title="Is chain abstraction still relevant in 2025?"
            dek="What shipped, and what didn’t, a year later."
            thumb={`${img}/frag-hero.jpg`}
            thumbAlt="Is chain abstraction still relevant in 2025?"
          
            tone="paper"
          />
          <ArticleHead
            href="https://blog.particle.network/web3-fragmentation-report-2025/"
            kicker="Report · July 2025"
            title="Web3 fragmentation report (vol. 2)"
            dek="TVL, users, and fragmentation a year later. New numbers."
            thumb="/images/og/frag2.png"
            thumbAlt="Web3 fragmentation report, volume 2"
          
            tone="paper"
          />
          <ArticleHead
            href="https://blog.particle.network/transcending-onchain-announcing-the-universal-layer-for-rwas-stablecoins-digital-assets/"
            kicker="Article · August 2025"
            title="Transcending onchain"
            dek="A universal layer for RWAs, stablecoins, and digital assets. Retail-ready, still non-custodial."
            thumb={`${img}/ua-hero.png`}
            thumbAlt="Transcending onchain"
          
            tone="paper"
          />
          <ArticleHead
            href="https://blog.particle.network/the-particle-chain-is-launching-on-avalanche/"
            kicker="Article · September 2025"
            title="The Particle Chain, on Avalanche"
            dek="The coordination layer under Universal Accounts, launching as an Avalanche L1."
            thumb="/images/og/particle-avax.png"
            thumbAlt="The Particle Chain, on Avalanche"
          
            tone="paper"
          />
          <ArticleHead
            href="https://blog.particle.network/2025-review/"
            kicker="Article · January 2026"
            title="2025 in review"
            dek="UniversalX, the SDK, the TGE, the Avalanche L1."
            thumb="/images/og/2025-review.jpg"
            thumbAlt="2025 in review"
          
            tone="paper"
          />
        </div>

        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <Subhead className="mt-0">Positioning for RWAs</Subhead>
          <p className="mt-5 text-lg leading-relaxed">
            The chain abstraction narrative also had a next chapter: position
            Particle for the wave of real-world assets and stablecoins coming
            onchain.
          </p>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed">
            <li>
              In August 2025 we published Transcending onchain, framing
              Universal Accounts as a universal layer for RWAs, stablecoins,
              and digital assets: retail-ready, and still non-custodial.
            </li>
            <li>
              That same season, Particle was on the ground at Korea Blockchain
              Week in Seoul and at Token2049 in Singapore. We joined an
              interoperability panel at DeFi x RWA, hosted by OKX and Tokka,
              and on 2 October we hosted RWA Unfiltered: Hot Takes, Hard
              Truths & Candid Debates, a brunch in Singapore with industry
              leaders.
            </li>
            <li>
              Out of those two cities we launched Real-World Value, a Particle
              Network podcast I hosted. We sat down with traveling and local
              innovators in RWAs, AI, stablecoins, and crypto infrastructure.
              Guests included leaders from Chainlink, Solana, Centrifuge,
              Noble, Plume, Polymath, RedStone, and GAIB, among others.
              Episodes went out weekly on X and on Particle’s YouTube.
            </li>
          </ul>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src={`${img}/rwa-kbw-panel.png`}
                alt="On stage at Korea Blockchain Week, Seoul, September 2025"
                className="w-full"
              />
            </figure>
            <figure>
              <img
                src={`${img}/rwa-kbw-keynote.png`}
                alt="Keynote at Korea Blockchain Week, Seoul, September 2025"
                className="w-full"
              />
            </figure>
          </div>
          <p className="mt-3 text-base leading-relaxed text-muted">
            On stage at Korea Blockchain Week, Seoul, September 2025.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <figure>
              <img
                src={`${img}/rwa-unfiltered-brunch.jpg`}
                alt="RWA Unfiltered in Singapore"
                className="w-full"
              />
            </figure>
            <figure>
              <img
                src={`${img}/rwa-podcast.png`}
                alt="Recording Real-World Value"
                className="w-full"
              />
            </figure>
          </div>
          <p className="mt-3 text-base leading-relaxed text-muted">
            RWA Unfiltered in Singapore, and recording Real-World Value.
          </p>

          <p className="mt-10 text-lg leading-relaxed">
            The next step was EIP-7702. With it, any externally owned
            account (the kind most people already have) can be upgraded in
            place into a Universal Account, with no new address, no asset
            migration, and no need to leave the wallet users already trust.
            It works with the wallets builders already use, like Privy,
            Dynamic, and Magic. Universal Accounts stopped being something
            you had to adopt and became something you could turn on.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-10 px-5 sm:px-6">
          <ArticleHead
            href="https://blog.particle.network/eip-7702/"
            kicker="Article · March 2026"
            title="EIP-7702: Supercharging Universal Accounts"
            dek="Any existing account, upgraded in place. Privy, Dynamic, Magic. No migration."
            thumb="/images/cases/7702/video.jpg"
            thumbAlt="EIP-7702: Supercharging Universal Accounts"
          
            tone="paper"
          />
        </div>

        <div className="mx-auto mt-8 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            We didn’t want 7702 to stay a Particle release, so we co-founded
            the 7702 Collective with other leading teams building on it. The
            Collective published reports, ran the UXmaxx Hackathon, and put
            the infrastructure in front of the rest of the industry.
          </p>
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-10 px-5 sm:px-6">
          <ArticleHead
            href="https://7702collective.com/"
            kicker="Collective · April 2026"
            title="The 7702 Collective"
            dek="Co-founded with leading teams. EIP-7702, accounts people already have, infrastructure that consolidates."
            thumb="/images/cases/7702/collective.jpg"
            thumbAlt="The 7702 Collective"
          
            tone="paper"
          />
          <ArticleHead
            href="https://7702collective.com/report.html"
            kicker="Report · April 2026"
            title="The State of Crypto Innovation"
            dek="The Collective’s first report. Infrastructure that is actually shipping."
            thumb="/images/cases/7702/collective.jpg"
            thumbAlt="The State of Crypto Innovation"
          
            tone="paper"
          />
        </div>

        <div className="mx-auto mt-12 max-w-2xl px-5 sm:px-6">
          <p className="text-lg leading-relaxed">
            The same technology went on to support UniversalX, the product
            where people put real money behind the narrative. That is the
            next case.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-xl px-5 sm:px-6">
          <p className="text-sm font-medium tracking-[0.16em] text-fg uppercase">
            Next
          </p>
          <Link
            to="/brands/$slug"
            params={{ slug: "universal-x" }}
            className="group mt-6 block"
          >
            <div className="aspect-[3/2] overflow-hidden bg-surface">
              <img
                src="/images/universal-x.jpg"
                alt="Ink restyle of the Universal X radiating mark"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 text-sm font-medium tracking-[0.16em] text-fg uppercase">
              Case study · Retail
            </p>
            <h3 className="mt-1 font-display text-2xl group-hover:underline">
              Universal X
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              The most competitive market of 2025-2026, and how we managed
              to stand out.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
