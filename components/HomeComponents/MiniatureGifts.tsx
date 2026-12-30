"use client";

import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import GiftShower from "./GiftShower";
import { useRef, useState } from "react";
import { Gift } from "lucide-react";
import { useInView } from "motion/react";

const designs = [
  ["Teddy Bear", "4% 0%", "222%"],
  ["Bouquet", "85% 1%", "212%"],
  ["Bunny", "39% 100%", "208%"],
  ["Midnight", "11% 0%", "224%"],
  ["Pressed Flowers", "83% 0%", "219%"],
  ["Sweetheart", "37% 100%", "224%"],
];
const pins = [
  [37, 34],
  [80, 39],
  [57, 75],
];
const sparkles = [
  [30, 6],
  [78, 14],
  [48, 55],
  [91, 75],
  [18, 66],
];
function artwork(i: number) {
  return {
    "data-art": Math.floor(i / 3),
    style: { backgroundPosition: designs[i][1], backgroundSize: designs[i][2] },
  };
}
export default function MiniatureGifts() {
  const dialog = useRef<HTMLDialogElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const seen = useInView(container, { once: true, amount: 0.12 });
  const start = useRef<{ x: number; y: number } | null>(null);
  const [set, selectSet] = useState(0);
  const [card, choose] = useState(0);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [finished, finish] = useState(false);
  function open(i: number) {
    choose(i);
    finish(false);
    dialog.current?.showModal();
  }
  return (
    <section id="miniatures" aria-labelledby="gift-heading">
      <h2 id="gift-heading" className="chapter">
        <HeadingMark name="gift" />
        <HeadingReveal><span>Miniature</span>{" "}<span>Gift</span>{" "}<em>Sets</em></HeadingReveal>
      </h2>
      <div
        ref={container}
        className={"gifting" + (seen ? " visibleNow" : "")}
        data-set={set}
      >
        <div className="intro">
          <div className="motif" aria-hidden="true">
            <svg className="bow" viewBox="0 0 68 44">
              <path
                pathLength="1"
                d="M31 17C24 10 11 -1 6 5S2 22 10 24Q18 27 31 20M37 17C45 9 57 -1 62 5S66 22 58 24Q51 27 37 20M30 18Q6 8 6 20C7 23 10 24 15 24M38 18Q63 8 62 20C61 23 58 24 53 24M31 21C28 30 24 36 13 36L19 32L11 31C19 31 26 25 29 21M37 21C40 28 41 37 53 40L49 35L56 35Q45 31 39 21M32 15Q36 13 37 17L37 21Q33 25 31 21L31 18Z"
              />
            </svg>
          </div>
          <h3 id="giftTitle">
            <span>Little Scents,</span>
            <em>Big Memories.</em>
          </h3>
          <p className="detail">
            Personalised perfume favours for weddings, baby showers and
            birthdays.
          </p>
          <button
            id="personal"
            className="cta"
            onClick={() => open(Math.floor(card / 3) === set ? card : set * 3)}
          >
            <Gift size={20} />
            Personalise yours
          </button>
          <div
            className="switcher"
            role="group"
            aria-label="Choose a collection"
          >
            <button aria-pressed={!set} onClick={() => selectSet(0)}>
              <i />
              Playful
            </button>
            <span className="split" />
            <button aria-pressed={!!set} onClick={() => selectSet(1)}>
              <i />
              Classic
            </button>
          </div>
        </div>
        <GiftShower />
        <figure
          className="scene"
          aria-label="Miniature perfume designs"
          onTouchStart={(e) =>
            (start.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            })
          }
          onTouchEnd={(e) => {
            if (!start.current) return;
            const t = e.changedTouches[0],
              dx = Math.abs(t.clientX - start.current.x);
            if (dx > 48 && dx > Math.abs(t.clientY - start.current.y) * 1.3)
              selectSet(1 - set);
            start.current = null;
          }}
        >
          <div className="shot one" />
          <div className="shot two" />
          <div className="shine" aria-hidden="true" />
          {sparkles.map(([x, y], i) => (
            <i
              className="spark"
              key={x}
              style={{
                left: x + "%",
                top: y + "%",
                animationDelay: -i * 0.87 + "s",
              }}
              aria-hidden="true"
            />
          ))}
          {pins.map(([x, y], i) => {
            const j = set * 3 + i;
            return (
              <button
                key={x}
                className="pin"
                style={{ left: x + "%", top: y + "%" }}
                onClick={() => open(j)}
                aria-label={"Personalise " + designs[j][0]}
              >
                <b />
                <span>{designs[j][0]}</span>
              </button>
            );
          })}
        </figure>
      </div>
      <dialog
        ref={dialog}
        id="studio"
        className={finished ? "finished" : ""}
        aria-label="Personalise your miniature"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <div className="pair">
          <div className="preview">
            <figure className="print">
              <div
                className="cutout"
                role="img"
                aria-label={designs[card][0] + " miniature perfume"}
                {...artwork(card)}
              />
              <figcaption className="scriptbox">
                <p>{note.trim() || "Thank you for celebrating with us"}</p>
                <b>{name.trim() || "Aisha & Adam"}</b>
              </figcaption>
            </figure>
          </div>
          {finished ? (
            <div className="complete">
              <h2><HeadingMark name="heart" position="start" />Your keepsake</h2>
              <button
                className="cta"
                onClick={() => {
                  selectSet(Math.floor(card / 3));
                  dialog.current?.close();
                }}
              >
                Done
              </button>
              <button className="edit" onClick={() => finish(false)}>
                Edit design
              </button>
            </div>
          ) : (
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                finish(true);
                dialog.current?.scrollTo(0, 0);
              }}
            >
              <h2>
                <HeadingMark name="quill" position="start" />
                Make it <em>yours.</em>
              </h2>
              <p className="choose">
                Card design ·{" "}
                <strong aria-live="polite">{designs[card][0]}</strong>
              </p>
              <div className="options" role="group" aria-label="Card designs">
                {designs.map(([title], i) => (
                  <button
                    type="button"
                    key={title}
                    className="choice"
                    title={title}
                    aria-label={title}
                    aria-pressed={card === i}
                    onClick={() => choose(i)}
                    {...artwork(i)}
                  />
                ))}
              </div>
              <label htmlFor="names">Name or names</label>
              <input
                id="names"
                placeholder="Aisha &amp; Adam"
                maxLength={32}
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="note">Gift message</label>
              <input
                id="note"
                placeholder="Thank you for celebrating with us"
                maxLength={60}
                autoComplete="off"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <button type="submit" className="cta">
                Preview my gift
              </button>
            </form>
          )}
        </div>
      </dialog>
    </section>
  );
}
