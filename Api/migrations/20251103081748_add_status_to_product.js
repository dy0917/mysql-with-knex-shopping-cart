/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.table("products", function (table) {
    table
      .enum("status", ["not available", "available"])
      .notNullable()
      .defaultTo("available");
  });
  await knex("products")
    .where("id", "1")
    .update({ status: "not available" });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.table("products", function (table) {
    table.dropColumn("status");
  });
};
