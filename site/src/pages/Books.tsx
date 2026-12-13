import { Band } from "../components/Band";

/**
 * Picture books, on a page of their own after Watercolours: written and
 * illustrated work, which is neither a product nor a test of the design
 * system, so it sits in neither Work nor Practice.
 */
export function Books() {
  return (
    <div className="page">
      <section className="opening">
        <h1 className="opening__claim">Books</h1>
        <p className="opening__body">
          Picture books I wrote and illustrated in watercolour and ink, from the
          first idea to the storyboard and the painted page.
        </p>
      </section>

      <Band
        feature
        id="books"
        label="Picture books"
        note="Each book is a single long page: the spreads, the cover, and how the story was made."
      />
    </div>
  );
}
