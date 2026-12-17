type HeroWashProps = {
  src: string;
};

/**
 * A soft, out-of-focus photograph behind a page opening, veiled with the
 * paper tone so the type keeps its contrast. Purely decorative.
 */
export function HeroWash({ src }: HeroWashProps) {
  return (
    <div className="hero-wash" aria-hidden="true">
      <div className="hero-wash__image" style={{ backgroundImage: `url("${src}")` }} />
      <div className="hero-wash__glass" />
    </div>
  );
}
