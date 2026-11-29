import { activeSocial } from "@/lib/site";

export default function SocialLinks({ variant = "pills" }) {
  const items = activeSocial();
  if (!items.length) return null;

  return (
    <div className={`social-links social-${variant}`}>
      {items.map((s) => (
        <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer me">
          {s.label}
        </a>
      ))}
    </div>
  );
}