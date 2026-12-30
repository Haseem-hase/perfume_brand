import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeadingMark from "@/components/ui/HeadingMark";
import "./story.css";

export const metadata: Metadata = {
  title: "Our Story | Olour Perfumes",
  description:
    "Four women, one dream. How a shared love for fragrance and the freedom to build something of their own brought Olour Perfumes to life.",
};

const keepsakes = [
  { image: "jasmine", caption: "Memories", alt: "A sprig of jasmine" },
  { image: "blotter", caption: "Emotions", alt: "A hand holding a scented paper strip" },
  { image: "atomizer", caption: "Individuality", alt: "A vintage perfume atomizer" },
  { image: "doves", caption: "Confidence", alt: "Birds in flight" },
];

export default function OurStoryPage() {
  return (
    <article className="olour-story" id="our-story" aria-labelledby="story-title">
      <div className="story-intro">
        <h1 id="story-title">
          <span>Our</span>{" "}
          <Image
            src="/assets/story/founders.svg"
            alt=""
            width={625}
            height={625}
            priority
            unoptimized
          />
          <span>Story
            <svg aria-hidden="true" viewBox="0 0 217 25" fill="none">
              <path pathLength="1" d="M3 19Q72 -2 214 6Q99 7 51 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </h1>
        <h2>Four Women. One Dream. <em>A Scent of Freedom.</em></h2>
        <p>We were four women who dreamed of standing on our own feet. And the very first step we took was standing beside each other.</p>
        <a className="story-next" href="#our-beginning" aria-label="Read how Olour began">
          <svg aria-hidden="true" width="22" height="32" viewBox="0 0 22 32" fill="none">
            <path d="M11 1v28m-8-8 8 8 8-8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <section className="story-beginning" id="our-beginning" aria-labelledby="beginning-title">
        <Image
          src="/assets/story/essence.svg"
          alt="A hand holds a perfume bottle beneath a branch of blooming jasmine."
          width={624}
          height={624}
          unoptimized
        />
        <div className="story-passage">
          <HeadingMark name="perfume" position="start" />
          <h2 id="beginning-title">Each of us carried a dream of building something of our own.</h2>
          <p>We wanted the freedom to make our own decisions, shape our own future, and create an identity we could proudly call ours.</p>
          <p>With passion in our hearts and belief in one another, we decided to turn that dream into reality.</p>
          <p className="story-birth"><strong>And that’s how Olour Perfumes was born.</strong></p>
        </div>
      </section>

      <section className="story-independence" aria-labelledby="freedom-title">
        <div className="story-freedom">
          <HeadingMark name="bloom" position="start" />
          <h2 id="freedom-title">The Fragrance of <em>Independence</em></h2>
          <div>
            <p>Our love for fragrance brought our dreams together. We believe that a perfume carries emotions, memories, confidence, and individuality.</p>
            <p>A familiar scent can take you back to a beautiful moment. A new fragrance can give you the confidence to begin another chapter.</p>
            <p>That is the feeling we want every Olour fragrance to carry.</p>
          </div>
        </div>
        <div className="story-keepsakes">
          {keepsakes.map(({ image, caption, alt }) => (
            <figure key={image}>
              <Image src={`/assets/story/${image}.svg`} alt={alt} width={311} height={311} unoptimized />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="story-journey" aria-labelledby="letter-title">
        <Image
          src="/assets/story/journey.svg"
          alt="Four women walk arm in arm along a hillside path at sunset."
          width={625}
          height={625}
          unoptimized
        />
        <div className="story-letter">
          <HeadingMark name="quill" />
          <h2 id="letter-title">From Our Dream to Yours</h2>
          <p>Every bottle of Olour holds a little piece of our journey. The courage to begin, the strength to keep going, and the happiness of creating something together.</p>
          <p>We hope that every time you wear Olour, you remember how beautiful it feels to be yourself, to believe in your dreams, and to live life on your own terms.</p>
          <p className="story-signature">
            <em>With love,</em>
            <strong>The Four Women Behind Olour</strong>
          </p>
        </div>
      </section>
      <div className="story-close">
        <p><strong>Olour Perfumes — Where Scent Meets Soul.</strong></p>
        <Link href="/collections">Explore the collection
          <svg aria-hidden="true" width="22" height="12" viewBox="0 0 22 12" fill="none">
            <path d="M1 6h19m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
