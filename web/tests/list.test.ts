import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanSearch, searchFilter } from "../src/lib/list";

test("keeps names, phone numbers and document numbers", () => {
  assert.equal(cleanSearch("  Ram  Kumar "), "Ram Kumar");
  assert.equal(cleanSearch("+91 98765-43210"), "+91 98765-43210");
  assert.equal(cleanSearch("OCW-1001"), "OCW-1001");
  assert.equal(cleanSearch("राम"), "राम");
});

test("strips characters that could change the database filter", () => {
  assert.equal(cleanSearch('a,status.eq.Paid'), "astatus.eq.Paid");
  assert.equal(cleanSearch('x"),or(id.neq.0'), "xorid.neq.0");
  assert.equal(cleanSearch("50%_*"), "50");
  assert.equal(cleanSearch(null), "");
});

test("caps search length", () => {
  assert.equal(cleanSearch("a".repeat(200)).length, 60);
});

test("builds one quoted ilike clause per column", () => {
  assert.equal(searchFilter("ram", ["customer_name", "phone"]), 'customer_name.ilike."*ram*",phone.ilike."*ram*"');
});
