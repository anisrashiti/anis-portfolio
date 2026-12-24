import Image from 'next/image';
import { projects } from '@/data/portfolio';

// Unfinished projects show in `npm run dev`, or in a build made with DRAFT=1.
const showDrafts =
  process.env.NODE_ENV === 'development' || process.env.DRAFT === '1';

export function Work() {
  const shown = projects.filter((project) => showDrafts || project.image);
  if (!shown.length) return null;

  return (
    <section className="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <ul>
        {shown.map(({ title, description, image, href }) => {
          const content = (
            <>
              {image ? (
                <Image src={image} alt="" />
              ) : (
                <div className="placeholder">Picture goes here</div>
              )}
              <h3>{title}</h3>
              <p>{description}</p>
            </>
          );
          return (
            <li key={title}>{href ? <a href={href}>{content}</a> : content}</li>
          );
        })}
      </ul>
    </section>
  );
}
