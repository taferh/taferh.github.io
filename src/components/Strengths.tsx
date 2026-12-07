import { Column, Grid, Heading, Text } from "@once-ui-system/core";
import { strengths } from "@/resources";

// Home page overview: what I deliver, each with a line of evidence.
// The numbers (01–04) are the lab-notebook touch, like numbered entries.
export function Strengths() {
  return (
    <Grid columns="2" s={{ columns: 1 }} fillWidth gap="16">
      {strengths.map((item, index) => (
        <Column
          key={item.title}
          border="neutral-alpha-weak"
          background="surface"
          radius="l"
          padding="24"
          gap="12"
        >
          <Text variant="label-default-s" onBackground="brand-medium">
            {String(index + 1).padStart(2, "0")}
          </Text>
          <Heading as="h3" variant="heading-strong-l">
            {item.title}
          </Heading>
          <Text variant="body-default-m" onBackground="neutral-strong">
            {item.description}
          </Text>
          <Text variant="body-default-s" onBackground="neutral-weak">
            {item.evidence}
          </Text>
        </Column>
      ))}
    </Grid>
  );
}
