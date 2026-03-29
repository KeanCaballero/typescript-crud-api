// src/_helpers/db.ts
import mysql from 'mysql2/promise';
import { Sequelize } from 'sequelize';
import config from '../../config.json';
import initUserModel, { User } from '../users/user.model';

// Auto-create the database if it doesn't exist
async function createDatabaseIfNotExists(): Promise<void> {
  const connection = await mysql.createConnection({
    host: config.database.host,
    port: config.database.port,
    user: config.database.user,
    password: config.database.password,
  });
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.database.database}\`;`);
  await connection.end();
}

// Create Sequelize instance
const sequelize = new Sequelize(
  config.database.database,
  config.database.user,
  config.database.password,
  {
    host: config.database.host,
    dialect: 'mysql',
    logging: false,
  }
);

// Initialize models
const UserModel = initUserModel(sequelize);

// Export db object used across the app
export const db = {
  sequelize,
  User: UserModel,
};

// Connect: create DB if needed, then authenticate
export async function connectDB(): Promise<void> {
  await createDatabaseIfNotExists();
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  console.log('✅ Database initialized and models synced');
}

// Alias so server.ts can import { initialize }
export const initialize = connectDB;