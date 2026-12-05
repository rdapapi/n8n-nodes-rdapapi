# n8n-nodes-rdapapi

An n8n community node for [RDAP API](https://rdapapi.io/?utm_source=n8n&utm_medium=integration):
domain registration data in one normalized JSON shape across every TLD. RDAP
is the registries' structured successor to WHOIS; where a TLD has no RDAP
server, the API reads its WHOIS instead and returns the same shape.

[Installation](#installation) · [Operations](#operations) ·
[Credentials](#credentials) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/)
in the n8n community nodes documentation and install `n8n-nodes-rdapapi`.

## Operations

**Domain → Look Up**: registrar, registration, expiration and update dates,
status, nameservers, DNSSEC and contacts for one domain.

Options:

- **Registrar Contacts**: also fetch contacts from the registrar. Needed for
  `.com` and `.net`, whose registries publish none. Slower when uncached.
- **WHOIS Fallback**: on by default. Off, a TLD with no RDAP server returns
  `not_supported` instead of WHOIS data.

The node is usable as a tool, so an AI Agent node can call it.

## Credentials

1. Start a plan at [rdapapi.io](https://rdapapi.io/pricing?utm_source=n8n&utm_medium=integration)
   (every plan starts with a 7-day trial).
2. Create an API key in the [dashboard](https://rdapapi.io/dashboard).
3. In n8n, add an **RDAP API** credential and paste the key. Saving it checks
   the key without spending quota.

## Usage

Each input item is one lookup, billed as one request against your plan.

A domain with no record does not fail the node: it returns an item with an
`error` field, so you can branch on it with an If node.

| `error`           | Meaning                                                       |
| ----------------- | ------------------------------------------------------------- |
| `not_found`       | No record; the domain may be available                        |
| `domain_reserved` | Reserved by the registry; cannot be registered                |
| `not_registrable` | A subdomain; `registrable_domain` names the domain to look up |
| `not_supported`   | No RDAP or WHOIS source for this TLD                          |

Other errors (an invalid key, a quota or rate limit, an upstream outage) fail
the node as usual; turn on **Continue On Fail** to keep the workflow running.

## Resources

- [API reference](https://rdapapi.io/docs?utm_source=n8n&utm_medium=integration)
- [Supported TLDs](https://rdapapi.io/tlds?utm_source=n8n&utm_medium=integration)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## Compatibility

Needs n8n 2.46.1 or later.

## License

[MIT](LICENSE)
