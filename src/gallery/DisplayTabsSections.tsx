import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Section, Row } from "./Section"

export function TabsSection() {
  return (
    <Section name="tabs" title="Tabs">
      <Row label="Default / line / vertical" className="items-start gap-8">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">Account</TabsTrigger>
            <TabsTrigger value="b">Password</TabsTrigger>
            <TabsTrigger value="c" disabled>Disabled</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Account panel</TabsContent>
          <TabsContent value="b">Password panel</TabsContent>
        </Tabs>
        <Tabs defaultValue="a">
          <TabsList variant="line">
            <TabsTrigger value="a">Overview</TabsTrigger>
            <TabsTrigger value="b">Analytics</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Overview panel</TabsContent>
          <TabsContent value="b">Analytics panel</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" orientation="vertical">
          <TabsList>
            <TabsTrigger value="a">One</TabsTrigger>
            <TabsTrigger value="b">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="a">First</TabsContent>
          <TabsContent value="b">Second</TabsContent>
        </Tabs>
      </Row>
    </Section>
  )
}
