import { useState } from "react"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Section, Row } from "./Section"

export function DisplayNavigationSections() {
  const [page, setPage] = useState(2)
  return (
    <>
      <Section name="breadcrumb" title="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#breadcrumb">Home</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#breadcrumb">Components</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Section>

      <Section name="pagination" title="Pagination">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#pagination"
                onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)) }}
              />
            </PaginationItem>
            {[1, 2, 3].map((n) => (
              <PaginationItem key={n}>
                <PaginationLink
                  href="#pagination"
                  isActive={n === page}
                  onClick={(e) => { e.preventDefault(); setPage(n) }}
                >
                  {n}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#pagination"
                onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(3, p + 1)) }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Section>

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
    </>
  )
}
