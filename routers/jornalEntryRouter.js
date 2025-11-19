const express = require("express");
// journal entry
const jornalEntryRouter = express.Router();
const {
  createJornalEntry,
  getAllJornalEntries,
  getJornalEntry,
  updateJornalEntry,
  deleteJornalEntry,
  getAllJornalEntriesForAccount,
} = require("./../controllers/jornalEntryController");
jornalEntryRouter.route("/").get(getAllJornalEntries).post(createJornalEntry);
jornalEntryRouter
  .route("/:jornalEntryId")
  .get(getJornalEntry)
  .patch(updateJornalEntry)
  .delete(deleteJornalEntry);
jornalEntryRouter.get(
  "/:accountId/jornalEntries",
  getAllJornalEntriesForAccount
);
module.exports = jornalEntryRouter;
