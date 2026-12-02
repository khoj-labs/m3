import { MoreVerticalIcon } from "lucide-react"
import Snippet from "@/boilerplate/gallery/Snippet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RaisedCard } from "@/components/ui/raised-card"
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

      <Section name="raised-card" title="Raised card">
        <Row label="Default card / raised 0 / 1 / 2 (each level lighter in dark)" className="items-start">
          <Card className="w-64">
            <CardHeader>
              <CardTitle>Default card</CardTitle>
              <CardDescription>bg-card</CardDescription>
            </CardHeader>
            <CardContent>Same content, default surface.</CardContent>
          </Card>
          <RaisedCard elevation={0} className="w-64">
            <CardHeader><CardTitle>Raised 0</CardTitle><CardDescription>bg-md-surface-raised-0</CardDescription></CardHeader>
            <CardContent>Elevation 0: no shadow.</CardContent>
          </RaisedCard>
          <RaisedCard className="w-64">
            <CardHeader><CardTitle>Raised 1 (default)</CardTitle><CardDescription>bg-md-surface-raised-1</CardDescription></CardHeader>
            <CardContent>Elevation 1.</CardContent>
          </RaisedCard>
          <RaisedCard elevation={2} className="w-64">
            <CardHeader><CardTitle>Raised 2</CardTitle><CardDescription>bg-md-surface-raised-2</CardDescription></CardHeader>
            <CardContent>Elevation 2: lighter again in dark.</CardContent>
          </RaisedCard>
        </Row>
        <Snippet code={`import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RaisedCard } from "@/components/ui/raised-card"

<RaisedCard>
  <CardHeader><CardTitle>Revenue</CardTitle></CardHeader>
  <CardContent>Chart goes here.</CardContent>
</RaisedCard>`} />
      </Section>
    </>
  )
}
