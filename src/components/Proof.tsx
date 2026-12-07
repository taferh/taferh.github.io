import { Column, Heading, Line, Text } from "@once-ui-system/core";
import { proof, type ProofItem } from "@/resources";

// Home page: what I have delivered, most recent first.
// Each line reads "<project> at <company>. <evidence>": the project links to its
// page on this site when there is one, the company to its own website.
// Plain <a> keeps the links inline; SmartLink adds padding that breaks the line.
function ProofLine({ item }: { item: ProofItem }) {
  const lead = (
    <Text as="span" variant="body-strong-l" onBackground="neutral-strong">
      {item.lead}
    </Text>
  );
  return (
    <Text as="p" variant="body-default-l" paddingY="16" onBackground="neutral-medium">
      {item.href ? <a href={item.href}>{lead}</a> : lead}
      {item.company && (
        <>
          {" at "}
          <a href={item.company.url}>{item.company.name}</a>
        </>
      )}
      {"."}
      {item.detail && <> {item.detail}</>}
    </Text>
  );
}

export function Proof() {
  return (
    <Column fillWidth maxWidth="s" gap="16" paddingX="l">
      <Heading as="h2" variant="heading-strong-xl">
        What I have delivered
      </Heading>
      <Column fillWidth>
        {proof.map((item, index) => (
          <Column key={item.lead} fillWidth>
            {index > 0 && <Line background="neutral-alpha-weak" />}
            <ProofLine item={item} />
          </Column>
        ))}
      </Column>
    </Column>
  );
}
