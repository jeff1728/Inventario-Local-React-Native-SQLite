import * as SQLite from "expo-sqlite";

let db = null;

export const openDatabase = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("inventory.db");
  }
  return db;
};
