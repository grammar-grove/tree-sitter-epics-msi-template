/**
 * @file EPICS MSI template (macro) grammar for tree-sitter
 * @author Rémi NICOLE
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "epics_msi_template",

  rules: {
    macro_expansion: ($) => choice(seq("${", $._macro_expansion_inner, "}"), seq("$(", $._macro_expansion_inner, ")")),

    _macro_expansion_inner: ($) =>
      seq(
        $.variable,
        optional(seq("=", optional(field("default", $.string)))),
        field("overrides", repeat(seq(",", $.override))),
      ),

    variable: ($) => repeat1(choice(token.immediate(/\w+/), $.macro_expansion)),

    override: ($) => seq($.variable, "=", optional($.string)),

    // An unquoted value runs to the next "," or closing delimiter, as in macLib of EPICS Base. ~keep
    string: ($) => choice(repeat1(choice(/[^\s,)}$"\\]+/, "$", /\\./, $.macro_expansion)), $.quoted_string),
    quoted_string: ($) =>
      seq('"', repeat(choice($.escape_sequence, $.quoted_string_text_fragment, $.macro_expansion)), '"'),
    quoted_string_text_fragment: ($) => prec.right(repeat1(choice(token.immediate(/[^"\\$]+/), token.immediate("\\")))),
    escape_sequence: ($) => choice(token.immediate('\\"'), token.immediate("\\\\")),
  },
});
