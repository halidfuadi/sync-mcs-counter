// models/User.js
const knex = require("knex");
const db = require("../config/database_pf"); // Import your Knex instance
const tableName = "tb_m_ledgers";

class Ledger {
  constructor(columns = "*") {
    this.columns = columns;
  }

  static async getAll() {
    return db(tableName).select(this.columns);
  }

  static async getByMcName(machine_nm) {
    const response = await db(tableName).where({ machine_nm }).first();
    return response ? response : null;
  }

  static async getByMcId(machine_nm) {
    let machine_name
    if(machine_nm.length - machine_nm.indexOf('-') == 4){
      console.log(machine_nm.indexOf('-'));
      let prefix = machine_nm.slice(0, machine_nm.indexOf('-') + 1); // 'IKCM-'
      console.log(prefix);
      let numberPart = machine_nm.slice(machine_nm.indexOf('-') + 1); // '001'
      console.log(numberPart);
      numberPart = '0' + numberPart
      // Convert the number part to an integer and pad with leading zeros up to 4 digits
      // let formattedNumber = numberPart.padStart(4, '0');
      // console.log(formattedNumber);
      // Combine the prefix and the formatted number part
      machine_name = prefix + numberPart;
    }else{
      machine_name = machine_nm
    }
    console.log(machine_name);
    const response = await db(tableName).whereRaw(`machine_id = (SELECT machine_id FROM tb_m_machines WHERE machine_nm = '${machine_name}')`).first();
    return response ? response : null;
  }

  static async getById(id) {
    return db(tableName).where({ id }).first();
  }

  static async create(payload) {
    return db(tableName).insert(payload).returning(this.columns);
  }

  static async update(ledger_id, updatedData) {
    return db(tableName)
      .where({ ledger_id })
      .update(updatedData)
      .returning(this.columns);
  }

  static async updateByQuery(id, updatedData) {
    return db(tableName)
      .where({ id })
      .update(updatedData)
      .returning(this.columns);
  }

  static async delete(id) {
    return db(tableName).where({ id }).del();
  }
}

module.exports = Ledger;
