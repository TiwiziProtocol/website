# Tiwizi Protocol website

Open standards and infrastructure for verifiable volunteering and human contributions.

> **Status: v0.1.0-alpha.1 — Public Developer Preview (experimental).** Not suitable for production
> credentials, real personal data, regulated deployments or operational reliance. No independent security
> audit, legal production approval or independent interoperability verification has been completed. Use
> synthetic data and keys only.
>
> **Licence:** Apache-2.0; CC BY 4.0 for original content: the text and design in site/ and repository Markdown (`LICENSE-CONTENT`). Copyright 2026 Jawad Benhammou. Path-level SPDX identifiers are in `REUSE.toml`;
> third-party material keeps its own licence (`THIRD_PARTY_NOTICES.md`). The licences grant no rights in
> the Tiwizi Protocol names or logos.

**Where this fits.** Independent: links only to the specification, the documentation and the GitHub organisation. Repository directory: [TiwiziProtocol](https://github.com/TiwiziProtocol).

**Not deployed. No domain is configured.** Deployment and any domain (the preferred domain in founder
decision FD-02 is unverified) need separate founder approval.

## Content rules

The page (`site/index.html`, `site/styles.css`) must stay truthful. `npm run check` enforces:

- the name, the Tifinagh wordmark, "Founded in Morocco. Built for the world." and the experimental warning;
- links only to the specification, the documentation and the GitHub organisation;
- no third-party resources, scripts, fonts, images or trackers;
- no adoption statistics, partners, testimonials, certifications, production or conformance claims, and no
  install instructions for unpublished packages.

`npm test` proves the check rejects each of those (9 tests).

## Preview locally

Open `site/index.html` in a browser. No build step and no dependencies.

## Known limitations

- Not deployed and no domain is configured; deployment needs separate founder approval.

The project-wide list is in [KNOWN_LIMITATIONS.md](https://github.com/TiwiziProtocol/governance/blob/main/KNOWN_LIMITATIONS.md).

## Contributing

Contributions to software are made under the Developer Certificate of Origin 1.1 (`git commit -s`). External
pull requests are not accepted yet, until a Code of Conduct contact is designated and the specification patent
commitment is approved; issues and discussions are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [governance repository](https://github.com/TiwiziProtocol/governance).

## Security

Report vulnerabilities privately through GitHub private vulnerability reporting (the repository's
**Security** tab), never in a public issue. See [`SECURITY.md`](SECURITY.md).

## Licence

Apache-2.0; CC BY 4.0 for original content: the text and design in site/ and repository Markdown (`LICENSE-CONTENT`). Copyright 2026 Jawad Benhammou. See [`LICENSE`](LICENSE), [`LICENSE-CONTENT`](LICENSE-CONTENT), [`NOTICE`](NOTICE)
and [`REUSE.toml`](REUSE.toml) for path-level SPDX identifiers. Third-party material keeps its own licence:
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md). Names and logos are covered by the
[trademark policy](https://github.com/TiwiziProtocol/governance/blob/main/policies/TRADEMARK_POLICY.md), not by these licences.
