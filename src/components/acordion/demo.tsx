import { IconPlus } from "@tabler/icons-react";
import { Accordion } from "@mantine/core";
import { data } from "./data";
import classes from "./Demo.module.css";

export function Demo() {
  const items = data.map((item) => (
    <Accordion.Item key={item.value} value={item.value}>
      <Accordion.Control className={classes.value}>
        {item.value}
      </Accordion.Control>
      <Accordion.Panel className={classes.description}>
        {item.description}
      </Accordion.Panel>
    </Accordion.Item>
  ));

  return (
    <Accordion
      classNames={{ chevron: classes.chevron }}
      chevron={<IconPlus className={classes.icon} />}
    >
      {items}
    </Accordion>
  );
}
