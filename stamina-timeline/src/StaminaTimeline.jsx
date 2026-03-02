import { useState } from "react";

const eras = [
  {
    name: "GENESIS",
    color: "#4a6741",
    years: "1979–1999",
    description: "Fatigue as simulation — stamina tries to model the body",
    entries: [
      {
        year: 1979,
        title: "Temple of Apshai",
        type: "discovery",
        note: "The first known fatigue system in a CRPG. All actions — movement, combat, carrying weight — decrease a unified fatigue rating. Walking speed 1–9 costs proportional fatigue; running depletes it fast, and at zero you cannot act even in combat. Encumbrance multiplies the drain. The system makes no distinction between exploration and fighting — fatigue is a universal body simulation. Sold 400,000 copies.",
      },
      {
        year: 1983,
        title: "Punch-Out!!",
        type: "discovery",
        note: "Arcade stamina meter that replenishes on successful strikes and drains on failed dodges. The key innovation: stamina as feedback loop rather than resource depletion. Performance-contingent recovery — the better you fight, the more energy you have. Combat-only by nature of being a boxing game, so the question of exploration drain never arises.",
      },
      {
        year: 1987,
        title: "Dungeon Master",
        type: "landmark",
        note: "Codifies the Health / Stamina / Mana trinity that would define RPGs for decades. Stamina decreases from walking, fighting, and carrying heavy loads — especially when hungry or thirsty. At zero stamina, further activity drains health directly. Food consumption is tied to stamina recovery, creating an interconnected resource web. Stamina, mana, and food form a systemic loop impossible to replicate on the tabletop. The three-bar UI (red/green/blue) becomes the template every RPG imitates.",
      },
      {
        year: 1993,
        title: "Secret of Mana",
        type: "discovery",
        note: "Action gauge that must recharge between attacks — early ARPG stamina-as-cooldown. Attacks at low gauge deal reduced damage, rewarding patience. The gauge is combat-only; exploration is unrestricted. An early example of the separation that would later become the dominant paradigm, though not recognised as significant at the time.",
      },
      {
        year: 1994,
        title: "King's Field",
        type: "landmark",
        note: "FromSoftware's debut game and first-ever title. Two separate stamina gauges — physical and magical — both deplete on attacks, spells, sprinting, and dodging. The template that would dominate for 25 years. Movement and combat share the same resource pool, meaning running to a fight costs the same energy as fighting. FromSoftware would not release a game without stamina management for over two decades.",
      },
      {
        year: 2000,
        title: "Diablo II",
        type: "friction",
        note: "Running drains stamina even in empty fields. Universally loathed. Players burn through stamina potions constantly just to traverse the map. The canonical example of stamina-as-walking-tax. Modders immediately created 'no stamina drain' patches. The community backlash is the earliest major articulation of 'stamina outside combat is a chore, not a mechanic.'",
      },
    ],
  },
  {
    name: "CODIFICATION",
    color: "#8b5e3c",
    years: "2001–2014",
    description: "Stamina becomes genre-defining orthodoxy",
    entries: [
      {
        year: 2001,
        title: "King's Field: The Ancient City",
        type: "friction",
        note: "Jogging depletes both physical and magical stamina simultaneously. Recovery after movement is slower than recovery after combat actions — the game actively punishes you more for running between fights than for fighting. RPGFan called the system 'the curse of the King's Field series since its inception.' The running penalty creates a perverse incentive to walk everywhere.",
      },
      {
        year: 2004,
        title: "Monster Hunter",
        type: "landmark",
        note: "Stamina depletes passively over time and from sprinting, dodging, and attacking. Must eat mid-hunt to restore it — the 'well-done steak' era. But the real design innovation is that stamina gates your commitment window: each weapon's combo has fixed animation length, and stamina determines how many swings you can commit to. The punishment for overcommitting isn't just lost stamina but locked-in recovery animations. Different design philosophy from Souls despite surface similarity.",
      },
      {
        year: 2005,
        title: "Shadow of the Colossus",
        type: "landmark",
        note: "Stamina as dramatic tension rather than resource management. The grip gauge depletes as you cling to a moving colossus, making climbing a massive creature feel harrowing and precarious. Stamina serves narrative purpose — you feel small, desperate, overmatched. One of the first games where stamina's primary function is emotional rather than tactical. Widely cited as stamina done right.",
      },
      {
        year: 2009,
        title: "Demon's Souls",
        type: "landmark",
        note: "Stamina bar becomes THE Soulslike signature. Sprint, roll, attack, block — everything costs stamina from a single pool. No distinction between exploration and combat contexts. The genius is that stamina creates a risk/reward calculus for every single action: one more swing might kill the enemy, or leave you unable to dodge. The system works because levels are compact and tightly designed — you're never far from a fight.",
      },
      {
        year: 2011,
        title: "Dark Souls",
        type: "landmark",
        note: "Perfects and canonises the formula. Stamina management IS the game. The interconnected world design means you're always potentially in combat, which justifies universal stamina — but also means running through Blighttown costs the same resource as fighting there. The mechanic becomes genre-defining orthodoxy. Every action RPG for the next decade will be measured against this.",
      },
      {
        year: 2012,
        title: "Dragon's Dogma",
        type: "friction",
        note: "Stamina drains from sprinting across a massive open world with widely spaced encounters. The community loudly identifies the design tension: in Dark Souls' tight corridors, universal stamina creates tactical decisions. In Dragon's Dogma's open fields, it creates tedium. The NeoGAF thread consensus: 'stamina should not drain when dashing outside combat, much like in cities or safe zones.'",
      },
    ],
  },
  {
    name: "FRACTURE",
    color: "#6b4c8a",
    years: "2015–2019",
    description: "The orthodoxy breaks — from within",
    entries: [
      {
        year: 2015,
        title: "Bloodborne",
        type: "shift",
        note: "First crack in the dam, from the architects themselves. Stamina costs reduced, regeneration made faster. The rally mechanic — regain health by attacking immediately after being hit — rewards aggression and punishes the caution that stamina traditionally enforced. Stamina becomes circumstantially relevant rather than the constant concern it was in Dark Souls. A startlingly large jump for FromSoftware's design.",
      },
      {
        year: 2016,
        title: "Dark Souls III",
        type: "shift",
        note: "Continues Bloodborne's loosening. Stamina is more generous, combat is faster, the emphasis shifts from resource management to execution. Meanwhile FFXV adds stamina to open-world sprinting and is widely mocked for it. The discourse crystallises into an explicit design principle: 'stamina outside combat is friction, not depth.'",
      },
      {
        year: 2017,
        title: "Zelda: Breath of the Wild",
        type: "landmark",
        note: "Radical inversion of the entire paradigm. Stamina gates exploration (climbing, swimming, gliding) but NOT combat attacks — you can swing a sword forever. The stamina wheel becomes a traversal puzzle and progression system rather than a combat limiter. Upgrading stamina unlocks new areas of the world rather than making you better at fighting. Hugely influential — proves stamina can serve exploration without being a combat mechanic.",
      },
      {
        year: 2017,
        title: "Nioh — Ki Pulse",
        type: "shift",
        note: "The road not taken. Rather than removing stamina from exploration, Team Ninja makes stamina management active and skillful. Ki Pulse lets players recover stamina mid-combo by pressing a button with precise timing — transforming passive depletion into an active engagement mechanic. Enemies have their own Ki that you can attack directly. The system proves stamina can be deepened rather than simply reduced, but the approach remains niche rather than becoming the new standard.",
      },
      {
        year: 2019,
        title: "Sekiro: Shadows Die Twice",
        type: "landmark",
        note: "FromSoftware removes player stamina entirely. Replaced with Posture — a defensive pressure system on both player and enemy. You can sprint, attack, and dodge with zero resource cost. The creators of the stamina orthodoxy formally abandon it. The posture bar fills from blocking and taking hits, not from acting — a conceptual inversion where restraint is punished and aggression is free.",
      },
    ],
  },
  {
    name: "NEW CONSENSUS",
    color: "#2d6a8a",
    years: "2020–present",
    description: "'Don't tax the player for walking'",
    entries: [
      {
        year: 2021,
        title: "Valheim",
        type: "shift",
        note: "Interesting counter-case. Stamina for everything — sprinting, swimming, chopping wood, combat. Some praise the survival-sim realism, but the mainstream position has already solidified. Valheim works because it's a survival game where the body-simulation is the point. The exception that proves the rule: universal stamina now requires genre justification rather than being a default.",
      },
      {
        year: 2022,
        title: "Elden Ring",
        type: "landmark",
        note: "THE inflection point. FromSoftware — the architects of stamina orthodoxy — formally decouple stamina from open-world traversal. Sprinting on foot costs effectively nothing outside combat. Torrent (the horse) has separate stamina. The game that needed to solve this problem most acutely did so: a FromSoft combat system in an open world. The originators of the trope adopt the new consensus.",
      },
      {
        year: 2023,
        title: "Tears of the Kingdom",
        type: "adoption",
        note: "BotW's exploration-stamina model refined. The stamina wheel upgrade is now understood as a progression system — you're unlocking the world, not managing a combat resource. The separation between 'stamina for traversal' and 'no stamina for combat' is accepted as good design without comment. The discourse has moved on.",
      },
      {
        year: "2024+",
        title: "Soulslite Wave / Current State",
        type: "adoption",
        note: "Another Crab's Treasure and Rise of the Ronin either minimise or remove stamina from exploration. Games that still use universal stamina (survival sims excepted) now need to justify the choice — the default has flipped. The question is no longer 'should stamina apply outside combat?' but 'what interesting thing can stamina do IN combat?' Nioh's Ki Pulse branch and Sekiro's posture system represent the live design frontier.",
      },
    ],
  },
];

const typeStyles = {
  discovery: { label: "Discovery", bg: "#3d5a3a", border: "#6b9e65" },
  landmark: { label: "Landmark", bg: "#8b6914", border: "#d4a832" },
  friction: { label: "Friction Point", bg: "#7a3333", border: "#c45555" },
  shift: { label: "Design Shift", bg: "#5a3d7a", border: "#9b6ec7" },
  adoption: { label: "Adoption", bg: "#2a5a6b", border: "#4a9ab5" },
};

export default function StaminaTimeline() {
  const [selected, setSelected] = useState(null);
  const [hoveredEra, setHoveredEra] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0c",
        color: "#d4cfc4",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        padding: "40px 20px",
        overflowX: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ maxWidth: 900, margin: "0 auto 50px", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: "clamp(18px, 4vw, 32px)",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#9a9080",
            margin: "0 0 8px",
            fontWeight: 400,
          }}
        >
          STAMINA OUTSIDE COMBAT
        </h1>
        <div
          style={{
            width: 60,
            height: 2,
            background: "linear-gradient(90deg, transparent, #d4a832, transparent)",
            margin: "0 auto 12px",
          }}
        />
        <p
          style={{
            fontSize: "clamp(12px, 2.5vw, 15px)",
            color: "#6a6458",
            fontStyle: "italic",
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          From universal body simulation to combat-only constraint
          <br />
          A timeline of discovery → adoption
        </p>
      </div>

      {/* Legend */}
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto 40px",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px 24px",
          justifyContent: "center",
        }}
      >
        {Object.entries(typeStyles).map(([key, val]) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: val.border,
                boxShadow: `0 0 6px ${val.border}44`,
              }}
            />
            <span
              style={{
                fontSize: 11,
                color: "#7a7568",
                fontFamily: "'Courier New', monospace",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              {val.label}
            </span>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
        {/* Central line */}
        <div
          style={{
            position: "absolute",
            left: "clamp(20px, 5vw, 40px)",
            top: 0,
            bottom: 0,
            width: 2,
            background: "linear-gradient(180deg, #3a362e00, #3a362e, #3a362e, #3a362e00)",
          }}
        />

        {eras.map((era, eraIdx) => (
          <div key={era.name} style={{ marginBottom: 50 }}>
            {/* Era header */}
            <div
              style={{
                marginLeft: "clamp(50px, 8vw, 70px)",
                marginBottom: 24,
                cursor: "default",
              }}
              onMouseEnter={() => setHoveredEra(eraIdx)}
              onMouseLeave={() => setHoveredEra(null)}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                <h2
                  style={{
                    fontFamily: "'Courier New', monospace",
                    fontSize: "clamp(13px, 3vw, 16px)",
                    letterSpacing: 4,
                    color: era.color,
                    margin: 0,
                    fontWeight: 700,
                    opacity: hoveredEra === eraIdx ? 1 : 0.8,
                    transition: "opacity 0.3s",
                  }}
                >
                  {era.name}
                </h2>
                <span
                  style={{
                    fontSize: 11,
                    color: "#5a5548",
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  {era.years}
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "#6a6458",
                  margin: "4px 0 0",
                  fontStyle: "italic",
                }}
              >
                {era.description}
              </p>
            </div>

            {/* Entries */}
            {era.entries.map((entry, entryIdx) => {
              const style = typeStyles[entry.type];
              const isSelected =
                selected && selected[0] === eraIdx && selected[1] === entryIdx;

              return (
                <div
                  key={`${eraIdx}-${entryIdx}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    marginBottom: 16,
                    cursor: "pointer",
                    position: "relative",
                  }}
                  onClick={() =>
                    setSelected(
                      isSelected ? null : [eraIdx, entryIdx]
                    )
                  }
                >
                  {/* Year + dot */}
                  <div
                    style={{
                      width: "clamp(45px, 8vw, 65px)",
                      flexShrink: 0,
                      textAlign: "right",
                      paddingRight: 12,
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Courier New', monospace",
                        fontSize: "clamp(11px, 2vw, 13px)",
                        color: isSelected ? style.border : "#5a5548",
                        fontWeight: isSelected ? 700 : 400,
                        transition: "color 0.2s",
                      }}
                    >
                      {entry.year}
                    </span>
                  </div>

                  {/* Dot on the line */}
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: isSelected ? style.border : style.bg,
                      border: `2px solid ${style.border}`,
                      flexShrink: 0,
                      marginTop: 4,
                      marginRight: 14,
                      boxShadow: isSelected
                        ? `0 0 12px ${style.border}66`
                        : "none",
                      transition: "all 0.2s",
                      position: "relative",
                      zIndex: 1,
                    }}
                  />

                  {/* Content card */}
                  <div
                    style={{
                      flex: 1,
                      background: isSelected
                        ? `${style.bg}33`
                        : "#12121588",
                      border: `1px solid ${
                        isSelected ? style.border + "55" : "#2a2820"
                      }`,
                      borderRadius: 4,
                      padding: "10px 14px",
                      transition: "all 0.2s",
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Courier New', monospace",
                          fontSize: "clamp(12px, 2.5vw, 14px)",
                          color: isSelected ? style.border : "#b0a890",
                          fontWeight: 700,
                          transition: "color 0.2s",
                        }}
                      >
                        {entry.title}
                      </span>
                      <span
                        style={{
                          fontSize: 10,
                          fontFamily: "'Courier New', monospace",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                          color: style.border,
                          background: `${style.bg}88`,
                          padding: "2px 6px",
                          borderRadius: 3,
                          border: `1px solid ${style.border}44`,
                        }}
                      >
                        {style.label}
                      </span>
                    </div>

                    {/* Expanded note */}
                    <div
                      style={{
                        maxHeight: isSelected ? 500 : 0,
                        overflow: "hidden",
                        transition: "max-height 0.3s ease",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "clamp(12px, 2.2vw, 13px)",
                          lineHeight: 1.7,
                          color: "#9a9488",
                          margin: "10px 0 4px",
                        }}
                      >
                        {entry.note}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          maxWidth: 900,
          margin: "40px auto 0",
          textAlign: "center",
          borderTop: "1px solid #2a2820",
          paddingTop: 20,
        }}
      >
        <p
          style={{
            fontSize: 11,
            color: "#4a4538",
            fontFamily: "'Courier New', monospace",
            letterSpacing: 1,
          }}
        >
          Click any entry to expand — data sourced from game design history
        </p>
      </div>
    </div>
  );
}
