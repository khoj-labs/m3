import { useState } from "react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Rating } from "@/components/ui/rating"
import { Section, Row } from "./Section"

export function RatingFormSections() {
  const [rating, setRating] = useState(3)
  return (
    <Section name="rating" title="Rating">
      <Row label="Interactive / half precision / read-only / disabled / sizes">
        <Rating value={rating} onValueChange={setRating} />
        <Rating defaultValue={2.5} precision={0.5} />
        <Rating value={4} readOnly />
        <Rating defaultValue={3} disabled />
        <Rating size="sm" defaultValue={2} />
        <Rating size="lg" defaultValue={4} max={7} />
      </Row>
      <Snippet code={`import { Rating } from "@/components/ui/rating"

const [score, setScore] = useState(3)

// onValueChange gets the number, not an event. precision={0.5} allows half stars.
<Rating value={score} onValueChange={setScore} precision={0.5} max={5} />
<Rating value={4.5} precision={0.5} readOnly size="sm" />`} />
    </Section>
  )
}
