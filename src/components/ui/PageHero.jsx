import Photo from './Photo';
import { SplitText, Reveal } from './Motion';

export default function PageHero({ img, title, text }) {
  return (
    <header className="page-hero">
      <Photo img={img} sizes="100vw" priority width={2200} />
      <div className="wrap">
        <SplitText as="h1" text={title} />
        {text && <Reveal delay={0.3}><p>{text}</p></Reveal>}
      </div>
    </header>
  );
}
