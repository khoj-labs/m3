import { MoreVerticalIcon } from "lucide-react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Card as M3Card, CardTitle as M3CardTitle } from "@/components/ui/m3-card"
import { Section, Row } from "./Section"

export function DisplayContainerSections() {
  return (
    <>
      <Section name="accordion" title="Accordion">
        <Accordion defaultValue={["a"]} className="max-w-md">
          <AccordionItem value="a">
            <AccordionTrigger>Open by default</AccordionTrigger>
            <AccordionContent>Content A.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Collapsed</AccordionTrigger>
            <AccordionContent>Content B.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="c" disabled>
            <AccordionTrigger>Disabled</AccordionTrigger>
            <AccordionContent>Content C.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion multiple defaultValue={["x", "y"]} className="max-w-md">
          <AccordionItem value="x">
            <AccordionTrigger>Multiple open 1</AccordionTrigger>
            <AccordionContent>X</AccordionContent>
          </AccordionItem>
          <AccordionItem value="y">
            <AccordionTrigger>Multiple open 2</AccordionTrigger>
            <AccordionContent>Y</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section name="card" title="Card">
        <Row label="Default / small / with action / with image placeholder" className="items-start">
          <Card className="w-64">
            <CardHeader>
              <CardTitle>Card title</CardTitle>
              <CardDescription>Card description</CardDescription>
            </CardHeader>
            <CardContent>Content goes here.</CardContent>
            <CardFooter className="gap-2">
              <Button size="sm">Save</Button>
              <Button size="sm" variant="ghost">Cancel</Button>
            </CardFooter>
          </Card>
          <Card size="sm" className="w-64">
            <CardHeader>
              <CardTitle>Small card</CardTitle>
              <CardAction>
                <Button size="icon-sm" variant="ghost" aria-label="more"><MoreVerticalIcon /></Button>
              </CardAction>
            </CardHeader>
            <CardContent>Compact spacing.</CardContent>
          </Card>
          <Card className="w-64">
            <div className="h-24 bg-md-primary-container" />
            <CardHeader><CardTitle>Media</CardTitle></CardHeader>
          </Card>
        </Row>
      </Section>

      <Section name="m3-card" title="Card">
        <Row label="shadcn Card / raised (= 1) / raised={2}. Dark mode lifts with a light top edge, not a shadow." className="items-start">
          <M3Card className="w-56">
            <CardHeader><M3CardTitle>Card</M3CardTitle><CardDescription>no raised: plain shadcn Card</CardDescription></CardHeader>
            <CardContent>Same content, default surface.</CardContent>
          </M3Card>
          <M3Card raised className="w-56">
            <CardHeader><M3CardTitle>raised</M3CardTitle><CardDescription>level 1</CardDescription></CardHeader>
            <CardContent>Same content, raised surface.</CardContent>
          </M3Card>
          <M3Card raised={2} className="w-56">
            <CardHeader><M3CardTitle>raised=&#123;2&#125;</M3CardTitle><CardDescription>level 2</CardDescription></CardHeader>
            <CardContent>Same content, raised surface.</CardContent>
          </M3Card>
        </Row>
        <Snippet code={`import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/m3-card"

<Card raised>
  <CardHeader><CardTitle>Revenue</CardTitle></CardHeader>
  <CardContent>Chart goes here.</CardContent>
</Card>`} />
      </Section>
    </>
  )
}
