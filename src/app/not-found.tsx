import { Button, Column, Content, Grid, Stack } from "@carbon/react";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <Content id="main">
        <Grid>
          <Column sm={4} md={8} lg={10}>
            <Stack gap={6}>
              <p className="cds--type-label-02">404</p>
              <h1 className="cds--type-fluid-heading-05">This page doesn&apos;t exist</h1>
              <div>
                <Button href="/">Back to the home page</Button>
              </div>
            </Stack>
          </Column>
        </Grid>
      </Content>
    </>
  );
}
