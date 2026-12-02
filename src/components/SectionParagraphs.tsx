export default function SectionParagraphs({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="section-paragraphs">
      {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  );
}
