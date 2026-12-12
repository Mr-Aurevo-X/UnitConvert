# Security policy — UnitConvert

## Supported versions

Only the latest release on <https://github.com/Mr-Aurevo-X/UnitConvert/releases/latest>
receives security fixes. Please check that a problem still exists there before reporting it.

## Reporting a vulnerability

Please report security problems **privately**, never in a public issue, pull request or Discord
message:

1. Open <https://github.com/Mr-Aurevo-X/UnitConvert/security/advisories/new>
   (repository → **Security** tab → **Report a vulnerability**).
2. Describe the problem, the UnitConvert version, your Windows version and the steps to
   reproduce. A proof of concept helps, but please do not include other people's data.

What to expect: UnitConvert is a free project maintained by one person in their spare time. You
will get an answer as soon as possible, usually within a few days. Fixes ship as a new release,
credited to you in the release notes if you wish. There is no bug bounty.

## Scope

In scope, for example:

- UnitConvert sending data over the network other than what [`PRIVACY.md`](PRIVACY.md)
  describes (the only requests are the exchange rates from `api.frankfurter.dev` and the
  optional version check to `api.github.com`);
- a crafted response from the rate service or GitHub, or a tampered file in
  `%LOCALAPPDATA%\Mr-Aurevo-X`, that leads to code execution or to script injection in the page;
- the app opening a URL other than an official release page or the Discord link.

Out of scope: the accuracy of exchange rates (indicative only), problems that need an attacker
who already runs code as your Windows user, modified builds published by others, and the
SmartScreen warning on unsigned builds.
