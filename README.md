# tree-sitter-epics-msi-template

[![CI](https://github.com/grammar-grove/tree-sitter-epics-msi-template/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-epics-msi-template/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for EPICS macro references, as used in `msi` templates, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

The grammar starts from the source files of
[minijackson/tree-sitter-epics-msi-template](https://github.com/minijackson/tree-sitter-epics-msi-template) at commit
`a9558536ad7d1a46290b21b09e1eb7d9c3e3e320`. Upstream history was not carried over, and the tests here were written
anew. The repository is not a fork: do not merge upstream into it.

## Known limitations

The grammar parses one macro reference, `$(...)` or `${...}`: it is meant to be injected for each reference in an EPICS
database or template file. See the [open issues](https://github.com/grammar-grove/tree-sitter-epics-msi-template/issues)
for input that does not parse yet.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream author's copyright retained.
