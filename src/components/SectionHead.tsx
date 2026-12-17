import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

type SectionHeadProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  action?: { label: string; to: string };
  tone?: 'light' | 'dark';
  id?: string;
};

export function SectionHead({ eyebrow, title, lede, action, tone = 'light', id }: SectionHeadProps) {
  return (
    <div className={`section-head${tone === 'dark' ? ' section-head--dark' : ''}`}>
      <div className="section-head__text">
        <p className={`eyebrow eyebrow--bare${tone === 'dark' ? ' eyebrow--gold' : ''}`}>{eyebrow}</p>
        <h2 id={id} className="h2 section-head__title">
          {title}
        </h2>
        {lede ? <p className="body-copy section-head__lede">{lede}</p> : null}
      </div>

      {action ? (
        <Link
          to={action.to}
          className={`link-arrow${tone === 'dark' ? ' link-arrow--light' : ''}`}
        >
          {action.label}
          <ArrowRightIcon size={15} />
        </Link>
      ) : null}
    </div>
  );
}
