# Contributing to the Factory+ documentation

This repository holds the Factory+ framework documentation. It documents the framework only. The AMRC Connectivity Stack (ACS) is the reference implementation, and its own documentation lives in the [ACS repository](https://github.com/AMRC-FactoryPlus/amrc-connectivity-stack).

## What goes on this site

A page belongs here when it describes something any implementation must do: a principle, a convention, a data model, a wire format or a service interface. ACS-specific detail stays out of the body of a page. Where a reader needs to know how ACS does something, add a short `:::note[In ACS]` box at the end of the section.

Every UUID, endpoint, status code and field name must match the ACS code. Copy UUIDs from the source files, not from memory or from other pages.

The repository is public. Never include internal hostnames, cluster names, Kerberos realms, usernames or IP addresses. Use `EXAMPLE.COM` and `example.com` in examples.

## Writing style

The pages follow these rules. `docs/principles.mdx`, `docs/services/configuration-store.mdx` and `docs/edge/driver-protocol.mdx` are the model pages.

1. Open each page with what the thing is, or what a reader can do with it, in 20 words or fewer. Never describe the page.
2. Write one fact per sentence. Most sentences run 8 to 20 words. Let the length vary with the facts, and don't chop every sentence to the same size.
3. Split a sentence that links two facts with ", so" or ", which". Keep "because" only when the reason fits in one short clause.
4. Make the thing the subject: the message, the topic, the field, the permission. Use the passive when the actor does not matter.
5. State each rule as its own sentence: a subject, then MUST, SHOULD or MAY, then one condition that can be tested. The keywords follow RFC 2119 and are used only for rules.
6. Put the condition first. "If the device is offline, the Edge Node publishes DDEATH."
7. Give a reason only when it prevents a mistake. Keep it to one sentence after the rule, or put it in a note.
8. Leave out design history, comparisons with older versions and lists of what something does not do.
9. Cut parenthetical asides. If an aside is a fact, give it its own sentence.
10. Put a link on the words that name the thing. Don't end paragraphs with "See X" or "For more information".
11. Add a section only when it holds something new for that page.
12. Use a table when readers compare items or look values up, such as UUIDs, fields or status codes. Use prose for behaviour.
13. Bold only what a reader scans for. Use code font for names and values.
14. Use plain words. No em dashes, en dashes or semicolons in prose, and no lists of three for rhythm. Don't write "simple", "easy" or "just".

## Building

The site needs Node 20 or later.

```bash
yarn install
yarn start
```

Run `yarn build` before opening a pull request. The build fails on broken links.
